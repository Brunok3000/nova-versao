import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

class AppShell extends StatelessWidget {
  final Widget child;

  const AppShell({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).size.width < 768;

    return Scaffold(
      backgroundColor: const Color(0xFF09090B),
      body: isMobile ? _buildMobileLayout(context) : _buildDesktopLayout(context),
    );
  }

  Widget _buildMobileLayout(BuildContext context) {
    return Column(
      children: [
        _buildMobileHeader(context),
        Expanded(child: Padding(
          padding: const EdgeInsets.only(top: 64, bottom: 80, left: 16, right: 16),
          child: child,
        )),
        _buildBottomNav(context),
      ],
    );
  }

  Widget _buildDesktopLayout(BuildContext context) {
    return Row(
      children: [
        _buildSidebar(context),
        Expanded(child: child),
      ],
    );
  }

  Widget _buildSidebar(BuildContext context) {
    final isExpanded = MediaQuery.of(context).size.width >= 1024;
    
    return Container(
      width: isExpanded ? 256 : 80,
      decoration: BoxDecoration(
        color: const Color(0xFF09090B).withOpacity(0.95),
        border: const Border(right: BorderSide(color: Color(0xFF27272A))),
      ),
      child: Column(
        children: [
          // Logo
          Padding(
            padding: const EdgeInsets.all(24),
            child: Row(
              children: [
                Container(
                  width: 40,
                  height: 40,
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(12),
                    color: Colors.grey[800],
                  ),
                ),
                if (isExpanded) ...[
                  const SizedBox(width: 12),
                  ShaderMask(
                    shaderCallback: (bounds) => const LinearGradient(
                      colors: [Color(0xFFF97316), Color(0xFFEF4444)],
                    ).createShader(bounds),
                    child: const Text(
                      'MEU AGITO',
                      style: TextStyle(
                        fontSize: 20,
                        fontWeight: FontWeight.bold,
                        color: Colors.white,
                      ),
                    ),
                  ),
                ],
              ],
            ),
          ),
          // Nav Items
          Expanded(
            child: ListView(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              children: [
                _navItem(context, '/social', Icons.person, 'Social', isExpanded),
                _navItem(context, '/favorites', Icons.favorite, 'Favoritos', isExpanded),
                _navItem(context, '/portal', Icons.star, 'Destaques', isExpanded, isMain: true),
                _navItem(context, '/activity', Icons.shopping_bag, 'Atividades', isExpanded),
                _navItem(context, '/settings', Icons.settings, 'Configurações', isExpanded),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _navItem(BuildContext context, String path, IconData icon, String label, bool isExpanded, {bool isMain = false}) {
    final isActive = GoRouterState.of(context).uri.path == path;
    
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: InkWell(
        onTap: () => context.go(path),
        borderRadius: BorderRadius.circular(12),
        child: Container(
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: isActive ? const Color(0xFF6366F1).withOpacity(0.1) : Colors.transparent,
            borderRadius: BorderRadius.circular(12),
          ),
          child: Row(
            children: [
              Icon(
                icon,
                color: isActive ? const Color(0xFF6366F1) : const Color(0xFF71717A),
                size: 22,
              ),
              if (isExpanded) ...[
                const SizedBox(width: 16),
                Text(
                  label,
                  style: TextStyle(
                    color: isActive ? const Color(0xFF6366F1) : const Color(0xFF71717A),
                    fontWeight: isActive ? FontWeight.w600 : FontWeight.w500,
                  ),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildMobileHeader(BuildContext context) {
    return Container(
      height: 64,
      padding: const EdgeInsets.symmetric(horizontal: 16),
      decoration: const BoxDecoration(
        color: Color(0xFF09090B),
        border: Border(bottom: BorderSide(color: Color(0xFF27272A))),
      ),
      child: Row(
        children: [
          ShaderMask(
            shaderCallback: (bounds) => const LinearGradient(
              colors: [Color(0xFFF97316), Color(0xFFEF4444)],
            ).createShader(bounds),
            child: const Text(
              'MEU AGITO',
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.bold,
                color: Colors.white,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildBottomNav(BuildContext context) {
    return Positioned(
      bottom: 16,
      left: 16,
      right: 16,
      child: Container(
        height: 64,
        decoration: BoxDecoration(
          color: const Color(0xFF18181B).withOpacity(0.9),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: Colors.white.withOpacity(0.1)),
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceAround,
          children: [
            _bottomNavItem(context, '/social', Icons.person, 'Social'),
            _bottomNavItem(context, '/favorites', Icons.favorite, 'Favoritos'),
            _bottomNavItem(context, '/portal', Icons.star, 'Destaques', isMain: true),
            _bottomNavItem(context, '/activity', Icons.shopping_bag, 'Atividades'),
            _bottomNavItem(context, '/settings', Icons.settings, 'Config'),
          ],
        ),
      ),
    );
  }

  Widget _bottomNavItem(BuildContext context, String path, IconData icon, String label, {bool isMain = false}) {
    final isActive = GoRouterState.of(context).uri.path == path;
    
    return InkWell(
      onTap: () => context.go(path),
      child: Container(
        padding: const EdgeInsets.all(12),
        child: Icon(
          icon,
          color: isActive ? const Color(0xFF6366F1) : const Color(0xFF71717A),
          size: 24,
        ),
      ),
    );
  }
}
