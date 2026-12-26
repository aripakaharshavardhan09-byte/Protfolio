import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PhotoEditor } from "@/components/interactive/PhotoEditor";
import { portfolio } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner Photo Editor (Local Dev)",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OwnerPhotoPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return (
    <PhotoEditor
      initialSrc={portfolio.profile.photo.src}
      initialPosition={portfolio.profile.photo.objectPosition}
    />
  );
}
