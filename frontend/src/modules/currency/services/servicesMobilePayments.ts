import type { MobilePaymentItem, CreateMobilePaymentPayload, UpdateMobilePaymentPayload } from "../types/mobilePayments";
import { ApiClient } from "../../../config/axiosConfig";

export const GetMobilePayments = async(active: boolean): Promise<MobilePaymentItem[]> => {
    const data = await ApiClient.get<MobilePaymentItem[]>("/currency/mobile-payments", {params: {activo: active}});
    return data.data;
}

export const PostMobilePayments = async(payload: CreateMobilePaymentPayload) =>{
    const data = await ApiClient.post("/currency/mobile-payments", payload);
    return data;
}

export const PatchMobilePayments = async(payload: UpdateMobilePaymentPayload) =>{
    const data = await ApiClient.patch(`/currency/mobile-payments/${payload.id}`, {cedula_rif: payload.cedula_rif, id_banco: payload.id_banco, telefono: payload.telefono, tipo: payload.tipo, id_user: payload.id_user});
    return data;
}

export const DeleteMobilePayments = async(id: string) => {
    const data = await ApiClient.delete(`/currency/mobile-payments/${id}`);
    return data;
}