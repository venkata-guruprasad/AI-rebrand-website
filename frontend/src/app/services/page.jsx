"use client";
import { useEffect, useState } from "react";
import { fetchServices } from "@/lib/api";

export default function ServicesPage() {
  const sampleServices = [
    {
      id: 1,
      attributes: {
        title: "AI Logo Design",
        description: "We create logos using AI.",
        image: {
          data: {
            attributes: {
              url: "/Logo_Maker.jpeg",
            },
          },
        },
      },
    },
    {
      id: 2,
      attributes: {
        title: "AI Content Writing",
        description: "Generate content automatically.",
        image: {
          data: {
            attributes: {
              url: "/content_writer.png",
            },
          },
        },
      },
    },
    {
      id: 3,
      attributes: {
        title: "AI Website Builder",
        description: "Build websites in minutes using AI.",
        image: {
          data: {
            attributes: {
              url: "/Website_builder.png",
            },
          },
        },
      },
    },
  ];

  const [services, setServices] = useState(sampleServices);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadServices() {
      try {
        const res = await fetchServices();
        console.log("Fetched services:", res);

        if (res?.data && res.data.length > 0) {
          setServices(res.data);
        }
      } catch (err) {
        console.error("Error fetching services:", err);
      } finally {
        setLoading(false);
      }
    }
    loadServices();
  }, []);

  if (loading)
    return (
      <p className="text-center py-10 text-gray-600">Loading services...</p>
    );

  return (
    <section className="min-h-screen py-16 bg-gray-50 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-10">
        Our AI-Powered Services
      </h1>
      <div className="grid md:grid-cols-3 gap-8 px-10">
        {services.map((service) => {
          const attributes = service.attributes || {};
          const { title, description, image } = attributes;

          let imageUrl = null;
          if (image?.data?.attributes?.url) {
            const url = image.data.attributes.url;
            imageUrl = url.startsWith("/")
              ? url
              : `${process.env.NEXT_PUBLIC_API_URL}${url}`;
          }

          return (
            <div
              key={service.id}
              className="bg-white shadow-lg p-6 rounded-2xl hover:shadow-2xl transition"
            >
              {imageUrl && (
                <img
                  src={imageUrl}
                  alt={title || "Service Image"}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              )}
              <h2 className="text-2xl font-semibold text-gray-800">
                {title || "Untitled Service"}
              </h2>
              <p className="text-gray-600 mt-2">
                {description || "No description available."}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
