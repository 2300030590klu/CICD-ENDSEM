import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';

const ProfileContainer = styled.div`
  padding: 2rem 0;
`;

const Profile = () => {
  const { theme } = useTheme();

  return (
    <ProfileContainer>
      <div style={{ textAlign: 'center', padding: '4rem 0' }}>
        <h1 style={{ color: theme === 'dark' ? '#e2e8f0' : '#1a202c' }}>
          User Profile
        </h1>
        <p style={{ color: theme === 'dark' ? '#a0aec0' : '#6b7280' }}>
          This page will show user profile information and their posts
        </p>
      </div>
    </ProfileContainer>
  );
};

export default Profile;