import 'package:flutter/material.dart';
import 'screens/home_page.dart';
import 'screens/exercise_page.dart';
import 'screens/rewards_page.dart';
import 'screens/community_page.dart';
import 'screens/profile_page.dart';
import 'screens/store_page.dart';

void main() {
  runApp(const SpoKerApp());
}

class SpoKerApp extends StatelessWidget {
  const SpoKerApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'SpoKer!',
      theme: ThemeData(
        primarySwatch: Colors.blue,
        scaffoldBackgroundColor: Colors.white,
        useMaterial3: true,
        fontFamily: 'Pretendard', // Assuming a font, or use system default
      ),
      home: const MainScreen(),
    );
  }
}

class MainScreen extends StatefulWidget {
  const MainScreen({super.key});

  @override
  State<MainScreen> createState() => _MainScreenState();
}

class _MainScreenState extends State<MainScreen> {
  int _currentIndex = 2; // Default to Home (index 2)
  bool _showStore = false;

  // Pages corresponding to the bottom navigation
  final List<Widget> _pages = [
    const ExercisePage(),
    const RewardsPage(),
    const HomePage(),
    const CommunityPage(),
    const ProfilePage(),
  ];

  void _onItemTapped(int index) {
    setState(() {
      _currentIndex = index;
      _showStore = false; // Close store when navigating
    });
  }

  void _toggleStore() {
    setState(() {
      _showStore = !_showStore;
    });
  }

  void _navigateToHome() {
    setState(() {
      _currentIndex = 2;
      _showStore = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 0,
        leading: _showStore
            ? IconButton(
                icon: const Icon(Icons.close, color: Colors.black),
                onPressed: () => setState(() => _showStore = false),
              )
            : (_currentIndex != 2
                  ? const SizedBox(width: 40)
                  : null), // Placeholder for spacing
        title: GestureDetector(
          onTap: _navigateToHome,
          child: const Text(
            'SpoKer!',
            style: TextStyle(
              color: Colors.black,
              fontWeight: FontWeight.w800,
              fontSize: 24,
            ),
          ),
        ),
        centerTitle: true,
        actions: [
          if (_currentIndex == 2 && !_showStore)
            IconButton(
              icon: const Icon(Icons.store, color: Colors.black),
              onPressed: _toggleStore,
            )
          else
            const SizedBox(width: 48), // Balance the layout
        ],
      ),
      body: Stack(
        children: [
          // Main Content
          IndexedStack(index: _currentIndex, children: _pages),

          // Store Overlay (if shown)
          if (_showStore)
            Container(color: Colors.white, child: const StorePage()),
        ],
      ),
      bottomNavigationBar: BottomNavigationBar(
        type: BottomNavigationBarType.fixed,
        backgroundColor: Colors.white,
        selectedItemColor: Colors.black,
        unselectedItemColor: Colors.grey,
        currentIndex: _currentIndex,
        onTap: _onItemTapped,
        items: const [
          BottomNavigationBarItem(
            icon: Icon(Icons.fitness_center),
            label: '운동',
          ),
          BottomNavigationBarItem(icon: Icon(Icons.card_giftcard), label: '보상'),
          BottomNavigationBarItem(icon: Icon(Icons.home), label: '홈'),
          BottomNavigationBarItem(icon: Icon(Icons.people), label: '커뮤니티'),
          BottomNavigationBarItem(icon: Icon(Icons.person), label: '마이'),
        ],
      ),
    );
  }
}
