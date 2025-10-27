import mongoose, { Schema, Document } from "mongoose";

export interface INote extends Document {
  userId: mongoose.Types.ObjectId;
  tenantId: string;
  title: string;
  content: string;
}

const NoteSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    tenantId: { type: String, required: true },
    title: { type: String, required: true },
    content: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Note ||
  mongoose.model<INote>("Note", NoteSchema);
