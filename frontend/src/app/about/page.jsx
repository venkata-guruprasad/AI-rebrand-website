"use client";
import { useEffect, useState } from "react";
import { fetchAbout } from "@/lib/api";

export default function AboutPage() {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAbout() {
      try {
        const res = await fetchAbout();
        setAbout(res);
      } catch (err) {
        console.error("Error fetching about:", err);
      } finally {
        setLoading(false);
      }
    }
    loadAbout();
  }, []);

  if (loading)
    return <p className="text-center py-10 text-gray-600">Loading...</p>;

  if (!about?.data)
    return (
      <p className="text-center py-10 text-gray-600">No About data found.</p>
    );

  const title = about.data.title || "About Us";
  const description = about.data.description || "No description available.";
  const imageUrl = about.data.image?.[0]?.url
    ? `${process.env.NEXT_PUBLIC_API_URL}${about.data.image[0].url}`
    : null;

  return (
    <section className="min-h-screen py-16 bg-gray-50 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">{title}</h1>

      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className="w-full max-w-3xl mx-auto rounded-xl shadow-lg mb-6"
        />
      )}

      <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
        {description}
      </p>
    </section>
  );
}
