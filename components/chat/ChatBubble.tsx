"use client";

import {
  User,
  Briefcase,
  CheckCheck,
} from "lucide-react";

interface Props {
  sender: string;
  message: string;
  createdAt: string;
}

export default function ChatBubble({
  sender,
  message,
  createdAt,
}: Props) {
  const isCustomer = sender === "customer";

  return (
    <div
      className={`flex ${
        isCustomer
          ? "justify-start"
          : "justify-end"
      }`}
    >
      <div
        className={`flex max-w-[75%] items-end gap-3 ${
          isCustomer
            ? "flex-row"
            : "flex-row-reverse"
        }`}
      >
        {/* Avatar */}

        <div
          className={`flex h-10 w-10 items-center justify-center rounded-full shadow ${
            isCustomer
              ? "bg-slate-200 text-slate-700"
              : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
          }`}
        >
          {isCustomer ? (
            <User size={18} />
          ) : (
            <Briefcase size={18} />
          )}
        </div>

        {/* Bubble */}

        <div
          className={`rounded-3xl px-5 py-4 shadow transition-all hover:shadow-lg ${
            isCustomer
              ? "rounded-bl-md border bg-white"
              : "rounded-br-md bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
          }`}
        >
          <p className="whitespace-pre-wrap break-words leading-7">
            {message}
          </p>

          <div
            className={`mt-3 flex items-center justify-end gap-1 text-[11px] ${
              isCustomer
                ? "text-slate-500"
                : "text-blue-100"
            }`}
          >
            <span>
              {new Date(createdAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>

            {!isCustomer && (
              <CheckCheck
                size={14}
                className="ml-1"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}