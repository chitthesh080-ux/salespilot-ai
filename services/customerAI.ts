import axios from "axios";

export async function askCustomerAI(
  customer: any,
  question: string
) {
  const res = await axios.post(
    "/api/ai/customer",
    {
      customer,
      question,
    }
  );

  return res.data;
}