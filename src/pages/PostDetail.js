import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';

const PostDetailContainer = styled.div`
  padding: 2rem 0;
`;

const PostDetail = () => {
  const { theme } = useTheme();

  return (
    <PostDetailContainer>
      <div style={{ textAlign: 'center', padding: '4rem 0' }}>
        <h1 style={{ color: theme === 'dark' ? '#e2e8f0' : '#1a202c' }}>
          Post Detail Page
        </h1>
        <p style={{ color: theme === 'dark' ? '#a0aec0' : '#6b7280' }}>
          This page will show individual post details with comments
        </p>
      </div>
    </PostDetailContainer>
  );
};

export default PostDetail;