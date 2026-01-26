/**
 * Parses front matter from markdown content
 * @param {string} content - Raw markdown content with front matter
 * @returns {{frontMatter: Object, content: string}}
 */
export function parseFrontMatter(content) {
  const frontMatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = content.match(frontMatterRegex);

  if (!match) {
    return { frontMatter: {}, content };
  }

  const frontMatterString = match[1];
  const markdownContent = match[2];

  // Parse YAML-like front matter
  const frontMatter = {};
  const lines = frontMatterString.split('\n');

  lines.forEach(line => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.slice(0, colonIndex).trim();
      let value = line.slice(colonIndex + 1).trim();

      // Remove quotes if present
      if ((value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }

      // Handle arrays (tags)
      if (value.startsWith('[') && value.endsWith(']')) {
        value = value
          .slice(1, -1)
          .split(',')
          .map(item => item.trim().replace(/['"]/g, ''));
      }

      frontMatter[key] = value;
    }
  });

  return { frontMatter, content: markdownContent };
}

/**
 * Loads a markdown blog post
 * @param {string} filename - Name of the markdown file
 * @returns {Promise<Object>} Post data with front matter and content
 */
export async function loadBlogPost(filename) {
  try {
    const response = await fetch(`/blog/posts/${filename}`);

    if (!response.ok) {
      throw new Error(`Failed to load blog post: ${filename}`);
    }

    const rawContent = await response.text();
    const { frontMatter, content } = parseFrontMatter(rawContent);

    return {
      ...frontMatter,
      content,
      slug: filename.replace('.md', ''),
    };
  } catch (error) {
    console.error(`Error loading blog post ${filename}:`, error);
    throw error;
  }
}

/**
 * Loads all blog posts from a predefined list
 * @param {string[]} postFiles - Array of markdown filenames
 * @returns {Promise<Object[]>} Array of post objects
 */
export async function loadAllBlogPosts(postFiles) {
  try {
    const posts = await Promise.all(
      postFiles.map(filename => loadBlogPost(filename))
    );

    // Sort by date (newest first)
    posts.sort((a, b) => new Date(b.date) - new Date(a.date));

    return posts;
  } catch (error) {
    console.error('Error loading blog posts:', error);
    return [];
  }
}

/**
 * Simple markdown to HTML converter (basic implementation)
 * For production, consider using a library like marked or react-markdown
 * @param {string} markdown - Markdown content
 * @returns {string} HTML content
 */
export function simpleMarkdownToHtml(markdown) {
  let html = markdown;

  // Headers
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-xl font-semibold mb-3 mt-6">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mb-4 mt-8">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mb-4 mt-8">$1</h1>');

  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  // Italic
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

  // Code blocks
  html = html.replace(/```([\s\S]*?)```/g, '<pre class="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg overflow-x-auto my-4"><code>$1</code></pre>');

  // Inline code
  html = html.replace(/`(.*?)`/g, '<code class="bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-sm">$1</code>');

  // Links
  html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">$1</a>');

  // Paragraphs
  html = html.split('\n\n').map(para => {
    if (!para.startsWith('<') && para.trim()) {
      return `<p class="mb-4">${para}</p>`;
    }
    return para;
  }).join('\n');

  return html;
}

/**
 * Calculate reading time based on word count
 * @param {string} content - Text content
 * @returns {number} Estimated reading time in minutes
 */
export function calculateReadingTime(content) {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}
