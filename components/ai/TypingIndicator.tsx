"use client";

export default function TypingIndicator() {
  return (
    <div className="flex gap-3">

      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white">
        🤖
      </div>

      <div className="rounded-3xl bg-white px-5 py-4 shadow">

        <div className="flex gap-2">

          <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400"></span>

          <span
            className="h-2 w-2 animate-bounce rounded-full bg-slate-400"
            style={{
              animationDelay: ".2s",
            }}
          ></span>

          <span
            className="h-2 w-2 animate-bounce rounded-full bg-slate-400"
            style={{
              animationDelay: ".4s",
            }}
          ></span>

        </div>

      </div>

    </div>
  );
}
