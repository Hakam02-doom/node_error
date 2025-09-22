const mongoose = require("mongoose");
mongoose.connect("mongodb:/127.0.0.1:27017/newdb")


const userData = mongoose.Schema({
    username: String,
    age: Number,
    surname: String
})

module.exports = mongoose.model("user", userData);