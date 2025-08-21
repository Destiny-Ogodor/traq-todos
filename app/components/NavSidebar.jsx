"use client";

import {
  Bug,
  Coffee,
  Download,
  Github,
  HousePlus,
  Layers2,
  ListTodo,
  ListX,
  LogOut,
  MonitorSmartphone,
  Plus,
  Settings,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { signOut } from "next-auth/react";
import { useSettings } from "@/lib/context/SettingsContext";

const NavSidebar = ({ toggleSideBar, isOpen, session }) => {
  const { openSettings } = useSettings();

  // Optional: prevent body scrolling when sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  if (!isOpen) return null; // Don’t render at all if closed

  return (
    <>
      <div
        className="fixed inset-0 bg-black opacity-50 z-40"
        onClick={toggleSideBar}
      ></div>

      <aside
        className={`fixed right-0 top-0 h-full w-1/3 md:w-80 bg-grey-900 z-50 transform transition-transform duration-1000 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } shadow-lg p-4 sidebar-scroll`}
      >
        <Link href="/" onClick={toggleSideBar}>
          <Image
            src="/assets/images/logo-traq.png"
            width={50}
            height={20}
            alt="Logo"
            className=" mb-4 ml-3"
          />
        </Link>

        <nav className="">
          <ul className=" text-grey-300 tracking-wider text-[16px] space-y-2 ">
            <li className="  ">
              <Link
                href="/"
                className=" flex justify-between items-center hover:bg-grey-800  p-4 rounded-2xl transition-colors duration-300"
                onClick={toggleSideBar}
              >
                <div className=" flex gap-4 items-center">
                  <ListTodo className=" size-5 stroke-3" />
                  <span>Tasks</span>
                </div>
                <span className=" bg-amber-700 rounded-4xl py-1 px-3 text-sm text-amber-300">
                  322
                </span>
              </Link>
            </li>

            <li className="  ">
              <Link
                href="/create-todo"
                className=" flex justify-between items-center hover:bg-grey-800  p-4 rounded-2xl transition-colors duration-300"
                onClick={toggleSideBar}
              >
                <div className=" flex gap-4 items-center">
                  <Plus className=" size-5 stroke-3" />
                  <span>Add Task</span>
                </div>
              </Link>
            </li>

            <li className="  ">
              <Link
                href="/categories"
                className=" flex justify-between items-center hover:bg-grey-800  p-4 rounded-2xl transition-colors duration-300"
                onClick={toggleSideBar}
              >
                <div className=" flex gap-4 items-center">
                  <Layers2 className=" size-5 stroke-3" />
                  <span>Categories</span>
                </div>
              </Link>
            </li>

            <li className="  ">
              <Link
                href="/purge"
                className=" flex justify-between items-center hover:bg-grey-800  p-4 rounded-2xl transition-colors duration-300"
                onClick={toggleSideBar}
              >
                <div className=" flex gap-4 items-center">
                  <Trash2 className=" size-5 stroke-3" />
                  <span>Purge Tasks</span>
                </div>
              </Link>
            </li>

            <li className="  ">
              <Link
                href="/add-todo"
                className=" flex justify-between items-center hover:bg-grey-800  p-4 rounded-2xl transition-colors duration-300"
                onClick={toggleSideBar}
              >
                <div className=" flex gap-4 items-center">
                  <Download className=" size-5 stroke-3" />
                  <span>Transfer</span>
                </div>
              </Link>
            </li>

            <li className="  ">
              <Link
                href="/add-todo"
                className=" flex justify-between items-center hover:bg-grey-800  p-4 rounded-2xl transition-colors duration-300"
                onClick={toggleSideBar}
              >
                <div className=" flex gap-4 items-center">
                  <MonitorSmartphone className=" size-5 stroke-3" />
                  <span>Sync Devices</span>
                </div>
              </Link>
            </li>

            {/* Divider Github */}
            <hr className="border-t border-grey-700 my-4" />

            <li className=" group">
              <Link
                href="https://github.com/Destiny-Ogodor/promptopia"
                target="blank"
                className=" flex justify-between items-center hover:bg-grey-800  p-4 rounded-2xl transition-colors duration-300"
                onClick={toggleSideBar}
              >
                <div className=" flex gap-4 items-center">
                  <Github className=" size-5 rotate-icon stroke-3" />
                  <span>Github</span>
                </div>

                <span className=" bg-amber-700 rounded-4xl py-1 px-3 text-sm text-amber-500">
                  247
                </span>
              </Link>
            </li>

            <li className=" group">
              <Link
                href="https://github.com/Destiny-Ogodor/promptopia"
                target="blank"
                className=" flex justify-between items-center hover:bg-grey-800  p-4 rounded-2xl transition-colors duration-300"
                onClick={toggleSideBar}
              >
                <div className=" flex gap-4 items-center">
                  <Bug className=" size-5 rotate-icon stroke-3" />
                  <span>Report Issue</span>
                </div>

                <span className=" bg-green-900 rounded-4xl py-1 px-3 text-sm text-green-300">
                  2
                </span>
              </Link>
            </li>

            <li className=" group">
              <Link
                href="https://github.com/Destiny-Ogodor/promptopia"
                target="blank"
                className=" flex justify-between items-center hover:bg-grey-800  p-4 rounded-2xl transition-colors duration-300"
                onClick={toggleSideBar}
              >
                <div className=" flex gap-4 items-center">
                  <Coffee className=" size-5 rotate-icon text-amber-800 stroke-3" />
                  <span>Buy me a coffee</span>
                </div>

                <span className=" bg-red-900 rounded-4xl py-1 px-3 text-sm text-red-400">
                  21
                </span>
              </Link>
            </li>

            {/* Divider Settings */}
            <hr className="border-t border-grey-700 my-4" />

            <li className="  ">
              <Link
                href=""
                className=" group flex justify-between items-center hover:bg-grey-800  p-4 rounded-2xl transition-colors duration-300"
                onClick={signOut}
              >
                <div className=" flex gap-4 items-center text-brand-800">
                  <LogOut className=" size-5 stroke-3 group-hover:scale-75 transition-all duration-75  " />
                  <span>Logout</span>
                </div>
              </Link>
            </li>

            <li className=" group">
              <button
                className="  flex justify-between items-center bg-black hover:bg-black-80  p-4 rounded-2xl transition-colors duration-300 w-full cursor-pointer"
                onClick={() => {
                  toggleSideBar();
                  openSettings("appearance");
                }}
              >
                <div className=" flex gap-4 items-center">
                  <Settings className=" size-5 stroke-3 rotate-icon   " />
                  <span>Settings</span>
                </div>
              </button>
            </li>

            {/* Divider Profile */}
            <hr className="border-t border-grey-700 my-4" />

            <li className=" group">
              <Link
                href="/user"
                className="  flex justify-between items-center bg-black hover:bg-black-80  p-4 rounded-2xl transition-colors duration-300"
                onClick={toggleSideBar}
              >
                <div className=" flex gap-3 items-center">
                  <Image
                    src={session?.user?.image ? session.user.image : "D"}
                    className=" cursor-pointer rounded-full"
                    alt="user image"
                    width={37}
                    height={37}
                    onClick={toggleSideBar}
                  />

                  <div className=" flex flex-col">
                    <span className=" capitalize">{session?.user?.name}</span>
                    <span className=" text-grey-500 text-sm">
                      {session?.user?.email}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default NavSidebar;
