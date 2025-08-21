"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useForm } from "react-hook-form";
import { useCategories } from "../../lib/context/categoriesContext";
import FloatingInput from "./floatingInput";
import useOutsideClick from "../../lib/hooks/outsideClick";

// Client-only emoji picker
const EmojiPicker = dynamic(() => import("emoji-picker-react"), { ssr: false });

// Default colors with names
const defaultColors = [
  { name: "Dodger Blue", code: "#1E90FF" },
  { name: "Hot Pink", code: "#FF69B4" },
  { name: "Gold", code: "#FFD700" },
  { name: "Blue Violet", code: "#8A2BE2" },
  { name: "Dark Turquoise", code: "#00CED1" },
  { name: "Orange Red", code: "#FF4500" },
  { name: "Lime Green", code: "#32CD32" },
  { name: "Brown", code: "#A52A2A" },
  { name: "Tomato", code: "#FF6347" },
  { name: "Turquoise", code: "#40E0D0" },
  { name: "Sea Green", code: "#2E8B57" },
  { name: "Chocolate", code: "#D2691E" },
  { name: "Magenta", code: "#FF00FF" },
  { name: "Indigo", code: "#4B0082" },
  { name: "Slate Gray", code: "#708090" },
];

const CategoryForm = ({ mode = "create", initialData = {}, onClose }) => {
  const formRef = useRef(null);
  const { addCategory, updateCategory } = useCategories();

  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState(initialData.icon || "😀");

  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedColor, setSelectedColor] = useState(
    defaultColors.find((c) => c.code === initialData.color) || defaultColors[12]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { name: initialData.name || "" },
  });

  const emojiPickerRef = useRef(null);
  const emojiButtonRef = useRef(null);
  const colorPickerRef = useRef(null);
  const colorButtonRef = useRef(null);

  useOutsideClick(emojiPickerRef, () => setShowEmojiPicker(false), [
    emojiButtonRef,
  ]);

  useOutsideClick(colorPickerRef, () => setShowColorPicker(false), [
    colorButtonRef,
  ]);

  useOutsideClick(formRef, onClose);

  const onSubmit = async (dataForm) => {
    if (!dataForm.name.trim()) return;

    const payload = {
      name: dataForm.name,
      icon: selectedEmoji,
      color: selectedColor.code,
    };

    if (mode === "create") {
      await addCategory(payload);
      reset();
      setSelectedEmoji("😀");
      setSelectedColor(defaultColors[12]);
    } else if (mode === "edit" && initialData._id) {
      await updateCategory(initialData._id, payload);
      if (onClose) onClose();
    }

    setShowEmojiPicker(false);
    setShowColorPicker(false);
  };

  return (
    <div
      className={`relative text-center flex flex-col items-center ${
        mode === "create" ? "md:w-[40%] w-[70%]" : "w-full"
      }`}
      ref={formRef}
    >
      <h3 className="text-lg font-semibold mb-4">
        {mode === "create" ? "Add New Category" : "Edit Category"}
      </h3>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-lg shadow space-y-4 p-6 flex flex-col items-center w-full"
      >
        {/* Icon Selector */}
        <div className="relative inline-block ">
          <button
            ref={emojiButtonRef}
            type="button"
            onClick={() => setShowEmojiPicker(true)}
            style={{ backgroundColor: selectedColor.code }}
            className="w-24 h-24 text-5xl flex items-center justify-center rounded-full pt-3 cursor-pointer"
          >
            {selectedEmoji}
          </button>

          {showEmojiPicker && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950">
              <div
                ref={emojiPickerRef}
                className="w-[90%] md:w-[45%] h-[90%] rounded-lg overflow-hidden flex justify-center items-center ease-in-out duration-1000"
                style={{ backgroundColor: "#393939" }}
              >
                <EmojiPicker
                  onEmojiClick={(emojiData) => {
                    setSelectedEmoji(emojiData.emoji);
                    setShowEmojiPicker(false);
                  }}
                  theme="dark"
                  skinTonesDisabled={false}
                  autoFocusSearch={false}
                  height="100%"
                  width="100%"
                />
              </div>
            </div>
          )}
        </div>

        {/* Category Name Input */}
        <FloatingInput
          label="Category Name"
          id="name"
          register={register("name", { required: "Category name is required" })}
          placeholder="e.g., Fitness"
          error={errors.name}
        />

        {/* Color Picker */}
        <div className="relative w-full ">
          <button
            ref={colorButtonRef}
            type="button"
            onClick={() => setShowColorPicker((s) => !s)}
            className="flex items-center justify-between cursor-pointer gap-2 px-5 py-3 my-6 border rounded-md border-gray-600 w-full"
          >
            <div className="flex items-center gap-4">
              <span
                className="w-7 h-7 rounded-sm border"
                style={{ backgroundColor: selectedColor.code }}
              ></span>
              <span>Color - {selectedColor.name}</span>
            </div>
            <span>+</span>
          </button>

          {showColorPicker && (
            <div
              ref={colorPickerRef}
              className="absolute z-50 mt-2 p-2 border rounded shadow grid grid-cols-5 gap-2 bg-white"
            >
              {defaultColors.map((color) => (
                <button
                  key={color.code}
                  type="button"
                  onClick={() => {
                    setSelectedColor(color);
                    setShowColorPicker(false);
                  }}
                  style={{ backgroundColor: color.code }}
                  className={`w-8 h-8 rounded-full border-2 transition ${
                    selectedColor.code === color.code
                      ? "border-black"
                      : "border-transparent"
                  }`}
                  title={color.name}
                />
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 disabled:opacity-50 cursor-pointer"
        >
          {mode === "create" ? "Create Category" : "Update Category"}
        </button>
      </form>
    </div>
  );
};

export default CategoryForm;
