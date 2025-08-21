import Todo from "../../../../models/todo";
import { connectToDB } from "../../../../utils/database";
import { todoSchema } from "../../../../lib/validators/todo";

export const POST = async (request) => {
  try {
    await connectToDB();
    const body = await request.json();

    const parsed = todoSchema.safeParse(body);
    if (!parsed.success) {
      return Response.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const newTodo = await Todo.create(parsed.data);

    const populatedTodo = await Todo.findById(newTodo._id)
      .populate("categories", "name icon")
      .lean();
    return Response.json(populatedTodo, { status: 201 });
  } catch (error) {
    console.error("POST error", error);
    return Response.json({ error: "server error" }, { status: 500 });
  }
};
