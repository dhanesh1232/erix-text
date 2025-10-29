"use client";

import { useState, useEffect, useMemo } from "react";

function debounce(fn, wait = 300) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), wait);
  };
}

export default function DebounceDemoPage() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [filteredImages, setFilteredImages] = useState([]);

  // With debounce
  const debouncedSearch = useMemo(
    () =>
      debounce(async (val) => {
        setIsLoading(true);
        try {
          await new Promise((resolve) => setTimeout(resolve, 800));

          const filtered = images.filter(
            (img) =>
              img.title.toLowerCase().includes(val.toLowerCase()) ||
              img.description.toLowerCase().includes(val.toLowerCase())
          );

          setFilteredImages(filtered);
        } finally {
          setIsLoading(false);
        }
      }, 500),
    []
  );

  // Without debounce
  // useEffect(() => {
  //   const withOut = async (val) => {
  //     setIsLoading(true);
  //     try {
  //       await new Promise((resolve) => setTimeout(resolve, 800));
  //       const filtered = images.filter(
  //         (img) =>
  //           img.title.toLowerCase().includes(val.toLowerCase()) ||
  //           img.description.toLowerCase().includes(val.toLowerCase())
  //       );
  //       setFilteredImages(filtered);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };
  //   withOut(query);
  // }, [query]);

  useEffect(() => {
    setFilteredImages(images);
  }, []);

  return (
    <div className="h-screen bg-white overflow-hidden">
      <div className="max-w-lg mx-auto p-6 space-y-2 h-full">
        {/* Search Block */}
        <div>
          <h2 className="text-2xl font-bold mb-2">🔍 Debounce Search</h2>
          <div className="flex gap-2">
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                debouncedSearch(e.target.value);
              }}
              placeholder="Search by title or description..."
              className="flex-1 px-6 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="border-1 border-gray-200 my-4" />
        {/* Preview Block */}
        <div className="overflow-y-auto h-[85%]">
          <h2 className="text-2xl font-bold mb-2">🖼️ Search Preview</h2>

          {isLoading ? (
            <div className="flex justify-center items-center min-h-[200px]">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
            </div>
          ) : filteredImages.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              No results found for your search
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-6">
              {filteredImages.map((img) => (
                <div
                  key={img.id}
                  className="rounded-lg overflow-hidden shadow-lg"
                >
                  <div className="relative">
                    <img
                      src={img.url}
                      alt={img.title}
                      className="w-full h-48 object-cover transform transition-all ease-in-out duration-300 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4 bg-white">
                    <h3 className="font-bold text-lg mb-2">{img.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {img.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// sample images
const images = [
  {
    id: 1,
    title: "Modern Office",
    description:
      "A clean workspace designed for productivity and collaboration.",
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    title: "Team Collaboration",
    description: "Developers brainstorming together on innovative solutions.",
    url: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    title: "Tech Lifestyle",
    description: "A minimal workspace setup with laptop and coffee.",
    url: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 4,
    title: "UI/UX Design",
    description: "Creative design team working on wireframes and prototypes.",
    url: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 5,
    title: "Startup Culture",
    description: "Energetic startup environment fostering innovation.",
    url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 6,
    title: "Cloud Computing",
    description: "Abstract visualization of modern cloud technologies.",
    url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 7,
    title: "Agile Development",
    description: "Scrum board filled with sticky notes for sprint planning.",
    url: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 8,
    title: "Remote Work",
    description: "Comfortable home office setup with natural lighting.",
    url: "https://images.unsplash.com/photo-1526657782461-9fe13402a841?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 9,
    title: "Coding Session",
    description: "Focused developer writing clean, efficient code.",
    url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 10,
    title: "Innovation Hub",
    description: "Open office space with tech-driven collaboration.",
    url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=80",
  },
];
