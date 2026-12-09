import { Request } from 'express';
import { ResponseWithValidatedFields } from '../types/response';
import { GetTaskDetailsInputs, UpdateTaskDetailsInputs } from '../validation-schemas/task';
import { TaskService } from '../services/task';

export const TaskController = {
  async GetTask(_: Request, res: ResponseWithValidatedFields<GetTaskDetailsInputs>) {
    const { id } = res.locals.validated.params;
    const task = await TaskService.GetTask(id);

    return res.status(200).json(task);
  },

  async UpdateTask(_: Request, res: ResponseWithValidatedFields<UpdateTaskDetailsInputs>) {
    const { id } = res.locals.validated.params;
    const { assigned_to, status } = res.locals.validated.body;

    const updatedTask = await TaskService.UpdateTask(id, assigned_to, status);

    return res.status(200).json(updatedTask);
  },

  async DeleteTask(_: Request, res: ResponseWithValidatedFields<GetTaskDetailsInputs>) {
    const { id } = res.locals.validated.params;

    await TaskService.DeleteTask(id);

    return res.status(204).send();
  },
};
