import { connectToDB } from "../../../../utils/database";
import Todo from "../../../../models/todo";

export async function DELETE(request, { params }) {
  try {
    await connectToDB();
    const { id } = await params;

    const deleted = await Todo.findByIdAndDelete(id);
    if (!deleted) {
      return Response.json({ error: "Todo not found" }, { status: 404 });
    }

    return Response.json({ message: "Todo deleted" }, { status: 200 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
