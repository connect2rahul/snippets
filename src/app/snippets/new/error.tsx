"use client";

interface ErrorPageProps {
  error: Error;
  reset: () => void;
}

export default function SnippetCreateError({ error }: ErrorPageProps) {
  return <div>{error.message}</div>;
}
