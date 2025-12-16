import Link from "next/link"
import { SignUpForm } from "@/features/auth/components/sign-up-form"
import { signInPath } from "@/paths"

import { CardCompact } from "@/components/card-compact"

const SignUpPage = () => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <CardCompact
        title="Sign up"
        description="Create an account to get started"
        className="w-full max-w-[420px] animate-fade-in-from-top"
        content={<SignUpForm />}
        footer={
          <Link className="text-sm text-muted-foreground" href={signInPath()}>
            Have an account? Sign In now
          </Link>
        }
      />
    </div>
  )
}

export default SignUpPage
