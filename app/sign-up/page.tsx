'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { signUp } from "@/lib/auth/authClient"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function SignUp() {
  const [name, setName] = useState("")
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
      const result = await signUp.email({
        name,
        email,
        password
      })
      if(result.error){
        setError(result.error.message ?? "Failed to signup")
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
          <CardTitle className="text-2xl font-bold text-black">Sign Up</CardTitle>
            <CardDescription className="text-gray-700">
              Create an account to start tracking your job application 
            </CardDescription>
        </CardHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (<div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">{error}</div>)}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-600">Name</Label>
                <Input onChange={(e) => setName(e.target.value)} value={name} placeholder="Jhon Doe" id="name" type="text" required className="border-gray-300 focus:border-primary focus:ring-primary rounded-lg"/>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-600">Email</Label>
                <Input onChange={(e) => setEmail(e.target.value)} value={email}  placeholder="Jhon@email.com" id="email" type="email" required className="border-gray-300 focus:border-primary focus:ring-primary rounded-lg"/>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-600">Password</Label>
                <Input onChange={(e) => setPassword(e.target.value)} value={password} placeholder="********" id="password" type="password" required minLength={8} className="border-gray-300 focus:border-primary focus:ring-primary rounded-lg"/>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button className="w-full bg-primary hover:bg-primary/90 rounded-lg cursor-pointer" type="submit" disabled={loading}>{loading ? "Creating Account ..." : "Sign Up"}</Button>
            <p className="text-center text-sm text-gray-600">Already have an account? <Link href={"/signIn"} className="font-medium text-primary hover:underline">Sign In</Link></p>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
