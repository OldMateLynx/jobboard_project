"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../app/context/AuthContext";

export default function Header({ subtitle }: { subtitle?: string }) {
  const { user, loading, isLoggedIn } = useAuth();
  const router = useRouter();

  if (loading) return null;

  return (
    <header>
      <div className="flex justify-between items-center p-4">
        <Link href="/">
          <Image
            src="/TechGradsAUlogo.png"
            alt="TechGradsAU"
            width={400}
            height={120}
          />
        </Link>

        {isLoggedIn() ? (
          <div className="flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => router.push("/profile")}
              className="cursor-pointer"
            >
              <Image
                src="/defaultProfilePic.png"
                alt="profilePic"
                width={40}
                height={40}
              />
            </button>
            <h1>{user?.email}</h1>
          </div>
        ) : (
          <button
            onClick={() => router.push("/login")}
            className="bg-sky-700 text-white cursor-pointer font-semibold px-5 py-2 rounded-lg"
          >
            Sign In
          </button>
        )}
      </div>

      {subtitle && <h1 className="text-lg font-semibold ml-12">{subtitle}</h1>}
    </header>
  );
}