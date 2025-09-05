import SnippetEditForm from "@/components/snippet-edit-form";
import { db } from "@/db";
import { notFound } from "next/navigation";

interface SnippetEditProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SnippetEdit(props: SnippetEditProps) {
  const { id } = await props.params;

  const snippetId = parseInt(id);

  const snippet = await db.snippet.findFirst({
    where: { id: snippetId },
  });

  if (!snippet) notFound();

  return (
    <>
      <SnippetEditForm snippet={snippet} />
    </>
  );
}
