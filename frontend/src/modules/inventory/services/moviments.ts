import { ApiClient } from "../../../config/axiosConfig";
import type { ListMoviment, MovementPayload } from "../types/moviments";

export const GetMoviments = async (): Promise<ListMoviment[]> => {
    const data = await ApiClient.get<ListMoviment[]>("/inventory/moviments");
    return data.data;
}

export const PostMoviments = async(payload: MovementPayload) => {
    const data = await ApiClient.post("inventory/moviments", payload, {headers: {"Content-Type": "multipart/form-data"}});
    return data.data;
}