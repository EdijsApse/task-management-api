import { Request, Response } from 'express';
import {
  CreateProjectInputs,
  GetProjectInputs,
  UpdateProjectInputs,
  CreateProjectTaskInputs,
} from '../validation-schemas/project';
import { ResponseWithValidatedFields } from '../types/response';
import { ProjectService } from '../services/project';

export const ProjectController = {
  async CreateProject(_: Request, res: ResponseWithValidatedFields<CreateProjectInputs>) {
    const { name } = res.locals.validated.body;
    const createdProject = await ProjectService.CreateProject(name, 1);

    return res.status(201).json(createdProject);
  },
  async GetProjects(_: Request, res: Response) {
    const projects = await ProjectService.GetProjects();

    return res.status(200).json({
      projects,
    });
  },
  async GetProjectDetails(_: Request, res: ResponseWithValidatedFields<GetProjectInputs>) {
    const { id } = res.locals.validated.params;
    const project = await ProjectService.GetProject(id);

    return res.status(200).json(project);
  },
  async UpdateProject(_: Request, res: ResponseWithValidatedFields<UpdateProjectInputs>) {
    const { id } = res.locals.validated.params;
    const { name } = res.locals.validated.body;

    const updatedProject = await ProjectService.UpdateProject(id, name);

    return res.status(200).json(updatedProject);
  },
  async DeleteProject(_: Request, res: ResponseWithValidatedFields<GetProjectInputs>) {
    const { id } = res.locals.validated.params;
    await ProjectService.DeleteProject(id);

    return res.status(204).send();
  },
  async GetTasks(_: Request, res: ResponseWithValidatedFields<GetProjectInputs>) {
    const { id } = res.locals.validated.params;
    const tasks = await ProjectService.GetTasks(id);

    return res.status(200).json({
      tasks,
    });
  },
  async CreateTask(_: Request, res: ResponseWithValidatedFields<CreateProjectTaskInputs>) {
    const { id } = res.locals.validated.params;
    const { assigned_to, title, description } = res.locals.validated.body;

    const createdTask = await ProjectService.CreateTask(id, assigned_to, title, description);

    return res.status(201).json(createdTask);
  },
};
