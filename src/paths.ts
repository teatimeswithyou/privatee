export const HomePath = () => "/"
export const ticketsPath = () => "/tickets"
export const ticketPath = (ticketId: string) => `${ticketsPath()}/${ticketId}`
export const ticketEditPath = (ticketId: string) =>
  `${ticketPath(ticketId)}/edit`

export const signUpPath = () => "/sign-up"
export const signInPath = () => "/sign-in"
export const resetPasswordPath = () => "/password-forgot"
