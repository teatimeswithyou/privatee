import { PasswordResetEventArgs } from "@/features/password/events/password-reset-event"
import { EventSchemas, Inngest } from "inngest"

type Events = {
  'app/password.password-reset': PasswordResetEventArgs
}

export const inngest = new Inngest({
  id: "ticky",
  schemas: new EventSchemas().fromRecord<Events>()
})
