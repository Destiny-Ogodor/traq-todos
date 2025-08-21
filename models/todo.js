import { Schema, model, models } from "mongoose";

const TodoSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: String,
    categories: [
      {
        type: Schema.Types.ObjectId, // store category IDs
        ref: "Category",
        required: true,
      },
    ],
    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default models.Todo || model("Todo", TodoSchema);
