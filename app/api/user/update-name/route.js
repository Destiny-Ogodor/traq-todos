import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import User from "../../../../models/user";
import { connectToDB } from "../../../../utils/database";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name } = await req.json();

    if (!name?.trim() || name.trim().length < 2) {
      return Response.json(
        { error: "Name must be at least 2 characters" },
        { status: 400 }
      );
    }

    await connectToDB();

    const user = await User.findByIdAndUpdate(
      session.user.id,
      { name: name.trim() },
      { new: true }
    );

    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    // ✅ Respond with updated name so frontend can call `update({ name })`
    return Response.json({ success: true, name: user.name }, { status: 200 });
  } catch (error) {
    console.error("Update name error:", error);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
