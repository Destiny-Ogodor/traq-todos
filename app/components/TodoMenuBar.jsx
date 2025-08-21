"use client";

import { useTodoActionsContext } from "@/lib/context/TodoActionsContext";
import {
  BookCheck,
  Check,
  Copy,
  ExternalLink,
  MicVocal,
  Pencil,
  Pin,
  SquaresExclude,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const TodoMenuBar = ({
  taskComplete,
  setTaskComplete,
  todoId,
  closeMenubar,
}) => {
  const { handleOpenDelete, handleDeleteAll } = useTodoActionsContext();
  // console.log("🎯 TodoMenuBar context:", context);

  const context = useTodoActionsContext();
  console.log("🎯 Full TodoActionsContext:", context);

  // const { handleOpenDelete } = context;
  const router = useRouter();

  useEffect(() => {
    console.log("TodoMenuBar mounted with todoId:", todoId);
  }, [todoId]);

  const toggleCompletion = () => {
    setTaskComplete((prev) => !prev);
    closeMenubar();
  };

  const menuItems = [
    {
      label: taskComplete ? "Mark as not done" : "Mark as done",
      icon: taskComplete ? (
        <X className="size-5 stroke-3" />
      ) : (
        <Check className="size-5 stroke-3" />
      ),
      onClick: toggleCompletion,
    },
    { label: "Pin", icon: <Pin className="size-5 stroke-2" />, href: "/" },
    {
      label: "Select",
      icon: <BookCheck className="size-5 stroke-2" />,
      href: "/",
    },
    {
      label: "Task details",
      icon: <ExternalLink className="size-5 stroke-2" />,
      href: "/",
    },
    {
      label: "Read aloud",
      icon: <MicVocal className="size-5 stroke-2" />,
      href: "/",
    },
    {
      label: "Share",
      icon: <SquaresExclude className="size-5 stroke-2" />,
      href: "/",
    },
  ];

  const actionItems = [
    {
      label: "Edit",
      icon: <Pencil className="size-5 stroke-3" />,
      onClick: () => {
        console.log("Edit action");
        closeMenubar();
      },
    },
    {
      label: "Copy",
      icon: <Copy className="size-5 stroke-3" />,
      onClick: () => {
        console.log("Copy action");
        closeMenubar();
      },
    },
  ];

  return (
    <aside className="absolute top-8 -right-48 bg-grey-900 p-3 rounded-2xl w-56 z-50 shadow-xl">
      <nav>
        <ul className="space-y-1 tracking-wider">
          {menuItems.map((item, index) => (
            <li key={index}>
              {item.href ? (
                <Link
                  href={item.href}
                  onClick={() => closeMenubar()}
                  className="flex justify-between items-center hover:bg-grey-800 p-3 rounded-2xl transition-colors duration-300 cursor-pointer"
                >
                  <div className="flex gap-3 items-center">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                </Link>
              ) : (
                <button
                  onClick={item.onClick}
                  className="w-full flex justify-between items-center hover:bg-grey-800 p-3 rounded-2xl transition-colors duration-300 cursor-pointer"
                >
                  <div className="flex gap-3 items-center">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                </button>
              )}
            </li>
          ))}

          <hr className="border-t border-grey-700 my-4" />

          {actionItems.map((item, index) => (
            <li key={index}>
              <button
                onClick={item.onClick}
                className="w-full flex justify-between items-center hover:bg-grey-800 p-3 rounded-2xl transition-colors duration-300 cursor-pointer"
              >
                <div className="flex gap-3 items-center">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
              </button>
            </li>
          ))}

          <hr className="border-t border-grey-700 my-4" />

          <li>
            <button
              onClick={() => {
                handleOpenDelete(todoId);
                closeMenubar();
              }}
              className="w-full flex justify-between items-center hover:bg-grey-800 p-3 rounded-2xl transition-colors duration-300 text-brand-600 cursor-pointer"
            >
              <div className="flex gap-3 items-center">
                <Trash2 className="size-5 stroke-3" />
                <span>Delete</span>
              </div>
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default TodoMenuBar;
