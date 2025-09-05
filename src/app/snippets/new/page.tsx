"use client";

import { useActionState, startTransition } from "react";
import * as actions from "@/actions";

export default function SnippetCreate() {
  const [formState, action] = useActionState(actions.createSnippet, {
    message: "",
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => {
      action(formData);
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3 className='font-bold m-3'> Create a snippet</h3>
      <div className='flex flex-col gap-3'>
        <div className='flex gap-4'>
          <label htmlFor='title' title='Title'>
            Title
          </label>
          <input
            type='text'
            id='title'
            name='title'
            className='border w-full border-gray-300 p-2 rounded-md'
          />
        </div>
        <div className='flex gap-4'>
          <label htmlFor='code' title='Code'>
            Code
          </label>
          <textarea
            id='code'
            name='code'
            className='border w-full border-gray-300 p-2 rounded-md'
          ></textarea>
        </div>
        {formState.message ? <div className="border rounded text-red-500 border-red-500 p-1">{formState.message}</div> : null}
        <button
          type='submit'
          className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition'
        >
          Create
        </button>
      </div>
    </form>
  );
}
