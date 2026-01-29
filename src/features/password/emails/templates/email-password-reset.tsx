import {
  Body,
  Button,
  Container,
  Head,
  Html,
  Section,
  Tailwind,
  Text,
} from "@react-email/components"

import { passwordResetPath } from "@/paths"

type EmailPasswordResetProps = {
  toName: string
  url: string
}

const EmailPasswordReset = ({ toName, url }: EmailPasswordResetProps) => {
  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="m-8 text-center font-sans">
          <Container>
            <Section>
              <Text>
                Hello {toName}, you have requested a reset your password. Click
                the button below to reset your password
              </Text>
            </Section>

            <Section>
              <Button
                className="m-2 rounded bg-black p-2 text-white"
                href={url}
              >
                Reset password
              </Button>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

EmailPasswordReset.PreviewProps = {
  toName: "Jhon Doe",
  url: `http://localhost:3000${passwordResetPath()}/abc123`,
}

export default EmailPasswordReset
