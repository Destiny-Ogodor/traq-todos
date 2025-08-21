"use client";

import { createContext, useContext, useState } from "react";

const TodoMenuContext = createContext();

export const TodoMenuProvider = ({ children }) => {
  const [openMenuIndex, setOpenMenuIndex] = useState(null);

  return (
    <TodoMenuContext.Provider value={{ openMenuIndex, setOpenMenuIndex }}>
      {children}
    </TodoMenuContext.Provider>
  );
};

export const useTodoMenuContext = () => useContext(TodoMenuContext);
