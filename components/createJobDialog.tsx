import { Plus } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog"
import { Button } from "./ui/button"
import { Label } from "./ui/label"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import { useState } from "react"
import CreateJobApplication from "@/lib/actions/jobApplication"

interface CreateDialogProps{
  boardId: string,
  columnId: string
}

const Initial = {company: "", position: "", location: "", notes: "", salary: "", jobUrl: "", tags: "", description: ""}

export default function CreateJobDialog({columnId, boardId}: CreateDialogProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState(Initial)

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>){
    e.preventDefault()
    try {
      const result = await CreateJobApplication({...formData, columnId, boardId, tags: formData.tags.split(",").map((tag) => tag.trim()).filter((tag) => tag.length > 0)})
      if(!result){
      setFormData(Initial)
      setOpen(false)
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button variant={"outline"} className="w-full rounded-lg mb-4 justify-start text-muted-foreground border-dashed border-2 hover:bg-muted-50/50 hover:border-solid cursor-pointer">
        <Plus className="mr-2 w-4 h-4"/>
        Add job
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add job Application</DialogTitle>
          <DialogDescription>Track a new job application</DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="company">Company*</Label>
                <Input id="company" required className="rounded-lg" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})}/>
              </div>
                <div className="space-y-2">
                <Label htmlFor="position">Position*</Label>
                <Input id="position" required className="rounded-lg" value={formData.position} onChange={(e) => setFormData({...formData, position: e.target.value})}/>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" className="rounded-lg" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})}/>
              </div>
                <div className="space-y-2">
                <Label htmlFor="salary">Salary</Label>
                <Input id="salary" placeholder="e.g., $100k - $150k" className="rounded-lg" value={formData.salary} onChange={(e) => setFormData({...formData, salary: e.target.value})}/>
              </div>
            </div>
              <div className="space-y-2">
                <Label htmlFor="Job url">Job Url</Label>
                <Input id="Job url" placeholder="https://..."  type="url" className="rounded-lg" value={formData.jobUrl} onChange={(e) => setFormData({...formData, jobUrl: e.target.value})}/>
              </div>
                <div className="space-y-2">
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input id="tags" placeholder="React, Tailwind, Next.js" className="rounded-lg" value={formData.tags} onChange={(e) => setFormData({...formData, tags: e.target.value})}/>
              </div>
                <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" rows={3} placeholder="Brief description of the role..." className="rounded-lg" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}/>
              </div>
                 <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" rows={4} className="rounded-lg" value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})}/>
              </div>
          </div>
          <DialogFooter>
            <Button type="submit" className="rounded-lg cursor-pointer">Add Application</Button>
            <Button variant={"outline"} type="button" onClick={() => setOpen(false)}>Cancel</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
