"use client";

import { useState} from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function LoginPage(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { login } = useAuth();
    const router = useRouter();


    async function handleSubmit(e: React.FormEvent){
        e.preventDefault();
        try{
            await login(email, password);
            router.push("/") 
        }catch{
            setError("Invalid email or password")
        }
    }

    return(
        <form onSubmit={handleSubmit} className="max-w-sm mx-auto mt-20 flex flex-col gap-4">
            <h1 className="text-2xl font-bold">Log in</h1>
            {error && <p className="text-red-600">{error}</p>}
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border rounded p-2"
            />
            <input 
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border rounded p-2"
            />
            <button type="submit" className="bg-green-600 text-white rounded p-2">Login</button>
            <button
                type="button"
                onClick={() => router.push("/register")}
                className="bg-red-700 text-white cursor-pointer font-semibold px-5 py-2 rounded-lg mx-auto mt-10"
            >
                Create Account
            </button>
        </form>
        
    );
}



{/* <button 
    onClick={() => router.push("/login")}
    className="bg-sky-700 text-white cursor-pointer font-semibold px-5 py-2 rounded-lg -translate-x-40
    ">Sign In</button> */}