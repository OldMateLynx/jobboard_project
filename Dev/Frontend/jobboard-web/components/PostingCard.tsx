"use client";
import Image from "next/image";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../app/context/AuthContext";


type Company = { name: string; website: string };

type Posting = {
  id: number;
  title: string;
  description: string;
  location: string;
  apply_url: string;
  company: Company;
};



export default function PostingCard(){

    const {user, loading, isLoggedIn} = useAuth();
    const router = useRouter();



}