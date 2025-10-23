import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { blogAutomationService } from '../services/blogAutomation';
import { styles } from '../styles';
import { SectionWrapper } from '../hoc';
import { fadeIn, textVariant } from '../utils/motion';

const BlogManagement = () => {
  const [blogPosts, setBlogPosts] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastGenerated, setLastGenerated] = useState(null);

  useEffect(() => {
    loadBlogPosts();
  }, []);

  const loadBlogPosts = () => {
    const posts = blogAutomationService.getAllBlogPosts();
    setBlogPosts(posts);
  };

  const generateNewPost = async () => {
    setIsGenerating(true);
    try {
      const newPost = await blogAutomationService.generateBlogPost();
      setLastGenerated(new Date().toLocaleString());
      loadBlogPosts();
    } catch (error) {
      console.error('Error generating blog post:', error);
      alert('Error generating blog post. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const BlogPostCard = ({ post, index }) => (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.1, 0.75)}
      className='bg-tertiary p-6 rounded-2xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 group cursor-pointer'
    >
      <div className='relative w-full h-[200px] mb-4 overflow-hidden rounded-xl'>
        <img
          src={post.featuredImage}
          alt={post.title}
          className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-105'
        />
        <div className='absolute top-4 left-4'>
          <span className='bg-gradient-to-r from-[#915EFF] to-[#7c3aed] text-white px-3 py-1 rounded-full text-sm font-medium'>
            {post.category}
          </span>
        </div>
        <div className='absolute top-4 right-4'>
          <span className='bg-black/50 text-white px-2 py-1 rounded text-xs'>
            {post.readTime} min read
          </span>
        </div>
      </div>
      
      <h3 className='text-white font-bold text-[20px] mb-2 group-hover:text-[#915EFF] transition-colors duration-200'>
        {post.title}
      </h3>
      
      <p className='text-secondary text-[14px] leading-relaxed mb-4'>
        {post.excerpt}
      </p>
      
      <div className='flex justify-between items-center text-sm text-gray-400 mb-4'>
        <span>{new Date(post.publishedDate).toLocaleDateString()}</span>
        <span>By {post.author}</span>
      </div>

      <div className='flex flex-wrap gap-2 mb-4'>
        {post.tags.slice(0, 4).map((tag, tagIndex) => (
          <span
            key={tagIndex}
            className='bg-gradient-to-r from-[#00cea8] to-[#00a896] text-white px-2 py-1 rounded-full text-xs'
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className='flex gap-2'>
        <button
          onClick={() => window.open(`/blog/${post.id || index}`, '_blank')}
          className='flex-1 bg-gradient-to-r from-[#915EFF] to-[#7c3aed] text-white px-4 py-2 rounded-lg hover:scale-105 transition-transform duration-200 text-sm font-medium'
        >
          Read More
        </button>
        <button
          onClick={() => navigator.clipboard.writeText(post.content)}
          className='bg-gray-600 text-white px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors duration-200 text-sm'
          title='Copy content'
        >
          📋
        </button>
      </div>
    </motion.div>
  );

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Automated Content</p>
        <h2 className={styles.sectionHeadText}>Blog Management.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        My automated blog system generates professional tech articles 3 times a week, 
        covering the latest developments in AI, web development, and system architecture. 
        Each post is carefully curated and written from my professional perspective.
      </motion.p>

      {/* Management Controls */}
      <div className='mt-8 bg-gradient-to-r from-black-100 to-gray-900 p-6 rounded-2xl border border-[#915EFF]'>
        <div className='flex flex-col sm:flex-row gap-4 items-center justify-between'>
          <div>
            <h3 className='text-white font-bold text-lg'>Automated Blog Generation</h3>
            <p className='text-secondary text-sm'>
              {lastGenerated ? `Last generated: ${lastGenerated}` : 'No posts generated yet'}
            </p>
          </div>
          
          <button
            onClick={generateNewPost}
            disabled={isGenerating}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              isGenerating
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-[#915EFF] to-[#7c3aed] text-white hover:scale-105'
            }`}
          >
            {isGenerating ? (
              <div className='flex items-center gap-2'>
                <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white'></div>
                Generating...
              </div>
            ) : (
              'Generate New Post'
            )}
          </button>
        </div>

        <div className='mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center'>
          <div className='bg-black/20 p-4 rounded-lg'>
            <div className='text-[#915EFF] font-bold text-2xl'>{blogPosts.length}</div>
            <div className='text-secondary text-sm'>Total Posts</div>
          </div>
          <div className='bg-black/20 p-4 rounded-lg'>
            <div className='text-[#00cea8] font-bold text-2xl'>3x</div>
            <div className='text-secondary text-sm'>Per Week</div>
          </div>
          <div className='bg-black/20 p-4 rounded-lg'>
            <div className='text-[#f5af19] font-bold text-2xl'>Auto</div>
            <div className='text-secondary text-sm'>Scheduled</div>
          </div>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className='mt-20 grid grid-cols-1 md:grid-cols-2 gap-8'>
        {blogPosts.length > 0 ? (
          blogPosts.map((post, index) => (
            <BlogPostCard key={index} post={post} index={index} />
          ))
        ) : (
          <div className='col-span-2 text-center py-12'>
            <div className='text-secondary text-lg mb-4'>No blog posts generated yet</div>
            <button
              onClick={generateNewPost}
              className='bg-gradient-to-r from-[#915EFF] to-[#7c3aed] text-white px-6 py-3 rounded-lg hover:scale-105 transition-transform duration-200'
            >
              Generate First Post
            </button>
          </div>
        )}
      </div>

      {/* Automation Info */}
      <div className='mt-12 bg-gradient-to-r from-black-100 to-gray-900 p-6 rounded-2xl border border-[#00cea8]'>
        <h3 className='text-white font-bold text-lg mb-4'>🤖 Automation Features</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div>
            <h4 className='text-[#00cea8] font-semibold mb-2'>Content Sources</h4>
            <ul className='text-secondary text-sm space-y-1'>
              <li>• TechCrunch - Latest tech news</li>
              <li>• Hacker News - Developer discussions</li>
              <li>• Dev.to - Technical articles</li>
              <li>• Medium Tech - Industry insights</li>
            </ul>
          </div>
          <div>
            <h4 className='text-[#915EFF] font-semibold mb-2'>Quality Assurance</h4>
            <ul className='text-secondary text-sm space-y-1'>
              <li>• Controversy filtering</li>
              <li>• Technical relevance scoring</li>
              <li>• Content length validation</li>
              <li>• Professional tone maintenance</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(BlogManagement, "blog-management");
