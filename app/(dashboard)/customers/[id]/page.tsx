"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

import ProfileCard from "@/components/customers/ProfileCard";
import ConversationSection from "@/components/customers/ConversationSection";
import AISummary from "@/components/customers/AISummary";

export default function CustomerProfilePage() {
  const params = useParams();

  const customerId = params.id as string;

  const [conversation, setConversation] = useState("");

  return (
    <div className="p-8 space-y-8">

      <ProfileCard id={customerId} />

      <ConversationSection customerId={customerId} />
      <AISummary customerId={customerId} />

    </div>
  );
}