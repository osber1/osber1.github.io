import { profile } from '../data/profile'
import { posts } from '../posts'
import { BlogCard } from '../components/home/BlogCards'
import PageBand from './PageBand'

export default function BlogPage() {
  return (
    <main id="main">
      <PageBand title={profile.blog.title} />
      <section className="page-content" aria-label="All posts">
        <div className="container">
          <div className="blog-grid">
            {posts.map(p => <BlogCard key={p.slug} post={p} as="h2" />)}
          </div>
        </div>
      </section>
    </main>
  )
}
