"use client";

import { EllipsisVertical } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import TodoMenuBar from "./TodoMenuBar";
import { formatDate } from "../../utils/formatDate";

const TodoCard = ({ todo, index }) => {
  const [isComplete, setIsComplete] = useState(todo.completed || false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef();

  const toggleComplete = () => {
    setIsComplete((prev) => !prev);
  };

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={`flex justify-between items-start w-full px-6 py-6 shadow-2xl bg-brand-700 rounded-2xl border border-brand-800 text-left transition-all ${
        isComplete ? "line-through border-l-8 border-grey-200" : ""
      }`}
    >
      {/* Todo Info */}
      <div className="flex-1 space-y-2">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-medium">{todo.title}</h3>
          <span className="text-sm text-brand-300">
            {formatDate(todo.createdAt)}
          </span>
        </div>
        <p className="text-base font-light">{todo.description}</p>

        <div className=" flex items-center gap-4">
          {todo.categories?.map((category) => (
            <div
              className=" flex items-center  gap-1 px-4 py-1.5 rounded-full"
              key={category._id}
              style={{ backgroundColor: category.color }}
            >
              <span className=" text-xl">{category.icon}</span>
              <h4 className=" text-sm">{category.name}</h4>
            </div>
          ))}
        </div>
      </div>

      {/* Menu Icon and Dropdown */}
      <div
        className="relative ml-4 size-10 rounded-full hover:bg-brand-600/70 flex justify-center items-center"
        ref={menuRef}
      >
        <EllipsisVertical
          className="cursor-pointer text-white size-5"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        />

        {isMenuOpen && (
          <TodoMenuBar
            taskComplete={isComplete}
            setTaskComplete={setIsComplete}
            todoId={todo._id}
            closeMenubar={() => setIsMenuOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

export default TodoCard;
