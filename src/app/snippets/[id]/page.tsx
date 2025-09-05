import { notFound } from "next/navigation";
import { db } from "@/db";
import Link from "next/link";
import * as actions from "@/actions";

interface SnippetPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SnippetPage(props: SnippetPageProps) {
  const { id } = await props.params;

  await new Promise((resolve) => setTimeout(resolve, 2000));

  const snippet = await db.snippet.findFirst({
    where: {
      id: parseInt(id),
    },
  });

  if (!snippet) {
    return notFound();
  }
	
  const deleteSnippetAction = actions.deleteSnippet.bind(null, snippet?.id);

  return (
    <div>
      <div className='flex m-4 justify-between items-center'>
        <h1 className='text-xl font-bold'>{snippet.title}</h1>
        <div className='flex justify-between gap-2'>
          <Link
            href={`/snippets/${snippet.id}/edit`}
            className='p-2 border rounded cursor-pointer'
          >
            Edit
          </Link>
          <form action={deleteSnippetAction}>
            <button className='p-2 rounded text-white bg-red-700 cursor-pointer border-0'>
              Delete
            </button>
          </form>
        </div>
      </div>
      <pre className='p-3 border rounded bg-gray-200'>
        <code>{snippet.code}</code>
      </pre>
    </div>
  );
}
export async function generateStaticParams() {
	const snippets = await db.snippet.findMany();

	return snippets.map((snippet) => {
		return {
			id: snippet.id.toString(),
		};
	});
}