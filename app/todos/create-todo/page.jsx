"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CreateTodoForm from "../../components/CreateTodoForm";
import { toast } from "sonner";
import { useCategories } from "../../../lib/context/categoriesContext";

const CreateTodo = () => {
  const { categories } = useCategories();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (data) => {
    setSubmitting(true);

    try {
      const res = await fetch("/api/todo/new", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to create todo");

      toast.success("Todo created successfully");
      router.push("/");
    } catch (err) {
      toast.error("Error creating todo");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <CreateTodoForm
      onSubmit={handleSubmit}
      submitting={submitting}
      categories={categories}
      toast={toast}
    />
  );
};

export default CreateTodo;
