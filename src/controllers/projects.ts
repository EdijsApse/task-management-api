import { Request, Response } from 'express';
import {
  CreateProjectInputs,
  GetProjectInputs,
  UpdateProjectInputs,
} from '../validation-schemas/project';
import { ResponseWithValidatedFields } from '../types/response';
import { ProjectService } from '../services/project';

export const CreateProject = async (
  _: Request,
  res: ResponseWithValidatedFields<CreateProjectInputs>,
) => {
  const { name } = res.locals.validated.body;
  const createdProject = await ProjectService.CreateProject(name, 1);

  return res.status(200).json(createdProject);
};

export const GetProjects = async (_: Request, res: Response) => {
  const projects = await ProjectService.GetProjects();

  return res.status(200).json({
    projects,
  });
};

export const GetProjectDetails = async (
  _: Request,
  res: ResponseWithValidatedFields<GetProjectInputs>,
) => {
  const { id } = res.locals.validated.params;
  const project = await ProjectService.GetProject(id);

  return res.status(200).json(project);
};

export const UpdateProject = async (
  _: Request,
  res: ResponseWithValidatedFields<UpdateProjectInputs>,
) => {
  const { id } = res.locals.validated.params;
  const { name } = res.locals.validated.body;

  const updatedProject = await ProjectService.UpdateProject(id, name);

  return res.status(200).json(updatedProject);
};

export const DeleteProject = async (
  _: Request,
  res: ResponseWithValidatedFields<GetProjectInputs>,
) => {
  const { id } = res.locals.validated.params;
  const deletedProject = await ProjectService.DeleteProject(id);

  return res.status(200).json(deletedProject);
};
