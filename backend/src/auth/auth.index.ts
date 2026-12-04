import { Router } from "express";
import jwt from "jsonwebtoken";
import { db } from "../prisma/db";
import bcrypt from "bcrypt";
import {signupMiddleware} from "./auth.middleware"

export const authRouter = Router();
const myBcryptText = Bun.env.myBcryptText;
const myJWTtext = Bun.env.myJWTtext;

authRouter.post("/signin", signupMiddleware, async (req, res) => {
  if (!myBcryptText || !myJWTtext) {
    console.error("no bcrypt plain text or jwttext found");
  } else {
    try {
      const { email, password } = req.body;
      const existing = await db.orm.public.User.where({
        email: email,
      })
        .select("password", "id")
        .first();

      if (!existing) {
        const hashedPass = await bcrypt.hash(password, 10);

        const newUser = await db.orm.public.User.create({
          email: email,
          password: hashedPass,
          github: "github",
          linkedIn: "myJWTtext",
          name: "myJWTtext",
          resume: "myJWTtext",
        });
        if (newUser) {
          const token = jwt.sign({ email: email, id: newUser.id }, myJWTtext, {
            expiresIn: "30d",
          });

          return res.status(200).json({
            token: token,
            status: "+",
          });
        }
      } else {
        const check = await bcrypt
          .compare(existing?.password, myBcryptText)
          .catch((e) => console.log(e));
        if (check) {
          const token = jwt.sign({ email: email, id: existing.id }, myJWTtext, {
            expiresIn: "30d",
          });

          return res.status(200).json({
            token: token,
            status: "+",
          });
        }
      }
    } catch (e) {
      console.log("found error at auth/index.ts : ", e);
      return res.json({
        error: `${e}`,
        status: "-",
      });
    }
  }
});
