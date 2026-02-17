declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: "development" | "production"
      AWS_ACCESS_KEY: string
      AWS_SECRET_KEY: string
      AWS_BUCKET_NAME: string
      AWS_REGION: string
      AWS_ENDPOINT: string
      AWS_BUCKET_NAME: string
      NEXT_PUBLIC_STRIPE_PUBLIC_SHARE_KEY: string
      STRIPE_SECRET_KEY: string
      STRIPE_WEBHOOK_SECRET: string
    }
  }
}

export {}
