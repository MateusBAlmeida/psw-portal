import { api } from "./api";

export interface ChangePasswordRequest {
  username: string;
  oldPassword: string;
  newPassword: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
}

export async function changePassword(
  data: ChangePasswordRequest
): Promise<ApiResponse> {

  const response = await api.post<ApiResponse>(
    "/password/change",
    data
  );

  return response.data;
}