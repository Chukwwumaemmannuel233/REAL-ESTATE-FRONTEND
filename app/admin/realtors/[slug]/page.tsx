import AdminRealtorReviewPage from "@/components/admin/AdminRealtorReviewPage";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <AdminRealtorReviewPage slug={slug} />;
}
