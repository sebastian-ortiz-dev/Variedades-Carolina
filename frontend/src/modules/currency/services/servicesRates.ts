import type { LatestRate } from "../types/rates";
import { ApiClient } from "../../../config/axiosConfig";

export const GetLatestRate = async (): Promise<LatestRate> => {
    const data = await ApiClient.get<LatestRate>("/currency/rates/latest")
    return data.data
}

export const PostUpdateRate = async () => {
    const data = await ApiClient.post("/currency/rates")
    return data
}