import 'review.dart';

class Service {
  final String id;
  final String name;
  final String type;
  final double rating;
  final String image;
  final String address;
  final bool isOpen;
  final Coordinates? coordinates;
  final List<ItemReview>? reviews;
  final String? ownerId;

  Service({
    required this.id,
    required this.name,
    required this.type,
    required this.rating,
    required this.image,
    required this.address,
    required this.isOpen,
    this.coordinates,
    this.reviews,
    this.ownerId,
  });

  factory Service.fromJson(Map<String, dynamic> json) {
    return Service(
      id: json['id'],
      name: json['name'],
      type: json['type'],
      rating: json['rating'].toDouble(),
      image: json['image'],
      address: json['address'],
      isOpen: json['isOpen'],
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
      'type': type,
      'rating': rating,
      'image': image,
      'address': address,
      'isOpen': isOpen,
      'coordinates': coordinates?.toJson(),
      'reviews': reviews?.map((r) => r.toJson()).toList(),
      'ownerId': ownerId,
    };
  }
}
