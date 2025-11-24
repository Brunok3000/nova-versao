import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Post, Comment, Testimonial, User } from '../types';
import { POSTS, MY_TESTIMONIALS, OTHER_USERS } from '../data/mock';
import { useToast } from './ToastContext';
import { useApp } from './AppContext';

interface SocialContextType {
  posts: Post[];
  testimonials: Testimonial[];
  addPost: (content: string, image?: string) => void;
  editPost: (postId: string, content: string) => void; // Novo
  
  // Ações de Post
  toggleLikePost: (postId: string) => void;
  toggleDislikePost: (postId: string) => void;
  deletePost: (postId: string) => void;
  reportPost: (postId: string) => void;
  savePost: (postId: string) => void;

  addComment: (postId: string, content: string, parentCommentId?: string) => void;
  
  // Likes/Dislikes em Comentários
  toggleLikeComment: (postId: string, commentId: string) => void;
  toggleDislikeComment: (postId: string, commentId: string) => void;
  
  // Depoimentos
  addTestimonial: (content: string, toUserId: string) => void;
  approveTestimonial: (id: string) => void;
  rejectTestimonial: (id: string) => void;

  // Relacionamento
  getUser: (userId: string) => User | undefined;
  toggleFollow: (userId: string) => void;
  toggleFriendship: (userId: string) => void;
}

const SocialContext = createContext<SocialContextType | undefined>(undefined);

export const SocialProvider = ({ children }: { children: ReactNode }) => {
  const { currentUser } = useApp(); // Usando o usuário dinâmico
  const [posts, setPosts] = useState<Post[]>(POSTS.map(post => ({
    ...post,
    dislikes: 0,
    isDisliked: false,
    comments: post.comments.map(c => ({ ...c, dislikes: 0, isDisliked: false, replies: [] }))
  })));
  
  const [testimonials, setTestimonials] = useState<Testimonial[]>(MY_TESTIMONIALS);
  const [users, setUsers] = useState<User[]>(OTHER_USERS);
  const { addToast } = useToast();

  // --- POSTS ---
  const addPost = (content: string, image?: string) => {
    const newPost: Post = {
      id: `new-${Date.now()}`,
      user: currentUser, // Usa o usuário atual do contexto
      content,
      image,
      likes: 0,
      isLiked: false,
      dislikes: 0,
      isDisliked: false,
      comments: [],
      timestamp: 'Agora'
    };
    setPosts(prev => [newPost, ...prev]);
    addToast('Publicado no seu feed!', 'success');
  };

  const editPost = (postId: string, content: string) => {
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, content } : p));
    addToast('Publicação atualizada com sucesso!', 'success');
  };

  const toggleLikePost = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        if (post.isLiked) {
            return { ...post, isLiked: false, likes: post.likes - 1 };
        }
        return {
          ...post,
          isLiked: true,
          likes: post.likes + 1,
          isDisliked: false,
          dislikes: post.isDisliked ? post.dislikes - 1 : post.dislikes
        };
      }
      return post;
    }));
  };

  const toggleDislikePost = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        if (post.isDisliked) {
            return { ...post, isDisliked: false, dislikes: post.dislikes - 1 };
        }
        return {
          ...post,
          isDisliked: true,
          dislikes: post.dislikes + 1,
          isLiked: false,
          likes: post.isLiked ? post.likes - 1 : post.likes
        };
      }
      return post;
    }));
  };

  const deletePost = (postId: string) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
    addToast('Publicação excluída.', 'info');
  };

  const reportPost = (postId: string) => {
    addToast('Publicação reportada para análise.', 'info');
  };

  const savePost = (postId: string) => {
    addToast('Publicação salva nos seus itens.', 'success');
  };

  // --- COMENTÁRIOS ---
  const updateCommentsRecursively = (comments: Comment[], targetId: string, updateFn: (c: Comment) => Comment): Comment[] => {
    return comments.map(c => {
      if (c.id === targetId) {
        return updateFn(c);
      }
      if (c.replies.length > 0) {
        return { ...c, replies: updateCommentsRecursively(c.replies, targetId, updateFn) };
      }
      return c;
    });
  };

  const addReplyRecursively = (comments: Comment[], parentId: string, newComment: Comment): Comment[] => {
    return comments.map(c => {
      if (c.id === parentId) {
        return { ...c, replies: [...c.replies, newComment] };
      }
      if (c.replies.length > 0) {
        return { ...c, replies: addReplyRecursively(c.replies, parentId, newComment) };
      }
      return c;
    });
  };

  const addComment = (postId: string, content: string, parentCommentId?: string) => {
    const newComment: Comment = {
      id: `c-${Date.now()}`,
      user: currentUser,
      content,
      likes: 0,
      isLiked: false,
      dislikes: 0,
      isDisliked: false,
      timestamp: 'Agora',
      replies: []
    };

    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        if (parentCommentId) {
          return { ...post, comments: addReplyRecursively(post.comments, parentCommentId, newComment) };
        } else {
          return { ...post, comments: [...post.comments, newComment] };
        }
      }
      return post;
    }));
  };

  const toggleLikeComment = (postId: string, commentId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: updateCommentsRecursively(post.comments, commentId, (c) => {
            if (c.isLiked) {
                return { ...c, isLiked: false, likes: c.likes - 1 };
            }
            return { 
                ...c, 
                isLiked: true, 
                likes: c.likes + 1,
                isDisliked: false,
                dislikes: c.isDisliked ? c.dislikes - 1 : c.dislikes
            };
          })
        };
      }
      return post;
    }));
  };

  const toggleDislikeComment = (postId: string, commentId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: updateCommentsRecursively(post.comments, commentId, (c) => {
            if (c.isDisliked) {
                return { ...c, isDisliked: false, dislikes: c.dislikes - 1 };
            }
            return { 
                ...c, 
                isDisliked: true, 
                dislikes: c.dislikes + 1,
                isLiked: false,
                likes: c.isLiked ? c.likes - 1 : c.likes
            };
          })
        };
      }
      return post;
    }));
  };

  // --- DEPOIMENTOS ---
  const addTestimonial = (content: string, toUserId: string) => {
    addToast('Depoimento enviado para aprovação!', 'success');
  };

  const approveTestimonial = (id: string) => {
    setTestimonials(prev => prev.map(t => t.id === id ? { ...t, status: 'approved' } : t));
    addToast('Depoimento aprovado e visível no perfil!', 'success');
  };

  const rejectTestimonial = (id: string) => {
    setTestimonials(prev => prev.filter(t => t.id !== id));
    addToast('Depoimento removido.', 'info');
  };

  // --- RELACIONAMENTO ---
  const getUser = (userId: string) => {
    if (userId === currentUser.id) return currentUser;
    return users.find(u => u.id === userId);
  };

  const toggleFollow = (userId: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const isFollowing = !u.isFollowing;
        addToast(isFollowing ? `Você agora segue ${u.name}` : `Você deixou de seguir ${u.name}`, 'info');
        return { ...u, isFollowing, followers: isFollowing ? u.followers + 1 : u.followers - 1 };
      }
      return u;
    }));
  };

  const toggleFriendship = (userId: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        let newStatus: 'none' | 'pending' | 'friends' = 'none';
        let msg = '';

        if (u.friendshipStatus === 'none') {
          newStatus = 'pending';
          msg = 'Solicitação de amizade enviada!';
        } else if (u.friendshipStatus === 'pending') {
          newStatus = 'none';
          msg = 'Solicitação cancelada.';
        } else if (u.friendshipStatus === 'friends') {
          newStatus = 'none';
          msg = 'Amizade desfeita.';
        }
        
        addToast(msg, 'info');
        return { ...u, friendshipStatus: newStatus };
      }
      return u;
    }));
  };

  return (
    <SocialContext.Provider value={{ 
      posts, testimonials, addPost, editPost,
      toggleLikePost, toggleDislikePost, deletePost, reportPost, savePost,
      addComment, toggleLikeComment, toggleDislikeComment,
      addTestimonial, approveTestimonial, rejectTestimonial,
      getUser, toggleFollow, toggleFriendship
    }}>
      {children}
    </SocialContext.Provider>
  );
};

export const useSocial = () => {
  const context = useContext(SocialContext);
  if (context === undefined) {
    throw new Error('useSocial must be used within a SocialProvider');
  }
  return context;
};
