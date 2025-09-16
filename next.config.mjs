/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "arc.stimg.co",
      "media.pitchfork.com",
      "deadline.com",         // ✅ new one
      "images.unsplash.com",  // optional, common source
      "i.scdn.co",            // Spotify
      "res.cloudinary.com"    // Cloudinary
    ],
  },
};

export default nextConfig;
