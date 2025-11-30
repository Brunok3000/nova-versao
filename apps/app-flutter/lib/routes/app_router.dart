import 'package:go_router/go_router.dart';
import '../screens/app_shell.dart';
import '../screens/social_feed_screen.dart';

final appRouter = GoRouter(
  initialLocation: '/social',
  routes: [
    GoRoute(
      path: '/',
      builder: (context, state) => AppShell(child: Container()),
      routes: [
        GoRoute(
          path: 'social',
          builder: (context, state) => const AppShell(child: SocialFeedScreen()),
        ),
        GoRoute(
          path: 'favorites',
          builder: (context, state) => const AppShell(child: Placeholder()),
        ),
        GoRoute(
          path: 'portal',
          builder: (context, state) => const AppShell(child: Placeholder()),
        ),
        GoRoute(
          path: 'activity',
          builder: (context, state) => const AppShell(child: Placeholder()),
        ),
        GoRoute(
          path: 'settings',
          builder: (context, state) => const AppShell(child: Placeholder()),
        ),
      ],
    ),
  ],
);
