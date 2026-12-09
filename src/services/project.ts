import Project from '../types/project';
import { ProjectRepository } from '../repositories/project';
import ResourceNotFound from '../errors/ResourceNotFound';
import { TaskRepository } from '../repositories/task';
import Task from '../types/task';

export const ProjectService = {
  async ProjectExists(id: number): Promise<boolean> {
    return ProjectRepository.ProjectExists(id);
  },
  async GetProjects(): Promise<Project[]> {
    return ProjectRepository.GetProjects();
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

    return ProjectRepository.CreateProject(project);
  },
  async DeleteProject(id: number): Promise<void> {
    const deletedProject = await ProjectRepository.DeleteProject(id);

    if (!deletedProject) throw new ResourceNotFound('Project not found!');
  },
  async UpdateProject(id: number, name: string): Promise<Project> {
    const updatedProject = await ProjectRepository.UpdateProject(id, name);

    if (!updatedProject) throw new ResourceNotFound('Project not found!');

    return updatedProject;
  },
  async GetTasks(projectId: number): Promise<Task[]> {
    return TaskRepository.GetTasks(projectId);
  },
  async CreateTask(
    projectId: number,
    assignedTo: number,
    title: string,
    description?: string,
  ): Promise<Task> {
    const projectExists = await ProjectService.ProjectExists(projectId);

    if (!projectExists) throw new ResourceNotFound('Project doesnt exists');

    const currentTimestamp = Date.now();

    const task: Task = {
      id: currentTimestamp,
      assigned_to: assignedTo,
      created_at: currentTimestamp,
      created_by: 1,
      description: description ?? '',
      project_id: projectId,
      status: 'new',
      title,
    };

    return TaskRepository.CreateTask(task);
  },
};
