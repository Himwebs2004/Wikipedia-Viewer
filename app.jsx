import React, { useState } from "react";

export default function WikiViewer() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const searchWiki = async () => {
    if (!query.trim()) return;
    try {
      const res = await fetch(
        `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
          query
        )}&format=json&origin=*`
      );
      const data = await res.json();
      setResults(data.query.search);
    } catch (err) {
      console.error("Error fetching wiki:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">📖 Wikipedia Viewer</h1>

      {/* Search Input */}
      <div className="flex space-x-2 mb-6">
        <input
          type="text"
          placeholder="Search Wikipedia..."
          className="border rounded-lg px-4 py-2 w-64"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchWiki()}
        />
        <button
          onClick={searchWiki}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Search
        </button>
        <a
          href="https://en.wikipedia.org/wiki/Special:Random"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-green-600 text-white rounded-lg"
        >
          Random
        </a>
      </div>

      {/* Results */}
      <div className="w-full max-w-2xl">
        {results.map((item) => (
          <a
            key={item.pageid}
            href={`https://en.wikipedia.org/?curid=${item.pageid}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block mb-4 p-4 bg-white shadow rounded-lg hover:bg-gray-50"
          >
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p
              className="text-gray-700"
              dangerouslySetInnerHTML={{ __html: item.snippet }}
            ></p>
          </a>
        ))}
      </div>
    </div>
  );
}
