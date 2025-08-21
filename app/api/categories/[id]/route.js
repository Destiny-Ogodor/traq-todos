import { connectToDB } from "../../../../utils/database";
import Category from "../../../../models/category.models";

// PATCH /api/categories/:id
export async function PATCH(req, { params }) {
  try {
    const body = await req.json();
    await connectToDB();

    const updated = await Category.findByIdAndUpdate(params.id, body, {
      new: true,
    });

    if (!updated) {
      return Response.json({ error: "Category not found" }, { status: 404 });
    }

    return Response.json(updated);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// DELETE /api/categories/:id
export async function DELETE(req, { params }) {
  try {
    await connectToDB();

    const deleted = await Category.findByIdAndDelete(params.id);

    if (!deleted) {
      return Response.json({ error: "Category not found" }, { status: 404 });
    }

    return Response.json({ message: "Category deleted successfully" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
