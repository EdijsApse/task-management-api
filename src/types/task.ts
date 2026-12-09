import TaskStatus from './taskStatus';

interface Task {
  id: number;
  title: string;
  description: string;
  created_at: number;
  status: TaskStatus;
  assigned_to: number;
  created_by: number;
  project_id: number;
}

export default Task;
