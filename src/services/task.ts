import ResourceNotFound from '../errors/ResourceNotFound';
import { TaskRepository } from '../repositories/task';
import Task from '../types/task';
import TaskStatus from '../types/taskStatus';

export const TaskService = {
  async GetTask(id: number): Promise<Task> {
    const task = await TaskRepository.GetTask(id);

    if (!task) throw new ResourceNotFound('Task not found!');

    return task;
  },
  async UpdateTask(taskId: number, assignedTo: number, status: TaskStatus): Promise<Task> {
    const updatedTask = await TaskRepository.UpdateTask(taskId, assignedTo, status);

    if (!updatedTask) throw new ResourceNotFound('Task not found!');

    return updatedTask;
  },
  async DeleteTask(taskId: number) {
    const deletedTask = await TaskRepository.DeleteTask(taskId);

    if (!deletedTask) throw new ResourceNotFound('Task not found!');
  },
};
