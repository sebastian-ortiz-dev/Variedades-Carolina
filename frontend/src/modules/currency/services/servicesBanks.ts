import type { BankItem, BankPayload, BankUpdate } from "../types/banks";
import { ApiClient } from "../../../config/axiosConfig";

export const GetBanks = async(): Promise<BankItem[]> => {
    const data = await ApiClient.get<BankItem[]>("/currency/banks");
    return data.data;
}

export const PostBank = async(payload: BankPayload) =>{
    const data = await ApiClient.post("/currency/banks", payload);
    return data;
}

export const PatchBank = async(payload: BankUpdate) =>{
    const data = await ApiClient.patch(`/currency/banks/${payload.id}`, {nombre: payload.payload.nombre, codigo_banco: payload.payload.codigo_banco});
    return data;
}

export const DeleteBank = async(id: string) => {
    const data = await ApiClient.delete(`/currency/banks/${id}`);
    return data;
}