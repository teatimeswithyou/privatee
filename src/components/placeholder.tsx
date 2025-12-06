import { cloneElement, ReactElement } from "react"
import { LucideFrown } from "lucide-react"

type PlaceholderProps = {
  label: string
  icon?: ReactElement<HTMLElement>
  button?: ReactElement<HTMLElement>
}
export const Placeholder = ({
  label,
  icon = <LucideFrown size={40} />,
  button = <div className="h=10" />,
}: PlaceholderProps) => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-y-2 self-center">
      {cloneElement(icon, {
        className: "w-16 h-16",
      })}
      <h2 className="text-center text-lg">{label}</h2>
      {cloneElement(button, {
        className: "h-10",
      })}
    </div>
  )
}
