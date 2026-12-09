import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/sections/footer";
import { GlobalVideoBackground } from "@/components/ui/global-video-background";
import { RoomPageClient } from "@/components/sections/room-page-client";
import { ROOMS_DATA, findRoomBySlug, slugifyRoomName } from "@/data/rooms";

export function generateStaticParams() {
  return ROOMS_DATA.map((room) => ({
    slug: slugifyRoomName(room.name),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = findRoomBySlug(ROOMS_DATA, slug);
  if (!room) {
    return { title: "Acomodação | Pousada Recanto dos Pássaros" };
  }
  return {
    title: `${room.name} | Pousada Recanto dos Pássaros - Sana RJ`,
    description: room.description,
    openGraph: {
      title: `${room.name} | Pousada Recanto dos Pássaros`,
      description: room.description,
      images: room.images[0] ? [{ url: room.images[0], alt: room.name }] : undefined,
    },
  };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const fallbackRoom = findRoomBySlug(ROOMS_DATA, slug);
  if (!fallbackRoom) notFound();

  return (
    <div className="relative min-h-screen bg-[#050B07] text-white selection:bg-[#C29D59] selection:text-[#050B07] overflow-x-clip">
      <div className="film-grain" aria-hidden="true" />
      <GlobalVideoBackground />
      <Header />
      <main className="relative z-10">
        <RoomPageClient slug={slug} fallbackRoom={fallbackRoom} />
      </main>
      <Footer />
    </div>
  );
}
