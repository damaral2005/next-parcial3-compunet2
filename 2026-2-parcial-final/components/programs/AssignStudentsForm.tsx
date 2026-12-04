"use client"
import { assignStudentsAction, AssignStudentsState } from '@/app/(dashboard)/programs/[id]/actions'
import { Student } from '@/interfaces/student.interface'
import { useActionState } from 'react'
import { SubmitButton } from '../form-ui/SubmitButton'

type AssignStudentsFormProps = {
    programId: string;
    students: Pick<Student, "id" | "name" | "email">[];
}

const initialState: AssignStudentsState = {};

export const AssignStudentsForm = ({programId, students}: AssignStudentsFormProps) => {
  const [state, formAction, pending] = useActionState(assignStudentsAction.bind(null, programId), initialState);

  return (
    <form action={formAction} className='grid max-w-md gap-4'>
        <div className='grid max-h-72 gap-2 overflow-y-auto rounded-lg bg-white p-4'>
            {students.map((student) => (
                <label key={student.id} className='flex items-center gap-2 text-sm'>
                    <input type="checkbox" name='studentIds' value={student.id} />
                    {student.name} ({student.email})
                </label>
            ))}
        </div>
        {state.error && (
            <p role='alert' className='text-sm text-red-500'>
                {state.error}
            </p>
        )}
        <SubmitButton pending={pending} pendingText='Asignando estudiantes...'>
            Asignar estudiantes
        </SubmitButton>
    </form>
  )
}
