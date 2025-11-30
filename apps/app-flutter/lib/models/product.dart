import 'review.dart';

class Product {
  final String id;
  final String name;
  final double price;
  final String store;
  final String image;
  final String category;
  final List<String>? colors;
  final List<String>? sizes;
  final String? description;
  final List<ItemReview>? reviews;
  final String? ownerId;

  Product({
    required this.id,
    required this.name,
    required this.price,
    required this.store,
    required this.image,
    required this.category,
    this.colors,
    this.sizes,
    this.description,
    this.reviews,
    this.ownerId,
  });

  factory Product.fromJson(Map<String, dynamic> json) {
    return Product(
      id: json['id'],
      name: json['name'],
      price: json['price'].toDouble(),
      store: json['store'],
      image: json['image'],
      category: json['category'],
      colors: json['colors'] != null
          ? List<String>.from(json['colors'])
          : null,
      sizes: json['sizes'] != null
          ? List<String>.from(json['sizes'])
          : null,
      description: json['description'],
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
      'price': price,
      'store': store,
      'image': image,
      'category': category,
      'colors': colors,
      'sizes': sizes,
      'description': description,
      'reviews': reviews?.map((r) => r.toJson()).toList(),
      'ownerId': ownerId,
    };
  }
}
