import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import Customer from "@/models/Customer";

export async function GET() {
  try {
    await connectDB();

    const customers = await Customer.find();

    // ==============================
    // KPI Cards
    // ==============================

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
      totalCustomers > 0
        ? Math.round(
            customers.reduce(
              (sum, customer) =>
                sum + (customer.leadScore || 0),
              0
            ) / totalCustomers
          )
        : 0;

    // ==============================
    // Lead Status Distribution
    // ==============================

    const statusCounts = {
      Lead: 0,
      Qualified: 0,
      Proposal: 0,
      Negotiation: 0,
      Won: 0,
      Lost: 0,
    };

    customers.forEach((customer) => {
      if (
        customer.status &&
        customer.status in statusCounts
      ) {
        statusCounts[
          customer.status as keyof typeof statusCounts
        ]++;
      }
    });

    // ==============================
    // Monthly Revenue
    // ==============================

    const monthlyRevenue = Array(12).fill(0);

    customers.forEach((customer) => {
      if (!customer.createdAt) return;

      const month = new Date(
        customer.createdAt
      ).getMonth();

      monthlyRevenue[month] +=
        customer.budget || 0;
    });

    // ==============================
    // Won / Lost Deals
    // ==============================

    const wonDeals = customers.filter(
      (customer) => customer.status === "Won"
    ).length;

    const lostDeals = customers.filter(
      (customer) => customer.status === "Lost"
    ).length;

    const conversionRate =
      totalCustomers > 0
        ? Math.round(
            (wonDeals / totalCustomers) * 100
          )
        : 0;

    // ==============================
    // Revenue Growth
    // ==============================

    let revenueGrowth = 0;

    if (
      monthlyRevenue[10] > 0 &&
      monthlyRevenue[11] > 0
    ) {
      revenueGrowth = Math.round(
        ((monthlyRevenue[11] -
          monthlyRevenue[10]) /
          monthlyRevenue[10]) *
          100
      );
    }

    // ==============================
    // Top Customers
    // ==============================

    const topCustomers = [...customers]
      .sort(
        (a, b) =>
          (b.budget || 0) -
          (a.budget || 0)
      )
      .slice(0, 5)
      .map((customer) => ({
        id: customer._id,
        name: customer.name,
        company: customer.company,
        budget: customer.budget || 0,
        leadScore:
          customer.leadScore || 0,
        status: customer.status,
      }));

    // ==============================
    // Response
    // ==============================

    return NextResponse.json({
      totalCustomers,
      totalRevenue,
      activeLeads,
      avgLeadScore,

      statusCounts,

      monthlyRevenue,

      wonDeals,
      lostDeals,
      conversionRate,
      revenueGrowth,

      topCustomers,
    });

  } catch (error) {
    console.error("Dashboard Error:", error);

    return NextResponse.json(
      {
        message: "Dashboard Error",
      },
      {
        status: 500,
      }
    );
  }
}