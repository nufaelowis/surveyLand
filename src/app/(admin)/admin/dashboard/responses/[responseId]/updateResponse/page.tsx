import UpdateResponseHeader from "@/modules/dashboard/responses/components/molecules/UpdateResponseHeader";
import UpdateResponseBody from "@/modules/dashboard/responses/components/organisms/UpdateResponseBody";

interface PageProps {
  params: {
    responseId: string;
  };
}
export default async function page({ params }: PageProps) {
  const { responseId } = await params;
  return (
    <div className="flex flex-col gap-4">
      <UpdateResponseHeader responseId={responseId} />
      <UpdateResponseBody responseId={responseId} />
    </div>
  );
}
