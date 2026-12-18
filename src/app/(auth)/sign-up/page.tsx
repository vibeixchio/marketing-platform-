"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function SignUpPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim().toLowerCase();
    const password = String(data.get("password") || "");
    if (!name || !email || password.length < 6) return setError("Enter your name, a valid email, and a password of at least 6 characters.");
    localStorage.setItem("shadow_user", JSON.stringify({ name, email }));
    localStorage.setItem("shadow_session", "active");
    router.push("/dashboard");
  }
  return <Card><CardHeader><CardTitle className="text-2xl">Create an account</CardTitle></CardHeader><CardContent><form onSubmit={submit} className="space-y-4"><div className="space-y-2"><Label htmlFor="name">Name</Label><Input id="name" name="name" placeholder="John Doe" required /></div><div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" placeholder="you@example.com" required /></div><div className="space-y-2"><Label htmlFor="password">Password</Label><Input id="password" name="password" type="password" minLength={6} required /></div>{error && <p className="text-sm text-destructive">{error}</p>}<Button type="submit" className="w-full">Create Account</Button></form></CardContent><CardFooter className="justify-center text-sm text-muted-foreground">Already have an account? <Link href="/sign-in" className="ml-1 text-primary hover:underline">Sign in</Link></CardFooter></Card>;
}
