import { useState, type ReactNode } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallback: ReactNode;
  loading?: "eager" | "lazy";
  decoding?: "async" | "sync" | "auto";
  fetchPriority?: "high" | "low" | "auto";
  width?: number;
  height?: number;
}

export function SafeImage({
  src,
  alt,
  className,
  fallback,
  loading = "lazy",
  decoding = "async",
  fetchPriority,
  width,
  height,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding={decoding}
      {...(fetchPriority ? { fetchPriority } : {})}
      {...(width !== undefined ? { width } : {})}
      {...(height !== undefined ? { height } : {})}
      onError={() => setFailed(true)}
    />
  );
}
