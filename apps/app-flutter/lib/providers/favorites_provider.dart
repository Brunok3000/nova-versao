import 'package:flutter/material.dart';
import '../models/favorite_item.dart';

class FavoritesProvider extends ChangeNotifier {
  List<FavoriteItem> _favorites = [];

  List<FavoriteItem> get favorites => _favorites;

  bool isFavorite(String id) {
    return _favorites.any((fav) => fav.id == id);
  }

  void toggleFavorite(FavoriteItem item) {
    if (isFavorite(item.id)) {
      _favorites.removeWhere((fav) => fav.id == item.id);
    } else {
      _favorites.add(item);
    }
    notifyListeners();
  }

  void removeFavorite(String id) {
    _favorites.removeWhere((fav) => fav.id == id);
    notifyListeners();
  }

  void clearFavorites() {
    _favorites.clear();
    notifyListeners();
  }
}
