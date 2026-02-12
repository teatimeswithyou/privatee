"use client"

import { ReactNode, useActionState } from "react"

import { Form } from "@/components/form/form"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"

import { switchOrganization } from "../actions/switch-organization"

type OrganizationSwitchButtonProps = {
  organizationId: string
  trigger: ReactNode
}

export const OrganizationSwitchButton = ({
  organizationId,
  trigger,
}: OrganizationSwitchButtonProps) => {
  const [actionState, action] = useActionState(
    switchOrganization.bind(undefined, organizationId),
    EMPTY_ACTION_STATE
  )
  return (
    <Form action={action} actionState={actionState}>
      {trigger}
    </Form>
  )
}
