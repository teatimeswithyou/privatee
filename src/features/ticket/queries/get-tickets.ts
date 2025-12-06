import { initialTickets } from "@/data"
import { Ticket } from "../types"

export const getTickets = async (): Promise<Ticket[]> => {

  await new Promise(res=>setTimeout(res, 2000))

  return new Promise(resolve=>{
    resolve(initialTickets)
  })
}
