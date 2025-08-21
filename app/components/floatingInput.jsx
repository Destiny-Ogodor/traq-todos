"use client";

import { useState } from "react";
import { cn } from "@/lib/utils"; // optional helper to merge class names

const FloatingInput = ({
  label,
  id,
  register,
  type = "text",
  error,
  placeholder,
  textarea = false,
}) => {
  const [focused, setFocused] = useState(false);

  return (
    <div className="relative mt-6 w-full">
      {textarea ? (
        <textarea
          id={id}
          {...register}
          onFocus={() => setFocused(true)}
          onBlur={(e) => setFocused(e.target.value !== "")}
          placeholder={focused ? placeholder : label}
          rows={4}
          className={cn(
            "peer w-full px-4 pt-4 pb-2 bg-transparent border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none focus:border-0",
            error && "border-red-500 focus:ring-red-500"
          )}
        />
      ) : (
        <input
          id={id}
          {...register}
          type={type}
          onFocus={() => setFocused(true)}
          onBlur={(e) => setFocused(e.target.value !== "")}
          placeholder={focused ? placeholder : label}
          className={cn(
            "peer w-full px-4 pt-4 pb-2 bg-transparent border border-gray-600 focus:border-0 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 ",
            error && "border-red-500 focus:ring-red-500"
          )}
        />
      )}

      <label
        htmlFor={id}
        className={cn(
          "absolute left-3 text-sm text-gray-400 transition-all duration-200 ease-in-out bg-slate-900 px-2",
          // Default (placeholder shown)
          "peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500",
          // Focused or filled
          "peer-focus:-top-0.5 peer-focus:left-3 peer-focus:text-sm  peer-focus:text-brand-400",
          // Position label across the border
          "peer-focus:-translate-y-1/2 peer-focus:text-brand-700",
          error && "text-red-500"
        )}
      >
        {label}
      </label>

      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
    </div>
  );
};

export default FloatingInput;
