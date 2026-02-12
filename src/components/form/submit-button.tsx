"use client"

import { cloneElement, ReactElement } from "react"
import { VariantProps } from "class-variance-authority"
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
      {pending ? (
        <LucideLoaderCircle className={"h-4 w-4 animate-spin"} />
      ) : icon ? (
        <>
          {cloneElement(icon, {
            className: "h-4 w-4",
          })}
        </>
      ) : null}
      {label}
    </Button>
  )
}
