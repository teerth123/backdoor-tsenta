import  express  from "express";
import { authRouter } from "./src/auth/auth.index";
import {onboardingRouter} from "./src/onboarding/onboarding.index"

const app = express()
app.use(express.json())
app.use("/auth", authRouter)
app.use("/onboarding", onboardingRouter)

app.listen(3000, ()=>{
    console.log("be is running on 3k")
})

