import { ReactNode } from "react"
import { toast, ToastT } from "sonner"

import { useActionFeedback } from "./hooks/use-action-feedback"
import { ActionState } from "./utils/to-action-state"

type FormProps = {
  action: (payload: FormData) => void
  actionState: ActionState
  children: ReactNode
  onSuccess?: (actionState: ActionState) => void
  onError?: (actionState: ActionState) => void
  toastOptions?: Omit<ToastT, "id">
}

export const Form = ({
  action,
  children,
  actionState,
  onSuccess,
  onError,
  toastOptions,
}: FormProps) => {
  useActionFeedback(actionState, {
    onSuccess: ({ actionState }) => {
      toast.success(actionState.message, toastOptions)
      onSuccess?.(actionState)
    },
    onError: ({ actionState }) => {
      toast.error(actionState.message)
      onError?.(actionState)
    },
  })
  return (
    <form action={action} className="flex flex-col gap-y-2">
      {children}
    </form>
  )
}
