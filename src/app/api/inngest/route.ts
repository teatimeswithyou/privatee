import { serve } from "inngest/next"

import { attachmentDeleteEvent } from "@/features/attachments/events/event-attachment-deleted"
import { emailVerificationEvent } from "@/features/auth/events/email-verification-event"
import { invitationCreateEvent } from "@/features/invitation/events/invitation-create-event"
import { organizationCreatedEvent } from "@/features/organization/events/event-organization-created"
import { passwordResetEvent } from "@/features/password/events/password-reset-event"
import { inngest } from "@/lib/inngest"

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    passwordResetEvent,
    emailVerificationEvent,
    invitationCreateEvent,
    attachmentDeleteEvent,
    organizationCreatedEvent,
  ],
})
