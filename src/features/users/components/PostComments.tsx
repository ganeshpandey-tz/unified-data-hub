import React from 'react';
import { usePostComments } from '../hooks/useUsers';
import Loader from '../../../components/common/Loader';
import ErrorMessage from '../../../components/common/ErrorMessage';
import './PostComments.css';

interface PostCommentsProps {
  postId: number;
}

const PostComments: React.FC<PostCommentsProps> = ({ postId }) => {
  const { data: comments, isLoading, error, refetch } = usePostComments(postId, true);

  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage message={error.message} retry={() => refetch()} />;
  if (!comments || comments.length === 0) {
    return <div className="no-comments">No comments yet</div>;
  }

  return (
    <div className="post-comments">
      <h4 className="comments-title">💬 Comments ({comments.length})</h4>
      <div className="comments-list">
        {comments.map((comment) => (
          <div key={comment.id} className="comment-card">
            <div className="comment-header">
              <span className="comment-name">{comment.name}</span>
              <span className="comment-email">{comment.email}</span>
            </div>
            <p className="comment-body">{comment.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostComments;
