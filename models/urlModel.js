import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
    urlId: {
        type: String,
        required: true,
      },
      origUrl: {
        type: String,
        required: true,
      },
})

const URL= mongoose.model("URL", urlSchema)
export default URL