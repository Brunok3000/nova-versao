import 'user.dart';

class Testimonial {
  final String id;
  final User author;
  final String toUserId;
  final String content;
  final String status; // 'pending' | 'approved'
  final String timestamp;

  Testimonial({
    required this.id,
    required this.author,
    required this.toUserId,
    required this.content,
    required this.status,
    required this.timestamp,
  });

  factory Testimonial.fromJson(Map<String, dynamic> json) {
    return Testimonial(
      id: json['id'],
      author: User.fromJson(json['author']),
      toUserId: json['toUserId'],
      content: json['content'],
      status: json['status'],
      timestamp: json['timestamp'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'author': author.toJson(),
      'toUserId': toUserId,
      'content': content,
      'status': status,
      'timestamp': timestamp,
    };
  }
}
