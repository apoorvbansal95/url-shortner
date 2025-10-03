import express from "express"
import generateshortUrl from "../controllers/url.js"
const router= express.Router()


router.post("/", generateshortUrl)

export default router