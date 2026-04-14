import KanbanBoard from "@/components/kanbanBoard"
import { getSession } from "@/lib/auth/auth"
import connectDB from "@/lib/db"
import { Board } from "@/lib/models"
import { redirect } from "next/navigation"
import { Suspense } from "react"


async function getBoard(userId: string){
  "use cache"
   await connectDB()

      const board1 = await Board.findOne({
        userId: userId,
        name: "Job hunt",
      }).populate({
        path: "columns",
        populate: {
          path: "jobApplications"
        }
      })
      if(!board1) return null
    const board = JSON.parse(JSON.stringify(board1))

    return board
}

async function DashboardPage(){
    const session = await getSession()
    const board = await getBoard(session?.user.id ?? "")
      if(!session?.user){
        redirect("/sign-in")
      }
        return (
    <div className="min-h-screen bg-gray-200">
      <div className="container mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-black">Job hunt</h1>
          <p className="text-gray-600">Track your job application</p>
        </div>
        <KanbanBoard board={board} userId={session.user.id}/>
      </div>
    </div>
  )
}

export default async function Dashboard() {
    
     return (
        <Suspense fallback={<p>Loading...</p>}>
          <DashboardPage/>
        </Suspense>
     )

}
