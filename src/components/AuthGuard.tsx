// components/AuthGuard.tsx
'use client';

import useAuth from '@/hooks/useAuth';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';

interface AuthGuardProps {
    children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
    const { isAuthenticated, loading } = useAuth(); // Get state from your context
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        debugger;
        if (loading) return; // Wait until loading is complete

        if (!isAuthenticated) {
            // Redirect unauthenticated user to login
            router.replace(`/`);
        }
    }, [isAuthenticated, loading, router, pathname]);

    // Show a loading screen or null while state is being determined or redirected
    if (loading || !isAuthenticated) {
        return <div>Loading or Redirecting...</div>;
    }

    // Only render children if authenticated
    return <>{children}</>;
}