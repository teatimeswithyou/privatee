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

import { emailInvitationPath } from "@/paths"

type EmailInvitationProps = {
  fromUser: string
  fromOrganization: string
  url: string
}

const EmailInvitation = ({
  fromUser,
  fromOrganization,
  url,
}: EmailInvitationProps) => {
  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="m-8 text-center font-sans">
          <Container>
            <Section>
              <Text>
                Hello there, {fromUser} invited you to join {fromOrganization}
                Click the link below to accept your invitation
              </Text>
            </Section>

            <Section>
              <Button
                className="m-2 rounded bg-black p-2 text-white"
                href={url}
              >
                Accept Invitation
              </Button>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

EmailInvitation.PreviewProps = {
  fromUser: "Jhon Doe",
  fromOrganization: "Timea",
  url: `http://localhost:3000${emailInvitationPath()}/abc123`,
}

export default EmailInvitation
