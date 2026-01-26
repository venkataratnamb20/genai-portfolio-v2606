import { useState, useEffect } from 'react';
import { FiCalendar, FiClock } from 'react-icons/fi';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { SimpleBadge } from '../ui/SkillBadge';
import { loadAllBlogPosts, calculateReadingTime } from '../../utils/markdownLoader';

// List of blog post files (in a real app, this could be fetched from an API)
const BLOG_POST_FILES = [
  'first-post.md',
  'second-post.md',
];

export function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const loadedPosts = await loadAllBlogPosts(BLOG_POST_FILES);
        setPosts(loadedPosts);
      } catch (error) {
        console.error('Failed to load blog posts:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <Section id="blog">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400">Loading blog posts...</p>
        </div>
      </Section>
    );
  }

  return (
    <Section id="blog">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="heading-2 text-slate-900 dark:text-white mb-4">
            Blog
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="text-slate-600 dark:text-slate-400 mt-4 max-w-2xl mx-auto">
            Thoughts, tutorials, and insights about web development and technology.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-600 dark:text-slate-400">
              No blog posts yet. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <Card
                key={index}
                className="overflow-hidden cursor-pointer"
                onClick={() => setSelectedPost(post)}
              >
                <div className="p-6">
                  {/* Date and Reading Time */}
                  <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400 mb-3">
                    <div className="flex items-center space-x-1">
                      <FiCalendar className="w-4 h-4" />
                      <span>{formatDate(post.date)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FiClock className="w-4 h-4" />
                      <span>{calculateReadingTime(post.content)} min read</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3 hover:text-primary dark:hover:text-primary-400 transition-colors">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag, tagIndex) => (
                        <SimpleBadge key={tagIndex} className="text-xs">
                          {tag}
                        </SimpleBadge>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Simple Modal for Full Post (optional) */}
        {selectedPost && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPost(null)}
          >
            <Card
              className="max-w-3xl max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex items-center space-x-1">
                      <FiCalendar className="w-4 h-4" />
                      <span>{formatDate(selectedPost.date)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FiClock className="w-4 h-4" />
                      <span>{calculateReadingTime(selectedPost.content)} min read</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                  {selectedPost.title}
                </h1>

                {selectedPost.tags && selectedPost.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedPost.tags.map((tag, index) => (
                      <SimpleBadge key={index}>{tag}</SimpleBadge>
                    ))}
                  </div>
                )}

                <div className="prose prose-slate dark:prose-invert max-w-none">
                  <div
                    className="text-slate-700 dark:text-slate-300"
                    dangerouslySetInnerHTML={{
                      __html: selectedPost.content.split('\n').map(para => {
                        if (para.trim()) {
                          return `<p class="mb-4">${para}</p>`;
                        }
                        return '';
                      }).join('')
                    }}
                  />
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </Section>
  );
}
