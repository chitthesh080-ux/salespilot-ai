import axios from "axios";

export async function getCustomers() {
  const res = await axios.get("/api/customers");
  return res.data;
}


export async function createCustomer(data: any) {
  const res = await axios.post("/api/customers", data);
  return res.data;
}
export async function deleteCustomer(id: string) {
  await axios.delete(`/api/customers/${id}`);
}

export async function getCustomer(id: string) {
  const res = await axios.get(`/api/customers/${id}`);
  return res.data;
}

export async function updateCustomer(id: string, data: any) {
  const res = await axios.put(`/api/customers/${id}`, data);
  return res.data;
}

export async function addConversation(data: any) {
  const res = await axios.post(
    "/api/conversations",
    data
  );

  return res.data;
}

export async function getConversation(
  customerId: string
) {
  const res = await axios.get(
    `/api/conversations?customerId=${customerId}`
  );

  return res.data;
}
export async function saveConversation(data: {
  customerId: string;
  sender: string;
  message: string;
}) {
  const res = await axios.post(
    "/api/conversations",
    data
  );

  return res.data;
}

export async function getConversations(
  customerId: string
) {
  const res = await axios.get(
    `/api/conversations?customerId=${customerId}`
  );

  return res.data;
}
