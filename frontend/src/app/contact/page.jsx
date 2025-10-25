"use client";
import { useEffect, useState } from "react";
import { fetchContact } from "@/lib/api";

export default function ContactPage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadContact() {
      try {
        const res = await fetchContact();
        setContacts(res?.data || []);
      } catch (err) {
        console.error("Error fetching contact:", err);
        setContacts([]);
      } finally {
        setLoading(false);
      }
    }
    loadContact();
  }, []);

  if (loading)
    return <p className="text-center py-10 text-gray-600">Loading contact info...</p>;

  return (
    <section className="min-h-screen py-16 bg-gray-50 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-10">Contact Us</h1>
      <p className="text-gray-600 mb-8">
        Reach out to us for AI branding, website design, or content solutions.
      </p>

      <form className="max-w-lg mx-auto bg-white p-8 rounded-xl shadow-lg">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded-md mb-4"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-3 rounded-md mb-4"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border p-3 rounded-md mb-4 h-32"
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>

      {contacts.length > 0 && (
        <div className="mt-12">
          {contacts.map((contact) => (
            <p key={contact.id} className="text-gray-700">
              {contact.attributes?.email || "No email"} |{" "}
              {contact.attributes?.phone || "No phone"}
            </p>
          ))}
        </div>
      )}
    </section>
  );
}
