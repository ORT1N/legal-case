import type {Metadata} from 'next';
import NotFoundContent from './not-found-content';

export const metadata: Metadata = {
  title: '404 | LEGAL CASE',
  description: 'Page not found. Return to the LEGAL CASE home page.',
};

export default function NotFound() {
  return <main className="error-page">
    <section className="error-boundary" aria-labelledby="not-found-title" aria-describedby="not-found-description">
      <NotFoundContent />
    </section>
  </main>;
}
