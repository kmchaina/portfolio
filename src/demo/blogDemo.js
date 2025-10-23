// Demo script to test blog automation
// Run this in the browser console to generate sample blog posts

const demoBlogAutomation = async () => {
  console.log('🚀 Starting Blog Automation Demo...');
  
  try {
    // Import the blog automation service
    const { blogAutomationService } = await import('./src/services/blogAutomation.js');
    
    // Generate a sample blog post
    console.log('📝 Generating sample blog post...');
    const blogPost = await blogAutomationService.generateBlogPost();
    
    console.log('✅ Blog post generated successfully!');
    console.log('📄 Blog Post Details:', {
      title: blogPost.title,
      category: blogPost.category,
      readTime: blogPost.readTime,
      tags: blogPost.tags,
      wordCount: blogPost.content.split(' ').length
    });
    
    // Get all blog posts
    const allPosts = blogAutomationService.getAllBlogPosts();
    console.log(`📚 Total blog posts: ${allPosts.length}`);
    
    // Show the latest post
    const latestPost = blogAutomationService.getLatestBlogPost();
    if (latestPost) {
      console.log('🔥 Latest Post:', latestPost.title);
    }
    
    return blogPost;
    
  } catch (error) {
    console.error('❌ Error in demo:', error);
    throw error;
  }
};

// Auto-run demo when page loads
if (typeof window !== 'undefined') {
  window.demoBlogAutomation = demoBlogAutomation;
  console.log('🎯 Blog automation demo ready! Run demoBlogAutomation() to test.');
}

export default demoBlogAutomation;
