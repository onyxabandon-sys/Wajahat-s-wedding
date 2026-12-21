import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WeddingInvitation from "@/components/WeddingInvitation";
import { getAllSlugs, getUserBySlug } from "../../../data/users";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!getUserBySlug(slug)) return { title: "Invitation not found" };

  return {
    title: "Wedding invitation | The Basharat Ali family",
    description:
      "Join the Basharat Ali family for their wedding celebrations in Karachi on Wednesday, 6 January 2027.",
  };
}

export default async function InvitationPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ data?: string }>;
}) {
  const [{ slug }, { data }] = await Promise.all([params, searchParams]);
  if (!getUserBySlug(slug)) notFound();

  const showWorstCase =
    process.env.NODE_ENV !== "production" && data === "worst";

  return <WeddingInvitation showWorstCase={showWorstCase} />;
}
