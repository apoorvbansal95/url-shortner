import { nanoid } from "nanoid"
import URL from "../models/urlModel.js"
// Step 1: parse body, validate, generate id, and respond (no DB yet)
const generateshortUrl=async(req, res)=>{
    const body = req.body
    if (!body.url){
        return res.status(400).json({error: "please enter the long URL"})
    }
    const shortId = nanoid(6)
    await URL.create({
        urlId:shortId, 
        origUrl:body.url
    })
    return res.json({id:shortId})
}

export default generateshortUrl