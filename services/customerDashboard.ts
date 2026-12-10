import axios from "axios";

export async function getCustomerDashboard() {
  const res = await axios.get(
    "/api/customer-dashboard",
    {
      withCredentials: true,
    }
  );

  return res.data;
}