import RealtorMessagesPage from "@/components/realtor/RealtorMessagesPage";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ client?: string; property?: string }>;
}) {
  const { client, property } = await searchParams;

  return <RealtorMessagesPage client={client} property={property} />;
}
