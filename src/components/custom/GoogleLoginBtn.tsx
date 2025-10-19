import { login } from "@/api/authService";
import useAuth from "@/hooks/useAuth";
import { GoogleDecodedPayload, LoginData } from "@/types";
import {
  CredentialResponse,
  GoogleLogin,
  GoogleOAuthProvider,
} from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useRouter, usePathname } from "next/navigation";
import React from "react";

const GOOGLE_CLIENT_ID: string =
  "388692609431-0stktruf9klgoq63a5epts6fb93v412b.apps.googleusercontent.com";

export default function GoogleLoginBtn() {
  const { login, isAuthenticated, loading } = useAuth();

  const router = useRouter();

  // Handler for successful Google Login
  const handleGoogleLoginSuccess = async (
    credentialResponse: CredentialResponse
  ): Promise<void> => {
    // Ensure credential exists before decoding
    if (!credentialResponse.credential) {
      console.error("Google login failed: Missing token.");
      alert("Google login failed: Missing token.");
      return;
    }

    try {
      console.log(credentialResponse);
      // Use type argument for jwtDecode
      const decoded = jwtDecode<GoogleDecodedPayload>(
        credentialResponse.credential
      );

      const loginPayload: LoginData = {
        email: decoded.email,
        firstName: decoded.given_name,
        lastName: decoded.family_name,
        providerName: "Google",
        providerToken: credentialResponse.credential,
        profilePicture: decoded.picture,
      };

      // Assuming login function is correctly typed to accept LoginData
      await login(loginPayload);

      if (isAuthenticated) {
        router.replace("/dashboard");
      }
    } catch (error) {
      console.error("Google Login Error:", error);
      alert("Login Failed due to decoding or API error.");
    }
  };

  // Handler for failed Google Login
  const handleGoogleLoginError = (): void => {
    alert("Login Failed");
  };

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <GoogleLogin
        // Attach the typed handler functions
        onSuccess={handleGoogleLoginSuccess}
        onError={handleGoogleLoginError}
      />
    </GoogleOAuthProvider>
  );
}
