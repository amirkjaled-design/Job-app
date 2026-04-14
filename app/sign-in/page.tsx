

'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { signIn } from "@/lib/auth/authClient"
import { useState } from "react"
import { useRouter } from "next/navigation"


export default function SignIn() {
   const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const router = useRouter()
     async function handleSubmit(e: React.FormEvent){
        e.preventDefault()
        setError("")
        setLoading(true)
        try {
          const result = await signIn.email({
            email,
            password
          })
          if(result.error){
            setError(result.error.message ?? "Failed to signin")
          }else{
            router.push("/dashboard")
          }
        } catch (error) {
          setEmail("An Unexpected error has occurred")
        }finally{
          setLoading(false)
        }
      } 
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gray-200 p-4">
      <Card className="w-full max-w-lg border-gray-200 shadow-lg rounded-lg">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-black">Sign In</CardTitle>
            <CardDescription className="text-gray-700">
              Enter your credentials to access your account
            </CardDescription>
        </CardHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
             {error && (<div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">{error}</div>)}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-600">Email</Label>
                <Input placeholder="Jhon@email.com" id="email" type="email" required onChange={(e) => setEmail(e.target.value)} value={email} className="border-gray-300 focus:border-primary focus:ring-primary rounded-lg"/>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-600">Password</Label>
                <Input placeholder="********" id="password" type="password" required minLength={8} onChange={(e) => setPassword(e.target.value)} value={password} className="border-gray-300 focus:border-primary focus:ring-primary rounded-lg"/>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button className="w-full bg-primary hover:bg-primary/90 rounded-lg cursor-pointer" type="submit" disabled={loading}>{loading ? "Logging in ..." : "Sign In"}</Button>
            <p className="text-center text-sm text-gray-600">Dont' have an account? <Link href={"/signUp"} className="font-medium text-primary hover:underline">Sign Up</Link></p>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}