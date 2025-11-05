import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { blogAutomationService } from "../services/blogAutomation";
import BlogPostViewer from "./BlogPostViewer";

const BlogCard = ({ index, title, excerpt, date, readTime, category, image, link, tags, onReadMore }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.2, 0.75)}
    className='bg-tertiary p-6 rounded-2xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#915EFF] focus:ring-offset-2 focus:ring-offset-tertiary rounded-2xl'
    onClick={() => onReadMore(index)}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onReadMore(index);
      }
    }}
    tabIndex={0}
    role="button"
    aria-label={`Read more about ${title}`}
  >
    <div className='relative w-full h-[200px] mb-4 overflow-hidden rounded-xl'>
      <img
        src={image}
        alt={title}
        loading="lazy"
        decoding="async"
        className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-105'
        onError={(e) => {
          e.target.src = 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=500&h=300&fit=crop&q=80&auto=format';
        }}
      />
      <div className='absolute top-4 left-4'>
        <span className='bg-gradient-to-r from-[#915EFF] to-[#7c3aed] text-white px-3 py-1 rounded-full text-sm font-medium'>
          {category}
        </span>
      </div>
      <div className='absolute top-4 right-4'>
        <span className='bg-black/50 text-white px-2 py-1 rounded text-xs'>
          {readTime} min read
        </span>
      </div>
    </div>
    
    <h3 className='text-white font-bold text-[20px] mb-2 group-hover:text-[#915EFF] transition-colors duration-200'>
      {title}
    </h3>
    
    <p className='text-secondary text-[14px] leading-relaxed mb-4'>
      {excerpt}
    </p>
    
    <div className='flex justify-between items-center text-sm text-gray-400 mb-4'>
      <span>{date}</span>
      <span>By Kusa Mchaina</span>
    </div>

    {tags && (
      <div className='flex flex-wrap gap-2'>
        {tags.slice(0, 3).map((tag, tagIndex) => (
          <span
            key={tagIndex}
            className='bg-gradient-to-r from-[#00cea8] to-[#00a896] text-white px-2 py-1 rounded-full text-xs'
          >
            {tag}
          </span>
        ))}
      </div>
    )}
  </motion.div>
);

const Blog = () => {
  const [blogPosts, setBlogPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showViewer, setShowViewer] = useState(false);

  useEffect(() => {
    loadBlogPosts();
  }, []);

  const loadBlogPosts = () => {
    try {
      const posts = blogAutomationService.getAllBlogPosts();
      // If no automated posts exist, use sample posts
      if (posts.length === 0) {
        setBlogPosts(getSamplePosts());
      } else {
        setBlogPosts(posts);
      }
    } catch (error) {
      console.error('Error loading blog posts:', error);
      // Fallback to sample posts if no automated posts exist
      setBlogPosts(getSamplePosts());
    } finally {
      setIsLoading(false);
    }
  };

  const handleReadMore = (index) => {
    setSelectedPost(index);
    setShowViewer(true);
  };

  const handleCloseViewer = () => {
    setShowViewer(false);
    setSelectedPost(null);
  };

  const getSamplePosts = () => [
    {
      id: 1,
      title: "Building Scalable AI Systems with Microservices Architecture",
      excerpt: "In this comprehensive analysis, I'll explore how microservices architecture is transforming AI system development and its implications for modern software development. Drawing from my experience as an AI Solutions Developer, I'll break down the technical aspects and provide practical insights for fellow developers.",
      date: "Dec 15, 2024",
      readTime: "8",
      category: "AI/ML",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=500&h=300&fit=crop",
      link: "#",
      tags: ["AI", "Microservices", "Architecture"],
            content: `Introduction

As an AI Solutions Developer and Systems Analyst, I'm constantly exploring emerging technologies and their real-world applications. Today, I want to share my insights on Building Scalable AI Systems with Microservices Architecture, a topic that's been generating significant buzz in the tech community.

Learn how to design and implement AI-powered applications using microservices patterns, ensuring high availability and performance at scale.

In this article, I'll provide a comprehensive analysis of this technology, drawing from my experience in machine learning, 3D web development, and system architecture. Whether you're a seasoned developer or just starting your tech journey, this analysis will give you valuable insights into the current state and future potential of this technology.

Technical Deep Dive

Core Concepts

From a technical standpoint, microservices architecture represents a significant advancement in how we approach AI system development. Let me break down the key technical aspects:

Architecture Considerations:
- Scalability patterns that ensure optimal performance
- Integration points with existing systems
- Performance optimization strategies

Implementation Challenges:
- Common pitfalls developers encounter
- Best practices for successful implementation
- Testing and quality assurance approaches

Real-World Applications

In my work as a Systems Analyst, I've seen how microservices can transform AI development processes. The key is understanding not just the technical implementation, but also the business value it delivers.

Practical Implementation Guide

Getting Started

Based on my experience developing AI-powered applications, here's how you can start implementing microservices in your AI projects:

1. Assessment Phase: Evaluate your current infrastructure and identify integration points
2. Planning Phase: Design a phased implementation approach
3. Development Phase: Build and test core functionality
4. Deployment Phase: Roll out with proper monitoring and feedback loops

Best Practices

- Start with a proof of concept to validate the approach
- Implement comprehensive testing strategies
- Monitor performance metrics closely
- Plan for scalability from the beginning

Conclusion

Microservices architecture represents an exciting opportunity for AI developers and businesses alike. As someone who's worked extensively with AI and modern web technologies, I believe this approach has the potential to significantly impact how we build and deploy AI solutions.

The key to success lies in understanding both the technical capabilities and the business value proposition. By approaching implementation strategically and following best practices, developers can leverage this architecture to create more efficient, scalable, and innovative AI solutions.

Key Takeaways

- Microservices offer significant advantages for AI system development
- Proper planning and implementation are crucial for success
- The learning investment pays off in improved development efficiency
- Staying updated with the latest developments is essential

I'll continue monitoring the evolution of this technology and sharing insights through my blog. Feel free to connect with me on LinkedIn or reach out via email if you'd like to discuss implementation strategies or share your own experiences.

This analysis is based on my professional experience as an AI Solutions Developer and Systems Analyst. I'm passionate about exploring emerging technologies and sharing insights with the developer community.`,
      author: "Kusa Mchaina",
      authorBio: "AI Solutions Developer and Systems Analyst specializing in machine learning, 3D web development, and intelligent automation.",
      publishedDate: "2024-12-15T09:00:00Z"
    },
    {
      id: 2,
      title: "3D Web Development: From Concept to Production",
      excerpt: "In this comprehensive analysis, I'll explore 3D web development and its implications for modern software development. Drawing from my experience as an AI Solutions Developer, I'll break down the technical aspects and provide practical insights for fellow developers.",
      date: "Dec 10, 2024",
      readTime: "12",
      category: "Web Dev",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&h=300&fit=crop",
      link: "#",
      tags: ["Three.js", "WebGL", "3D"],
            content: `Introduction

As an AI Solutions Developer and Systems Analyst, I'm constantly exploring emerging technologies and their real-world applications. Today, I want to share my insights on 3D Web Development: From Concept to Production, a topic that's been generating significant buzz in the tech community.

A comprehensive guide to creating immersive 3D web experiences using Three.js, WebGL, and modern optimization techniques.

In this article, I'll provide a comprehensive analysis of this technology, drawing from my experience in machine learning, 3D web development, and system architecture. Whether you're a seasoned developer or just starting your tech journey, this analysis will give you valuable insights into the current state and future potential of this technology.

Technical Deep Dive

Core Concepts

From a technical standpoint, 3D web development represents a significant advancement in how we approach user interface design. Let me break down the key technical aspects:

WebGL Fundamentals:
- Understanding the graphics pipeline
- Shader programming basics
- Performance optimization techniques

Three.js Framework:
- Scene management and object hierarchy
- Material systems and lighting
- Animation and interaction patterns

Real-World Applications

In my work as a Systems Analyst, I've seen how 3D web technologies can transform user experiences. The key is understanding not just the technical implementation, but also the user experience value it delivers.

Practical Implementation Guide

Getting Started

Based on my experience developing 3D web applications, here's how you can start implementing 3D features in your projects:

1. Planning Phase: Define the 3D experience goals
2. Asset Preparation: Optimize 3D models and textures
3. Development Phase: Implement core 3D functionality
4. Optimization Phase: Fine-tune performance and user experience

Best Practices

- Optimize 3D assets for web delivery
- Implement progressive loading strategies
- Monitor performance metrics closely
- Plan for mobile compatibility from the beginning

Conclusion

3D web development represents an exciting opportunity for developers and businesses alike. As someone who's worked extensively with Three.js and modern web technologies, I believe this technology has the potential to significantly impact how we create immersive web experiences.

The key to success lies in understanding both the technical capabilities and the user experience value proposition. By approaching implementation strategically and following best practices, developers can leverage 3D technologies to create more engaging, interactive, and innovative web solutions.

Key Takeaways

- 3D web technologies offer significant advantages for user engagement
- Proper asset optimization is crucial for performance
- The learning investment pays off in improved user experiences
- Staying updated with the latest WebGL developments is essential

I'll continue monitoring the evolution of this technology and sharing insights through my blog. Feel free to connect with me on LinkedIn or reach out via email if you'd like to discuss implementation strategies or share your own experiences.

This analysis is based on my professional experience as an AI Solutions Developer and Systems Analyst. I'm passionate about exploring emerging technologies and sharing insights with the developer community.`,
      author: "Kusa Mchaina",
      authorBio: "AI Solutions Developer and Systems Analyst specializing in machine learning, 3D web development, and intelligent automation.",
      publishedDate: "2024-12-10T09:00:00Z"
    },
    {
      id: 3,
      title: "Machine Learning Model Deployment Best Practices",
      excerpt: "In this comprehensive analysis, I'll explore machine learning model deployment and its implications for modern software development. Drawing from my experience as an AI Solutions Developer, I'll break down the technical aspects and provide practical insights for fellow developers.",
      date: "Dec 5, 2024",
      readTime: "10",
      category: "DevOps",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      link: "#",
      tags: ["ML", "Deployment", "DevOps"],
            content: `Introduction

As an AI Solutions Developer and Systems Analyst, I'm constantly exploring emerging technologies and their real-world applications. Today, I want to share my insights on Machine Learning Model Deployment Best Practices, a topic that's been generating significant buzz in the tech community.

Essential strategies for deploying ML models in production environments, covering monitoring, versioning, and performance optimization.

In this article, I'll provide a comprehensive analysis of this technology, drawing from my experience in machine learning, 3D web development, and system architecture. Whether you're a seasoned developer or just starting your tech journey, this analysis will give you valuable insights into the current state and future potential of this technology.

Technical Deep Dive

Core Concepts

From a technical standpoint, ML model deployment represents a significant advancement in how we approach production AI systems. Let me break down the key technical aspects:

Deployment Strategies:
- Containerization with Docker and Kubernetes
- Model versioning and rollback capabilities
- A/B testing frameworks for model comparison

Monitoring and Observability:
- Performance metrics tracking
- Model drift detection
- Automated alerting systems

Real-World Applications

In my work as a Systems Analyst, I've seen how proper ML deployment can transform business processes. The key is understanding not just the technical implementation, but also the operational value it delivers.

Practical Implementation Guide

Getting Started

Based on my experience deploying ML models, here's how you can start implementing production-ready ML systems:

1. Infrastructure Setup: Prepare containerized deployment environment
2. Model Packaging: Create reproducible model artifacts
3. Deployment Pipeline: Implement CI/CD for ML models
4. Monitoring Setup: Establish comprehensive observability

Best Practices

- Implement model versioning from day one
- Set up comprehensive monitoring and alerting
- Plan for model rollback scenarios
- Document deployment procedures thoroughly

Conclusion

ML model deployment represents an exciting opportunity for developers and businesses alike. As someone who's worked extensively with AI and modern deployment technologies, I believe this technology has the potential to significantly impact how we operationalize AI solutions.

The key to success lies in understanding both the technical capabilities and the operational value proposition. By approaching deployment strategically and following best practices, developers can leverage ML technologies to create more reliable, scalable, and maintainable AI solutions.

Key Takeaways

- Proper ML deployment strategies offer significant advantages for production systems
- Monitoring and observability are crucial for success
- The investment in deployment infrastructure pays off in operational efficiency
- Staying updated with the latest MLOps developments is essential

I'll continue monitoring the evolution of this technology and sharing insights through my blog. Feel free to connect with me on LinkedIn or reach out via email if you'd like to discuss implementation strategies or share your own experiences.

This analysis is based on my professional experience as an AI Solutions Developer and Systems Analyst. I'm passionate about exploring emerging technologies and sharing insights with the developer community.`,
      author: "Kusa Mchaina",
      authorBio: "AI Solutions Developer and Systems Analyst specializing in machine learning, 3D web development, and intelligent automation.",
      publishedDate: "2024-12-05T09:00:00Z"
    }
  ];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#915EFF]"></div>
      </div>
    );
  }

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Latest insights</p>
        <h2 className={styles.sectionHeadText}>Blog & Articles.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        {blogPosts.length > 0 ? (
          <>
            Sharing knowledge and insights about AI development, 3D web technologies, 
            and system architecture. My automated system generates fresh content 3 times a week, 
            covering the latest developments in technology.
          </>
        ) : (
          <>
            Sharing knowledge and insights about AI development, 3D web technologies, 
            and system architecture. Explore my latest articles on cutting-edge technologies 
            and best practices in software development.
          </>
        )}
      </motion.p>

      <div className='mt-20 grid grid-cols-1 md:grid-cols-2 gap-8'>
        {blogPosts.map((post, index) => (
          <BlogCard key={index} index={index} {...post} onReadMore={handleReadMore} />
        ))}
      </div>

      <div className='mt-12 text-center'>
        <a
          href='mailto:mchainajr@gmail.com'
          aria-label="Send email to Kusa Mchaina"
          className='inline-flex items-center gap-2 bg-gradient-to-r from-[#915EFF] to-[#7c3aed] px-8 py-3 rounded-xl text-white font-bold hover:scale-105 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-[#915EFF] focus:ring-offset-2 focus:ring-offset-primary rounded-xl'
        >
          Get In Touch
          <span className='text-lg' aria-hidden="true">→</span>
        </a>
      </div>

      {/* Blog Post Viewer */}
      {showViewer && (
        <BlogPostViewer
          postId={selectedPost}
          onClose={handleCloseViewer}
        />
      )}
    </>
  );
};

export default SectionWrapper(Blog, "blog");
