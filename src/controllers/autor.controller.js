import { createAutor, getAllAutores, getAutorById } from '../models/autor.model.js';
import { getPostsByAutorId } from '../models/entradas.model.js';

export async function listaautores(_req, res, next) {
  try {
    const Autores = await getAllAutores();
    res.json(Autores);
  } 
  catch (e) 
  { 
    next(e); 
  }
}

export async function verautor(req, res, next) {
  try 
  {
    const Autor = await getAutorById(req.params.id);
    if (!Autor) return res.status(404).json({ message: 'Autor not found' });
    res.json(Autor);
  } 
  catch (e) 
  { 
    next(e); 
  }
}

export async function nuevoautor(req, res, next) {
  try 
  {
    const { name, email, image } = req.body;
    if (!name || !email) return res.status(400).json({ message: 'name and email are required' });
    const created = await createAutor({ name, email, image });
    res.status(201).json(created);
  } 
  catch (e) 
  {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'email already exists' });
    next(e);
  }
}

export async function listaporautor(req, res, next) {
  try 
  {
    const AutorId = req.params.id;
    const Autor = await getAutorById(AutorId);
    if (!Autor) return res.status(404).json({ message: 'Autor not found' });
    const posts = await getPostsByAutorId(AutorId);
    res.json({ Autor, posts });
  } 
  catch (e) 
  { 
    next(e); 
  }
}
