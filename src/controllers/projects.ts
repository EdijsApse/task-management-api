import { Request, Response } from 'express';
import {
  CreateProjectInputs,
  GetProjectInputs,
  UpdateProjectInputs,
} from '../validation-schemas/project';
import Project from '../types/project';
import Projects from '../data/projects';
import { ResponseWithValidatedFields } from '../types/response';

export const CreateProject = (
  _: Request,
  res: ResponseWithValidatedFields<CreateProjectInputs>,
) => {
  const { name } = res.locals.validated.body;
  const currentTimestamp = Date.now();
  const project: Project = {
    id: currentTimestamp,
    name,
    created_at: currentTimestamp,
    updated_at: currentTimestamp,
    owner_id: 1,
  };

  Projects.push(project);

  return res.status(200).json({
    message: 'Project created !',
  });
};

export const GetProjects = (_: Request, res: Response) => {
  return res.status(200).json({
    projects: Projects,
  });
};

export const GetProjectDetails = (
  _: Request,
  res: ResponseWithValidatedFields<GetProjectInputs>,
) => {
  const { id } = res.locals.validated.params;

  const project = Projects.find((project) => project.id === id);

  if (!project)
    return res.status(404).json({
      message: 'Project not found !',
    });

  return res.status(200).json(project);
};

export const UpdateProject = (
  _: Request,
  res: ResponseWithValidatedFields<UpdateProjectInputs>,
) => {
  const { id } = res.locals.validated.params;
  const { name } = res.locals.validated.body;

  const project = Projects.find((project) => project.id === id);

  if (!project)
    return res.status(404).json({
      message: 'Project not found !',
    });

  project.name = name;
  project.updated_at = Date.now();

  return res.status(200).json({
    message: 'Project updated!',
  });
};

export const DeleteProject = (_: Request, res: ResponseWithValidatedFields<GetProjectInputs>) => {
  const { id } = res.locals.validated.params;
  const projectIndex = Projects.findIndex((project) => project.id === id);

  if (projectIndex === -1)
    return res.status(404).json({
      message: 'Project not found !',
    });

  Projects.splice(projectIndex, 1);

  return res.status(200).json({
    message: 'Project deleted!',
  });
};
