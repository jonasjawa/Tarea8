import { pool } from '../db.js';

const postSelectJoin =
  `SELECT p.*, a.id   AS autor_id, a.name AS autor_nombre, a.email AS autor_email, a.imagen AS autor_imagen FROM entradas p LEFT JOIN autores a ON a.id = p.autor_id`;

export async function createPost({ title, description, category, autor_id }) 
{
  const [result] = await pool.query(
    `INSERT INTO entradas (titulo, descripcion, categorias, autor_id) VALUES (?, ?, ?, ?)`, [title, description, category || null, autor_id || null]
  );
  return await getPostById(result.insertId);
}


export async function getAllPosts() 
{
  const [rows] = await pool.query(`${postSelectJoin} ORDER BY p.id DESC`);
  return rows.map(mapEntradaconAutor);
}


export async function getPostsByAutorId(autorId) 
{
  const [rows] = await pool.query(`${postSelectJoin} WHERE p.autor_id = ? ORDER BY p.id DESC`, [autorId]);
  return rows.map(mapEntradaconAutor);
}

export async function getPostById(id) 
{
  const [rows] = await pool.query(`${postSelectJoin} WHERE p.id = ?`, [id]);
  return rows[0] ? mapEntradaconAutor(rows[0]) : null;
}



function mapEntradaconAutor(row) {
  const { autor_id, autor_nombre, autor_email, autor_image, ...post } = row;
  return {
    ...post,
    autor: autor_id ? 
    {
      id: autor_id,
      name: autor_nombre,
      email: autor_email,
      image: autor_imagen
    } : null
  };
}
