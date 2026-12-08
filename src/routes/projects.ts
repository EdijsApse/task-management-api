import express from 'express';

import {
  CreateProjectSchema,
  ProjectParamSchema,
  ProjectUpdateSchema,
} from '../validation-schemas/project';
import { validate } from '../middleware/validate';
import {
  CreateProject,
  GetProjects,
  GetProjectDetails,
  UpdateProject,
  DeleteProject,
} from '../controllers/projects';

const router = express.Router();

router.get('/', GetProjects);
router.post('/', validate(CreateProjectSchema), CreateProject);

router.get('/:id', validate(ProjectParamSchema), GetProjectDetails);
router.put('/:id', validate(ProjectUpdateSchema), UpdateProject);
router.delete('/:id', validate(ProjectParamSchema), DeleteProject);

export default router;
