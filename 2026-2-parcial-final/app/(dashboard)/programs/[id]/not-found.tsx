import Link from 'next/link'

export default function ProgramNotFound() {
  return (
    <div className='space-y-3'>
      <h2 className='text-2xl font-bold'>Programa no encontrado</h2>
      <Link href="/programs" className='text-blue-600 hover:underline'>Volver a programas</Link>
    </div>
  )
}
