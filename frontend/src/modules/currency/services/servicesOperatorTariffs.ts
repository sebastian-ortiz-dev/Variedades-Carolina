import type { OperatorTariffItem, OperatorTariffPayload, OperatorTariffUpdatePayload } from "../types/operatorTariffs";
import { ApiClient } from "../../../config/axiosConfig";

export const GetOperatorTariffs = async(): Promise<OperatorTariffItem[]> => {
    const data = await ApiClient.get<OperatorTariffItem[]>("/currency/operator-tariffs");
    return data.data;
}

export const PostOperatorTariff = async(payload: OperatorTariffPayload) => {
    const data = await ApiClient.post("/currency/operator-tariffs", payload);
    return data;
}

export const PatchOperatorTariff = async(payload: OperatorTariffUpdatePayload) => {
    const data = await ApiClient.patch(`/currency/operator-tariffs/${payload.operadora}`, {tarifas: payload.tarifas});
    return data;
}

export const DeleteOperatorTariff = async(operadora: string) => {
    const data = await ApiClient.delete(`/currency/operator-tariffs/${operadora}`);
    return data;
}
