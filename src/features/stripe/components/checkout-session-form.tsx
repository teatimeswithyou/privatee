"use client"

import { ReactNode, useActionState } from "react"
import clsx from "clsx"

import { Button } from "@/components/ui/button"
import { Form } from "@/components/form/form"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"

import { createCheckoutSession } from "../actions/create-checkout-session"
import { createCustomerPortal } from "../actions/create-customer-portal"

type CheckoutSessionFormProps = {
  priceId: string
  children: ReactNode

  organizationId?: string | null
  activePriceId?: string | null
}

export const CheckoutSessionForm = ({
  organizationId,
  priceId,
  children,
  activePriceId,
}: CheckoutSessionFormProps) => {
  const [actionState, action] = useActionState(
    !activePriceId
      ? createCheckoutSession.bind(null, { organizationId, priceId })
      : createCustomerPortal.bind(null, organizationId),
    EMPTY_ACTION_STATE
  )

  const isActivePrice = activePriceId === priceId

  return (
    <Form action={action} actionState={actionState}>
      <Button
        type="submit"
        disabled={isActivePrice}
        className={clsx("flex flex-col", {
          "h-16": !!activePriceId,
        })}
      >
        {!activePriceId ? null : isActivePrice ? (
          <span>Current Plan</span>
        ) : (
          <span>Change plan</span>
        )}
        {children}
      </Button>
    </Form>
  )
}
