import { ApiClient }  from "../config/axiosConfig";
import type { productCount, productsMinimum } from "../types/interfaceProductCount";

export const GetCountInventory = async(): Promise<productCount> => {
    const data = await ApiClient.get<productCount>("/inventory/products/alerts");
    return data.data;
}

export const GetMinimumInventory = async(): Promise<productsMinimum[]> =>{
    const data = await ApiClient.get<productsMinimum[]>("/inventory/products/low-stock");
    return data.data;
}