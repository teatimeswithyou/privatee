"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { hash } from "@node-rs/argon2"
import { Prisma } from "@prisma/client"
import z from "zod"

import { inngest } from "@/lib/inngest"
import { lucia } from "@/lib/lucia"
import { prisma } from "@/lib/prisma"
import { ticketsPath } from "@/paths"
import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

const signUpSchema = z
  .object({
    username: z
      .string()
      .min(1)
      .max(191)
      .refine(
        (value) => !value.includes(" "),
        "Username cannot contain spaces"
      ),
    email: z.email().min(1, { error: "Is required" }).max(191),
    password: z.string().min(6).max(191),
    confirmPassword: z.string().min(6).max(191),
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (password !== confirmPassword) {
      ctx.addIssue({
        code: "custom",
        message: "Passwords do not match",
        path: ["confirmPassword"],
      })
    }
  })

export const signUp = async (_actionState: ActionState, formData: FormData) => {
  try {
    const { username, email, password } = signUpSchema.parse(
      Object.fromEntries(formData)
    )

    const passwordHash = await hash(password)
    const user = await prisma.user.create({
      data: {
        username,
        email,
        passwordHash,
      },
    })

    const invitations = await prisma.invitation.findMany({
      where: {
        email,
      },
    })

    await prisma.$transaction([
      prisma.invitation.deleteMany({
        where: {
          email,
        },
      }),

      prisma.membership.createMany({
        data: invitations.map((invitation) => ({
          organizationId: invitation.organizationId,
          userId: user.id,
          membershipRole: "MEMBER",
          isActive: false,
        })),
      }),
    ])

    await inngest.send({
      name: "app/auth.email-verification",
      data: { userId: user.id },
    })

    const session = await lucia.createSession(user.id, {})
    const sessionCookie = lucia.createSessionCookie(session.id)

    const res = await cookies()

    res.set(sessionCookie.name, sessionCookie.value, sessionCookie.attributes)
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return toActionState(
        "ERROR",
        "Either email or username is already in use",
        formData
      )
    }
    return fromErrorToActionState(error, formData)
  }

  redirect(ticketsPath())
}
