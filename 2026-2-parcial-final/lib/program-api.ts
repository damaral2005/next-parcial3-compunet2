import { NewProgram, Program } from "@/interfaces/program.interface";
import { cacheLife, cacheTag } from "next/cache";
import { api, ApiError } from "./api";

export async function getPrograms(limit: number = 1000){
    "use cache";
    cacheLife("minutes");
    cacheTag("programs");

    const {data} = await api.get<Program[]>("/program", {params: {limit}});
    return data;
}

export async function getProgram(id: string): Promise<Program | null>{
    "use cache";
    cacheLife("minutes");
    cacheTag("programs", `program-${id}`);

    try{
        const {data} = await api.get<Program>(`/program/${encodeURIComponent(id)}`);
        return data;
    }catch(error){
        if(error instanceof ApiError && (error.status === 404 || error.status === 400)) return null;
        throw error;
    }
}

export async function createProgram(program: NewProgram, token: string){
    const {data} = await api.post<Program>("/program", program, {
        headers : { Authorization : `Bearer ${token}`}
    });
    return data;
}

export async function assignStudents(programId: string, studentIds: string[], token: string){
    const {data} = await api.patch<Program>(`/program/${encodeURIComponent(programId)}/students`, {studentIds}, {
        headers : { Authorization : `Bearer ${token}`}
    });
    return data;
}

export type { NewProgram, Program };
