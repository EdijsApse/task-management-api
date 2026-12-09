import express from 'express';

import {
  CreateProjectSchema,
  ProjectParamSchema,
  ProjectUpdateSchema,
  CreateProjectTaskSchema,
} from '../validation-schemas/project';
import { validate } from '../middleware/validate';
import { ProjectController } from '../controllers/projects';

const router = express.Router();

router.get('/', ProjectController.GetProjects);
router.post('/', validate(CreateProjectSchema), ProjectController.CreateProject);

router.get('/:id', validate(ProjectParamSchema), ProjectController.GetProjectDetails);
router.put('/:id', validate(ProjectUpdateSchema), ProjectController.UpdateProject);
router.delete('/:id', validate(ProjectParamSchema), ProjectController.DeleteProject);

router.get('/:id/tasks', validate(ProjectParamSchema), ProjectController.GetTasks);
router.post('/:id/tasks', validate(CreateProjectTaskSchema), ProjectController.CreateTask);

export default router;
