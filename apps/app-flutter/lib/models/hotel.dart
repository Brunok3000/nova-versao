import 'review.dart';

class RoomOption {
  final String id;
  final String name;
  final double price;
  final String image;
  final int capacity;
  final List<String> amenities;
  final String description;

  RoomOption({
    required this.id,
    required this.name,
    required this.price,
    required this.image,
    required this.capacity,
    required this.amenities,
    required this.description,
  });

  factory RoomOption.fromJson(Map<String, dynamic> json) {
    return RoomOption(
      id: json['id'],
      name: json['name'],
      price: json['price'].toDouble(),
      image: json['image'],
      capacity: json['capacity'],
      amenities: List<String>.from(json['amenities']),
      description: json['description'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'price': price,
      'image': image,
      'capacity': capacity,
      'amenities': amenities,
      'description': description,
    };
  }
}

class Hotel {
  final String id;
  final String name;
  final String location;
  final double rating;
  final String image;
  final String price;
  final String? description;
  final List<RoomOption> rooms;
  final Coordinates? coordinates;
  final List<ItemReview>? reviews;
  final String? ownerId;

  Hotel({
    required this.id,
    required this.name,
    required this.location,
    required this.rating,
    required this.image,
    required this.price,
    this.description,
    required this.rooms,
    this.coordinates,
    this.reviews,
    this.ownerId,
  });

  factory Hotel.fromJson(Map<String, dynamic> json) {
    return Hotel(
      id: json['id'],
      name: json['name'],
      location: json['location'],
      rating: json['rating'].toDouble(),
      image: json['image'],
      price: json['price'],
      description: json['description'],
      rooms: (json['rooms'] as List)
          .map((r) => RoomOption.fromJson(r))
          .toList(),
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
      'location': location,
      'rating': rating,
      'image': image,
      'price': price,
      'description': description,
      'rooms': rooms.map((r) => r.toJson()).toList(),
      'coordinates': coordinates?.toJson(),
      'reviews': reviews?.map((r) => r.toJson()).toList(),
      'ownerId': ownerId,
    };
  }
}
