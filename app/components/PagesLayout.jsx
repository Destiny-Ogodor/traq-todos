"use client";

import { ChevronLeft } from "lucide-react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import NavSidebar from "../components/NavSidebar";

function PagesLayout({ page = "User profile" }) {
  const { data: session } = useSession();
  const router = useRouter();
  const [sideBarOpen, setSideBarOpen] = useState(false);

  const userImage =
    session?.user?.image && session.user.image.startsWith("http")
      ? session.user.image
      : null;

  const getInitials = (nameOrEmail) => {
    if (!nameOrEmail) return "U";
    const parts = String(nameOrEmail).trim().split(/\s+/);
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  const initials = getInitials(session?.user?.name || session?.user?.email);

  const getFirstName = (name) => {
    if (!name) return "";
    return name.trim().split(" ")[0];
  };

  const displayName = session?.user?.name
    ? getFirstName(session.user.name)
    : session?.user?.email || "User";

  function toggleSideBar() {
    setSideBarOpen((prev) => !prev);
  }

  return (
    <div className="bg-slate-900 ">
      <header className="fixed top-0 left-0 right-0 z-20 bg-slate-900 backdrop-blur text-gray-300">
        <div className="relative mx-auto w-[70%] h-32 flex items-center justify-center">
          <button
            type="button"
            onClick={() => router.back()}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-gray-700 cursor-pointer"
            aria-label="Go back"
          >
            <ChevronLeft className="size-8" />
          </button>

          <h2 className="text-2xl">{page}</h2>
        </div>
      </header>

      {/* Avatar positioned to *look like* it's in the header row */}
      <div className="mx-auto w-[70%] relative ">
        <div className="absolute right-0 top-[-132px] z-30">
          {userImage ? (
            <Image
              src={userImage}
              className=" rounded-full cursor-pointer"
              alt={`${displayName} avatar`}
              width={57}
              height={57}
              onClick={toggleSideBar}
            />
          ) : (
            <div
              className="w-[47px] h-[47px] grid place-items-center rounded-full bg-gray-300 text-gray-800 font-semibold cursor-pointer"
              onClick={toggleSideBar}
            >
              {initials}
            </div>
          )}
        </div>
      </div>

      {sideBarOpen && (
        <NavSidebar
          toggleSideBar={toggleSideBar}
          isOpen={sideBarOpen}
          session={session}
        />
      )}
    </div>
  );
}

export default PagesLayout;
