import RealtorCallsPage from "@/components/realtor/RealtorCallsPage";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ client?: string; property?: string }>;
}) {
  const { client, property } = await searchParams;

  return <RealtorCallsPage client={client} property={property} />;
}
