"use client";

import { useState, useEffect } from "react";
import { signIn, signOut, useSession, getProviders } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";

import NavSidebar from "./NavSidebar";

const Header = () => {
  const { data: session } = useSession();
  const [providers, setProviders] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [sideBarOpen, setSideBarOpen] = useState(false);

  console.log(session);

  useEffect(() => {
    const setUpProviders = async () => {
      const response = await getProviders();

      setProviders(response);
    };

    setUpProviders();
  }, []);

  function toggleSideBar() {
    setSideBarOpen((prev) => !prev);
  }

  return (
    <>
      <div className=" relative flex justify-between align-middle pb-3 pt-5 ">
        <div>
          <h3 className=" text-3xl font-semibold">Good morning, Destiny</h3>
          <p className=" italic">Get things done and conqueer the day!</p>
        </div>
        {session?.user ? (
          <div className=" flex items-center gap-4">
            <Link
              href="/todos/create-todo"
              className=" bg-brand-700 px-6 py-3 rounded-2xl"
            >
              Create Task
            </Link>
            <button
              type="button"
              onClick={signOut}
              className=" bg-brand-700 px-6 rounded-2xl h-12 cursor-pointer text-lgr"
            >
              Sign Out
            </button>
            <Image
              src={session?.user?.image ? session.user.image : "D"}
              className=" cursor-pointer rounded-full"
              alt="user image"
              width={47}
              height={47}
              onClick={toggleSideBar}
            />
          </div>
        ) : (
          <>
            {providers &&
              Object.values(providers).map((provider) => (
                <button
                  type="button"
                  key={provider.name}
                  onClick={() => signIn(provider.id)}
                  className=" bg-brand-700 px-6 rounded-2xl h-12 cursor-pointer text-lg"
                >
                  Sign In
                </button>
              ))}
          </>

          // <div className=" flex gap-4 items-center">
          //   <button
          //     type="button"
          //     onClick={signIn}
          //     className=" bg-brand-700 px-6 py-3 rounded-full cursor-pointer"
          //   >
          //     Sign In
          //   </button>
          // </div>
        )}
      </div>

      {sideBarOpen && (
        <NavSidebar
          toggleSideBar={toggleSideBar}
          isOpen={sideBarOpen}
          session={session}
        />
      )}
    </>
  );
};

export default Header;
