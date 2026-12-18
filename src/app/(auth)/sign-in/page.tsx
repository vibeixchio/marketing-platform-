"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function SignInPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "").trim().toLowerCase();
    const saved = localStorage.getItem("shadow_user");
    if (!email) return setError("Enter your email to continue.");
    if (saved && JSON.parse(saved).email !== email) return setError("No local account found for this email. Please sign up first.");
    localStorage.setItem("shadow_user", JSON.stringify({ name: saved ? JSON.parse(saved).name : email.split("@")[0], email }));
    localStorage.setItem("shadow_session", "active");
    router.push("/dashboard");
  }
  return <Card><CardHeader><CardTitle className="text-2xl">Welcome back</CardTitle></CardHeader><CardContent><form onSubmit={submit} className="space-y-4"><div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" placeholder="you@example.com" required /></div><div className="space-y-2"><Label htmlFor="password">Password</Label><Input id="password" name="password" type="password" required /></div>{error && <p className="text-sm text-destructive">{error}</p>}<Button type="submit" className="w-full">Sign In</Button></form></CardContent><CardFooter className="justify-center text-sm text-muted-foreground">Don&apos;t have an account? <Link href="/sign-up" className="ml-1 text-primary hover:underline">Sign up</Link></CardFooter></Card>;
}
