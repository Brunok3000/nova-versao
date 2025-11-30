class FavoriteItem {
  final String id;
  final String name;
  final String image;
  final String type; // 'restaurant' | 'event' | 'place' | 'service' | 'product'
  final String? subtext;

  FavoriteItem({
    required this.id,
    required this.name,
    required this.image,
    required this.type,
    this.subtext,
  });

  factory FavoriteItem.fromJson(Map<String, dynamic> json) {
    return FavoriteItem(
      id: json['id'],
      name: json['name'],
      image: json['image'],
      type: json['type'],
      subtext: json['subtext'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'image': image,
      'type': type,
      'subtext': subtext,
    };
  }
}
