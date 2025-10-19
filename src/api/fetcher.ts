// fetcher.ts

// Global-level variable for caching the token
let tokenCache: string | null = null;

// Base URL for the API
const BASE_URL: string = "https://localhost:7212/api/";

/**
 * Retrieves the authentication token from cache or localStorage.
 * Removes and invalidates cache if stored data is invalid.
 * @returns {string | null} The authentication token string or null.
 */
function getToken(): string | null {
  // 1. Check in-memory cache
  if (tokenCache) return tokenCache;

  // 2. Check localStorage
  const stored = localStorage.getItem("user");
  if (!stored) return null;

  try {
    // 3. Parse and cache token from localStorage
    const parsed: { token?: string } = JSON.parse(stored);
    tokenCache = parsed?.token ?? null;
  } catch {
    // 4. Handle parsing errors (e.g., malformed JSON)
    tokenCache = null;
    localStorage.removeItem("user"); // Optionally clean up bad data
  }

  return tokenCache;
}

/**
 * A generalized fetch utility for making API calls.
 * @param {string} method - The HTTP method (e.g., 'GET', 'POST').
 * @param {string} endpoint - The API endpoint (e.g., 'users/1').
 * @param {any} [payload] - The request body payload.
 * @param {boolean} [isPrivate=true] - Whether to include the Authorization header.
 * @returns {Promise<any>} A promise that resolves to the parsed JSON response.
 */
export async function fetcher<T = any>(
  method: string,
  endpoint: string,
  payload: any = null,
  isPrivate: boolean = true
): Promise<T> {
  // Determine if a token is required
  const token: string | null = isPrivate ? getToken() : null;

  // Define the RequestInit options for the fetch call
  const options: RequestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
      // Conditionally add Authorization header
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    } as HeadersInit, // Type assertion for clarity with conditional spreading
  };

  // Add payload to the body for methods that require it
  if (payload !== null && payload !== undefined) {
    options.body = JSON.stringify(payload);
  }

  // Perform the fetch request
  const res: Response = await fetch(BASE_URL + endpoint, options);

  // Handle non-OK responses (status code >= 400)
  if (!res.ok) {
    if (res.status === 401) {
      // Unauthorized: clear user data and refresh page to force re-login
      localStorage.removeItem("user");
      tokenCache = null; // Clear in-memory cache
      window.location.reload();
      // Throw to prevent further execution in this call stack
      throw new Error("Unauthorized access. User logged out.");
    }
    // You can choose to throw an error or return a specific error object
    throw new Error(`Error ${res.status}: ${res.statusText}`);
    // Note: The original code commented out the throw, but typically
    // you would throw an error for non-OK responses unless you handle
    // all status codes explicitly.
  }

  // Return the parsed JSON body
  return res.json() as Promise<T>;
}