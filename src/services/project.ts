import Project from '../types/project';
import { ProjectRepository } from '../repositories/project';
import ResourceNotFound from '../errors/ResourceNotFound';

export const ProjectService = {
  async GetProjects(): Promise<Project[]> {
    return await ProjectRepository.GetProjects();
  },
  async GetProject(id: number): Promise<Project> {
    const project = await ProjectRepository.GetProject(id);

    if (!project) throw new ResourceNotFound('Project not found!');

    return project;
  },
  async CreateProject(name: string, ownerId: number): Promise<Project> {
    const currentTimestamp = Date.now();
    const project: Project = {
      id: currentTimestamp,
      name,
      created_at: currentTimestamp,
      updated_at: currentTimestamp,
      owner_id: ownerId,
    };

    return await ProjectRepository.CreateProject(project);
  },
  async DeleteProject(id: number): Promise<Project> {
    const deletedProject = await ProjectRepository.DeleteProject(id);

    if (!deletedProject) throw new ResourceNotFound('Project not found!');

    return deletedProject;
  },
  async UpdateProject(id: number, name: string): Promise<Project> {
    const updatedProject = await ProjectRepository.UpdateProject(id, name);

    if (!updatedProject) throw new ResourceNotFound('Project not found!');

    return updatedProject;
  },
};
