"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import LogoutButton from "@/components/settings/LogoutButton";

export default function SettingsPage() {
  const [theme, setTheme] = useState("light");
  const [emailNotification, setEmailNotification] =
    useState(true);

  const [desktopNotification, setDesktopNotification] =
    useState(true);

  const [aiSuggestions, setAiSuggestions] =
    useState(true);

  const [autoReply, setAutoReply] =
    useState(false);

  function save() {
    localStorage.setItem(
      "settings",
      JSON.stringify({
        theme,
        emailNotification,
        desktopNotification,
        aiSuggestions,
        autoReply,
      })
    );

    alert("Settings Saved");
  }

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8">

      <h1 className="text-4xl font-bold">
        Settings
      </h1>

      <div className="border rounded-xl p-6">

        <h2 className="text-xl font-bold mb-5">
          Theme
        </h2>

        <select
          value={theme}
          onChange={(e) =>
            setTheme(e.target.value)
          }
          className="border rounded-lg p-2"
        >
          <option value="light">
            Light
          </option>

          <option value="dark">
            Dark
          </option>

          <option value="system">
            System
          </option>

        </select>

      </div>

      <div className="border rounded-xl p-6">

        <h2 className="text-xl font-bold mb-5">
          Notifications
        </h2>

        <label className="flex justify-between py-3">

          Email Notifications

          <input
            type="checkbox"
            checked={emailNotification}
            onChange={() =>
              setEmailNotification(
                !emailNotification
              )
            }
          />

        </label>

        <label className="flex justify-between py-3">

          Desktop Notifications

          <input
            type="checkbox"
            checked={desktopNotification}
            onChange={() =>
              setDesktopNotification(
                !desktopNotification
              )
            }
          />

        </label>

      </div>

      <div className="border rounded-xl p-6">

        <h2 className="text-xl font-bold mb-5">
          AI Settings
        </h2>

        <label className="flex justify-between py-3">

          AI Suggestions

          <input
            type="checkbox"
            checked={aiSuggestions}
            onChange={() =>
              setAiSuggestions(
                !aiSuggestions
              )
            }
          />

        </label>

        <label className="flex justify-between py-3">

          Auto Reply

          <input
            type="checkbox"
            checked={autoReply}
            onChange={() =>
              setAutoReply(
                !autoReply
              )
            }
          />

        </label>

      </div>

      <Button
        onClick={save}
      >
        Save Settings
      </Button>
      <div className="pt-8">
  <LogoutButton />
</div>

    </div>
    
  );
}