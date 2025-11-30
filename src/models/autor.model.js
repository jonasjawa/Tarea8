import { pool } from '../db.js';





export async function getAllAutores() {
  const [rows] = await pool.query('SELECT * FROM autores ORDER BY id DESC');
  return rows;
}

export async function getAutorById(id) {
  const [rows] = await pool.query('SELECT * FROM autores WHERE id = ?', [id]);
  return rows[0] || null;
}


export async function createAutor({ name, email, image }) {
  const [result] = await pool.query(
    'INSERT INTO autores (nombre, email, imagen) VALUES (?, ?, ?)', [name, email, image || null]
  );
  return { id: result.insertId, name, email, image: image || null };
}
