import { ApiClient }  from "../config/axiosConfig";
import type { latestRates } from "../types/interfacesRates";

export const GetRates = async(): Promise<latestRates[]> => {
    const data = await ApiClient.get<latestRates[]>("/currency/rates/recent");
    return data.data;
}