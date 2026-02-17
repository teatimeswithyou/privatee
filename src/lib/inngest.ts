import { EventSchemas, Inngest } from "inngest"

import { AttachmentDeleteEventArgs } from "@/features/attachments/events/event-attachment-deleted"
import { EmailVerificationEventArgs } from "@/features/auth/events/email-verification-event"
import { InvitationCreateEventArgs } from "@/features/invitation/events/invitation-create-event"
import { OrganizationCreatedEventArgs } from "@/features/organization/events/event-organization-created"
import { PasswordResetEventArgs } from "@/features/password/events/password-reset-event"

type Events = {
  "app/password.password-reset": PasswordResetEventArgs
  "app/auth.email-verification": EmailVerificationEventArgs
  "app/invitation.created": InvitationCreateEventArgs
  "app/attachment.deleted": AttachmentDeleteEventArgs
  "app/organization.created": OrganizationCreatedEventArgs
}

export const inngest = new Inngest({
  id: "ticky",
  schemas: new EventSchemas().fromRecord<Events>(),
})
