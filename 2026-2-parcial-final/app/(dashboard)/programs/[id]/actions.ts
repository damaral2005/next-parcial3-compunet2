"use server"

import { ApiError } from "@/lib/api";
import { assignStudents } from "@/lib/program-api";
import { deleteSession, getToken } from "@/lib/session";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

export type AssignStudentsState = { error?: string };

export async function assignStudentsAction(
    programId: string, _prev: AssignStudentsState, formData: FormData
): Promise<AssignStudentsState> {
    const loginUrl = `/login?from=${encodeURIComponent(`/programs/${programId}`)}`;
    const token = await getToken();
    if(!token) redirect(loginUrl);

    const studentIds = formData.getAll("studentIds").map(String);
    if(studentIds.length === 0) return { error: "Selecciona al menos un estudiante" };

    try{
        await assignStudents(programId, studentIds, token);
    }catch(error){
        if(!(error instanceof ApiError)) return { error: "Error inesperado, contacte a su admin" };
        if(error.status === 401){
            await deleteSession();
            redirect(loginUrl);
        }
        if(error.status === 403) return { error: "Solo un administrador puede asignar estudiantes" };
        return { error: error.message };
    }

    updateTag("programs");
    updateTag(`program-${programId}`);
    return {};
}
