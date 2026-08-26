import ResponseForm from "@/modules/surveys/components/organisms/ResponseForm";
import PublicTemplate from "@/shared/components/template/PublicTemplate";

interface PageProps {
  params: {
    link: string;
  };
}
export default async function page({ params }: PageProps) {
  const { link } = await params;
  return (
    <PublicTemplate>
      <ResponseForm link={link} />
    </PublicTemplate>
  );
}
