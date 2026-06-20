/// <reference types="vite/client" />

const getApiBaseUrl = () => {
  const url = import.meta.env.VITE_API_BASE_URL;
  if (!url) {
    console.warn("Warning: VITE_API_BASE_URL environment variable is not set");
    console.warn("Using fallback URL: http://localhost:3000");
    return "http://localhost:3000";
  }
  return url;
};

const getPort = () => {
  const port = import.meta.env.VITE_PORT;
  if (!port) {
    console.warn("Warning: VITE_PORT environment variable is not set");
    console.warn("Using fallback port: 3000");
    return 3000;
  }
  return Number(port);
};

export const config = {
  apiBaseUrl: getApiBaseUrl(),
  port: getPort(),
} as const;
