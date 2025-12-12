'use client'

import { useRoomCreation } from '@/hooks/use-room'
import { useSession } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { Button } from '../ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card'
import { Field, FieldGroup, FieldLabel } from '../ui/field'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'

const RoomForm = (
  { type }: { type?: 'create' | 'edit' } = { type: 'create' },
) => {
  const createRoom = useRoomCreation()
  const { session } = useSession()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const cardTitle = type === 'create' ? 'Create a new room' : 'Edit room'
  const cardDescription =
    type === 'create'
      ? 'Fill in the details below to create your room.'
      : 'Update the details of your room below.'
  const buttonLabel = type === 'create' ? 'Create' : 'Update'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Room Data:', { name, session, description })
    // createRoom.mutate({ name, userId: session?.user.id, description })
  }

  return (
    <div className={cn('flex flex-col gap-6')}>
      <Card>
        <CardHeader>
          <CardTitle>{cardTitle}</CardTitle>
          <CardDescription>{cardDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="room-name">Name</FieldLabel>
                <Input
                  id="room-name"
                  type="text"
                  placeholder="Room name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="description">Description</FieldLabel>
                <Textarea
                  id="description"
                  placeholder="Room description"
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Field>

              <Field>
                <Button type="button" onClick={handleSubmit}>
                  {buttonLabel}
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <button
        onClick={() => {
          console.log('test')
        }}
      >
        cosdkjfosdf
      </button>
    </div>
  )
}

export default RoomForm
