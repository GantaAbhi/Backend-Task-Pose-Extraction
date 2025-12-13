const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/poseImages");

const ImageSchema = new mongoose.Schema({
    fileName: String,
    image: Buffer,
    contentType: String
});

module.exports = mongoose.model("Image", ImageSchema);
