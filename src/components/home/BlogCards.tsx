import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import { formatDate, posts, type Post } from '../../posts'
import SectionHeading from '../ui/SectionHeading'
import PillLink from '../ui/PillLink'

export function BlogCard({ post }: { post: Post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="blog-card">
      <time dateTime={post.date} className="blog-card__date">{formatDate(post.date)}</time>
      <h3 className="blog-card__title">{post.title}</h3>
      <p className="blog-card__summary">{post.summary}</p>
      <span className="blog-card__more">{profile.blog.more}</span>
    </Link>
  )
}

export function BlogCards() {
  const { title, count, linksNote, linksLabel } = profile.blog
  return (
    <section id="blog" data-section="blog" className="blog">
      <div className="container">
        <SectionHeading title={title} align="left" />
        <div className="blog-grid">
          {posts.slice(0, count).map(p => <BlogCard key={p.slug} post={p} />)}
        </div>
        <div id="links" className="more-row">
          <p>{linksNote}</p>
          <PillLink href="/links" variant="outline">{linksLabel}</PillLink>
        </div>
      </div>
    </section>
  )
}
