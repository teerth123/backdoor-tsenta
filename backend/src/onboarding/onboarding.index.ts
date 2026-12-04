import { verifyJWT, type userReq } from "../auth/auth.middleware";
import { Router , type Response} from "express";
import { db } from "../prisma/db";
export const onboardingRouter = Router()

onboardingRouter.post("/onboarding", verifyJWT, async(req , res)=>{
    try{
        const newReq = req as userReq
        if(!newReq.id){
            return res.status(401).json({
                "status":"-",
                "error":"no token found"
            })
        }
        else{
            const {resume, github, linkedin, extra} = newReq.body
            const update = await db.orm.public.User
            .where({
                id:newReq.id
            })
            .update({
                github,
                linkedIn:linkedin,
                Extra:extra,
                resume
            })
            
            return res.status(200).json({
                "msg":"updated succesfully",
                "status":"+"
            })
        }
    }
    catch(e){
        return res.status(500).json({
            "error":e,
            "status":"-"
        })
    }
})