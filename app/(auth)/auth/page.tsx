import { AuthPage } from "@/components/auth/AuthPage"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Roundi account or create a new one to start optimizing your deliveries.",
}

export default function Auth() {
  return <AuthPage />
}
