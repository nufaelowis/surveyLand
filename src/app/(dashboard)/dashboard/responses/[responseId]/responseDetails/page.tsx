import EditResponseForm from "@/modules/responses/components/organisms/EditResponseForm";

interface PageProps {
  params: {
    responseId: string;
  };
}

export default async function page({ params }: PageProps) {
  const { responseId } = await params;
  return (
    <div className="p-5">
      <EditResponseForm responseId={responseId} />
    </div>
  );
}
