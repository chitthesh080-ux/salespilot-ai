import axios from "axios";

export async function getProfile() {
  const res = await axios.get(
    "/api/profile"
  );

  return res.data;
}

export async function updateProfile(
  data: any
) {
  const res = await axios.put(
    "/api/profile",
    data
  );

  return res.data;
}