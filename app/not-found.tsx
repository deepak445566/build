import Link from 'next/link';
import { LANDING } from '@/lib/site';

export default function NotFound() {
  return (
    <article className="prose">
      <h1>This page does not exist</h1>
      <p>The link may be old or mistyped. <Link href={LANDING}>Go to BIM modeling and 2D drawings</Link>.</p>
    </article>
  );
}
