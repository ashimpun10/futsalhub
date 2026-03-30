import express from "express";
import refreshtoken from "../controllers/refreshController";


const router=express.Router();

router.post("/",refreshtoken);

export default router;