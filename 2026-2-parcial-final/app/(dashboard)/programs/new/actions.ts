"use server"

import { ApiError } from "@/lib/api";
import { createProgram } from "@/lib/program-api";
import { deleteSession, getToken } from "@/lib/session";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

export type ProgramFormState = {
    error?: string;
    values?: { name: string; code: string; credits: string };
};

const LOGIN_URL = "/login?from=/programs/new";

export async function createProgramAction(
    _prev: ProgramFormState, formData: FormData
): Promise<ProgramFormState> {
    const token = await getToken();
    if(!token) redirect(LOGIN_URL);

    const values = {
        name : String(formData.get("name") ?? "").trim(),
        code : String(formData.get("code") ?? "").trim(),
        credits : String(formData.get("credits") ?? "").trim()
    };

    let id: string;

    try{
        ({id} = await createProgram({...values, credits: Number(values.credits)}, token));
    }catch(error){
        if(!(error instanceof ApiError)) return { error: "Error inesperado, contacte a su admin", values };
        if(error.status === 401){
            await deleteSession();
            redirect(LOGIN_URL);
        }
        if(error.status === 403) return { error: "Solo un administrador puede crear programas", values };
        if(error.status === 409) return { error: "Ya existe un programa con ese nombre o codigo", values };
        return { error: error.message, values };
    }

    updateTag("programs");
    redirect(`/programs/${id}`);
}
