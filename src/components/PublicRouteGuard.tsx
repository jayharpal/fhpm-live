import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";
import { ADMIN_PATHS } from "../utils/constants";

const PublicRouteGuard: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const location = useLocation();

  useEffect(() => {
    const currentPath = location.pathname;
    const isPublicPage = !currentPath.startsWith("/admin/");
    const isAdminPage = ADMIN_PATHS.some((path) =>
      currentPath.startsWith(path)
    );

    // If we're on an admin page, mark that we were there
    if (isAdminPage) {
      localStorage.setItem("lastAdminPath", currentPath);
    }
    // If we're on a public page and we have a lastAdminPath stored
    else if (isPublicPage && localStorage.getItem("lastAdminPath")) {
      // Clear everything from localStorage
      localStorage.clear();

      // Force a hard reload to clear any cached state
      window.location.href = currentPath;
    }
  }, [location]);

  // Additional check for direct URL access to admin pages
  useEffect(() => {
    const currentPath = location.pathname;
    const isAdminPage = ADMIN_PATHS.some((path) =>
      currentPath.startsWith(path)
    );

    if (isAdminPage && !isAuthenticated()) {
      // Clear everything from localStorage
      localStorage.clear();

      // Use window.location for a hard redirect
      window.location.href = "/admin/login";
    }
  }, [location]);

  return <div className="font-nunito">{children}</div>;
};

export default PublicRouteGuard;
