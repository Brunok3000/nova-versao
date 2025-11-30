import 'package:flutter/material.dart';
import '../models/post.dart';
import '../models/user.dart';
import '../models/testimonial.dart';

class SocialProvider extends ChangeNotifier {
  List<Post> _posts = [];
  List<Testimonial> _testimonials = [];
  List<User> _users = [];

  List<Post> get posts => _posts;
  List<Testimonial> get testimonials => _testimonials;
  List<User> get users => _users;

  // --- POSTS ---
  void addPost(User currentUser, String content, {String? image}) {
    final newPost = Post(
      id: 'new-${DateTime.now().millisecondsSinceEpoch}',
      user: currentUser,
      content: content,
      image: image,
      likes: 0,
      isLiked: false,
      dislikes: 0,
      isDisliked: false,
      comments: [],
      timestamp: 'Agora',
    );
    _posts.insert(0, newPost);
    notifyListeners();
  }

  void editPost(String postId, String content) {
    _posts = _posts.map((p) {
      if (p.id == postId) {
        return Post(
          id: p.id,
          user: p.user,
          content: content,
          image: p.image,
          likes: p.likes,
          isLiked: p.isLiked,
          dislikes: p.dislikes,
          isDisliked: p.isDisliked,
          comments: p.comments,
          timestamp: p.timestamp,
        );
      }
      return p;
    }).toList();
    notifyListeners();
  }

  void toggleLikePost(String postId) {
    _posts = _posts.map((post) {
      if (post.id == postId) {
        if (post.isLiked) {
          return Post(
            id: post.id,
            user: post.user,
            content: post.content,
            image: post.image,
            likes: post.likes - 1,
            isLiked: false,
            dislikes: post.dislikes,
            isDisliked: post.isDisliked,
            comments: post.comments,
            timestamp: post.timestamp,
          );
        }
        return Post(
          id: post.id,
          user: post.user,
          content: post.content,
          image: post.image,
          likes: post.likes + 1,
          isLiked: true,
          dislikes: post.isDisliked ? post.dislikes - 1 : post.dislikes,
          isDisliked: false,
          comments: post.comments,
          timestamp: post.timestamp,
        );
      }
      return post;
    }).toList();
    notifyListeners();
  }

  void toggleDislikePost(String postId) {
    _posts = _posts.map((post) {
      if (post.id == postId) {
        if (post.isDisliked) {
          return Post(
            id: post.id,
            user: post.user,
            content: post.content,
            image: post.image,
            likes: post.likes,
            isLiked: post.isLiked,
            dislikes: post.dislikes - 1,
            isDisliked: false,
            comments: post.comments,
            timestamp: post.timestamp,
          );
        }
        return Post(
          id: post.id,
          user: post.user,
          content: post.content,
          image: post.image,
          likes: post.isLiked ? post.likes - 1 : post.likes,
          isLiked: false,
          dislikes: post.dislikes + 1,
          isDisliked: true,
          comments: post.comments,
          timestamp: post.timestamp,
        );
      }
      return post;
    }).toList();
    notifyListeners();
  }

  void deletePost(String postId) {
    _posts = _posts.where((p) => p.id != postId).toList();
    notifyListeners();
  }

  void reportPost(String postId) {
    // Implementar lógica de report
    notifyListeners();
  }

  void savePost(String postId) {
    // Implementar lógica de save
    notifyListeners();
  }

  // --- COMENTÁRIOS ---
  List<Comment> _updateCommentsRecursively(
    List<Comment> comments,
    String targetId,
    Comment Function(Comment) updateFn,
  ) {
    return comments.map((c) {
      if (c.id == targetId) {
        return updateFn(c);
      }
      if (c.replies.isNotEmpty) {
        return Comment(
          id: c.id,
          user: c.user,
          content: c.content,
          timestamp: c.timestamp,
          likes: c.likes,
          isLiked: c.isLiked,
          dislikes: c.dislikes,
          isDisliked: c.isDisliked,
          replies: _updateCommentsRecursively(c.replies, targetId, updateFn),
        );
      }
      return c;
    }).toList();
  }

  List<Comment> _addReplyRecursively(
    List<Comment> comments,
    String parentId,
    Comment newComment,
  ) {
    return comments.map((c) {
      if (c.id == parentId) {
        return Comment(
          id: c.id,
          user: c.user,
          content: c.content,
          timestamp: c.timestamp,
          likes: c.likes,
          isLiked: c.isLiked,
          dislikes: c.dislikes,
          isDisliked: c.isDisliked,
          replies: [...c.replies, newComment],
        );
      }
      if (c.replies.isNotEmpty) {
        return Comment(
          id: c.id,
          user: c.user,
          content: c.content,
          timestamp: c.timestamp,
          likes: c.likes,
          isLiked: c.isLiked,
          dislikes: c.dislikes,
          isDisliked: c.isDisliked,
          replies: _addReplyRecursively(c.replies, parentId, newComment),
        );
      }
      return c;
    }).toList();
  }

  void addComment(User currentUser, String postId, String content, {String? parentCommentId}) {
    final newComment = Comment(
      id: 'c-${DateTime.now().millisecondsSinceEpoch}',
      user: currentUser,
      content: content,
      likes: 0,
      isLiked: false,
      dislikes: 0,
      isDisliked: false,
      timestamp: 'Agora',
      replies: [],
    );

    _posts = _posts.map((post) {
      if (post.id == postId) {
        if (parentCommentId != null) {
          return Post(
            id: post.id,
            user: post.user,
            content: post.content,
            image: post.image,
            likes: post.likes,
            isLiked: post.isLiked,
            dislikes: post.dislikes,
            isDisliked: post.isDisliked,
            comments: _addReplyRecursively(post.comments, parentCommentId, newComment),
            timestamp: post.timestamp,
          );
        } else {
          return Post(
            id: post.id,
            user: post.user,
            content: post.content,
            image: post.image,
            likes: post.likes,
            isLiked: post.isLiked,
            dislikes: post.dislikes,
            isDisliked: post.isDisliked,
            comments: [...post.comments, newComment],
            timestamp: post.timestamp,
          );
        }
      }
      return post;
    }).toList();
    notifyListeners();
  }

  void toggleLikeComment(String postId, String commentId) {
    _posts = _posts.map((post) {
      if (post.id == postId) {
        return Post(
          id: post.id,
          user: post.user,
          content: post.content,
          image: post.image,
          likes: post.likes,
          isLiked: post.isLiked,
          dislikes: post.dislikes,
          isDisliked: post.isDisliked,
          comments: _updateCommentsRecursively(post.comments, commentId, (c) {
            if (c.isLiked) {
              return Comment(
                id: c.id,
                user: c.user,
                content: c.content,
                timestamp: c.timestamp,
                likes: c.likes - 1,
                isLiked: false,
                dislikes: c.dislikes,
                isDisliked: c.isDisliked,
                replies: c.replies,
              );
            }
            return Comment(
              id: c.id,
              user: c.user,
              content: c.content,
              timestamp: c.timestamp,
              likes: c.likes + 1,
              isLiked: true,
              dislikes: c.isDisliked ? c.dislikes - 1 : c.dislikes,
              isDisliked: false,
              replies: c.replies,
            );
          }),
          timestamp: post.timestamp,
        );
      }
      return post;
    }).toList();
    notifyListeners();
  }

  void toggleDislikeComment(String postId, String commentId) {
    _posts = _posts.map((post) {
      if (post.id == postId) {
        return Post(
          id: post.id,
          user: post.user,
          content: post.content,
          image: post.image,
          likes: post.likes,
          isLiked: post.isLiked,
          dislikes: post.dislikes,
          isDisliked: post.isDisliked,
          comments: _updateCommentsRecursively(post.comments, commentId, (c) {
            if (c.isDisliked) {
              return Comment(
                id: c.id,
                user: c.user,
                content: c.content,
                timestamp: c.timestamp,
                likes: c.likes,
                isLiked: c.isLiked,
                dislikes: c.dislikes - 1,
                isDisliked: false,
                replies: c.replies,
              );
            }
            return Comment(
              id: c.id,
              user: c.user,
              content: c.content,
              timestamp: c.timestamp,
              likes: c.isLiked ? c.likes - 1 : c.likes,
              isLiked: false,
              dislikes: c.dislikes + 1,
              isDisliked: true,
              replies: c.replies,
            );
          }),
          timestamp: post.timestamp,
        );
      }
      return post;
    }).toList();
    notifyListeners();
  }

  // --- DEPOIMENTOS ---
  void addTestimonial(User currentUser, String content, String toUserId) {
    final newTestimonial = Testimonial(
      id: 't-${DateTime.now().millisecondsSinceEpoch}',
      author: currentUser,
      toUserId: toUserId,
      content: content,
      status: 'pending',
      timestamp: 'Agora',
    );
    _testimonials.add(newTestimonial);
    notifyListeners();
  }

  void approveTestimonial(String id) {
    _testimonials = _testimonials.map((t) {
      if (t.id == id) {
        return Testimonial(
          id: t.id,
          author: t.author,
          toUserId: t.toUserId,
          content: t.content,
          status: 'approved',
          timestamp: t.timestamp,
        );
      }
      return t;
    }).toList();
    notifyListeners();
  }

  void rejectTestimonial(String id) {
    _testimonials = _testimonials.where((t) => t.id != id).toList();
    notifyListeners();
  }

  // --- RELACIONAMENTO ---
  User? getUser(String userId, User currentUser) {
    if (userId == currentUser.id) return currentUser;
    try {
      return _users.firstWhere((u) => u.id == userId);
    } catch (e) {
      return null;
    }
  }

  void toggleFollow(String userId) {
    _users = _users.map((u) {
      if (u.id == userId) {
        final isFollowing = !(u.isFollowing ?? false);
        return User(
          id: u.id,
          name: u.name,
          handle: u.handle,
          email: u.email,
          avatar: u.avatar,
          followers: isFollowing ? u.followers + 1 : u.followers - 1,
          following: u.following,
          isVerified: u.isVerified,
          isFollowing: isFollowing,
          friendshipStatus: u.friendshipStatus,
          accountType: u.accountType,
          bio: u.bio,
          location: u.location,
          website: u.website,
          businessInfo: u.businessInfo,
        );
      }
      return u;
    }).toList();
    notifyListeners();
  }

  void toggleFriendship(String userId) {
    _users = _users.map((u) {
      if (u.id == userId) {
        String newStatus = 'none';
        
        if (u.friendshipStatus == 'none' || u.friendshipStatus == null) {
          newStatus = 'pending';
        } else if (u.friendshipStatus == 'pending') {
          newStatus = 'none';
        } else if (u.friendshipStatus == 'friends') {
          newStatus = 'none';
        }

        return User(
          id: u.id,
          name: u.name,
          handle: u.handle,
          email: u.email,
          avatar: u.avatar,
          followers: u.followers,
          following: u.following,
          isVerified: u.isVerified,
          isFollowing: u.isFollowing,
          friendshipStatus: newStatus,
          accountType: u.accountType,
          bio: u.bio,
          location: u.location,
          website: u.website,
          businessInfo: u.businessInfo,
        );
      }
      return u;
    }).toList();
    notifyListeners();
  }

  // Inicializar com dados mock
  void initializeWithMockData(List<Post> mockPosts, List<User> mockUsers) {
    _posts = mockPosts;
    _users = mockUsers;
    notifyListeners();
  }
}
