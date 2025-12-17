"use client"

import { cloneElement, ReactElement } from "react"
import { VariantProps } from "class-variance-authority"
import clsx from "clsx"
import { LucideLoaderCircle } from "lucide-react"
import { useFormStatus } from "react-dom"

import { Button, buttonVariants } from "../ui/button"

type SubmitButtonProps = {
  label?: string
  icon?: ReactElement<HTMLElement>
  variant?: VariantProps<typeof buttonVariants>["variant"]
  size?: VariantProps<typeof buttonVariants>["size"]
}

export const SubmitButton = ({
  label,
  icon,
  variant,
  size,
}: SubmitButtonProps) => {
  const { pending } = useFormStatus()

  return (
    <Button disabled={pending} type="submit" variant={variant} size={size}>
      {pending && (
        <LucideLoaderCircle
          className={clsx("h-4 w-4 animate-spin", {
            "mr-2": !!label,
          })}
        />
      )}
      {label}
      {pending
        ? null
        : icon && (
            <span
              className={clsx({
                "ml-2": !!label,
              })}
            >
              {cloneElement(icon, {
                className: "h-4 w-4",
              })}
            </span>
          )}
    </Button>
  )
}
