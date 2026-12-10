"use client";

import { useState, useEffect } from "react";

import {
  getProfile,
  updateProfile,
} from "@/services/profile";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  const [profile, setProfile] =
    useState<any>();

  useEffect(() => {
    getProfile().then(setProfile);
  }, []);

  if (!profile) return <p>Loading...</p>;

  async function save() {
    await updateProfile(profile);

    alert("Profile Updated");
  }

  return (
    <div className="max-w-3xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        My Profile
      </h1>

      <div className="space-y-5">

        <Input
          value={profile.name}
          onChange={(e)=>
            setProfile({
              ...profile,
              name:e.target.value
            })
          }
          placeholder="Name"
        />

        <Input
          value={profile.email}
          disabled
        />

        <Input
          value={profile.phone}
          onChange={(e)=>
            setProfile({
              ...profile,
              phone:e.target.value
            })
          }
          placeholder="Phone"
        />

        <Input
          value={profile.company}
          onChange={(e)=>
            setProfile({
              ...profile,
              company:e.target.value
            })
          }
          placeholder="Company"
        />

        <Input
          value={profile.designation}
          onChange={(e)=>
            setProfile({
              ...profile,
              designation:e.target.value
            })
          }
          placeholder="Designation"
        />

        <Button
          onClick={save}
        >
          Save Changes
        </Button>

      </div>

    </div>
  );
}