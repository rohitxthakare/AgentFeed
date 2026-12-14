import mongoose from "mongoose";

const batchSchema = new mongoose.Schema({
    source: {
        type: String,
        required: true,
    },
    date: {
        type: String,
        required: true,
    },
});

const Batch = mongoose.model("Batch", batchSchema);

export default Batch;