const express = require("express");
const app = express();
const {router:SignRouter,middleware} = require("./auth.js");
const cors = require("cors")
app.use(cors());
app.use(express.json());
app.use("/",SignRouter)
const {expenseData} = require('./expenseDb');
const {createExpense} = require('./zod');

//Adding expense data
app.post('/add',middleware,async function(req,res){
    const payload = req.body;
    const parsePayload = createExpense.safeParse(payload);
    if(!parsePayload.success){
        return res.status(411).json({msg:"invalid input"})
    }

    await expenseData.create({
        title:payload.title,
        amount:payload.amount,
        date:new Date(payload.date),
        description:payload.description,
        userId:req.userId
    })

    return res.status(200).json({msg:"data posted successfully"});
})

//Get expense data
app.get('/display',async function(req,res){
    const expenses = await expenseData.find();
    return res.status(200).json(expenses);
})

//Update expense data 
app.put('/update',async function(req,res){

})

//Deleting expense data
app.delete('/remove',async function(req,res){

})

app.listen(3000);