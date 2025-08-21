import { connectToDB } from "../../../../utils/database";
import Todo from "../../../../models/todo";

export async function DELETE() {
  try {
    await connectToDB();
    await Todo.deleteMany({});
    return Response.json({ message: "All todos deleted" }, { status: 200 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
