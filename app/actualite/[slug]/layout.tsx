import { notFound } from 'next/navigation';
import { getPost } from '@/lib/wordpress';

// The page streams behind loading.tsx: by the time it calls notFound(), the 200 status has
// already left, and a missing article answered "200 + noindex" (a soft 404). A layout runs
// before the stream starts, so the missing article gets its real 404 here.
// When WordPress cannot be reached we cannot tell whether the article exists: the page then
// goes on as before and shows its own error screen (error.tsx).
export default async function PostLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug).catch(() => undefined);
  if (post === null) notFound();

  return children;
}
