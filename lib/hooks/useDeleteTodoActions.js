"use client";

import { toast } from "sonner";

export const useDeleteTodoActions = (refresh) => {
  const deleteTodo = async (id) => {
    try {
      const res = await fetch(`/api/todo/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete todo");
      toast.success("Todo deleted successfully");
      refresh();
    } catch (err) {
      console.error(err);
      toast.error("Error deleting todo");
    }
  };

  const deleteAllTodos = async () => {
    try {
      const res = await fetch(`/api/todo/purge`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete all todos");
      toast.success("All todos deleted");
      refresh();
    } catch (err) {
      console.error(err);
      toast.error("Error deleting all todos");
    }
  };

  return { deleteTodo, deleteAllTodos };
};
