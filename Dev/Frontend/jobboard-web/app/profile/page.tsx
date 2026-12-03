"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import Header from "../../components/Header";
type Company = { name: string; website: string };

type Posting = {
  id: number;
  title: string;
  description: string;
  location: string;
  apply_url: string;
  company: Company;
};

const API = process.env.NEXT_PUBLIC_API_URL;



export default function ProfilePage(){

    const {user, loading, logout} = useAuth();
    const router = useRouter();
    const [saved, setSaved] = useState<Posting[]>([]);
    const [fetching, setFetching] = useState(true);
    const [selectedPosting, setSelectedPosting] = useState<Posting | null>(null);
    const [loggingOut, setLoggingOut] = useState(false);

   async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await logout();
    } finally {
      // Clear any user data held in this page before leaving it.
      setSaved([]);
      setSelectedPosting(null);
      router.replace("/login");
    }
   }



   useEffect(() =>{
    if(!loading && !user) router.push("/login");
   }, [loading, user, router])

   useEffect(() => {
    if (!user) return;
    fetch(`${API}/saved_postings`, { credentials: "include" })
    .then((res) => (res.ok ? res.json() : []))
    .then((data: Posting[]) => {
      setSaved(data);
      setFetching(false);
    });
   }, [user?.id]);

   async function handleRemove(id : number){
    setSaved((currentSaved) => currentSaved.filter((p) => p.id !== id));
    await fetch(`${API}/saved_postings/${id}`,{
      method: "DELETE",
      credentials: "include",
    });
   }

   if (loading || !user) return null;

   return(
    <>

    
      <Header subtitle="Your saved postings" />

      <div className="w-full px-12 -mt-8 flex justify-end">
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="bg-red-700 text-white font-semibold px-5 py-2 rounded-lg cursor-pointer hover:bg-red-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loggingOut ? "Logging out..." : "Log out"}
        </button>
      </div>


      <main className="max-w-3xl mx-auto p-6 flex flex-col gap-4 h-full overflow-y-auto">
        {saved.map((posting) =>{
         return(
          <div
            key={posting.id}
            onClick={() => setSelectedPosting(posting)}//////
            className={`bg-white rounded-xl border p-6 cursor-pointer transition ${
                "border-gray-200 hover:border-gray-300"
              }`}
          >
            <h2 className="text-lg font-semibold">{posting.title}</h2>
            <p className="text-gray-600 mt-1">{posting.company.name}</p>
            <p className="text-gray-500">{posting.location}</p>
          </div>
         )
        })}

        {selectedPosting &&(
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-6">
            <div
            className="bg-white rounded-xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
          >
            <button
              onClick={() => setSelectedPosting(null)}
              className="mb-6 border border-gray-300 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-50"
            >
              ← Back
            </button>

            <h1 className="text-2xl font-bold">
              {selectedPosting.title}
            </h1>

            <p className="text-gray-600 mt-1">
              {selectedPosting.company.name}
            </p>

            <p className="text-gray-500">
              {selectedPosting.location}
            </p>

            <hr className="my-6 border-gray-200" />

            <p className="whitespace-pre-line">
              {selectedPosting.description}
            </p>

            <div className="flex gap-3 mt-6">
              <a
                href={selectedPosting.apply_url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white font-semibold px-5 py-3 rounded-lg"
              >
                Apply on company site
              </a>

              <button
                onClick={() => handleRemove(selectedPosting.id)}
                className="border border-gray-400 text-gray-700 px-5 py-3 rounded-lg cursor-pointer hover:bg-gray-50"
              >
                Remove saved posting
              </button>
            </div>
            </div>
          </div>

        )}
        

      </main>
    </>
   );
  //  <div className="w-2/5 h-full overflow-y-auto flex flex-col gap-4 pr-2">
  //       {postings.map((posting) => {
  //         const isSelected = selectedPosting?.id === posting.id;
  //         return (
  //           <div
  //             key={posting.id}
  //             onClick={() => setSelectedPosting(posting)}
  //             className={`bg-white rounded-xl border p-6 cursor-pointer transition ${
  //               isSelected
  //                 ? "border-sky-700 border-2"
  //                 : "border-gray-200 hover:border-gray-300"
  //             }`}
  //           >
  //             <h2 className="text-lg font-semibold">{posting.title}</h2>
  //             <p className="text-gray-600 mt-1">{posting.company.name}</p>
  //             <p className="text-gray-500">{posting.location}</p>
  //           </div>
  //         );
  //       })}
  //     </div>

    








}