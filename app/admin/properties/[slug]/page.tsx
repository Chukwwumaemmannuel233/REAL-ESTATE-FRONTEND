import AdminPropertyReviewPage from "@/components/admin/AdminPropertyReviewPage";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ panel?: string }>;
}) {
  const { slug } = await params;
  const { panel } = await searchParams;

  return <AdminPropertyReviewPage slug={slug} panel={panel} />;
}
