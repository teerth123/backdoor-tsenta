import { type Request, type Response , type NextFunction} from "express"
import {email, z} from "zod"
import  Jwt from "jsonwebtoken"

const secret = Bun.env.myJWTtext

const signupZodSchema = z.object({
    email:z.email(),
    password:z.string().min(8).max(16)
})

export const signupMiddleware = ((req:Request, res:Response, next:NextFunction)=>{
    const parsed = signupZodSchema.safeParse(req.body)
    if(!parsed.success){
        return res.json({
            "status":"-",
            "error":"expected body is different than provided"
        })
    }
    else{
        next()
    }
})

export interface userReq extends Request{
    email:string,
    id:number
}

export const verifyJWT = ((req:Request, res:Response, next:NextFunction)=>{
    try{

        if(!secret){
            return res.json({
                "status":"-",
                "error":"no jwt secret found"
            })
        }  else{

            const auth = req.headers.authorization
            const token = auth?.split(" ")[1]
            if(!token){
                return res.json({
                    "status":"-",
                    "error":"no token found"
                })
            }

            const decoded = Jwt.verify(token, secret) as {email:string, id:number}
            const user = req as userReq
            user.email = decoded.email
            user.id = decoded.id

            next()
        }
    }catch(e){
        console.log(e)
        return res.json({
            "error":String(e),
            "status":"-"
        })
    }
})