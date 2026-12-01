import React from 'react'

import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

function Login({ onLoginSuccess }) {

  const handleLogin = (e) => {
    e.preventDefault()

    // Basic frontend login demonstration
    onLoginSuccess()
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">

      <Card className="w-full max-w-sm">

        <CardHeader>
          <CardTitle>Welcome to RentEasy</CardTitle>

          <CardDescription>
            Enter your email below to login to your RentEasy account
          </CardDescription>

          <CardAction>
            <Button variant="link" type="button">
              Sign Up
            </Button>
          </CardAction>
        </CardHeader>

        <form onSubmit={handleLogin}>

          <CardContent>
            <div className="flex flex-col gap-6">

              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>

                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>

              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>

                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>

                <Input
                  id="password"
                  type="password"
                  required
                />
              </div>

            </div>
          </CardContent>

          <CardFooter className="flex-col gap-2">

            <Button type="submit" className="w-full">
              Login
            </Button>

            <Button variant="outline" type="button" className="w-full">
              Login with Google
            </Button>

          </CardFooter>

        </form>

      </Card>

    </div>
  )
}

export default Login