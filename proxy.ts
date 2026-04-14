import { NextRequest, NextResponse } from "next/server";
import { getSession } from "./lib/auth/auth";




export default async function proxy(request: NextRequest) {

    const session = await getSession()

    const isSignin = request.nextUrl.pathname.startsWith("/sign-in")
    const isSignup = request.nextUrl.pathname.startsWith("/sign-up")

    if((isSignin || isSignup) && session?.user){
        return NextResponse.redirect(new URL("/dashboard", request.url))
    }

  return NextResponse.next()
}
