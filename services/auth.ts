import axios from "axios";

const api = axios.create({
  withCredentials: true,
});

export async function login(data: {
  email: string;
  password: string;
}) {
  const res = await api.post("/api/auth/login", data);
  return res.data;
}

export async function register(data: {
  name: string;
  email: string;
  password: string;
}) {
  const res = await api.post("/api/auth/register", data);
  return res.data;
}