import Todo from "../../../models/todo";
import { connectToDB } from "@/utils/database";

export const GET = async () => {
  try {
    await connectToDB();

    const todos = await Todo.find()
      .populate("categories", "name icon color") // only get name & icon
      .sort({ createdAt: -1, _id: -1 })
      .lean();

    return Response.json(todos);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
};
