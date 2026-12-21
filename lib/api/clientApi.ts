import { api } from "./api";
import type { User } from "@/types/user";

export interface RegisterParams {
  email: string;
  password: string;
}

export interface SessionResponse {
  success: boolean;
}

export const register = async (data : RegisterParams): Promise<User> => {
  const response = await api.post<User>(`/auth/register`, data);
  return response.data;
};

export const login = async (data : RegisterParams): Promise<User> => {
  const response = await api.post<User>(`/auth/login`, data);
  return response.data;
};

export const checkSession = async (): Promise<SessionResponse> => {
  const response = await api.get<SessionResponse>(`/auth/session`);
  return response.data;
}

export const logout = async (): Promise<void> => {
  await api.post<void>(`/auth/logout`);
}

export const getMe = async (): Promise<User> => {
  const response = await api.get<User>(`/users/me`);
  return response.data;
}

export const updateMe = async (data: User): Promise<User> => {
  const response = await api.patch<User>(`/users/me`, data);
  return response.data;
}