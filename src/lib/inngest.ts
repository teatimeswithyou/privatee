import { EventSchemas, Inngest } from "inngest"

import { AttachmentDeleteEventArgs } from "@/features/attachments/events/event-attachment-deleted"
import { EmailVerificationEventArgs } from "@/features/auth/events/email-verification-event"
import { InvitationCreateEventArgs } from "@/features/invitation/events/invitation-create-event"
import { PasswordResetEventArgs } from "@/features/password/events/password-reset-event"

type Events = {
  "app/password.password-reset": PasswordResetEventArgs
  "app/auth.email-verification": EmailVerificationEventArgs
  "app/invitation.created": InvitationCreateEventArgs
  "app/attachment.deleted": AttachmentDeleteEventArgs
}

export const inngest = new Inngest({
  id: "ticky",
  schemas: new EventSchemas().fromRecord<Events>(),
})
