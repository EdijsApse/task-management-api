import Projects from '../data/projects';
import Project from '../types/project';

const MockedQuery = <T>(result: T): Promise<T> => {
  return new Promise((res) => {
    setTimeout(() => {
      res(result);
    }, 100);
  });
};

export const ProjectRepository = {
  async ProjectExists(id: number): Promise<boolean> {
    const projectExists = Projects.findIndex((p) => p.id === id) !== -1;
    return MockedQuery(projectExists);
  },
  async GetProjects(): Promise<Project[]> {
    return MockedQuery(Projects);
  },
  async GetProject(id: number): Promise<Project | null> {
    const item = Projects.find((project) => project.id === id);

    return MockedQuery(item ?? null);
  },
  async CreateProject(project: Project): Promise<Project> {
    Projects.push(project);

    return MockedQuery(project);
  },
  async DeleteProject(id: number): Promise<Project | null> {
    const projectIndex = Projects.findIndex((project) => project.id === id);

    if (projectIndex === -1) return MockedQuery(null);

    return MockedQuery(Projects.splice(projectIndex, 1)[0]);
  },
  async UpdateProject(id: number, name: string): Promise<Project | null> {
    const projectIndex = Projects.findIndex((project) => project.id === id);

    if (projectIndex === -1) return MockedQuery(null);

    Projects[projectIndex].name = name;
    Projects[projectIndex].updated_at = Date.now();

    return MockedQuery(Projects[projectIndex]);
  },
};
