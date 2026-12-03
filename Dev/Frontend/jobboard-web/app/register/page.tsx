"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage(){
    
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { login } = useAuth();
    const router = useRouter();

    async function handleSubmit(e: React.FormEvent){
        e.preventDefault();
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`,{
            method: "POST",
            credentials: "include",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({user: {email, password}}),
        });
        if (res.ok){
            await login(email, password);
            router.push("/");
        } else{
            const data = await res.json();
            setError(data.errors?.join(", ") || "Something went wrong");
        }
    }

    return(
        <form onSubmit={handleSubmit} className="max-w-sm mx-auto mt-20 flex flex-col gap-4">
            <h1 className="text-2xl font-bold">Sign up</h1>
            {error && <p className="text-red-600">{error}</p>}
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="border rounded p-2"/>
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="border rounded p-2"/>
            <button type="submit" className="bg-green-600 text-white rounded p-2">Sign Up</button>
        </form>
    );
}