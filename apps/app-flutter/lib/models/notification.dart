class Notification {
  final String id;
  final String type;
  final String title;
  final String message;
  final String? imageUrl;
  final String? actionUrl;
  final bool read;
  final String timestamp;

  Notification({
    required this.id,
    required this.type,
    required this.title,
    required this.message,
    this.imageUrl,
    this.actionUrl,
    required this.read,
    required this.timestamp,
  });

  factory Notification.fromJson(Map<String, dynamic> json) {
    return Notification(
      id: json['id'],
      type: json['type'],
      title: json['title'],
      message: json['message'],
      imageUrl: json['imageUrl'],
      actionUrl: json['actionUrl'],
      read: json['read'],
      timestamp: json['timestamp'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'type': type,
      'title': title,
      'message': message,
      'imageUrl': imageUrl,
      'actionUrl': actionUrl,
      'read': read,
      'timestamp': timestamp,
    };
  }
}
