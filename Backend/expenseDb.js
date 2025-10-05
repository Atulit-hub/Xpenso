const mongoose = require("mongoose")
mongoose.connect("mongodb+srv://saudyad42_db_user:UhH8II1aPfJCIScz@cluster0.brxscrm.mongodb.net/expenses")
const expenseSchema = mongoose.Schema({
    title:String,
    amount:Number,
    date:Date,
    description:String,
    userId:{
        type: mongoose.Schema.Types.ObjectId, // link to User collection
        ref: "users",                          // optional, for population
        required: true
    }
})

const expenseData = mongoose.model('expenseData',expenseSchema);
module.exports={expenseData}