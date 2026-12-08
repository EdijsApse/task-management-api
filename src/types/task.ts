interface Task {
  id: number;
  title: string;
  description: string;
  created_at: number;
  status: number;
  assigned_to: number;
  created_by: number;
  project_id: number;
}

export default Task;
