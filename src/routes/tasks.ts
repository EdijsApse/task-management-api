import express from 'express';
import { GetTaskDetailsParamSchema, UpdateTaskSchema } from '../validation-schemas/task';
import { TaskController } from '../controllers/tasks';
import { validate } from '../middleware/validate';

const router = express.Router();

router.get('/:id/', validate(GetTaskDetailsParamSchema), TaskController.GetTask);
router.put('/:id/', validate(UpdateTaskSchema), TaskController.UpdateTask);
router.delete('/:id/', validate(GetTaskDetailsParamSchema), TaskController.DeleteTask);

export default router;
