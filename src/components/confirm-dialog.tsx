import { cloneElement, ReactElement, useActionState, useState } from "react"

import { Form } from "./form/form"
import { SubmitButton } from "./form/submit-button"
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

type ConfirmDialogProps = {
  title?: string
  description?: string
  action: () => Promise<ActionState>
  trigger: ReactElement<HTMLDivElement>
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

  const dialogTrigger = cloneElement(trigger, {
    //@ts-expect-error [wrong type on @types!]
    onClick: () => setIsOpen((open) => !open),
  })

  const [actionState, formAction] = useActionState(action, EMPTY_ACTION_STATE)

  const handleSuccess = () => {
    setIsOpen(false)
    onSuccess?.(actionState)
  }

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
            <Form
              action={formAction}
              actionState={actionState}
              onSuccess={handleSuccess}
            >
              <SubmitButton label="Confirm" />
            </Form>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )

  return [dialogTrigger, dialog]
}
