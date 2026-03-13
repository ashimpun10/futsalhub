import { Request,Router,Response } from "express";

const router=Router();

router.get("/",(req:Request,res:Response)=>{
    if(req.isAuthenticated()){
        res.json({ message: "Authenticated access granted",loggedIn: true, user: req.user    });
    } 
});

export default router;  