import { Router } from 'express';
import * as projectsController from '../controllers/projects.controller';

const router = Router();

router.get('/', projectsController.getAllProjects);
router.get('/:id', projectsController.getProjectById);
router.post('/', projectsController.createProject);
router.patch('/:id', projectsController.updateProject);
router.delete('/:id', projectsController.deleteProject);

export default router;
