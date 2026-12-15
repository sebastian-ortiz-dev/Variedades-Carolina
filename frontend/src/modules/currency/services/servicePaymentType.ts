import type { PaymentTypeItem } from "../types/paymentTypes";
import { ApiClient } from "../../../config/axiosConfig";

export const GetPayments = async(): Promise<PaymentTypeItem[]> => {
    const data = await ApiClient.get<PaymentTypeItem[]>("/currency/payment-types");
    return data.data;
}