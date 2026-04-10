import { query } from '../database/connection.js';

export class FactionModel {
  static async findAll(filters = {}) {
    try {
      const { category, isActive } = filters;
      
      let sql = `
        SELECT 
          f.*,
          COUNT(DISTINCT pf.prison_id) as active_prisons,
          COUNT(DISTINCT c.id) as member_count
        FROM factions f
        LEFT JOIN prison_factions pf ON f.id = pf.faction_id
        LEFT JOIN characters c ON f.id = c.faction_id
        WHERE 1=1
      `;

      const params = [];

      if (category) {
        sql += ' AND f.category = $' + (params.length + 1);
        params.push(category);
      }

      if (isActive !== undefined) {
        sql += ' AND f.is_active = $' + (params.length + 1);
        params.push(isActive);
      }

      sql += `
        GROUP BY f.id, f.name, f.category, f.is_active
        ORDER BY f.name ASC
      `;

      const result = await query(sql, params);
      return result.rows;
    } catch (error) {
      console.error('Erreur lors de la récupération des factions:', error);
      throw error;
    }
  }

  static async findById(id) {
    try {
      const sql = `
        SELECT 
          f.*,
          COUNT(DISTINCT pf.prison_id) as active_prisons,
          COUNT(DISTINCT c.id) as member_count
        FROM factions f
        LEFT JOIN prison_factions pf ON f.id = pf.faction_id
        LEFT JOIN characters c ON f.id = c.faction_id
        WHERE f.id = $1
        GROUP BY f.id, f.name, f.category, f.is_active
      `;

      const result = await query(sql, [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Erreur lors de la récupération de la faction:', error);
      throw error;
    }
  }

  static async findByPrison(prisonId) {
    try {
      const sql = `
        SELECT 
          f.*,
          pf.influence_level,
          pf.local_adaptations
        FROM factions f
        INNER JOIN prison_factions pf ON f.id = pf.faction_id
        WHERE pf.prison_id = $1
        ORDER BY pf.influence_level DESC, f.name ASC
      `;

      const result = await query(sql, [prisonId]);
      return result.rows;
    } catch (error) {
      console.error('Erreur findByPrison factions:', error);
      return [];
    }
  }

  static async findByCategory(category) {
    try {
      const sql = `
        SELECT 
          f.*,
          COUNT(DISTINCT pf.prison_id) as active_prisons,
          COUNT(DISTINCT c.id) as member_count
        FROM factions f
        LEFT JOIN prison_factions pf ON f.id = pf.faction_id
        LEFT JOIN characters c ON f.id = c.faction_id
        WHERE f.category = $1
        GROUP BY f.id, f.name, f.category, f.is_active
        ORDER BY f.name ASC
      `;

      const result = await query(sql, [category]);
      return result.rows;
    } catch (error) {
      console.error('Erreur findByCategory factions:', error);
      return [];
    }
  }
}
