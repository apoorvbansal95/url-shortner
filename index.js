import express from "express"
import dotenv from "dotenv";
import path from "path";
import mongoose from "mongoose";
import { nanoid } from "nanoid";
import urlExist from "url-exist";
import URL from "./models/urlModel.js";
import router from "./routes/urlRouter.js";


const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get("/:shortId", async (req, res)=>{
    const urlId=req.params.shortId
    // console.log(shortId)
   const entry= await URL.findOne({urlId})
   console.log(entry.origUrl)
    res.redirect(entry.origUrl)
})

app.use("/url", router)
const connectDB= async()=>{
    try{
        await mongoose.connect("mongodb+srv://*********************@cluster0.67avhvu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
        console.log("connected to DB")
    }
    catch(err){
        console.log("error in database ", err)
    }
}

connectDB()

app.listen(8000, ()=>{
    console.log("connected successfully to server")
})