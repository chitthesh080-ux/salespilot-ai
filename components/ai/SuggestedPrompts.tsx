"use client";

import PromptCard from "./PromptCard";

interface Props {
  onSelect: (prompt: string) => void;
}

const prompts = [
  {
    title: "Generate Proposal",
    description: "Create a proposal for a customer.",
    prompt: "Generate a proposal for Rahul Enterprises.",
  },
  {
    title: "Follow-up Email",
    description: "Write a professional follow-up email.",
    prompt: "Generate a follow-up email.",
  },
  {
    title: "Meeting Summary",
    description: "Summarize the latest meeting.",
    prompt: "Summarize today's meeting.",
  },
  {
    title: "Sentiment Analysis",
    description: "Analyze customer sentiment.",
    prompt: "Analyze customer sentiment.",
  },
  {
    title: "Closing Probability",
    description: "Predict the chance of winning.",
    prompt: "Predict closing probability.",
  },
  {
    title: "Sales Forecast",
    description: "Forecast next month's sales.",
    prompt: "Forecast next month's revenue.",
  },
];

export default function SuggestedPrompts({
  onSelect,
}: Props) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

      {prompts.map((item) => (

        <PromptCard
          key={item.title}
          title={item.title}
          description={item.description}
          onClick={() => onSelect(item.prompt)}
        />

      ))}

    </div>
  );
}