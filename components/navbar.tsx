"use client"

import { Briefcase } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { useSession } from "@/lib/auth/authClient";
import { DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";
import Signout from "./sign-out-btn";

export default function Navbar() {
    const {data: session} = useSession()
  return (
    <nav className="border-b border-gray-400 bg-white">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
            <Link href={"/"} className="flex items-center gap-2 text-xl text-primary font-semibold">
            <Briefcase/> Application tracker
            </Link>
            {session?.user ? (<>
               <Link href={"/dashboard"}>
                    <Button className="hover:text-black text-primary" variant={"ghost"}>Dashboard</Button>
                </Link>
                <DropdownMenu>
                    <DropdownMenuTrigger>
                        <Button variant={"ghost"} className="h-8 w-8 rounded-full">
                            <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-primary text-white">{session.user.name[0].toUpperCase()}</AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end">
                        <DropdownMenuLabel className="font-normal">
                            <div className="flex flex-col space-y-1">
                                <p className="font-medium text-sm leading-none">{session.user.name}</p>
                                <p className="leading-none text-xs text-muted-foreground">{session.user.email}</p>
                            </div>
                        </DropdownMenuLabel>
                        <Signout/>
                    </DropdownMenuContent>
                </DropdownMenu>
                </>
                 ) : (
                 <div className="flex itams-center gap-4">
                
                <Link href={"/sign-in"}>
                    <Button className="hover:text-black text-primary" variant={"ghost"}>SignIn</Button>
                </Link>
                <Link href={"/sign-up"}>
                    <Button className="hover:bg-primary/90 bg-primary rounded-md px-8">SignUp</Button>
                </Link>
            </div>
                     )}
           
        </div>
    </nav>
  )
}
