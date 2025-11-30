import 'user.dart';

class Comment {
  final String id;
  final User user;
  final String content;
  final String timestamp;
  final int likes;
  final bool isLiked;
  final int dislikes;
  final bool isDisliked;
  final List<Comment> replies;

  Comment({
    required this.id,
    required this.user,
    required this.content,
    required this.timestamp,
    required this.likes,
    required this.isLiked,
    required this.dislikes,
    required this.isDisliked,
    required this.replies,
  });

  factory Comment.fromJson(Map<String, dynamic> json) {
    return Comment(
      id: json['id'],
      user: User.fromJson(json['user']),
      content: json['content'],
      timestamp: json['timestamp'],
      likes: json['likes'],
      isLiked: json['isLiked'],
      dislikes: json['dislikes'],
      isDisliked: json['isDisliked'],
      replies: json['replies'] != null
          ? (json['replies'] as List)
              .map((r) => Comment.fromJson(r))
              .toList()
          : [],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'user': user.toJson(),
      'content': content,
      'timestamp': timestamp,
      'likes': likes,
      'isLiked': isLiked,
      'dislikes': dislikes,
      'isDisliked': isDisliked,
      'replies': replies.map((r) => r.toJson()).toList(),
    };
  }
}

class Post {
  final String id;
  final User user;
  final String content;
  final String? image;
  final int likes;
  final bool isLiked;
  final int dislikes;
  final bool isDisliked;
  final List<Comment> comments;
  final String timestamp;

  Post({
    required this.id,
    required this.user,
    required this.content,
    this.image,
    required this.likes,
    required this.isLiked,
    required this.dislikes,
    required this.isDisliked,
    required this.comments,
    required this.timestamp,
  });

  factory Post.fromJson(Map<String, dynamic> json) {
    return Post(
      id: json['id'],
      user: User.fromJson(json['user']),
      content: json['content'],
      image: json['image'],
      likes: json['likes'],
      isLiked: json['isLiked'],
      dislikes: json['dislikes'],
      isDisliked: json['isDisliked'],
      comments: json['comments'] != null
          ? (json['comments'] as List)
              .map((c) => Comment.fromJson(c))
              .toList()
          : [],
      timestamp: json['timestamp'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'user': user.toJson(),
      'content': content,
      'image': image,
      'likes': likes,
      'isLiked': isLiked,
      'dislikes': dislikes,
      'isDisliked': isDisliked,
      'comments': comments.map((c) => c.toJson()).toList(),
      'timestamp': timestamp,
    };
  }
}
