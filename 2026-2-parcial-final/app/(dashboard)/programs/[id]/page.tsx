import { AssignStudentsForm } from '@/components/programs/AssignStudentsForm'
import { getProgram } from '@/lib/program-api'
import { getStudents } from '@/lib/student-api'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

export async function generateMetadata({params}: PageProps<"/programs/[id]">): Promise<Metadata>{
  const {id} = await params;
  const program = await getProgram(id);
  return {title: program?.name ?? "Programa no encontrado"};
}

async function ProgramDetail({params}: Pick<PageProps<"/programs/[id]">, "params">){
  const {id} = await params;
  const program = await getProgram(id);
  if(!program) notFound();

  const students = program.students ?? [];
  const assignedIds = new Set(students.map((student) => student.id));
  const availableStudents = (await getStudents())
    .filter((student) => !assignedIds.has(student.id))
    .map(({id, name, email}) => ({id, name, email}));

  return (
    <article className='space-y-3'>
      <h1 className='text-2xl font-bold'>{program.name}</h1>
      <p>Codigo: {program.code}</p>
      <p>Creditos: {program.credits}</p>
      <h2 className='text-xl font-bold'>Estudiantes</h2>
      {students.length > 0 ? (
        <ul className='space-y-1'>
          {students.map((student) => (
            <li key={student.id}>
              <span className='font-semibold'>{student.name}</span> <span className='text-slate-500'>{student.email}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className='text-slate-500'>Este programa no tiene estudiantes</p>
      )}
      <h2 className='text-xl font-bold'>Asignar estudiantes</h2>
      <AssignStudentsForm programId={program.id} students={availableStudents}/>
    </article>
  )
}

export default function ProgramDetailPage({params}: PageProps<"/programs/[id]">) {
  return (
    <Suspense fallback={<p>Cargando programa...</p>}>
      <ProgramDetail params={params}/>
    </Suspense>
  )
}
