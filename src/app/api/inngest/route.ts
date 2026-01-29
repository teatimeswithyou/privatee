import { serve } from "inngest/next"

import { passwordResetEvent } from "@/features/password/events/event-password-reset"
import { inngest } from "@/lib/ingest"

// Create an API that serves zero functions
export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [passwordResetEvent],
})
