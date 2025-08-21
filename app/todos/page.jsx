"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchTodos } from "../../lib/fetchTodos";
import { useDeleteTodoActions } from "@/lib/hooks/useDeleteTodoActions";
import { TodoActionsProvider } from "@/lib/context/TodoActionsContext";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import TodoList from "../todos/TodoList";

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [deleteAllMode, setDeleteAllMode] = useState(false);

  console.log("🔍 Modal open state is", openModal);

  // Refresh todos from the DB
  const refreshTodos = async () => {
    try {
      const data = await fetchTodos();
      setTodos(data);
    } catch (error) {
      console.error("Failed to fetch todos", error);
    }
  };

  const { deleteTodo, deleteAllTodos } = useDeleteTodoActions(refreshTodos);

  useEffect(() => {
    refreshTodos();
  }, []);

  const handleOpenDelete = (id) => {
    console.log("🧠 handleOpenDelete called with:", id);
    setSelectedId(id);
    setDeleteAllMode(false);
    setOpenModal(true);
    console.log("Setting modal open to true");
  };

  const handleOpenDeleteAll = () => {
    setDeleteAllMode(true);
    setOpenModal(true);
  };

  const contextValue = useMemo(
    () => ({
      handleOpenDelete,
      handleOpenDeleteAll,
    }),
    [handleOpenDelete, handleOpenDeleteAll]
  );

  console.log("Modal Open:", openModal, "Selected ID:", selectedId);

  return (
    <TodoActionsProvider value={contextValue}>
      <div className="max-w-4xl mx-auto py-10 px-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">All Todos</h1>
          {todos.length > 0 && (
            <button
              onClick={handleOpenDeleteAll}
              className="text-red-500 underline text-sm"
            >
              Delete All
            </button>
          )}
        </div>

        <TodoList todos={todos} />

        <ConfirmDeleteModal
          open={openModal}
          setOpen={setOpenModal}
          title={
            deleteAllMode
              ? "Are you sure you want to delete all todos?"
              : "Delete this todo?"
          }
          onConfirm={async () => {
            if (deleteAllMode) {
              await deleteAllTodos();
            } else {
              await deleteTodo(selectedId);
            }
            setOpenModal(false); // Close the modal after delete
          }}
        />
      </div>
    </TodoActionsProvider>
  );
};

export default Todos;
