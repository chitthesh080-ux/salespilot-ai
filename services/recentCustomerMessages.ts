import axios from "axios";

export interface RecentCustomerMessage {
  _id: string;
  customerId: string;
  customerName: string;
  customerCompany?: string;
  message: string;
  createdAt: string;
}

export async function getRecentCustomerMessages(): Promise<
  RecentCustomerMessage[]
> {
  const res = await axios.get("/api/conversations/recent");
  return res.data;
}
