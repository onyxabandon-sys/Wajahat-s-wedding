import WeddingInvitation from "../components/WeddingInvitation";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ data?: string }>;
}) {
  const { data } = await searchParams;
  const showWorstCase =
    process.env.NODE_ENV !== "production" && data === "worst";

  return <WeddingInvitation showWorstCase={showWorstCase} />;
}
