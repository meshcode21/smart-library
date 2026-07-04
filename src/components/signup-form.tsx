"use client"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { LoaderCircle } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {

  const router = useRouter();
  const [isConfirmPasswordValid, setIsConfirmPasswordValid] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true);
    // Handle form submission logic here
    const formData = new FormData(event.currentTarget)
    
    const name = formData.get("name")
    const email = formData.get("email")
    const password = formData.get("password")
    const confirmPassword = formData.get("confirm-password")

    if (password !== confirmPassword) {
      setIsConfirmPasswordValid(false);
      setIsLoading(false);
      return;
    }
    setIsConfirmPasswordValid(true);

    try{
      const res = await fetch("/api/users/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });
      
      if (!res.ok) {
        // Handle error response from the server
        const errorData = await res.json();
        console.error("Signup failed:", errorData);
        toast.error(errorData.message || "Signup failed. Please try again.");
      } else {
        const responseData = await res.json();
        console.log(responseData);
        toast.success("Account created successfully! Please log in.");
        router.push("/login")
      }
    }catch(error){
      console.error("Error during signup:", error);
    }finally{
      setIsLoading(false);
    }



  }

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Full Name</FieldLabel>
              <Input name="name" id="name" type="text" placeholder="John Doe" required />
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input
                id="password"
                name="password"
                type="password"
                className={!isConfirmPasswordValid ? "border-destructive" : ""}
                required />
              <FieldDescription>
                Must be at least 8 characters long.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="confirm-password">
                Confirm Password
              </FieldLabel>
              <Input id="confirm-password" name="confirm-password" type="password"
                className={!isConfirmPasswordValid ? "border-destructive" : ""}
                required />
              <FieldDescription>
                {isConfirmPasswordValid ? "Please confirm your password." : (
                  <span className="text-destructive">Passwords do not match.</span>
                )}

              </FieldDescription>
            </Field>
            <FieldGroup>
              <Field>
                <Button type="submit">
                  {isLoading ? (
                    <span className="flex items-center">
                      Creating Account...
                      <LoaderCircle className="ml-2 animate-spin" />
                    </span>
                  ) : "Create Account"}
                </Button>
                <Button variant="outline" type="button">
                  Sign up with Google
                </Button>
                <FieldDescription className="px-6 text-center">
                  Already have an account? <Link href="/login">Sign in</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
