import { useQuery } from '@tanstack/react-query';
import { usersAPI } from '../../../api/endpoints/users';
import { User, Post, Comment } from '../../../types/user.types';

export const useUsers = () => {
  return useQuery<User[], Error>({
    queryKey: ['users'],
    queryFn: usersAPI.getUsers,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useUserPosts = (userId: number, enabled: boolean = true) => {
  return useQuery<Post[], Error>({
    queryKey: ['posts', userId],
    queryFn: () => usersAPI.getPostsByUserId(userId),
    enabled,
    staleTime: 5 * 60 * 1000,
  });
};

export const usePostComments = (postId: number, enabled: boolean = false) => {
  return useQuery<Comment[], Error>({
    queryKey: ['comments', postId],
    queryFn: () => usersAPI.getCommentsByPostId(postId),
    enabled,
    staleTime: 5 * 60 * 1000,
  });
};
