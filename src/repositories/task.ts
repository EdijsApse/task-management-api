import Tasks from '../data/tasks';
import Task from '../types/task';
import TaskStatus from '../types/taskStatus';

const MockedQuery = <T>(result: T): Promise<T> => {
  return new Promise((res) => {
    setTimeout(() => {
      res(result);
    }, 100);
  });
};

export const TaskRepository = {
  async GetTasks(projectId: number): Promise<Task[]> {
    const tasks = Tasks.filter((t) => t.project_id === projectId);
    return MockedQuery(tasks);
  },
  async CreateTask(task: Task): Promise<Task> {
    Tasks.push(task);

    return MockedQuery(task);
  },
  async GetTask(id: number): Promise<Task | null> {
    const task = Tasks.find((t) => t.id === id);

    return await MockedQuery(task ?? null);
  },
  async UpdateTask(id: number, assigned_to: number, status: TaskStatus): Promise<Task | null> {
    const taskIndex = Tasks.findIndex((t) => t.id === id);

    if (taskIndex === -1) return MockedQuery(null);

    if (assigned_to) {
      Tasks[taskIndex].assigned_to = assigned_to;
    }

    if (status) {
      Tasks[taskIndex].status = status;
    }

    return MockedQuery(Tasks[taskIndex]);
  },
  async DeleteTask(id: number): Promise<Task | null> {
    const taskIndex = Tasks.findIndex((t) => t.id === id);

    if (taskIndex === -1) return MockedQuery(null);

    return MockedQuery(Tasks.splice(taskIndex, 1)[0]);
  },
};
