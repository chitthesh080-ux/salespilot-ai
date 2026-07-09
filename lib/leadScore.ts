export function getLeadStatus(score: number) {
  if (score >= 80)
    return {
      text: "🔥 Hot Lead",
      color: "text-green-600",
    };

  if (score >= 60)
    return {
      text: "🟡 Warm Lead",
      color: "text-yellow-500",
    };

  return {
    text: "🔴 Cold Lead",
    color: "text-red-600",
  };
}