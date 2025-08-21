"use client";

import { differenceInDays, format } from "date-fns";

export default function RegistrationTooltip({ registrationDate }) {
  if (!registrationDate) return null;

  const dateObj = new Date(registrationDate);
  const daysSince = differenceInDays(new Date(), dateObj);
  const formattedDate = format(dateObj, "MMMM d, yyyy");

  return (
    <span className="relative group cursor-pointer text-stone-400 ">
      Registered {daysSince} days ago
      <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-black rounded opacity-0 group-hover:opacity-100 transition w-full">
        Registered on {formattedDate}
      </span>
    </span>
  );
}
