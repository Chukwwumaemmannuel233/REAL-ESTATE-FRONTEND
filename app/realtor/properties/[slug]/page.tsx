import RealtorPropertyManagePage from "@/components/realtor/RealtorPropertyManagePage";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ panel?: string }>;
}) {
  const { slug } = await params;
  const { panel } = await searchParams;

  return <RealtorPropertyManagePage slug={slug} panel={panel} />;
}
