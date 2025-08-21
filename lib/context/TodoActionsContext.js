"use client";

import { useContext, createContext } from "react";

const TodoActionsContext = createContext();

export const TodoActionsProvider = ({ children, value }) => {
  return (
    <TodoActionsContext.Provider value={value}>
      {children}
    </TodoActionsContext.Provider>
  );
};

export const useTodoActionsContext = () => {
  const context = useContext(TodoActionsContext);
  if (!context) {
    throw new Error(
      "useTodoActionsContext must be used within a TodoActionsProvider"
    );
  }
  return context;
};
