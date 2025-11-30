import { Router } from 'express';
import { listaautores,verautor,nuevoautor,listaporautor } from '../controllers/autor.controller.js';

const router = Router();

router.get('/', listaautores);
router.get('/:id', verautor);
router.post('/', nuevoautor);

router.get('/:id/posts', listaporautor);

export default router;
