import React from "react";

const Tooltip = ({ text, children }) => {
  return (
    <div className=" relative group inline-block">
      {children}
      <div className=" absolute top-1/4 -left-full -translate-x-4 whitespace-nowrap scale-0 group-hover:scale-100 transition-transform duration-300 ease-in-out bg-grey-900 text-brand-50 text-sm px-3 py-2 rounded-md shadow ">
        {text}
      </div>
    </div>
  );
};

export default Tooltip;
