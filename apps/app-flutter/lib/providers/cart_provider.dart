import 'package:flutter/material.dart';
import '../models/cart_item.dart';

class CartProvider extends ChangeNotifier {
  List<CartItem> _items = [];

  List<CartItem> get items => _items;

  double get cartTotal {
    return _items.fold(0.0, (total, item) => total + (item.price * item.quantity));
  }

  int get cartCount {
    return _items.fold(0, (count, item) => count + item.quantity);
  }

  void addToCart({
    required String id,
    required String name,
    required double price,
    required String image,
    required String type,
    required String storeName,
    String? details,
  }) {
    final existingIndex = _items.indexWhere((item) => item.id == id);
    
    if (existingIndex >= 0) {
      // Item já existe, incrementa quantidade
      _items[existingIndex] = CartItem(
        id: _items[existingIndex].id,
        name: _items[existingIndex].name,
        price: _items[existingIndex].price,
        quantity: _items[existingIndex].quantity + 1,
        image: _items[existingIndex].image,
        type: _items[existingIndex].type,
        storeName: _items[existingIndex].storeName,
        details: _items[existingIndex].details,
      );
    } else {
      // Novo item
      _items.add(CartItem(
        id: id,
        name: name,
        price: price,
        quantity: 1,
        image: image,
        type: type,
        storeName: storeName,
        details: details,
      ));
    }
    notifyListeners();
  }

  void removeFromCart(String id) {
    _items.removeWhere((item) => item.id == id);
    notifyListeners();
  }

  void updateQuantity(String id, int delta) {
    final index = _items.indexWhere((item) => item.id == id);
    if (index >= 0) {
      final newQuantity = (_items[index].quantity + delta).clamp(0, 999);
      
      if (newQuantity == 0) {
        _items.removeAt(index);
      } else {
        _items[index] = CartItem(
          id: _items[index].id,
          name: _items[index].name,
          price: _items[index].price,
          quantity: newQuantity,
          image: _items[index].image,
          type: _items[index].type,
          storeName: _items[index].storeName,
          details: _items[index].details,
        );
      }
      notifyListeners();
    }
  }

  void clearCart() {
    _items.clear();
    notifyListeners();
  }
}
