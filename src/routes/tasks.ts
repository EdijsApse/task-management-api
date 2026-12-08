import express from 'express';
import {
  CreateTaskSchema,
  GetTaskDetailsParamSchema,
  GetTasksParamSchema,
  UpdateTaskSchema,
} from '../validation-schemas/task';
import { CreateTask, DeleteTask, GetTaskDetails, GetTasks, UpdateTask } from '../controllers/tasks';
import { validate } from '../middleware/validate';

const router = express.Router();

router.get('/:id', validate(GetTasksParamSchema), GetTasks);
router.post('/:id', validate(CreateTaskSchema), CreateTask);

router.get('/:id/:taskId', validate(GetTaskDetailsParamSchema), GetTaskDetails);
router.put('/:id/:taskId', validate(UpdateTaskSchema), UpdateTask);
router.delete('/:id/:taskId', validate(GetTaskDetailsParamSchema), DeleteTask);

export default router;
