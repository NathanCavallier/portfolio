import { query } from '../database/connection.js';

export class ArtifactModel {
  static async findAll(filters = {}) {
    try {
      const { type, prisonId, isCentral } = filters;
      
      let sql = `
        SELECT 
          a.*,
          p.name as prison_name,
          COUNT(DISTINCT ca.character_id) as known_by_count
        FROM artifacts a
        LEFT JOIN prisons p ON a.prison_id = p.id
        LEFT JOIN character_artifacts ca ON a.id = ca.artifact_id
        WHERE 1=1
      `;

      const params = [];

      if (type) {
        sql += ' AND a.type = $' + (params.length + 1);
        params.push(type);
      }

      if (prisonId) {
        sql += ' AND a.prison_id = $' + (params.length + 1);
        params.push(prisonId);
      }

      if (isCentral !== undefined) {
        sql += ' AND a.is_central = $' + (params.length + 1);
        params.push(isCentral);
      }

      sql += `
        GROUP BY a.id, a.name, a.type, a.prison_id, a.is_central, p.name
        ORDER BY a.is_central DESC, a.name ASC
      `;

      const result = await query(sql, params);
      return result.rows;
    } catch (error) {
      console.error('Erreur lors de la récupération des artefacts:', error);
      throw error;
    }
  }

  static async findById(id) {
    try {
      const sql = `
        SELECT 
          a.*,
          p.name as prison_name,
          COUNT(DISTINCT ca.character_id) as known_by_count
        FROM artifacts a
        LEFT JOIN prisons p ON a.prison_id = p.id
        LEFT JOIN character_artifacts ca ON a.id = ca.artifact_id
        WHERE a.id = $1
        GROUP BY a.id, a.name, a.type, a.prison_id, a.is_central, p.name
      `;

      const result = await query(sql, [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Erreur lors de la récupération de l\'artefact:', error);
      throw error;
    }
  }

  static async findByPrison(prisonId) {
    try {
      const sql = `
        SELECT 
          a.*,
          COUNT(DISTINCT ca.character_id) as known_by_count
        FROM artifacts a
        LEFT JOIN character_artifacts ca ON a.id = ca.artifact_id
        WHERE a.prison_id = $1
        GROUP BY a.id, a.name, a.type, a.prison_id, a.is_central
        ORDER BY a.is_central DESC, a.name ASC
      `;

      const result = await query(sql, [prisonId]);
      return result.rows;
    } catch (error) {
      console.error('Erreur findByPrison artifacts:', error);
      return [];
    }
  }

  static async findByType(type) {
    try {
      const sql = `
        SELECT 
          a.*,
          p.name as prison_name,
          COUNT(DISTINCT ca.character_id) as known_by_count
        FROM artifacts a
        LEFT JOIN prisons p ON a.prison_id = p.id
        LEFT JOIN character_artifacts ca ON a.id = ca.artifact_id
        WHERE a.type = $1
        GROUP BY a.id, a.name, a.type, a.prison_id, a.is_central, p.name
        ORDER BY a.is_central DESC, a.name ASC
      `;

      const result = await query(sql, [type]);
      return result.rows;
    } catch (error) {
      console.error('Erreur findByType artifacts:', error);
      return [];
    }
  }

  static async findCentral() {
    try {
      const sql = `
        SELECT 
          a.*,
          p.name as prison_name,
          COUNT(DISTINCT ca.character_id) as known_by_count
        FROM artifacts a
        LEFT JOIN prisons p ON a.prison_id = p.id
        LEFT JOIN character_artifacts ca ON a.id = ca.artifact_id
        WHERE a.is_central = true
        GROUP BY a.id, a.name, a.type, a.prison_id, a.is_central, p.name
        ORDER BY p.name ASC, a.name ASC
      `;

      const result = await query(sql);
      return result.rows;
    } catch (error) {
      console.error('Erreur findCentral artifacts:', error);
      return [];
    }
  }

  static async searchByPowers(keywords) {
    try {
      // Pour l'instant, retourner un tableau vide
      // TODO: Implémenter la recherche full-text dans les pouvoirs
      console.log('Recherche par pouvoirs:', keywords);
      return [];
    } catch (error) {
      console.error('Erreur searchByPowers artifacts:', error);
      return [];
    }
  }
}
