import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import PostCard from '../components/PostCard';
import FilterBar from '../components/FilterBar';
import { FiTrendingUp, FiClock, FiStar, FiMessageSquare } from 'react-icons/fi';

const HomeContainer = styled.div`
  padding: 2rem 0;
`;

const WelcomeSection = styled.div`
  background: ${props => props.theme === 'dark' 
    ? 'linear-gradient(135deg, #2d3748 0%, #4a5568 100%)' 
    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  };
  color: white;
  padding: 3rem 2rem;
  border-radius: 1rem;
  margin-bottom: 2rem;
  text-align: center;
`;

const WelcomeTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #fff, #e2e8f0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const WelcomeSubtitle = styled.p`
  font-size: 1.125rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto 2rem;
  line-height: 1.6;
`;

const WelcomeStats = styled.div`
  display: flex;
  justify-content: center;
  gap: 3rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 2rem;
  }
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  opacity: 0.8;
`;

const ContentSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const PostsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid ${props => props.theme === 'dark' ? '#4a5568' : '#e2e8f0'};
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${props => props.theme === 'dark' ? '#e2e8f0' : '#1a202c'};
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ViewAllLink = styled.a`
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.875rem;
  transition: color 0.2s ease;

  &:hover {
    color: #5a67d8;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: ${props => props.theme === 'dark' ? '#a0aec0' : '#6b7280'};
`;

const EmptyIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
`;

const EmptyTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: ${props => props.theme === 'dark' ? '#e2e8f0' : '#1a202c'};
`;

const EmptyDescription = styled.p`
  font-size: 0.875rem;
  line-height: 1.6;
`;

const Home = () => {
  const { theme } = useTheme();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('trending');

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockPosts = [
      {
        id: '1',
        title: 'How to Build a Modern React Application with Hooks',
        content: 'In this comprehensive guide, I\'ll walk you through building a modern React application using functional components and hooks...',
        author: {
          username: 'john_doe',
          avatar: null,
          reputation: 1250
        },
        category: 'React',
        tags: ['react', 'hooks', 'javascript', 'frontend'],
        votes: 42,
        comments: 18,
        views: 1250,
        createdAt: '2024-01-15T10:30:00Z',
        isPinned: true,
        isSolved: false
      },
      {
        id: '2',
        title: 'Best Practices for Node.js API Development',
        content: 'After building dozens of Node.js APIs, here are the essential best practices I\'ve learned that will save you time and headaches...',
        author: {
          username: 'sarah_dev',
          avatar: null,
          reputation: 2100
        },
        category: 'Node.js',
        tags: ['nodejs', 'api', 'backend', 'best-practices'],
        votes: 38,
        comments: 12,
        views: 980,
        createdAt: '2024-01-14T15:45:00Z',
        isPinned: false,
        isSolved: true
      },
      {
        id: '3',
        title: 'CSS Grid vs Flexbox: When to Use Which?',
        content: 'This is a question I get asked frequently. Let me break down the differences and when to use each layout method...',
        author: {
          username: 'css_master',
          avatar: null,
          reputation: 890
        },
        category: 'CSS',
        tags: ['css', 'grid', 'flexbox', 'layout'],
        votes: 29,
        comments: 8,
        views: 750,
        createdAt: '2024-01-13T09:20:00Z',
        isPinned: false,
        isSolved: false
      },
      {
        id: '4',
        title: 'Understanding JavaScript Closures: A Deep Dive',
        content: 'Closures are one of the most powerful and misunderstood concepts in JavaScript. Let me explain them with practical examples...',
        author: {
          username: 'js_expert',
          avatar: null,
          reputation: 1650
        },
        category: 'JavaScript',
        tags: ['javascript', 'closures', 'scope', 'advanced'],
        votes: 35,
        comments: 15,
        views: 1100,
        createdAt: '2024-01-12T14:10:00Z',
        isPinned: false,
        isSolved: false
      },
      {
        id: '5',
        title: 'Getting Started with Docker for Web Development',
        content: 'Docker can seem intimidating at first, but it\'s actually quite straightforward once you understand the basics. Here\'s my beginner-friendly guide...',
        author: {
          username: 'devops_newbie',
          avatar: null,
          reputation: 450
        },
        category: 'DevOps',
        tags: ['docker', 'containers', 'devops', 'tutorial'],
        votes: 22,
        comments: 6,
        views: 650,
        createdAt: '2024-01-11T11:30:00Z',
        isPinned: false,
        isSolved: false
      }
    ];

    setTimeout(() => {
      setPosts(mockPosts);
      setLoading(false);
    }, 1000);
  }, []);

  const getFilterIcon = (filterType) => {
    switch (filterType) {
      case 'trending': return <FiTrendingUp />;
      case 'recent': return <FiClock />;
      case 'popular': return <FiStar />;
      default: return <FiMessageSquare />;
    }
  };

  if (loading) {
    return (
      <HomeContainer>
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
          <p>Loading posts...</p>
        </div>
      </HomeContainer>
    );
  }

  return (
    <HomeContainer>
      <WelcomeSection theme={theme}>
        <WelcomeTitle>Welcome to Vamsi Forum</WelcomeTitle>
        <WelcomeSubtitle>
          Join our community of developers, designers, and tech enthusiasts. 
          Share knowledge, ask questions, and collaborate on amazing projects.
        </WelcomeSubtitle>
        <WelcomeStats>
          <StatItem>
            <StatValue>2,847</StatValue>
            <StatLabel>Posts</StatLabel>
          </StatItem>
          <StatItem>
            <StatValue>1,234</StatValue>
            <StatLabel>Active Users</StatLabel>
          </StatItem>
          <StatItem>
            <StatValue>15,692</StatValue>
            <StatLabel>Comments</StatLabel>
          </StatItem>
        </WelcomeStats>
      </WelcomeSection>

      <ContentSection>
        <div>
          <SectionHeader theme={theme}>
            <SectionTitle theme={theme}>
              {getFilterIcon(filter)}
              {filter.charAt(0).toUpperCase() + filter.slice(1)} Posts
            </SectionTitle>
            <ViewAllLink href="#">View All</ViewAllLink>
          </SectionHeader>

          <FilterBar filter={filter} onFilterChange={setFilter} theme={theme} />

          <PostsContainer>
            {posts.length > 0 ? (
              posts.map((post) => (
                <PostCard key={post.id} post={post} theme={theme} />
              ))
            ) : (
              <EmptyState theme={theme}>
                <EmptyIcon>📝</EmptyIcon>
                <EmptyTitle theme={theme}>No posts found</EmptyTitle>
                <EmptyDescription theme={theme}>
                  Be the first to start a discussion in this category!
                </EmptyDescription>
              </EmptyState>
            )}
          </PostsContainer>
        </div>

        <div>
          {/* Additional sidebar content can go here */}
        </div>
      </ContentSection>
    </HomeContainer>
  );
};

export default Home;