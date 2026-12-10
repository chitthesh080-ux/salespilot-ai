import "./globals.css";
import QueryProvider from "../components/providers/QueryProvider";
import { Toaster } from "sonner";
import CommandPalette from "@/components/dashboard/CommandPalette";
export const metadata = {
  title: "SalesPilot AI",
  description: "AI Powered CRM Assistant",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          {children}

          <Toaster
            richColors
            position="top-right"
          />
        </QueryProvider>
        <CommandPalette />
      </body>
    </html>
  );
}