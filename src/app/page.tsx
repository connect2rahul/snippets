import { db } from "@/db";
import Link from "next/link";

export default async function Home() {
  const snippets = await db.snippet.findMany();

  const renderedSnippets = snippets.map((snippet) => {
    return (
      <div key={snippet.id} className='mb-2'>
        <Link
          key={snippet.id}
          href={`/snippets/${snippet.id}`}
          className='flex justify-between items-center p-2 border rounded'
        >
          <h3>{snippet.title}</h3>
          <span>View</span>
        </Link>
      </div>
    );
  });
  return (
    <div className='p-2'>
      <div className='flex justify-between items-center mb-2'>
        <h1 className='text-sx font-bold'>My Snippets</h1>
        <Link
          href={"snippets/new"}
          className='border border-color-gray-300 rounded p-2 bg-amber-100'
        >
          Add Snippet
        </Link>
      </div>
      <div className='flex flex-col gap-2'>{renderedSnippets}</div>
    </div>
  );
}
