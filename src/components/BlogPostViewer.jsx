import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { blogAutomationService } from '../services/blogAutomation';

const BlogPostViewer = ({ postId, onClose }) => {
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPost();
    
    // Prevent background scroll when modal is open
    document.body.style.overflow = 'hidden';
    
    // Cleanup: restore scroll when modal closes
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [postId]);

  useEffect(() => {
    // Handle escape key to close modal
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const loadPost = () => {
    try {
      const posts = blogAutomationService.getAllBlogPosts();
      let foundPost;
      
      if (posts.length === 0) {
        // Use sample posts if no automated posts exist
        const samplePosts = [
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
        foundPost = samplePosts[postId] || samplePosts[0];
      } else {
        foundPost = posts.find(p => p.id === postId) || posts[0];
      }
      
      setPost(foundPost);
    } catch (error) {
      console.error('Error loading post:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#915EFF]"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
        <div className="bg-tertiary p-8 rounded-2xl max-w-2xl mx-4">
          <h2 className="text-white text-2xl font-bold mb-4">Post Not Found</h2>
          <p className="text-secondary mb-6">The requested blog post could not be found.</p>
          <button
            onClick={onClose}
            className="bg-gradient-to-r from-[#915EFF] to-[#7c3aed] text-white px-6 py-3 rounded-lg hover:scale-105 transition-transform duration-200"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
      onClick={(e) => {
        // Close modal when clicking on backdrop
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-tertiary rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative h-[400px] overflow-hidden rounded-t-2xl">
          <img
            src={post.image || post.featuredImage}
            alt={post.title}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop&q=80&auto=format';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <div className="absolute top-6 left-6">
            <span className="bg-gradient-to-r from-[#915EFF] to-[#7c3aed] text-white px-4 py-2 rounded-full text-sm font-medium">
              {post.category}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close blog post viewer"
            className="absolute top-6 right-6 bg-black/70 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-black/90 transition-colors duration-200 text-xl font-bold focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black/70"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-8 flex-1 overflow-y-auto">
          <div className="mb-8">
            <h1 className="text-white text-4xl font-bold mb-6 leading-tight">{post.title}</h1>
            <div className="flex items-center gap-6 text-secondary text-sm mb-6">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#915EFF] rounded-full"></span>
                Published by Kusa Mchaina
              </span>
              <span>•</span>
              <span>{new Date(post.publishedDate).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
              <span>•</span>
              <span>{post.readTime} min read</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-gradient-to-r from-[#00cea8] to-[#00a896] text-white px-4 py-2 rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            <div className="text-white leading-relaxed text-lg space-y-6">
              {post.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.trim() === '') return null;
                
                // Check if it's a heading (no markdown, just bold text)
                if (paragraph.length < 50 && !paragraph.includes('.') && !paragraph.includes('-')) {
                  return (
                    <h2 key={index} className="text-2xl font-bold text-[#915EFF] mt-8 mb-4">
                      {paragraph}
                    </h2>
                  );
                }
                
                // Check if it's a subheading
                if (paragraph.length < 30 && !paragraph.includes('.') && !paragraph.includes('-')) {
                  return (
                    <h3 key={index} className="text-xl font-semibold text-[#00cea8] mt-6 mb-3">
                      {paragraph}
                    </h3>
                  );
                }
                
                // Regular paragraph
                return (
                  <p key={index} className="mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={onClose}
              className="flex items-center gap-2 bg-gradient-to-r from-[#915EFF] to-[#7c3aed] text-white px-8 py-3 rounded-lg hover:scale-105 transition-transform duration-200 font-medium"
            >
              Close Article
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default BlogPostViewer;
