import type { LatestRate, PaginatedRatesResponse, RatesQueryParams } from "../types/rates";
import { ApiClient } from "../../../config/axiosConfig";

export const GetLatestRate = async (): Promise<LatestRate> => {
    const data = await ApiClient.get<LatestRate>("/currency/rates/latest")
    return data.data
}

export const GetRates = async (payload: RatesQueryParams): Promise<PaginatedRatesResponse> => {
    const data = await ApiClient.get<PaginatedRatesResponse>("/currency/rates", {params: {page: payload.page, limit: payload.limit, from: payload.from, to:payload.to, q: payload.q}});
    return data.data;
}

export const PostUpdateRate = async () => {
    const data = await ApiClient.post("/currency/rates");
    return data;
}