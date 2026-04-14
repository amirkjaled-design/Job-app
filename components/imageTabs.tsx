'use client'

import { useState } from "react"
import { Button } from "./ui/button"
import Image from "next/image"


export default function ImageTabs() {
     const [activeTabs, setActivaTabs] = useState("organize")
  return (
    <section className="border-t bg-gray-200 py-16">
        <div className="container mx-auto px-4">
            <div className="mx-auto max-w-6xl">
                <div className="flex gap-2 justify-center mb-8">
                    <Button onClick={() => setActivaTabs("organize")} className={`rounded-lg px-6 py-3 text-sm transition-colors font-medium ${activeTabs === "organize" ? "bg-primary text-white" : "bg-gray-50 text-gray-600 hover:bg-gray-200"}`}>Organize Applications</Button>
                    <Button onClick={() => setActivaTabs("hired")} className={`rounded-lg px-6 py-3 text-sm transition-colors font-medium ${activeTabs === "hired" ? "bg-primary text-white" : "bg-gray-50 text-gray-600 hover:bg-gray-200"}`}>Get Hired</Button>
                    <Button onClick={() => setActivaTabs("boards")} className={`rounded-lg px-6 py-3 text-sm transition-colors font-medium ${activeTabs === "boards" ? "bg-primary text-white" : "bg-gray-50 text-gray-600 hover:bg-gray-200"}`}>Manage Boards</Button>
                </div>
                <div className="mx-auto overflow-hidden max-w-5xl rounded-lg border border-white shadow-xl">
                    {activeTabs === "organize" && (
                        <Image src={"/heroImages/hero1.png"} alt="image 1"width={1200} height={800}/>
                    )}
                     {activeTabs === "hired" && (
                        <Image src={"/heroImages/hero2.png"} alt="image 2"width={1200} height={800}/>
                    )}
                     {activeTabs === "boards" && (
                        <Image src={"/heroImages/hero3.png"} alt="image 3"width={1200} height={800}/>
                    )}
                </div>
            </div>
        </div>
    </section>
  )
}
