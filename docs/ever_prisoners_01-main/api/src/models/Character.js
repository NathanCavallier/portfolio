import { query } from '../database/connection.js';

export class CharacterModel {
  static async findAll(filters = {}) {
    try {
      const { prisonId, isVisionary, factionId, limit, offset } = filters;
      
      let sql = `
        SELECT 
          c.*,
          p.name as prison_name,
          f.name as faction_name
        FROM characters c
        LEFT JOIN prisons p ON c.current_prison_id = p.id
        LEFT JOIN factions f ON c.faction_id = f.id
        WHERE 1=1
      `;

      const params = [];

      if (prisonId) {
        sql += ' AND c.current_prison_id = $' + (params.length + 1);
        params.push(prisonId);
      }

      if (isVisionary !== undefined) {
        sql += ' AND c.is_visionary = $' + (params.length + 1);
        params.push(isVisionary);
      }

      if (factionId) {
        sql += ' AND c.faction_id = $' + (params.length + 1);
        params.push(factionId);
      }

      sql += ' ORDER BY c.name ASC';

      if (limit) {
        sql += ' LIMIT $' + (params.length + 1);
        params.push(limit);
        
        if (offset) {
          sql += ' OFFSET $' + (params.length + 1);
          params.push(offset);
        }
      }

      const result = await query(sql, params);
      return result.rows;
    } catch (error) {
      console.error('Erreur lors de la récupération des personnages:', error);
      throw error;
    }
  }

  static async findById(id) {
    try {
      const sql = `
        SELECT 
          c.*,
          p.name as prison_name,
          f.name as faction_name
        FROM characters c
        LEFT JOIN prisons p ON c.current_prison_id = p.id
        LEFT JOIN factions f ON c.faction_id = f.id
        WHERE c.id = $1
      `;

      const result = await query(sql, [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Erreur lors de la récupération du personnage:', error);
      throw error;
    }
  }

  static async findByPrison(prisonId) {
    try {
      const sql = `
        SELECT 
          c.*,
          f.name as faction_name
        FROM characters c
        LEFT JOIN factions f ON c.faction_id = f.id
        WHERE c.current_prison_id = $1
        ORDER BY c.is_visionary DESC, c.name ASC
      `;

      const result = await query(sql, [prisonId]);
      return result.rows;
    } catch (error) {
      console.error('Erreur findByPrison characters:', error);
      return [];
    }
  }

  static async findByFaction(factionId) {
    try {
      const sql = `
        SELECT 
          c.*,
          p.name as prison_name
        FROM characters c
        LEFT JOIN prisons p ON c.current_prison_id = p.id
        WHERE c.faction_id = $1
        ORDER BY c.is_visionary DESC, c.name ASC
      `;

      const result = await query(sql, [factionId]);
      return result.rows;
    } catch (error) {
      console.error('Erreur findByFaction characters:', error);
      return [];
    }
  }

  static async findVisionaries(filters = {}) {
    try {
      const { prisonId } = filters;
      
      let sql = `
        SELECT 
          c.*,
          p.name as prison_name,
          f.name as faction_name
        FROM characters c
        LEFT JOIN prisons p ON c.current_prison_id = p.id
        LEFT JOIN factions f ON c.faction_id = f.id
        WHERE c.is_visionary = true
      `;

      const params = [];

      if (prisonId) {
        sql += ' AND c.current_prison_id = $' + (params.length + 1);
        params.push(prisonId);
      }

      sql += ' ORDER BY c.name ASC';

      const result = await query(sql, params);
      return result.rows;
    } catch (error) {
      console.error('Erreur findVisionaries characters:', error);
      return [];
    }
  }

  static async searchBySkills(keywords) {
    try {
      // Pour l'instant, retourner un tableau vide
      // TODO: Implémenter la recherche full-text
      console.log('Recherche par compétences:', keywords);
      return [];
    } catch (error) {
      console.error('Erreur searchBySkills characters:', error);
      return [];
    }
  }
}
