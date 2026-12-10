"use client";

import { useParams } from "next/navigation";

import ProfileCard from "@/components/customers/ProfileCard";
import ConversationSection from "@/components/customers/ConversationSection";
import AISummary from "@/components/customers/AISummary";

export default function CustomerProfilePage() {
  const params = useParams();

  const customerId = params.id as string;

  return (
    <div className="min-h-screen bg-slate-50">

      <div className="max-w-7xl mx-auto p-8 space-y-8">

        {/* Customer Profile */}
        <ProfileCard id={customerId} />

        {/* CRM Workspace */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Chat Section */}
          <div className="lg:col-span-2">

            <ConversationSection
              customerId={customerId}
            />

          </div>

          {/* AI Copilot */}
          <div>

            <AISummary
              customerId={customerId}
            />

          </div>

        </div>

      </div>

    </div>
  );
}