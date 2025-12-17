"use client"

import { useActionState } from "react"

import { Input } from "@/components/ui/input"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"

import { signIn } from "../actions/sign-in"

export const SignInForm = () => {
  const [actionState, action] = useActionState(signIn, EMPTY_ACTION_STATE)

  return (
    <Form actionState={actionState} action={action}>
      <Input
        id="email"
        type="email"
        name="email"
        placeholder="Email"
        defaultValue={actionState.payload?.get("email") as string}
      />
      <FieldError actionState={actionState} name="email" />

      <Input
        id="password"
        type="password"
        name="password"
        placeholder="Password"
        defaultValue={actionState.payload?.get("password") as string}
      />
      <FieldError actionState={actionState} name="password" />

      <SubmitButton label="Sign In" />
    </Form>
  )
}
