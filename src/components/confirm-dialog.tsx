import React, {
  cloneElement,
  ReactElement,
  useActionState,
  useEffect,
  useRef,
  useState,
} from "react"
import { toast } from "sonner"

import { useActionFeedback } from "./form/hooks/use-action-feedback"
import { ActionState, EMPTY_ACTION_STATE } from "./form/utils/to-action-state"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog"
import { Button } from "./ui/button"

type ConfirmDialogProps = {
  title?: string
  description?: string
  action: () => Promise<ActionState>
  trigger:
    | ReactElement<HTMLDivElement>
    | ((isPending: boolean) => React.ReactElement)
  onSuccess?: (actionState: ActionState) => void
}

export const useConfirmDialog = ({
  action,
  trigger,
  title = "Are you absolutely sure?",
  description = "This action cannot be undone. Make sure you understand the consequences.",
  onSuccess,
}: ConfirmDialogProps) => {
  const [isOpen, setIsOpen] = useState(false)

  const [actionState, formAction, isPending] = useActionState(
    action,
    EMPTY_ACTION_STATE
  )

  const dialogTrigger = cloneElement(
    typeof trigger === "function" ? trigger(isPending) : trigger,
    {
      //@ts-expect-error [wrong type on @types!]
      onClick: () => setIsOpen((open) => !open),
    }
  )

  const toastRef = useRef<string | number>(null)

  useEffect(() => {
    if (isPending) {
      toastRef.current = toast.loading("Deleting...")
    } else if (toastRef.current) {
      toast.dismiss(toastRef.current)
    }

    return () => {
      if (toastRef.current) {
        toast.dismiss(toastRef.current)
      }
    }
  }, [isPending])

  useActionFeedback(actionState, {
    onSuccess: ({ actionState }) => {
      toast.success(actionState.message)
      onSuccess?.(actionState)
    },
    onError: ({ actionState }) => {
      toast.error(actionState.message)
    },
  })

  const dialog = (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction asChild>
            <form action={formAction}>
              <Button type="submit">Confirm</Button>
            </form>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )

  return [dialogTrigger, dialog]
}
