import express from "express";
import CourtService from "../models/courtService";

const router= express.Router();


router.get("/toprated", async (req: express.Request, res: express.Response) => {
    const courts= await CourtService.getAllCourts()
    const toprated=[]
    console.log(courts)
    courts.forEach((court)=>{
        if(court.rating>=4.5){
            toprated.push(court)
        }
    })
    console.log(toprated)
    res.json(toprated);
});

export default router;