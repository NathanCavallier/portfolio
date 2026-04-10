import { query } from '../database/connection.js'

export class PrisonModel {
  static async findAll(filters = {}) {
    try {
      const { limit, offset, ...otherFilters } = filters
      
      let sql = `
        SELECT 
          p.*,
          COUNT(DISTINCT pf.faction_id) as faction_count,
          COUNT(DISTINCT c.id) as character_count,
          COUNT(DISTINCT CASE WHEN c.is_visionary = true THEN c.id END) as visionary_count
        FROM prisons p
        LEFT JOIN prison_factions pf ON p.id = pf.prison_id
        LEFT JOIN characters c ON p.id = c.current_prison_id
        WHERE 1=1
      `
      
      const params = []
      
      // Ajouter les filtres
      if (otherFilters.status) {
        sql += ' AND p.development_status = $' + (params.length + 1)
        params.push(otherFilters.status)
      }
      
      if (otherFilters.priority) {
        sql += ' AND p.priority_level = $' + (params.length + 1)
        params.push(otherFilters.priority)
      }
      
      if (otherFilters.search) {
        sql += ` AND (
          p.name ILIKE $${params.length + 1} 
          OR p.codename ILIKE $${params.length + 1}
          OR p.core_law ILIKE $${params.length + 1}
        )`
        params.push(`%${otherFilters.search}%`)
      }
      
      sql += `
        GROUP BY p.id
        ORDER BY p.priority_level ASC, p.name ASC
      `
      
      if (limit) {
        sql += ` LIMIT $${params.length + 1}`
        params.push(limit)
        
        if (offset) {
          sql += ` OFFSET $${params.length + 1}`
          params.push(offset)
        }
      }
      
      const result = await query(sql, params)
      
      return result.rows.map(row => ({
        ...row,
        stats: {
          faction_count: parseInt(row.faction_count) || 0,
          character_count: parseInt(row.character_count) || 0,
          visionary_count: parseInt(row.visionary_count) || 0,
          visionary_percentage: row.character_count > 0 
            ? Math.round((row.visionary_count / row.character_count) * 100 * 100) / 100 
            : 0
        }
      }))
    } catch (error) {
      console.error('Erreur findAll prisons:', error.message)
      throw error
    }
  }

  static async count(filters = {}) {
    try {
      let sql = 'SELECT COUNT(*) as total FROM prisons WHERE 1=1'
      const params = []
      
      if (filters.status) {
        sql += ' AND development_status = $' + (params.length + 1)
        params.push(filters.status)
      }
      
      if (filters.priority) {
        sql += ' AND priority_level = $' + (params.length + 1)
        params.push(filters.priority)
      }
      
      if (filters.search) {
        sql += ` AND (
          name ILIKE $${params.length + 1} 
          OR codename ILIKE $${params.length + 1}
          OR core_law ILIKE $${params.length + 1}
        )`
        params.push(`%${filters.search}%`)
      }
      
      const result = await query(sql, params)
      return parseInt(result.rows[0].total)
    } catch (error) {
      console.error('Erreur count prisons:', error)
      return 0
    }
  }

  static async findById(id) {
    try {
      const sql = `
        SELECT 
          p.*,
          COUNT(DISTINCT pf.faction_id) as faction_count,
          COUNT(DISTINCT c.id) as character_count,
          COUNT(DISTINCT CASE WHEN c.is_visionary = true THEN c.id END) as visionary_count
        FROM prisons p
        LEFT JOIN prison_factions pf ON p.id = pf.prison_id
        LEFT JOIN characters c ON p.id = c.current_prison_id
        WHERE p.id = $1
        GROUP BY p.id
      `
      
      const result = await query(sql, [id])
      
      if (result.rows.length === 0) return null
      
      const row = result.rows[0]
      return {
        ...row,
        stats: {
          faction_count: parseInt(row.faction_count) || 0,
          character_count: parseInt(row.character_count) || 0,
          visionary_count: parseInt(row.visionary_count) || 0,
          visionary_percentage: row.character_count > 0 
            ? Math.round((row.visionary_count / row.character_count) * 100 * 100) / 100 
            : 0
        }
      }
    } catch (error) {
      console.error('Erreur findById prison:', error)
      throw error
    }
  }

  static async findByCodename(codename) {
    try {
      const sql = `
        SELECT 
          p.*,
          COUNT(DISTINCT pf.faction_id) as faction_count,
          COUNT(DISTINCT c.id) as character_count,
          COUNT(DISTINCT CASE WHEN c.is_visionary = true THEN c.id END) as visionary_count
        FROM prisons p
        LEFT JOIN prison_factions pf ON p.id = pf.prison_id
        LEFT JOIN characters c ON p.id = c.current_prison_id
        WHERE p.codename = $1
        GROUP BY p.id
      `
      
      const result = await query(sql, [codename])
      
      if (result.rows.length === 0) return null
      
      const row = result.rows[0]
      return {
        ...row,
        stats: {
          faction_count: parseInt(row.faction_count) || 0,
          character_count: parseInt(row.character_count) || 0,
          visionary_count: parseInt(row.visionary_count) || 0,
          visionary_percentage: row.character_count > 0 
            ? Math.round((row.visionary_count / row.character_count) * 100 * 100) / 100 
            : 0
        }
      }
    } catch (error) {
      console.error('Erreur findByCodename prison:', error)
      throw error
    }
  }

  static async fullTextSearch(searchQuery, limit = 10) {
    try {
      const sql = `
        SELECT 
          p.*,
          COUNT(DISTINCT pf.faction_id) as faction_count,
          COUNT(DISTINCT c.id) as character_count,
          COUNT(DISTINCT CASE WHEN c.is_visionary = true THEN c.id END) as visionary_count
        FROM prisons p
        LEFT JOIN prison_factions pf ON p.id = pf.prison_id
        LEFT JOIN characters c ON p.id = c.current_prison_id
        WHERE (
          p.name ILIKE $1 
          OR p.codename ILIKE $1
          OR p.core_law ILIKE $1
          OR p.geography ILIKE $1
        )
        GROUP BY p.id
        ORDER BY p.priority_level ASC, p.name ASC
        LIMIT $2
      `;

      const searchTerm = `%${searchQuery}%`;
      const result = await query(sql, [searchTerm, limit]);
      
      return result.rows.map(row => ({
        ...row,
        stats: {
          faction_count: parseInt(row.faction_count) || 0,
          character_count: parseInt(row.character_count) || 0,
          visionary_count: parseInt(row.visionary_count) || 0,
          visionary_percentage: row.character_count > 0 
            ? Math.round((row.visionary_count / row.character_count) * 100 * 100) / 100 
            : 0
        }
      }));
    } catch (error) {
      console.error('Erreur fullTextSearch prison:', error);
      return [];
    }
  }

  static async fullTextSearch(searchQuery, limit = 10) {
    try {
      const sql = `
        SELECT p.* FROM prisons p
        WHERE LOWER(p.name) LIKE LOWER($1) OR LOWER(p.codename) LIKE LOWER($1)
        ORDER BY p.name ASC
        LIMIT $2
      `
      
      const searchPattern = `%${searchQuery}%`
      const result = await query(sql, [searchPattern, limit])
      return result.rows
    } catch (error) {
      console.error('Erreur fullTextSearch prisons:', error)
      return []
    }
  }
}
