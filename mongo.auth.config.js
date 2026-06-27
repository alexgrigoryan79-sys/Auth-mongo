const Mongoose = require("mongoose");
const userSchema = new Mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },  
    age: {
        type: Number,
        required: true,
    },
}, {timestamps: true});

module.exports = Mongoose.model("User", userSchema);