import 'package:flutter/material.dart';
import '../models/notification.dart' as models;

class NotificationProvider extends ChangeNotifier {
  List<models.Notification> _notifications = [];

  List<models.Notification> get notifications => _notifications;

  int get unreadCount {
    return _notifications.where((n) => !n.read).length;
  }

  List<models.Notification> get unreadNotifications {
    return _notifications.where((n) => !n.read).toList();
  }

  void addNotification({
    required String type,
    required String title,
    required String message,
    String? imageUrl,
    String? actionUrl,
  }) {
    final notification = models.Notification(
      id: 'notif-${DateTime.now().millisecondsSinceEpoch}',
      type: type,
      title: title,
      message: message,
      imageUrl: imageUrl,
      actionUrl: actionUrl,
      read: false,
      timestamp: DateTime.now().toIso8601String(),
    );
    _notifications.insert(0, notification);
    notifyListeners();
  }

  void markAsRead(String id) {
    final index = _notifications.indexWhere((n) => n.id == id);
    if (index >= 0) {
      _notifications[index] = models.Notification(
        id: _notifications[index].id,
        type: _notifications[index].type,
        title: _notifications[index].title,
        message: _notifications[index].message,
        imageUrl: _notifications[index].imageUrl,
        actionUrl: _notifications[index].actionUrl,
        read: true,
        timestamp: _notifications[index].timestamp,
      );
      notifyListeners();
    }
  }

  void markAllAsRead() {
    _notifications = _notifications.map((n) {
      return models.Notification(
        id: n.id,
        type: n.type,
        title: n.title,
        message: n.message,
        imageUrl: n.imageUrl,
        actionUrl: n.actionUrl,
        read: true,
        timestamp: n.timestamp,
      );
    }).toList();
    notifyListeners();
  }

  void deleteNotification(String id) {
    _notifications.removeWhere((n) => n.id == id);
    notifyListeners();
  }

  void clearAll() {
    _notifications.clear();
    notifyListeners();
  }

  void initializeWithMockData(List<models.Notification> mockNotifications) {
    _notifications = mockNotifications;
    notifyListeners();
  }
}
