/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // En desarrollo no se optimizan imágenes (evita usar "sharp", que es un binario nativo
    // que algunas políticas de Windows bloquean). En producción (Vercel) sí se optimizan.
    unoptimized: process.env.NODE_ENV === "development",
  },
};

export default nextConfig;
