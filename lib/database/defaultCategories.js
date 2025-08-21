import Category from "../../models/category.models";

export async function seedDefaultCategories() {
  const count = await Category.countDocuments();
  if (count === 0) {
    const defaultCategories = [
      { name: "Work", color: "#248eff", icon: "🏦" },
      { name: "Personal", color: "#e843fe", icon: "👷🏻‍♂️" },
      { name: "Shopping", color: "#F59E0B", icon: "💼" },
      { name: "Education", color: "#f92f30", icon: "📚" },
      { name: "Others", color: "#42e836", icon: "💫" },
    ];

    await Category.insertMany(defaultCategories);
    console.log("✅ Default categories seeded");
  }
}
