import { Router } from 'express';
import { listado,nuevopost,verpost  } from '../controllers/entrada.controller.js';

const router = Router();

router.get('/', listado);
router.post('/', nuevopost);
router.get('/:id', verpost);

export default router;
