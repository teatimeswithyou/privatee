import { ZodError } from "zod"

export type ActionState = {
  message: string
  payload?: FormData
  fieldErrors: Record<string, string[]>
}

export const fromErrorToActionState = (
  error: unknown,
  formData: FormData
): ActionState => {
  // console.log("error.flatten().fieldErrors: ", error.flatten().fieldErrors)

  if (error instanceof ZodError) {
    return {
      message: "",
      fieldErrors: error.flatten().fieldErrors,
      payload: formData,
    }
  } else if (error instanceof Error) {
    return {
      message: error.message,
      fieldErrors: {},
      payload: formData,
    }
  }
  {
    return {
      message: "An unknown error accured",
      fieldErrors: {},
      payload: formData,
    }
  }
}
