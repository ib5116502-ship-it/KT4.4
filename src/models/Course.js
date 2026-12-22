import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Укажите название курса"],
        trim: true
    },
    description: {
        type: String,
        required: [true, "Укажите описание курса"],
        trim: true
    },
    images: {
        type: [String],
        default: []
    },
    price: {
        type: Number,
        required: [true, "Укажите цену курса"],
        min: 0
    },
    level: {
        type: String,
        required: [true, "Укажите уровень сложности"],
        enum: ["beginner", "intermediate", "advanced"]
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
});

export default mongoose.model("Course", courseSchema);