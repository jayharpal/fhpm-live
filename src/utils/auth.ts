// Simple JWT implementation for admin authentication
const ADMIN_CREDENTIALS = {
  id: "admin",
  password: "admin@123",
};

export const generateToken = () => {
  // In a real app, this would be a proper JWT
  return btoa(
    JSON.stringify({
      id: ADMIN_CREDENTIALS.id,
      role: "admin",
      exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    })
  );
};

export const validateCredentials = (id: string, password: string) => {
  return id === ADMIN_CREDENTIALS.id && password === ADMIN_CREDENTIALS.password;
};

export const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  if (!token) return false;

  try {
    // In a real app, you would verify the JWT token signature and expiration
    // For now, we'll just check if the token exists
    return true;
  } catch {
    return false;
  }
};

export const logout = () => {
  // Clear all authentication-related data
  localStorage.clear(); // Clear everything to be sure

  // Force a hard reload to clear any cached state
  window.location.href = "/";
};

// Add this type for better type safety
export type ApiResponse = {
  status: number;
  ok: boolean;
  json: () => Promise<any>;
};

// Function to handle unauthorized responses
export const handleUnauthorizedResponse = (response: ApiResponse) => {
  if (response.status === 401) {
    // Clear all authentication-related data
    localStorage.clear(); // Clear everything to be sure

    // Use window.location for a hard redirect
    window.location.href = "/admin/login";

    // Throw an error to stop further execution
    throw new Error("Unauthorized access");
  }
  return response;
};

// Create a wrapper for fetch that includes auth handling
export const authenticatedFetch = async (
  url: string,
  options: RequestInit = {}
): Promise<Response> => {
  const token = localStorage.getItem("token");

  // Add token to headers if it exists
  const headers = {
    ...options.headers,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  // Handle unauthorized response
  handleUnauthorizedResponse(response);

  return response;
};
