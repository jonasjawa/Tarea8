import { createPost, getAllPosts, getPostById } from '../models/entradas.model.js';

export async function listado(_req, res, next) {
  try {
    const posts = await getAllPosts();
    res.json(posts);
  } 
  catch (e) 
  { 
    next(e); 
  }
}


export async function nuevopost(req, res, next) {
  try 
  {
    const { title, description, category, Autor_id } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: 'title and description are required' });
    }
    const created = await createPost({ title, description, category, Autor_id });
    res.status(201).json(created);
  } 
  catch (e) 
  { 
    next(e); 
  }
}

export async function verpost(req, res, next) {
  try 
  {
    const post = await getPostById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } 
  catch (e) 
  { 
    next(e); 
  }
}
