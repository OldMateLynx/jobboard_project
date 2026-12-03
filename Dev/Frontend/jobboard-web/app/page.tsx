"use client";
import Image from "next/image";
import Header from "../components/Header";
import SaveButton from "../components/SaveButton";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/AuthContext";
import { Bookmark } from "lucide-react";

type Company = { name: string; website: string };
type Posting = {
  id: number;
  title: string;
  description: string;
  location: string;
  apply_url: string;
  company: Company;
  saved: boolean;
};


export default function Home() {
  const { user } = useAuth();
  const router = useRouter();
  const [postings, setPostings] = useState<Posting[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
 
  const selectedPosting = postings.find((p) => p.id === selectedId) ?? null;

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/postings`,
      {credentials: "include"}
    )
      .then((res) => res.json())
      .then((data) => {
        setPostings(data);
        setSelectedId((current) => current ?? data[0]?.id ?? null);
        setLoading(false);
      });
  }, [user?.id]);

  function setSaved(id: number, isSaved: boolean) {
    setPostings((prev) => prev.map((p) => (p.id === id ? { ...p, saved: isSaved } : p)));
  }

  async function handleToggleSaved(posting: Posting){
    if (!user){
      router.push("/login");
      return;
    }

    const nextSaved = !posting.saved;
    setSaved(posting.id, nextSaved);

    const api = process.env.NEXT_PUBLIC_API_URL;

    try{
      const res = await fetch(
        nextSaved ? `${api}/saved_postings` : `${api}/saved_postings/${posting.id}`,
        {
          method: nextSaved? "POST" : "DELETE",
          credentials: "include",
          headers: {"Content-Type": "application/json" },
          body: nextSaved ? JSON.stringify({ posting_id: posting.id }) : undefined,
        }
      );
      if (!res.ok) setSaved(posting.id, !nextSaved);
    } catch{
      setSaved(posting.id, !nextSaved);
    }
  }


  if (loading) return <p className="p-8">Loading...</p>;

  return (
    <>
    <Header subtitle={`${postings.length} total opportunities`} />

    <main className="flex gap-6 p-6 h-screen bg-gray-50">

      {/* LEFT: scrollable card list */}
      <div className="w-2/5 h-full overflow-y-auto flex flex-col gap-4 pr-2">
        {postings.map((posting) => {
          const isSelected = selectedId === posting.id;
          return (
            <div
              key={posting.id}
              onClick={() => setSelectedId(posting.id)}
              className={`bg-white rounded-xl border p-6 cursor-pointer transition ${
                isSelected
                  ? "border-sky-700 border-2"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <h2 className="text-lg font-semibold">{posting.title}</h2>
              <p className="text-gray-600 mt-1">{posting.company.name}</p>
              <p className="text-gray-500">{posting.location}</p>
            </div>
          );
        })}
      </div>

      {/* RIGHT: static detail panel, same box style */}
      <div className="w-3/5 h-full overflow-y-auto bg-white rounded-xl border border-sky-700 border-2 p-8">
      {selectedPosting ? (
          <>
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">{selectedPosting.title}</h1>
              <SaveButton
                saved={selectedPosting.saved}
                onToggle={() => handleToggleSaved(selectedPosting)}
              />
            </div>

            <p className="text-gray-600 mt-1">
              {selectedPosting.company.name} -{" "}
              <span className="text-gray-500">{selectedPosting.location}</span>
            </p>

            <a
              href={selectedPosting.apply_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 text-white font-semibold px-6 py-3 rounded-lg mt-6"
            >
              Apply on company site
            </a>

            <hr className="my-6 border-gray-200" />

            <p className="whitespace-pre-line">{selectedPosting.description}</p>
          </>
        ) : (
          <p>Select a listing to see details</p>
        )}
      </div>
    </main>
    </>
  );
}