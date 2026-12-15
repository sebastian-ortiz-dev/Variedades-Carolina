import { ApiClient }  from '../../../config/axiosConfig';
import type { UserDataEntry, UserDataResponse, UserListResponse }  from '../types/interfaces';

export const GetListUsers = async (): Promise<UserListResponse[]> =>{
    const data = await ApiClient.get<UserListResponse[]>("/auth/users");
    return data.data;
}

export const PostUserByEmail = async (payload: UserDataEntry): Promise<UserDataResponse> => {
    const data = await ApiClient.post<UserDataResponse>("/auth/login", payload);
    return data.data;
};
