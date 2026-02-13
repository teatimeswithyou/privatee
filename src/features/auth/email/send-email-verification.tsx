import EmailVerification from "@/email/templates/email-verification"

import { resend } from "@/lib/resend"

export const sendEmailVerification = async (
  username: string,
  email: string,
  code: string
) => {
  return await resend.emails.send({
    from: "no-reply@app.justfuckingusenext.com",
    to: email,
    subject: "Email verification from Ticky",
    react: <EmailVerification toName={username} code={code} />,
  })
}
