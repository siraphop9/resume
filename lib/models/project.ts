import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProject extends Document {
    id: number;
    index: string;
    title: string;
    description: string;
    coverImage: string;
    gallery: string[];
    techStack: string[];
}

const ProjectSchema = new Schema<IProject>(
    {
        id: { type: Number, required: true, unique: true },
        index: { type: String, required: true },
        title: { type: String, required: true },
        description: { type: String, required: true },
        coverImage: { type: String, required: true },
        gallery: [{ type: String }],
        techStack: [{ type: String }],
    },
    { collection: "projects" }
);

const Project: Model<IProject> =
    mongoose.models.Project ?? mongoose.model<IProject>("Project", ProjectSchema);

export default Project;
