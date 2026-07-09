import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Customer from "@/models/Customer";

export async function GET() {
  try {
    await connectDB();

    const customers = await Customer.find();

    const totalCustomers = customers.length;

    const totalRevenue = customers.reduce(
      (sum, customer) => sum + (customer.budget || 0),
      0
    );

    const activeLeads = customers.filter(
      (customer) =>
        customer.status !== "Won" &&
        customer.status !== "Lost"
    ).length;

    const avgLeadScore =
      customers.length > 0
        ? Math.round(
            customers.reduce(
              (sum, customer) => sum + (customer.leadScore || 0),
              0
            ) / customers.length
          )
        : 0;

    return NextResponse.json({
      totalCustomers,
      totalRevenue,
      activeLeads,
      avgLeadScore,
    });

  } catch (error) {
    console.error("Dashboard Error:", error);

    return NextResponse.json(
      {
        message: "Failed to load dashboard",
      },
      {
        status: 500,
      }
    );
  }
}