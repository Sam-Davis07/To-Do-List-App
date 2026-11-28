export interface Task {
  id: number;
  name: string;
  status: "COMPLETE" | "INCOMPLETE";
  createdAt: string;
}