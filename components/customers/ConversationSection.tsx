"use client";

import { useState } from "react";
import {
  saveConversation,
  getConversations,
} from "@/services/customer";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ConversationSection({
  customerId,
}: {
  customerId: string;
}) {
  const [message, setMessage] = useState("");

  const [sender, setSender] = useState("customer");

  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ["conversation", customerId],
    queryFn: () => getConversations(customerId),
  });

  const mutation = useMutation({
    mutationFn: saveConversation,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["conversation", customerId],
      });

      setMessage("");
    },
  });

  return (
    <div className="space-y-6">

      <h2 className="text-2xl font-bold">
        Conversation
      </h2>

      <div className="space-y-3 border rounded-xl p-5 h-96 overflow-y-auto">

        {data?.map((msg: any) => (
          <div
            key={msg._id}
            className={`p-3 rounded-xl ${
              msg.sender === "customer"
                ? "bg-blue-100"
                : "bg-green-100"
            }`}
          >
            <strong>
              {msg.sender}
            </strong>

            <p>{msg.message}</p>
          </div>
        ))}

      </div>

      <select
        value={sender}
        onChange={(e) =>
          setSender(e.target.value)
        }
        className="border p-2 rounded-lg"
      >
        <option value="customer">
          Customer
        </option>

        <option value="sales">
          Sales
        </option>
      </select>

      <Input
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        placeholder="Enter message..."
      />

      <Button
        onClick={() =>
          mutation.mutate({
            customerId,
            sender,
            message,
          })
        }
      >
        Add Message
      </Button>

    </div>
  );
}