"use client";
import { useCategories } from "../../lib/context/categoriesContext";
import { SquarePen, Star, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import CategoryForm from "../components/CategoryForm";
import useOutsideClick from "../../lib/hooks/outsideClick";
import PagesLayout from "../components/PagesLayout";

const Page = () => {
  const { categories, deleteCategory } = useCategories();
  const [editingCategory, setEditingCategory] = useState(null); // track which category is being edited

  const modalRef = useRef(null);
  useOutsideClick(modalRef, () => setEditingCategory(null));

  return (
    <div>
      <PagesLayout page="Categories" />

      <div className="w-full flex flex-col items-center space-y-20 mt-8">
        <div className="md:w-[40%] w-[70%] bg-[#151c39] h-96 rounded-2xl px-5 py-8 overflow-y-scroll">
          <div className="space-y-3">
            {categories.map((category) => (
              <ul className="text-black" key={category._id}>
                <li>
                  <div
                    className="py-3 px-4 rounded-2xl flex justify-between"
                    style={{ background: category.color }}
                  >
                    <div className="space-x-3 flex items-center">
                      <span className="text-3xl">{category.icon}</span>
                      <span className="font-semibold">{category.name}</span>
                    </div>

                    <div className="flex gap-2 items-center">
                      <button className="rounded-full bg-[#1b2638] p-3 cursor-pointer">
                        <Star className="size-4 text-gray-500 stroke-2" />
                      </button>

                      {/* EDIT button */}
                      <button
                        className="rounded-full bg-[#1b2638] p-3 cursor-pointer"
                        onClick={() => setEditingCategory(category)}
                      >
                        <SquarePen className="size-4 text-[#b624ff] stroke-2" />
                      </button>

                      {/* DELETE button */}
                      <button
                        className="rounded-full bg-[#1b2638] p-3 cursor-pointer"
                        onClick={() => deleteCategory(category._id)}
                      >
                        <Trash2 className="size-4 text-[#f93131] stroke-2" />
                      </button>
                    </div>
                  </div>
                </li>
              </ul>
            ))}
          </div>
        </div>

        <CategoryForm />
        {editingCategory && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm z-50">
            <div
              className="relative bg-stone-800 py-14 rounded-2xl px-8 w-[90%] md:w-[40%]"
              ref={modalRef}
            >
              <button
                onClick={() => setEditingCategory(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                ✕
              </button>

              <CategoryForm
                mode="edit"
                initialData={editingCategory}
                onClose={() => setEditingCategory(null)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
