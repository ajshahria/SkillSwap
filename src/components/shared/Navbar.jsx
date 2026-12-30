"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, LayoutDashboard, LogOut, Menu, User, X } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import NotificationBell from "./NotificationBell";

const navLinks = [["Tasks", "/tasks"], ["Freelancers", "/freelancers"], ["How it works", "/how-it-works"], ["Pricing", "/pricing"]];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const account = useRef(null);

  useEffect(() => {
    const close = (event) => { if (event.key === "Escape" || (event.type === "mousedown" && !account.current?.contains(event.target))) setAccountOpen(false); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, []);

  const signOut = async () => {
    setAccountOpen(false);
    await authClient.signOut();
    toast.success("Signed out");
    router.push("/");
    router.refresh();
  };

  const links = (className) => navLinks.map(([name, href]) => {
    const active = pathname.startsWith(href);
    return <li key={href}><Link href={href} onClick={() => setMobileOpen(false)} aria-current={active ? "page" : undefined} className={`${className} rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${active ? "bg-tint text-[#a63523]" : "text-muted-ink hover:text-ink"}`}>{name}</Link></li>;
  });

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-bold text-ink">
          <Image src="/favicon.png" alt="" width={34} height={34} className="rounded-lg" /> SkillSwap
        </Link>
        <ul className="hidden items-center gap-1 md:flex">{links("block")}</ul>
        <div className="flex items-center gap-1.5">
          {user && <NotificationBell key={user.id} />}
          {user && (
            <div className="relative" ref={account}>
              <button type="button" onClick={() => setAccountOpen(!accountOpen)} aria-expanded={accountOpen} aria-label="Account menu" className="flex h-11 cursor-pointer items-center gap-1.5 rounded-xl px-1.5 hover:bg-tint">
                {user.image ? <Image src={user.image} alt="" width={32} height={32} className="size-8 rounded-full object-cover" />
                  : <span className="grid size-8 place-items-center rounded-full bg-ink text-sm font-semibold text-white">{user.name?.[0]?.toUpperCase()}</span>}
                <ChevronDown size={15} aria-hidden className="text-muted-ink" />
              </button>
              {accountOpen && (
                <div className="absolute right-0 top-12 w-56 rounded-2xl border border-line bg-white p-2 text-sm shadow-xl">
                  <p className="border-b border-line px-3 pb-2.5 pt-1"><span className="block truncate font-semibold text-ink">{user.name}</span><span className="block truncate text-xs text-muted-ink">{user.email}</span></p>
                  <Link href={`/dashboard/${user.role}`} onClick={() => setAccountOpen(false)} className="mt-1 flex items-center gap-2.5 rounded-lg px-3 py-2.5 hover:bg-paper"><LayoutDashboard size={16} aria-hidden /> Dashboard</Link>
                  <Link href="/profile" onClick={() => setAccountOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 hover:bg-paper"><User size={16} aria-hidden /> Profile</Link>
                  <button type="button" onClick={signOut} className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2.5 text-red-700 hover:bg-red-50"><LogOut size={16} aria-hidden /> Sign out</button>
                </div>
              )}
            </div>
          )}
          {!user && !isPending && (
            <div className="hidden items-center gap-2 md:flex">
              <Link href="/auth/login" className="btn btn-outline">Log in</Link>
              <Link href="/auth/signup" className="btn btn-primary">Sign up</Link>
            </div>
          )}
          <button type="button" onClick={() => setMobileOpen(!mobileOpen)} aria-expanded={mobileOpen} aria-label="Menu" className="grid size-11 cursor-pointer place-items-center rounded-xl text-ink hover:bg-tint md:hidden">
            {mobileOpen ? <X size={21} aria-hidden /> : <Menu size={21} aria-hidden />}
          </button>
        </div>
      </nav>
      {mobileOpen && (
        <div className="border-t border-line bg-white p-3 md:hidden">
          <ul>{links("block")}</ul>
          {!user && <div className="mt-3 grid grid-cols-2 gap-2"><Link href="/auth/login" onClick={() => setMobileOpen(false)} className="btn btn-outline">Log in</Link><Link href="/auth/signup" onClick={() => setMobileOpen(false)} className="btn btn-primary">Sign up</Link></div>}
        </div>
      )}
    </header>
  );
}
