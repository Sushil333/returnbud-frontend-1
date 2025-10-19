import useAuth from "@/hooks/useAuth";
import { Menu, Package, X } from "lucide-react";
import { animate } from "motion/react";
import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import GoogleLoginBtn from "../GoogleLoginBtn";

export default function NavigationBar() {
  const [mobileMenu, setMobileMenu] = useState<boolean>(false);

  // State Initialization with explicit types
  const [scrolled, setScrolled] = useState<boolean>(false);

  const { login, isAuthenticated, loading } = useAuth();

  // Although not used, activeTab is typed
  const [activeTab, setActiveTab] = useState<string>("customer");

  const router = useRouter();
  const pathname = usePathname();

  // Smooth scroll handler using Framer Motion
  const scrollToSection = (id: string): void => {
    const target = document.getElementById(id);
    if (!target) return;

    const startY = window.scrollY;
    const targetY = target.getBoundingClientRect().top + window.scrollY;
    animate(startY, targetY, {
      type: "spring",
      stiffness: 90,
      damping: 20,
      duration: 0.8,
      onUpdate: (value) => window.scrollTo(0, value),
    });
  };

  // Effect Hook for Scroll listener
  useEffect(() => {
    const handleScroll = (): void => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (loading) return;

    if (isAuthenticated && pathname === "/") {
      console.log("Authenticated user on landing page. Redirecting.");
      router.replace("/dashboard");
      return;
    }

    // Note: We don't need logic for *unauthenticated* users here,
    // as this component is the landing page.
  }, [isAuthenticated, loading, router, pathname]); // Include pathname in dependencies

  return (
    <>
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-lg" : "bg-white/95 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-lg">
                <Package className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                ReturnEase
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a
                onClick={() => scrollToSection("how-it-works")}
                // href="#how-it-works"
                className="cursor-pointer text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                How It Works
              </a>
              <a
                onClick={() => scrollToSection("features")}
                // href="#features"
                className="cursor-pointer text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                Features
              </a>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <GoogleLoginBtn />
            </div>

            <button
              className="md:hidden bg-accent"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {mobileMenu && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              <a
                href="#how-it-works"
                className="block text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => setMobileMenu(false)}
              >
                How It Works
              </a>
              <a
                href="#features"
                className="block text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => setMobileMenu(false)}
              >
                Features
              </a>

              <button className="cursor-pointer w-full bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-all font-medium">
                Get Started
              </button>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
