"use client";

interface Props {
  title: string;
  description: string;
  onClick: () => void;
}

export default function PromptCard({
  title,
  description,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className="rounded-2xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg"
    >
      <h3 className="mb-2 text-lg font-semibold">
        {title}
      </h3>

      <p className="text-sm text-slate-500">
        {description}
      </p>
    </button>
  );
}