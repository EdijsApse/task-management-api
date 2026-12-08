import { Request } from 'express';
import { ResponseWithValidatedFields } from '../types/response';
import {
  CreateTaskInputs,
  GetTaskDetailsInputs,
  GetTasksInputs,
  UpdateTaskDetailsInputs,
} from '../validation-schemas/task';
import Tasks from '../data/tasks';
import Projects from '../data/projects';
import Task from '../types/task';

export const GetTasks = (_: Request, res: ResponseWithValidatedFields<GetTasksInputs>) => {
  const { id } = res.locals.validated.params;
  const tasks = Tasks.filter((task) => task.project_id === id);

  return res.status(200).json({
    tasks,
  });
};

export const CreateTask = (_: Request, res: ResponseWithValidatedFields<CreateTaskInputs>) => {
  const { id } = res.locals.validated.params;
  const { assigned_to, title, description } = res.locals.validated.body;
  const projectExists = Projects.findIndex((project) => project.id === id) !== -1;

  if (!projectExists)
    return res.status(404).json({
      message: 'Invalid project id!',
    });

  const currentTimestamp = Date.now();

  const newTask: Task = {
    id: currentTimestamp,
    assigned_to: +assigned_to,
    created_at: currentTimestamp,
    created_by: 1,
    description: description ?? '',
    project_id: id,
    status: 1,
    title,
  };

  Tasks.push(newTask);

  return res.status(200).json({
    message: 'Task created!',
  });
};

export const GetTaskDetails = (
  _: Request,
  res: ResponseWithValidatedFields<GetTaskDetailsInputs>,
) => {
  const { id, taskId } = res.locals.validated.params;
  const task = Tasks.find((task) => task.id === +taskId && task.project_id === id);

  if (!task)
    return res.status(404).json({
      message: 'Task not found !',
    });

  return res.status(200).json(task);
};

export const UpdateTask = (
  _: Request,
  res: ResponseWithValidatedFields<UpdateTaskDetailsInputs>,
) => {
  const { id, taskId } = res.locals.validated.params;
  const { assigned_to, status } = res.locals.validated.body;

  const task = Tasks.find((task) => task.id === +taskId && task.project_id === id);

  if (!task)
    return res.status(404).json({
      message: 'Task not found !',
    });

  if (assigned_to) {
    task.assigned_to = assigned_to;
  }

  if (status !== undefined) {
    task.status = +status;
  }

  return res.status(200).json({
    message: 'Task updated!',
  });
};

export const DeleteTask = (_: Request, res: ResponseWithValidatedFields<GetTaskDetailsInputs>) => {
  const { id, taskId } = res.locals.validated.params;
  const taskIndex = Tasks.findIndex((task) => task.id === +taskId && task.project_id === id);

  if (taskIndex === -1)
    return res.status(404).json({
      message: 'Task not found !',
    });

  Tasks.splice(taskIndex, 1);

  return res.status(200).json({
    message: 'Task deleted!',
  });
};
