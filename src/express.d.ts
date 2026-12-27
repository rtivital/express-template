import "express"
import "express-session"
import type { User } from "@/prisma"

declare module "express-session" {
  interface SessionData {
    userId: number
  }
}

declare module "express-serve-static-core" {
  interface Request {
    user: User
    userProjectRole: ProjectRole | "NONE"
  }
}
