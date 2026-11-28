"use client";
import { useState } from "react";

type Result = { url: string; type: string; publicId: string };

export default function CloudinaryUpload({
  onUploaded,
}: {
  onUploaded?: (r: Result) => void;
}) {
  const [status, setStatus] = useState("");

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatus("Uploading...");
    try {
      const sigRes = await fetch("/api/cloudinary-sign", { method: "POST" });
      if (!sigRes.ok) throw new Error("Not allowed. Please log in as admin.");
      const sig = await sigRes.json();

      const form = new FormData();
      form.append("file", file);
      form.append("api_key", sig.apiKey);
      form.append("timestamp", String(sig.timestamp));
      form.append("signature", sig.signature);
      form.append("folder", sig.folder);

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${sig.cloudName}/auto/upload`,
        { method: "POST", body: form }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || "Upload failed");

      setStatus("Uploaded");
      onUploaded?.({
        url: data.secure_url,
        type: data.resource_type,
        publicId: data.public_id,
      });
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Upload failed");
    }
  }

  return (
    <div>
      <input type="file" accept="image/*,video/*" onChange={handleChange} />
      <p>{status}</p>
    </div>
  );
}
