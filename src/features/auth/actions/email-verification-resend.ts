"use server"

import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

import { sendEmailVerification } from "../email/send-email-verification"
import { getAuthOrRedirect } from "../queries/get-auth-or-redirect"
import { canResendVerificationEmail } from "../utils/can-resend-verification-email"
import { generateVerificationCode } from "../utils/generate-email-verification-code"

export const emailVerificationResend = async (
  _actionState: ActionState,
  formData: FormData
) => {
  const { user } = await getAuthOrRedirect({
    checkEmailVerified: false,
    checkOrganization: false,
    checkActiveOrganization: false,
  })

  try {
    const canResend = await canResendVerificationEmail(user.id)

    if (!canResend) {
      return toActionState(
        "ERROR",
        "You can only resend the verification email once every minute."
      )
    }

    const verificationCode = await generateVerificationCode(user.id, user.email)

    const result = await sendEmailVerification(
      user.username,
      user.email,
      verificationCode
    )

    if (result.error) {
      toActionState("ERROR", "Failed to send verification email")
    }
  } catch (error) {
    return fromErrorToActionState(error, formData)
  }

  return toActionState("SUCCESS", "Verification email has been sent")
}
