import axios from "axios";

const api = axios.create({
  withCredentials: true,
});

export interface LoginResponse {
  success: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    role: "sales" | "customer";
  };
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role?: "sales" | "customer";
}

export async function login(data: {
  email: string;
  password: string;
}): Promise<LoginResponse> {
  const res = await api.post<LoginResponse>(
    "/api/auth/login",
    data
  );

  return res.data;
}

export async function register(
  data: RegisterData
) {
  const res = await api.post(
    "/api/auth/register",
    data
  );

  return res.data;
}

export default api;