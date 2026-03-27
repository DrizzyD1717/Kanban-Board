export type TaskId = string;
export type ColumnId = "todo" | "doing" | "done";

export interface Task {
  id: TaskId;
  content: string;
}

export interface Column {
  id: ColumnId;
  title: string;
  tasks: Task[];
}
