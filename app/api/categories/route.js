import { connectToDB } from "../../../utils/database";
import Category from "../../../models/category.models";

export async function GET() {
  try {
    await connectToDB();
    const categories = await Category.find().sort({ name: 1 });
    return Response.json(categories);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    await connectToDB();
    const category = await Category.create(body);
    return Response.json(category, { status: 201 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
