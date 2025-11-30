import 'review.dart';

class Restaurant {
  final String id;
  final String name;
  final String category;
  final double rating;
  final String image;
  final String deliveryTime;
  final double minOrder;
  final bool hasFreeDelivery;
  final Coordinates? coordinates;
  final List<ItemReview>? reviews;
  final String? ownerId;

  Restaurant({
    required this.id,
    required this.name,
    required this.category,
    required this.rating,
    required this.image,
    required this.deliveryTime,
    required this.minOrder,
    required this.hasFreeDelivery,
    this.coordinates,
    this.reviews,
    this.ownerId,
  });

  factory Restaurant.fromJson(Map<String, dynamic> json) {
    return Restaurant(
      id: json['id'],
      name: json['name'],
      category: json['category'],
      rating: json['rating'].toDouble(),
      image: json['image'],
      deliveryTime: json['deliveryTime'],
      minOrder: json['minOrder'].toDouble(),
      hasFreeDelivery: json['hasFreeDelivery'],
      coordinates: json['coordinates'] != null
          ? Coordinates.fromJson(json['coordinates'])
          : null,
      reviews: json['reviews'] != null
          ? (json['reviews'] as List)
              .map((r) => ItemReview.fromJson(r))
              .toList()
          : null,
      ownerId: json['ownerId'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'category': category,
      'rating': rating,
      'image': image,
      'deliveryTime': deliveryTime,
      'minOrder': minOrder,
      'hasFreeDelivery': hasFreeDelivery,
      'coordinates': coordinates?.toJson(),
      'reviews': reviews?.map((r) => r.toJson()).toList(),
      'ownerId': ownerId,
    };
  }
}
