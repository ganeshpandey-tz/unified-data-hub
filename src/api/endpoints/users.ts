import { jsonPlaceholderAPI } from '../axios.instance';
import { User, Post, Comment } from '../../types/user.types';

export const usersAPI = {
  getUsers: async (): Promise<User[]> => {
    const response = await jsonPlaceholderAPI.get('/users');
    return response.data;
  },

  getUserById: async (id: number): Promise<User> => {
    const response = await jsonPlaceholderAPI.get(`/users/${id}`);
    return response.data;
  },

  getPostsByUserId: async (userId: number): Promise<Post[]> => {
    const response = await jsonPlaceholderAPI.get(`/posts?userId=${userId}`);
    return response.data;
  },

  getCommentsByPostId: async (postId: number): Promise<Comment[]> => {
    const response = await jsonPlaceholderAPI.get(`/comments?postId=${postId}`);
    return response.data;
  },
};
