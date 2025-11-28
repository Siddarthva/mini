import React from "react";
import Card from "../components/ui/Card";

export default function ProfilePage() {
  
  // Static Demo Profile Data
  const profile = {
    name: "Bipul Kumar",
    role: "Investor",
    email: "bipulkumarr@gmail.com",
    bio: "Investor focused on Emerging Tech, Market Disruptions & India’s Innovation Growth.",
    skills: [],
    domain: "",
    experience: "8+ Years in Startup Funding and Portfolio Growth",
    organization: "Investor, Independent",
    budgetRange: "₹10L – ₹10Cr",
    linkedin: "linkedin.com/in/bipul-invests",
    website: "bipulkumar.in",
    createdAt: "2025-11-28T00:12:50.853+00:00",
    updatedAt: "2025-11-28T00:12:50.853+00:00",
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h2 className="text-3xl font-serif font-bold mb-4">Profile</h2>

      {/* Profile Header */}
      <Card className="p-6 flex items-center gap-6">
        {/* Avatar */}
        <div className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center text-2xl font-bold">
          {profile.name.charAt(0)}
        </div>

        <div>
          <p className="text-xl font-semibold">{profile.name}</p>
          <p className="text-gray-600">{profile.role}</p>
          <p className="text-sm text-gray-500 mt-1">{profile.email}</p>
        </div>
      </Card>

      {/* Details Section */}
      <Card className="p-6 space-y-3">
        <Detail label="Bio" value={profile.bio} />
        <Detail label="Experience" value={profile.experience} />
        <Detail label="Investment Range" value={profile.budgetRange} />
        <Detail
          label="LinkedIn"
          value={<a href="#" className="text-blue-600">{profile.linkedin}</a>}
        />
        <Detail
          label="Website"
          value={<a href="#" className="text-blue-600">{profile.website}</a>}
        />
      </Card>

      {/* Metadata */}
      <Card className="p-6 text-sm text-gray-500">
        <Detail label="Profile Created" value={new Date(profile.createdAt).toLocaleString()} />
        <Detail label="Last Updated" value={new Date(profile.updatedAt).toLocaleString()} />
      </Card>
    </div>
  );
}

// Reusable Display Component
function Detail({ label, value }) {
  if (!value) return null;
  return (
    <p>
      <span className="font-semibold">{label}: </span>
      <span>{value}</span>
    </p>
  );
}
