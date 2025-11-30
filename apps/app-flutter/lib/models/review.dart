import 'user.dart';

class Coordinates {
  final double lat;
  final double lng;

  Coordinates({
    required this.lat,
    required this.lng,
  });

  factory Coordinates.fromJson(Map<String, dynamic> json) {
    return Coordinates(
      lat: json['lat'].toDouble(),
      lng: json['lng'].toDouble(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'lat': lat,
      'lng': lng,
    };
  }
}

class ItemReview {
  final String id;
  final User author;
  final String itemId;
  final String itemType; // 'restaurant' | 'event' | 'place' | 'service' | 'product'
  final int rating; // 1-5
  final String title;
  final String comment;
  final List<String>? photos;
  final String timestamp;
  final int helpful;
  final bool verified;

  ItemReview({
    required this.id,
    required this.author,
    required this.itemId,
    required this.itemType,
    required this.rating,
    required this.title,
    required this.comment,
    this.photos,
    required this.timestamp,
    required this.helpful,
    required this.verified,
  });

  factory ItemReview.fromJson(Map<String, dynamic> json) {
    return ItemReview(
      id: json['id'],
      author: User.fromJson(json['author']),
      itemId: json['itemId'],
      itemType: json['itemType'],
      rating: json['rating'],
      title: json['title'],
      comment: json['comment'],
      photos: json['photos'] != null
          ? List<String>.from(json['photos'])
          : null,
      timestamp: json['timestamp'],
      helpful: json['helpful'],
      verified: json['verified'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'author': author.toJson(),
      'itemId': itemId,
      'itemType': itemType,
      'rating': rating,
      'title': title,
      'comment': comment,
      'photos': photos,
      'timestamp': timestamp,
      'helpful': helpful,
      'verified': verified,
    };
  }
}

class ReviewStats {
  final double average;
  final int count;
  final Map<int, int> distribution; // {1: 5, 2: 10, 3: 20, 4: 30, 5: 100}

  ReviewStats({
    required this.average,
    required this.count,
    required this.distribution,
  });

  factory ReviewStats.fromJson(Map<String, dynamic> json) {
    return ReviewStats(
      average: json['average'].toDouble(),
      count: json['count'],
      distribution: Map<int, int>.from(json['distribution']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'average': average,
      'count': count,
      'distribution': distribution,
    };
  }
}
