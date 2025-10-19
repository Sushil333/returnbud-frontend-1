"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { Package } from "lucide-react";
import GoogleLoginBtn from "./custom/GoogleLoginBtn";
import useAuth from "@/hooks/useAuth";

export function SiteHeader() {
  const [email, setEmail] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const {isAuthenticated, user} = useAuth();

  //   useEffect(() => {
  //     const supabase = createClient();
  //     supabase.auth.getUser().then(({ data }) => {
  //       setEmail(data.user?.email ?? null);
  //     });
  //     const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
  //       setEmail(session?.user?.email ?? null);
  //     });
  //     return () => {
  //       sub.subscription.unsubscribe();
  //     };
  //   }, []);

  const handleLogout = async () => {
    // const supabase = createClient();
    // await supabase.auth.signOut();
    router.push("/");
  };

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      className={cn(
        "px-3 py-2 rounded-md text-sm",
        pathname === href
          ? "bg-secondary text-secondary-foreground"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-lg">
              <Package className="h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">ReturnBud</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 sm:flex">
          <NavLink href="/orders" label="Orders" />
          <NavLink href="/pickup" label="Schedule Pickup" />
        </nav>

        <div className="flex items-center gap-2">
          {/* <ThemeToggle /> */}
          {user ? (
            <>
              <span className="hidden text-sm text-muted-foreground md:inline">
                {email}
              </span>
              <Button variant="outline" onClick={handleLogout}>
                Sign out
              </Button>
            </>
          ) : (
            <>
              <GoogleLoginBtn />
            </>
          )}
        </div>
      </div>
    </header>
  );
}
