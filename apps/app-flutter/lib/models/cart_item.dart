class CartItem {
  final String id;
  final String name;
  final double price;
  final int quantity;
  final String image;
  final String type; // 'product' | 'food' | 'event' | 'service'
  final String storeName;
  final String? details;

  CartItem({
    required this.id,
    required this.name,
    required this.price,
    required this.quantity,
    required this.image,
    required this.type,
    required this.storeName,
    this.details,
  });

  factory CartItem.fromJson(Map<String, dynamic> json) {
    return CartItem(
      id: json['id'],
      name: json['name'],
      price: json['price'].toDouble(),
      quantity: json['quantity'],
      image: json['image'],
      type: json['type'],
      storeName: json['storeName'],
      details: json['details'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'price': price,
      'quantity': quantity,
      'image': image,
      'type': type,
      'storeName': storeName,
      'details': details,
    };
  }
}
