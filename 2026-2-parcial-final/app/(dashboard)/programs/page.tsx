import { Paginator } from '@/components/Paginator'
import { ProgramTable } from '@/components/programs/ProgramTable'
import { SearchInput } from '@/components/SearchInput'
import { Section } from '@/components/Section'
import { getPrograms } from '@/lib/program-api'
import { filterPrograms } from '@/lib/program-list'
import { paginate } from '@/lib/student-list'
import { Metadata } from 'next'
import { Suspense } from 'react'

const PAGE_SIZE = 6;

export const metadata: Metadata = { title: "Programas" };

async function ProgramResults({searchParams}: Pick<PageProps<"/programs">, "searchParams">){
  const {q, page} = await searchParams;
  const term = typeof q === "string" ? q : "";

  const refinedList = filterPrograms(await getPrograms(), term);
  const {students: programs, current, totalPages, total} = paginate(refinedList, Number(page) || 1, PAGE_SIZE);

  return (
    <>
      {programs.length > 0 ? (
        <ProgramTable programs={programs}/>
      ) : (
        <p className='rounded-lg bg-white p-6 text-center text-slate-500'>No se encontraron programas</p>
      )}
      <footer className='flex flex-wrap items-center justify-between gap-3'>
        <p className='text-sm text-slate-500'>{`${total} programas`}</p>
        <Paginator
          basePath='/programs'
          page={current}
          totalPages={totalPages}
          params={term ? {q : term} : {}}
        />
      </footer>
    </>
  )
}

export default function ProgramsPage({searchParams}: PageProps<"/programs">) {
  return (
    <Section id="programs" title="Programas">
      <Suspense>
        <SearchInput placeholder='Busca por nombre o codigo' label='Buscar programas'/>
      </Suspense>
      <Suspense fallback={<p className='text-2xl text-gray-500'>Cargando programas...</p>}>
        <ProgramResults searchParams={searchParams}/>
      </Suspense>
    </Section>
  )
}
