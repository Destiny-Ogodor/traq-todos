"use client";

import { signOut, useSession } from "next-auth/react";
import { LogOut, Settings } from "lucide-react";
import Image from "next/image";
import RegistrationTooltip from "./Ui/RegistrationTooltip";
import FloatingInput from "./floatingInput";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

function UserProfileCard() {
  const { data: session, update } = useSession();
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: { name: "" },
  });

  const userImage =
    session?.user?.image && session.user.image.startsWith("http")
      ? session.user.image
      : null;

  const getInitials = (name = "") => {
    const trimmed = String(name || "").trim();
    if (!trimmed) return "U";
    const parts = trimmed.split(" ");
    return parts.length === 1
      ? parts[0][0].toUpperCase()
      : (parts[0][0] + parts[1][0]).toUpperCase();
  };

  const initials = getInitials(session?.user?.name || session?.user?.email);

  const getFirstName = (name) => {
    if (!name) return "";
    return String(name).trim().split(" ")[0];
  };

  const displayNameFromSession = session?.user?.name
    ? getFirstName(session.user.name)
    : session?.user?.email || "User";

  const onSubmit = async (data) => {
    const trimmed = data?.name?.trim?.();
    if (!trimmed) {
      toast.error("Please enter a name.");
      return;
    }

    try {
      const res = await fetch("/api/user/update-name", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
      });

      const responseData = await res.json();

      if (res.ok) {
        toast.success("Name updated successfully!");

        // ✅ Refresh session immediately
        try {
          await update({ name: trimmed });
        } catch {
          // ignore if update() not wired in provider
        }

        reset({ name: "" }); // clear input field
      } else {
        toast.error(responseData?.error || "Something went wrong");
      }
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Server error");
    }
  };

  return (
    <div className="flex justify-center items-center mt-8">
      <div className="relative px-10 py-14 w-96 min-h-[530px] bg-stone-800 flex flex-col items-center rounded-2xl border-brand-700 border-3">
        {/* Avatar */}
        <div className="relative">
          {userImage ? (
            <Image
              src={userImage}
              className="cursor-pointer rounded-full"
              alt="user image"
              width={90}
              height={90}
            />
          ) : (
            <div className="w-[47px] h-[47px] flex items-center justify-center rounded-full bg-gray-300 text-gray-800 font-semibold cursor-pointer">
              {initials}
            </div>
          )}

          <span className="flex items-center justify-center size-6 absolute -right-4 -bottom-2 p-5 text-xl bg-gray-500 rounded-full cursor-pointer">
            D
          </span>
        </div>

        {/* Name */}
        <h4 className="capitalize mt-5 text-stone-300 mb-2 text-2xl">
          {displayNameFromSession}
        </h4>

        {/* Registration date */}
        <div className="w-full text-center">
          {session?.user?.createdAt ? (
            <RegistrationTooltip registrationDate={session.user.createdAt} />
          ) : (
            <span className="text-gray-400 text-sm">No registration date</span>
          )}
        </div>

        {/* Change name form */}
        <form onSubmit={handleSubmit(onSubmit)} className="w-full mt-4">
          <FloatingInput
            placeholder="Change Name"
            label="Change Name"
            id="name"
            register={register("name")}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="text-center w-full p-3 rounded-md mt-4 bg-brand-800 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? "Saving..." : "Save Name"}
          </button>
        </form>

        {message && (
          <p className="text-sm mt-2 text-center text-gray-300">{message}</p>
        )}

        {/* Logout */}
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="group flex hover:bg-grey-800 px-6 py-3 rounded-lg transition-colors duration-300 border border-brand-800 mt-8 w-full cursor-pointer"
        >
          <div className="flex gap-2 items-center justify-center text-brand-800 uppercase text-sm font-bold w-full">
            <LogOut className="size-5 stroke-3 group-hover:scale-75 transition-all duration-75" />
            <span className="mt-1">Logout</span>
          </div>
        </button>

        {/* Settings */}
        <Link href="/settings">
          <span className="absolute top-6 right-6 cursor-pointer">
            <Settings />
          </span>
        </Link>
      </div>
    </div>
  );
}

export default UserProfileCard;
