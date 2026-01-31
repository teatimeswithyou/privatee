import { EventSchemas, Inngest } from "inngest"

import { EmailVerificationEventArgs } from "@/features/auth/events/email-verification-event"
import { PasswordResetEventArgs } from "@/features/password/events/password-reset-event"

type Events = {
  "app/password.password-reset": PasswordResetEventArgs
  "app/auth.email-verification": EmailVerificationEventArgs
}

export const inngest = new Inngest({
  id: "ticky",
  schemas: new EventSchemas().fromRecord<Events>(),
})
