class User {
  final String id;
  final String name;
  final String handle;
  final String email;
  final String avatar;
  final int followers;
  final int following;
  final bool? isVerified;
  final bool? isFollowing;
  final String? friendshipStatus; // 'none' | 'pending' | 'friends'
  final String? accountType; // 'user' | 'partner'
  final String? bio;
  final String? location;
  final String? website;
  final BusinessInfo? businessInfo;

  User({
    required this.id,
    required this.name,
    required this.handle,
    required this.email,
    required this.avatar,
    required this.followers,
    required this.following,
    this.isVerified,
    this.isFollowing,
    this.friendshipStatus,
    this.accountType,
    this.bio,
    this.location,
    this.website,
    this.businessInfo,
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'],
      name: json['name'],
      handle: json['handle'],
      email: json['email'],
      avatar: json['avatar'],
      followers: json['followers'],
      following: json['following'],
      isVerified: json['isVerified'],
      isFollowing: json['isFollowing'],
      friendshipStatus: json['friendshipStatus'],
      accountType: json['accountType'],
      bio: json['bio'],
      location: json['location'],
      website: json['website'],
      businessInfo: json['businessInfo'] != null
          ? BusinessInfo.fromJson(json['businessInfo'])
          : null,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'handle': handle,
      'email': email,
      'avatar': avatar,
      'followers': followers,
      'following': following,
      'isVerified': isVerified,
      'isFollowing': isFollowing,
      'friendshipStatus': friendshipStatus,
      'accountType': accountType,
      'bio': bio,
      'location': location,
      'website': website,
      'businessInfo': businessInfo?.toJson(),
    };
  }
}

class BusinessInfo {
  final String? businessName;
  final String? businessCategory;
  final List<String>? servicesOffered;
  final List<String>? productsOffered;
  final String? contactEmail;
  final String? contactPhone;
  final String? bannerUrl;
  final List<String>? gallery;

  BusinessInfo({
    this.businessName,
    this.businessCategory,
    this.servicesOffered,
    this.productsOffered,
    this.contactEmail,
    this.contactPhone,
    this.bannerUrl,
    this.gallery,
  });

  factory BusinessInfo.fromJson(Map<String, dynamic> json) {
    return BusinessInfo(
      businessName: json['businessName'],
      businessCategory: json['businessCategory'],
      servicesOffered: json['servicesOffered'] != null
          ? List<String>.from(json['servicesOffered'])
          : null,
      productsOffered: json['productsOffered'] != null
          ? List<String>.from(json['productsOffered'])
          : null,
      contactEmail: json['contactEmail'],
      contactPhone: json['contactPhone'],
      bannerUrl: json['bannerUrl'],
      gallery: json['gallery'] != null
          ? List<String>.from(json['gallery'])
          : null,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'businessName': businessName,
      'businessCategory': businessCategory,
      'servicesOffered': servicesOffered,
      'productsOffered': productsOffered,
      'contactEmail': contactEmail,
      'contactPhone': contactPhone,
      'bannerUrl': bannerUrl,
      'gallery': gallery,
    };
  }
}
