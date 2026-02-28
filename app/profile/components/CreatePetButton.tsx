"use client"
import { createPet } from "@/app/actions/CreatePetAction"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useActionState } from "react"

export function CreatePetButton() {
  return (
    <Dialog>
      <form action={createPet}>
        <DialogTrigger asChild>
          <Button className="cursor-pointer" variant="outline">Open Dialog</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Add your pet</DialogTitle>
            <DialogDescription>
              Fill the form to add a new pet to your profile.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup className="gap-1">
            <Field>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" defaultValue="" placeholder="Rex"/>
            </Field>
            <Field>
              <Label htmlFor="type">type</Label>
              <Input id="type" name="type" defaultValue="" placeholder="Dog" />
            </Field>
            <Field>
              <Label htmlFor="type">breed</Label>
              <Input id="breed" name="breed" defaultValue="" placeholder="Golden Retriever" />
            </Field>
            <Field>
              <Label htmlFor="age">age</Label>
              <Input id="age" name="age" defaultValue="" placeholder="5" />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="cursor-pointer" variant="outline">Cancel</Button>
            </DialogClose>
            <Button className="cursor-pointer" type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
