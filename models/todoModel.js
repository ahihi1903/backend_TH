const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
    numerical_order:Number,//số thứ tự
    note:String,
    status:String,//trạng thái
});

module.exports = mongoose.model("Todo",todoSchema);