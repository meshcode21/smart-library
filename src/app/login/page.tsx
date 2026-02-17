import { LoginForm } from "@/components/login-form"
import { cookies } from "next/headers"

export default async function Page() {
  const cookieStore = await cookies()
  const displayName = cookieStore.get("library-name")?.value || "Smart Library Demo"
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold">Welcome to {displayName}</h1>
          <p className="text-muted-foreground">Please log in to access library.</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
