import EmailInvitation from "@/email/invitation/email-invitation"

import { resend } from "@/lib/resend"

type SendEmailInvitation = {
  username: string
  organizationName: string
  email: string
  emailInvitationLink: string
}
export const sendEmailInvitation = async ({
  username,
  organizationName,
  email,
  emailInvitationLink,
}: SendEmailInvitation) => {
  return await resend.emails.send({
    from: "no-reply@app.justfuckingusenext.com",
    to: email,
    subject: `Invitation to ${organizationName} from Ticky`,
    react: (
      <EmailInvitation
        fromUser={username}
        fromOrganization={organizationName}
        url={emailInvitationLink}
      />
    ),
  })
}
