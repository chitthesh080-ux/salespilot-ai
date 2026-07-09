interface AIAnalysis {
  summary: string;
  leadScore: number;
  sentiment: string;
  buyingIntent: string;
  objections: string[];
  missingInfo: string[];
  nextAction: string;
  probability: number;
  followUp: string;
  reply: string;
}