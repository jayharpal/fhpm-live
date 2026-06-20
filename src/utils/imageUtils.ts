// export const getImageUrl = (
//   url: string
// ): { type: "iframe" | "image"; url: string } => {
//   if (!url) return { type: "image", url };

//   try {
//     // Handle Google Drive URLs
//     if (url.includes("drive.google.com")) {
//       // Extract file ID from various Google Drive URL formats
//       const patterns = [
//         /\/file\/d\/([^/]+)/, // Format: https://drive.google.com/file/d/{fileId}/view
//         /[?&]id=([^&]+)/, // Format: https://drive.google.com/open?id={fileId}
//         /\/d\/([^/]+)/, // Format: https://drive.google.com/d/{fileId}
//         /\/u\/\d+\/d\/([^/]+)/, // Format: https://drive.google.com/u/0/d/{fileId}
//       ];

//       for (const pattern of patterns) {
//         const match = url.match(pattern);
//         if (match) {
//           const fileId = match[1];
//           const url = `https://drive.google.com/uc?export=view&id=${fileId}&usp=sharing`;

//           // Convert to direct image URL with additional parameters for better compatibility
//           return {
//             type: "image",
//             url: url,
//           };
//         }
//       }
//     }

//     // Handle Google Photos URLs
//     if (url.includes("photos.google.com")) {
//       const photoId = url.match(/\/photo\/([^/]+)/)?.[1];
//       if (photoId) {
//         return {
//           type: "image",
//           url: `https://lh3.googleusercontent.com/${photoId}`,
//         };
//       }
//     }

//     // Handle Dropbox URLs
//     if (url.includes("dropbox.com")) {
//       return { type: "image", url: url.replace(/\?dl=0$/, "?raw=1") };
//     }

//     // Handle OneDrive URLs
//     if (url.includes("onedrive.live.com")) {
//       return { type: "image", url: url.replace(/\?resid=.*$/, "?download=1") };
//     }

//     // For any other URL, return as image
//     return { type: "image", url };
//   } catch (error) {
//     console.error("Error processing image URL:", error);
//     return { type: "image", url };
//   }
// };

export function getImageUrl(url: string): string {
  const driveRegex = /drive\.google\.com\/file\/d\/([^/]+)\//;
  const match = url.match(driveRegex);

  if (match) {
    const fileId = match[1];
    return `https://drive.google.com/uc?export=view&id=${fileId}`;
  }

  return url; // fallback: assume it's already a direct image URL
}
