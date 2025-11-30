class Chat {
  final String chatId;
  final String customerName;
  final String customerAvatar;
  final String lastMessage;
  final String timestamp;
  final int unreadCount;
  final bool isPinned;
  final bool isMuted;
  final String customerId;

  Chat({
    required this.chatId,
    required this.customerName,
    required this.customerAvatar,
    required this.lastMessage,
    required this.timestamp,
    required this.unreadCount,
    required this.isPinned,
    required this.isMuted,
    required this.customerId,
  });

  factory Chat.fromJson(Map<String, dynamic> json) {
    return Chat(
      chatId: json['chatId'],
      customerName: json['customerName'],
      customerAvatar: json['customerAvatar'],
      lastMessage: json['lastMessage'],
      timestamp: json['timestamp'],
      unreadCount: json['unreadCount'],
      isPinned: json['isPinned'],
      isMuted: json['isMuted'],
      customerId: json['customerId'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'chatId': chatId,
      'customerName': customerName,
      'customerAvatar': customerAvatar,
      'lastMessage': lastMessage,
      'timestamp': timestamp,
      'unreadCount': unreadCount,
      'isPinned': isPinned,
      'isMuted': isMuted,
      'customerId': customerId,
    };
  }
}

class Message {
  final String id;
  final String text;
  final String timestamp;
  final String senderId;

  Message({
    required this.id,
    required this.text,
    required this.timestamp,
    required this.senderId,
  });

  factory Message.fromJson(Map<String, dynamic> json) {
    return Message(
      id: json['id'],
      text: json['text'],
      timestamp: json['timestamp'],
      senderId: json['senderId'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'text': text,
      'timestamp': timestamp,
      'senderId': senderId,
    };
  }
}
