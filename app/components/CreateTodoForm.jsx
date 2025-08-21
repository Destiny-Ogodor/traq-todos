// import { useForm, Controller } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { todoSchema } from "../../lib/validators/todo"; // adjust path if needed
// import FloatingInput from "./floatingInput";
// import Select from "react-select";

// const CreateTodoForm = ({ onSubmit, submitting, categories = [] }) => {
//   const {
//     register,
//     handleSubmit,
//     control, // ✅ now we destructure control
//     formState: { errors },
//   } = useForm({ resolver: zodResolver(todoSchema) });

//   const categoryOptions = (categories || []).map((cat) => ({
//     value: cat._id,
//     label: cat.name,
//   }));

//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="space-y-10 max-w-xl mx-auto"
//     >
//       <FloatingInput
//         label="Task Name *"
//         id="title"
//         register={register("title")}
//         error={errors.title}
//         placeholder="Enter Task Name"
//       />

//       <FloatingInput
//         label="Task Description"
//         id="description"
//         register={register("description")}
//         error={errors.description}
//         textarea
//         placeholder="Enter task description"
//       />

//       {/* Searchable multi-select */}
//       <div className="mt-6">
//         <label
//           htmlFor="categories"
//           className="block text-sm font-medium text-gray-300 mb-2"
//         >
//           Select Categories *
//         </label>
//         <Controller
//           name="categories"
//           control={control}
//           render={({ field }) => (
//             <Select
//               isMulti
//               value={categoryOptions.filter((option) =>
//                 field.value?.includes(option.value)
//               )}
//               onChange={(selected) => {
//                 // Extract just the IDs from the selected categories
//                 const ids = selected ? selected.map((s) => s.value) : [];
//                 field.onChange(ids);
//               }}
//               options={categoryOptions}
//               classNamePrefix="react-select"
//               placeholder="Choose categories..."
//               styles={{
//                 control: (base) => ({
//                   ...base,
//                   backgroundColor: "transparent",
//                   borderColor: errors.categories ? "#ef4444" : "#4b5563",
//                   color: "white",
//                 }),
//                 menu: (base) => ({
//                   ...base,
//                   backgroundColor: "#1f2937",
//                   color: "white",
//                 }),
//                 multiValue: (base) => ({
//                   ...base,
//                   backgroundColor: "#374151",
//                 }),
//                 multiValueLabel: (base) => ({
//                   ...base,
//                   color: "white",
//                 }),
//               }}
//             />
//           )}
//         />
//         {errors.categories && (
//           <p className="text-red-500 text-xs mt-1">
//             {errors.categories.message}
//           </p>
//         )}
//       </div>

//       <button
//         type="submit"
//         disabled={submitting}
//         className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 disabled:opacity-50 cursor-pointer"
//       >
//         {submitting ? "Creating Todo..." : "Create Todo"}
//       </button>
//     </form>
//   );
// };

// export default CreateTodoForm;

"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { todoSchema } from "../../lib/validators/todo";
import FloatingInput from "./floatingInput";
import Select, { components } from "react-select";
import Link from "next/link";
import { toast } from "sonner";

const MAX_SELECTED = 3;

const CreateTodoForm = ({ onSubmit, submitting, categories = [] }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({ resolver: zodResolver(todoSchema) });

  const categoryOptions = (categories || []).map((cat) => ({
    value: cat._id,
    label: cat.name,
    icon: cat.icon,
    color: cat.color,
  }));

  // Custom option with radio indicator
  const Option = (props) => {
    const isSelected = props.isSelected;
    return (
      <components.Option {...props}>
        <div
          className="flex items-center gap-3 px-3 py-2 rounded-lg w-full cursor-pointer"
          style={{ backgroundColor: props.data.color || "#374151" }}
        >
          <span
            className="h-4 w-4 rounded-full border-2 border-white flex items-center justify-center"
            style={{ visibility: isSelected ? "visible" : "hidden" }}
          >
            <span className="h-2 w-2 rounded-full bg-white" />
          </span>

          <span className="flex items-center gap-3 text-white font-medium">
            <span className=" text-3xl">{props.data.icon}</span>
            <span>{props.data.label}</span>
          </span>
        </div>
      </components.Option>
    );
  };

  // Selected chip label
  const MultiValueLabel = (props) => {
    const { data } = props;
    return (
      <components.MultiValueLabel {...props}>
        <span className="flex items-center gap-2">
          <span>{data.icon}</span>
          <span>{data.label}</span>
        </span>
      </components.MultiValueLabel>
    );
  };

  const MenuList = (props) => {
    return (
      <div>
        <components.MenuList {...props}>{props.children}</components.MenuList>

        {/* Divider and non-sticky button */}
        <div className=" my-4 pt-2 px-3 ">
          <Link
            href="/categories"
            className="block w-full text-center px-4 py-2 text-sm rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-medium transition"
          >
            Modify Categories
          </Link>
        </div>
      </div>
    );
  };

  return (
    <form
      onSubmit={handleSubmit((data) => {
        const payload = {
          ...data,
          categories: Array.isArray(data.categories) ? data.categories : [],
        };
        onSubmit(payload);
      })}
      className="space-y-10 max-w-xl mx-auto"
    >
      <FloatingInput
        label="Task Name *"
        id="title"
        register={register("title")}
        error={errors.title}
        placeholder="Enter Task Name"
      />

      <FloatingInput
        label="Task Description"
        id="description"
        register={register("description")}
        error={errors.description}
        textarea
        placeholder="Enter task description"
      />

      {/* Category multi-select */}
      <div className="mt-6">
        <label
          htmlFor="categories"
          className="block text-sm font-medium text-gray-300 mb-2"
        >
          Categories
        </label>

        <Controller
          name="categories"
          control={control}
          render={({ field }) => {
            const selectedValues = Array.isArray(field.value)
              ? field.value
              : [];

            return (
              <Select
                isMulti
                closeMenuOnSelect={false}
                hideSelectedOptions={false}
                backspaceRemovesValue
                menuShouldScrollIntoView={false}
                value={categoryOptions.filter((o) =>
                  selectedValues.includes(o.value)
                )}
                onChange={(selected) => {
                  const next = selected || [];
                  if (next.length > MAX_SELECTED) {
                    toast.error(
                      `You cannot add more than ${MAX_SELECTED} categories.`
                    );
                    return;
                  }
                  field.onChange(next.map((s) => s.value));
                }}
                isOptionDisabled={(option, selectProps) => {
                  const current = Array.isArray(selectProps.value)
                    ? selectProps.value
                    : [];
                  const alreadySelected = current.some(
                    (v) => v.value === option.value
                  );
                  return current.length >= MAX_SELECTED && !alreadySelected;
                }}
                options={categoryOptions}
                classNamePrefix="react-select"
                placeholder="Select up to 3 categories..."
                components={{
                  Option,
                  MenuList,
                  MultiValueLabel,
                  IndicatorSeparator: () => null,
                }}
                styles={{
                  control: (base) => ({
                    ...base,
                    backgroundColor: "transparent",
                    borderColor: errors.categories ? "#ef4444" : "#4b5563",
                    color: "white",
                    padding: "15px 8px ", // ✅ padding inside input box
                  }),
                  menu: (base) => ({
                    ...base,
                    backgroundColor: "#2e2e2e",
                    borderRadius: "0.75rem",
                    overflow: "hidden",
                    padding: "0.5rem",
                  }),
                  menuList: (base) => ({
                    ...base,
                    paddingBottom: 0,
                    maxHeight: 260,
                  }),
                  option: (base) => ({
                    ...base,
                    backgroundColor: "transparent",
                    padding: "4px 12px", // ✅ spacing between dropdown items
                  }),
                  multiValue: (base, { data }) => ({
                    ...base,
                    backgroundColor: data.color || "#2e2e2e",
                    borderRadius: "0.5rem",
                    padding: "4px 10px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }),
                  multiValueLabel: (base) => ({
                    ...base,
                    color: "white",
                    fontWeight: 700,
                    fontSize: "14px",
                  }),
                  multiValueRemove: () => ({ display: "none" }),
                  placeholder: (base) => ({
                    ...base,
                    color: "#9CA3AF",
                  }),
                  input: (base) => ({
                    ...base,
                    color: "white",
                  }),
                  singleValue: (base) => ({
                    ...base,
                    color: "white",
                  }),
                }}
              />
            );
          }}
        />

        {errors.categories && (
          <p className="text-red-500 text-xs mt-1">
            {errors.categories.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 disabled:opacity-50 cursor-pointer"
      >
        {submitting ? "Creating Todo..." : "Create Todo"}
      </button>
    </form>
  );
};

export default CreateTodoForm;
