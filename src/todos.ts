import { apiClient } from "./client";

export type Todo = {
  id: number;
  judul: string;
  selesai: boolean;
};

export async function buatTodo(judul: string): Promise<Todo> {
  const resp = await apiClient.post<Todo>("/todos", { id: 1, judul: judul, selesai: true });
  return resp.data;
}
