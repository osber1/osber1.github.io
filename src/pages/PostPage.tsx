import { lazy, Suspense } from 'react'
import { useParams } from 'react-router-dom'
import { formatDate, posts } from '../posts'
import ArrowLink from '../components/ui/ArrowLink'
import PageBand from './PageBand'
import NotFound from './NotFound'

const PostBody = lazy(() => import('../components/PostBody'))

export default function PostPage() {
  const { slug } = useParams()
  const post = posts.find(p => p.slug === slug)
  if (!post) return <NotFound />
  return (
    <main>
      <PageBand
        eyebrow={`${formatDate(post.date)} · ${post.category}`}
        title={post.title}
        before={
          <div className="page-band__back">
            <ArrowLink href="/blog" tone="light">Back to blog</ArrowLink>
          </div>
        }
      >
        {post.tags.length > 0 && (
          <ul className="tag-list" aria-label="Tags">
            {post.tags.map(t => <li key={t}>{t}</li>)}
          </ul>
        )}
      </PageBand>
      <div className="container">
        <article className="post-card">
          <div className="prose">
            <Suspense fallback={<div className="prose__loading" />}>
              <PostBody body={post.body} />
            </Suspense>
          </div>
        </article>
      </div>
    </main>
  )
}
