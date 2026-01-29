import { EventSchemas, Inngest } from "inngest"

import { PasswordResetEventArgs } from "@/features/password/events/password-reset-event"

type Events = {
  "app/password.password-reset": PasswordResetEventArgs
}

export const inngest = new Inngest({
  id: "ticky",
  schemas: new EventSchemas().fromRecord<Events>(),
})
