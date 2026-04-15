import express from "express";
import refreshtoken from "../controllers/refreshController.js";


const router=express.Router();

router.post("/",refreshtoken);

export default router;