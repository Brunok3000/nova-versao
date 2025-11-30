import 'review.dart';

class TicketOption {
  final String id;
  final String name;
  final String sector;
  final double price;
  final String? description;
  final int available;

  TicketOption({
    required this.id,
    required this.name,
    required this.sector,
    required this.price,
    this.description,
    required this.available,
  });

  factory TicketOption.fromJson(Map<String, dynamic> json) {
    return TicketOption(
      id: json['id'],
      name: json['name'],
      sector: json['sector'],
      price: json['price'].toDouble(),
      description: json['description'],
      available: json['available'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'sector': sector,
      'price': price,
      'description': description,
      'available': available,
    };
  }
}

class Event {
  final String id;
  final String title;
  final String date;
  final String location;
  final String image;
  final double price;
  final String category;
  final List<TicketOption> tickets;
  final Coordinates? coordinates;
  final List<ItemReview>? reviews;
  final String? ownerId;

  Event({
    required this.id,
    required this.title,
    required this.date,
    required this.location,
    required this.image,
    required this.price,
    required this.category,
    required this.tickets,
    this.coordinates,
    this.reviews,
    this.ownerId,
  });

  factory Event.fromJson(Map<String, dynamic> json) {
    return Event(
      id: json['id'],
      title: json['title'],
      date: json['date'],
      location: json['location'],
      image: json['image'],
      price: json['price'].toDouble(),
      category: json['category'],
      tickets: (json['tickets'] as List)
          .map((t) => TicketOption.fromJson(t))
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
      'title': title,
      'date': date,
      'location': location,
      'image': image,
      'price': price,
      'category': category,
      'tickets': tickets.map((t) => t.toJson()).toList(),
      'coordinates': coordinates?.toJson(),
      'reviews': reviews?.map((r) => r.toJson()).toList(),
      'ownerId': ownerId,
    };
  }
}
