import React, { useState } from 'react';
import { useUserPosts } from '../hooks/useUsers';
import { Post } from '../../../types/user.types';
import PostComments from './PostComments';
import Loader from '../../../components/common/Loader';
import ErrorMessage from '../../../components/common/ErrorMessage';
import './UserPosts.css';

interface UserPostsProps {
  userId: number;
  userName: string;
}

const UserPosts: React.FC<UserPostsProps> = ({ userId, userName }) => {
  const { data: posts, isLoading, error, refetch } = useUserPosts(userId);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage message="Failed to load posts" retry={() => refetch()} />;

  return (
    <div className="user-posts">
      <h2 className="posts-header">📝 Posts by {userName}</h2>
      <p className="posts-count">{posts?.length || 0} posts found</p>

      <div className="posts-list">
        {posts?.map((post) => (
          <div key={post.id} className="post-card">
            <div className="post-content" onClick={() => setSelectedPost(selectedPost?.id === post.id ? null : post)}>
              <h3 className="post-title">{post.title}</h3>
              <p className="post-body">{post.body}</p>
              <button className="view-comments-btn">
                {selectedPost?.id === post.id ? '▲ Hide Comments' : '▼ View Comments'}
              </button>
            </div>

            {selectedPost?.id === post.id && (
              <div className="comments-section">
                <PostComments postId={post.id} />
              </div>
            )}
          </div>
        ))}
      </div>

      {posts?.length === 0 && (
        <div className="no-posts">
          <p>No posts available for this user</p>
        </div>
      )}
    </div>
  );
};

export default UserPosts;
