const express = require("express")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const router = express.Router()
const jwt_secret = "87654321";
const {info} = require('./zod'); 
const {users} = require("./userDb.js");

//signup
router.post("/signup",async function(req,res){
    const {name,password} = req.body
    const parsePayload = info.safeParse({name,password})
    if(!parsePayload.success){
        return res.status(411).json({msg:"invalid username or password"})
    }

    try{
        const exist = await users.findOne({username:name});
        if(exist){
            return res.status(411).json({msg:"user already exist"})
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = new users({
            username:name,
            password:hashedPassword
        })
        await newUser.save();

        const token  = jwt.sign({id:newUser._id},jwt_secret)
        return res.status(200).json({token})
    }
    catch(err){
        return res.status(411).json({msg:"something went wrong"}+err)
    }
})

//signin
router.post("/signin",async function(req,res){
    const {name,password} = req.body;
    const parsePayload = info.safeParse({name,password});
    if(!parsePayload.success){
         return res.status(401).json({msg:"invalid username or password"})
    }
    try{
        const exist = await users.findOne({username:name})
        if(!exist){
            return res.status(405).json({msg:"user does not exist"})
        }

        const isMatch = await bcrypt.compare(password,exist.password);

        if(!isMatch){
            return res.status(411).json({msg:"wrong password"})
        }
        const token  = jwt.sign({id:exist._id},jwt_secret)
        return res.status(200).json({token});
    }
    catch(err){
        return res.status(410).json({msg:"something went wrong"}+err)
    }
})

//middleware
function middleware(req,res,next){
    const token  = req.headers["authorization"];
    if(!token){
        return res.status(411).json({msg:"request fail"});
    }
    try{
        const decoded = jwt.verify(token.split(" ")[1],jwt_secret)
        req.userId = decoded.id;
        next();
    }
    catch(err){
        res.status(411).json({msg:"something went wrong"+err});
    }
}

module.exports={router,middleware}