"use client"

import { useActionState } from "react"

import { Input } from "@/components/ui/input"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"

import { emailVerification } from "../actions/email-verification"

export const EmailVerificationForm = () => {
  const [actionState, action] = useActionState(
    emailVerification,
    EMPTY_ACTION_STATE
  )

  return (
    <Form actionState={actionState} action={action}>
      <Input
        id="code"
        type="code"
        name="code"
        placeholder="Code"
        defaultValue={actionState.payload?.get("code") as string}
      />
      <FieldError actionState={actionState} name="code" />

      <SubmitButton label="Verify Email" />
    </Form>
  )
}
