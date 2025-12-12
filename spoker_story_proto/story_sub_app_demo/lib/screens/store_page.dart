import 'package:flutter/material.dart';

class StorePage extends StatefulWidget {
  const StorePage({super.key});

  @override
  State<StorePage> createState() => _StorePageState();
}

class _StorePageState extends State<StorePage> {
  String _activeTab = 'goals';

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        // Left Navigation
        Container(
          width: 80,
          color: Colors.grey[100],
          child: Column(
            children: [
              _buildNavButton('goals', '목표\n달성'),
              _buildNavButton('store', '상점'),
              _buildNavButton('coins', '코인'),
            ],
          ),
        ),
        // Content Area
        Expanded(
          child: Container(
            color: Colors.white,
            padding: const EdgeInsets.all(24),
            child: _buildContent(),
          ),
        ),
      ],
    );
  }

  Widget _buildNavButton(String tabId, String label) {
    final bool isActive = _activeTab == tabId;
    return GestureDetector(
      onTap: () => setState(() => _activeTab = tabId),
      child: Container(
        width: double.infinity,
        padding: const EdgeInsets.symmetric(vertical: 16),
        decoration: BoxDecoration(
          color: isActive ? Colors.white : Colors.transparent,
          border: isActive
              ? const Border(right: BorderSide(color: Colors.black, width: 2))
              : null,
        ),
        child: Text(
          label,
          textAlign: TextAlign.center,
          style: const TextStyle(fontSize: 12),
        ),
      ),
    );
  }

  Widget _buildContent() {
    switch (_activeTab) {
      case 'goals':
        return const GoalsTab();
      case 'store':
        return const StoreTab();
      case 'coins':
        return const CoinsTab();
      default:
        return const SizedBox.shrink();
    }
  }
}

class GoalsTab extends StatelessWidget {
  const GoalsTab({super.key});

  @override
  Widget build(BuildContext context) {
    const int currentSteps = 3016;
    const int currentGoal = 10000;
    final List<Map<String, dynamic>> lockedCharacters = [
      {'steps': 50000, 'current': currentSteps},
      {'steps': 100000, 'current': currentSteps},
      {'steps': 200000, 'current': currentSteps},
      {'steps': 500000, 'current': currentSteps},
    ];

    return ListView(
      children: [
        // Current Character
        _buildCharacterCard(currentSteps, currentGoal, isLocked: false),
        const SizedBox(height: 32),
        // Locked Characters
        ...lockedCharacters.map(
          (char) => Padding(
            padding: const EdgeInsets.only(bottom: 32),
            child: _buildCharacterCard(
              char['current'] as int,
              char['steps'] as int,
              isLocked: true,
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildCharacterCard(int current, int goal, {required bool isLocked}) {
    return Column(
      children: [
        Container(
          width: 128,
          height: 128,
          decoration: BoxDecoration(
            color: Colors.grey[100],
            borderRadius: BorderRadius.circular(8),
          ),
          child: Stack(
            alignment: Alignment.center,
            children: [
              Opacity(
                opacity: isLocked ? 0.3 : 1.0,
                child: const Icon(Icons.person, size: 96, color: Colors.grey),
              ),
              if (isLocked) const Text('🔒', style: TextStyle(fontSize: 48)),
            ],
          ),
        ),
        const SizedBox(height: 16),
        SizedBox(
          width: 320,
          child: Column(
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text('$current'),
                  Text('$goal보', style: const TextStyle(color: Colors.grey)),
                ],
              ),
              const SizedBox(height: 8),
              LinearProgressIndicator(
                value: current / goal,
                backgroundColor: Colors.grey[200],
                color: isLocked ? Colors.grey[300] : Colors.black,
                minHeight: 8,
                borderRadius: BorderRadius.circular(4),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

class StoreTab extends StatelessWidget {
  const StoreTab({super.key});

  @override
  Widget build(BuildContext context) {
    return ListView(
      children: [
        // 보유 현황
        Container(
          padding: const EdgeInsets.all(16),
          margin: const EdgeInsets.only(bottom: 24),
          decoration: BoxDecoration(
            color: Colors.grey[100],
            borderRadius: BorderRadius.circular(8),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                '나의 보유 현황',
                style: TextStyle(fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 12),
              GridView.count(
                crossAxisCount: 2,
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                childAspectRatio: 4,
                children: const [
                  Text('🌾 쌀: 10포대'),
                  Text('🧵 베: 1필'),
                  Text('🎋 모시: 0필'),
                  Text('✨ 비단: 0필'),
                ],
              ),
            ],
          ),
        ),
        _buildExchangeItem('🧵 베 1필', '🌾 쌀 10포대'),
        _buildExchangeItem('🎋 모시 1필', '🧵 베 10필'),
        _buildExchangeItem('✨ 비단 1필', '🎋 모시 10필'),
        _buildExchangeItem('🎩 화랑 모자', '✨ 비단 5필'),
      ],
    );
  }

  Widget _buildExchangeItem(String target, String cost) {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 16),
      decoration: const BoxDecoration(
        border: Border(bottom: BorderSide(color: Color(0xFFE5E7EB))),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(target),
          ElevatedButton(
            onPressed: () {},
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.black,
              foregroundColor: Colors.white,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(8),
              ),
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            ),
            child: Text(cost),
          ),
        ],
      ),
    );
  }
}

class CoinsTab extends StatelessWidget {
  const CoinsTab({super.key});

  @override
  Widget build(BuildContext context) {
    final resources = [
      {'name': '쌀', 'emoji': '🌾'},
      {'name': '베', 'emoji': '🧵'},
      {'name': '모시', 'emoji': '🎋'},
      {'name': '비단', 'emoji': '✨'},
    ];

    return ListView.separated(
      itemCount: resources.length,
      separatorBuilder: (context, index) =>
          const Divider(height: 1, color: Color(0xFFE5E7EB)),
      itemBuilder: (context, index) {
        final resource = resources[index];
        return Padding(
          padding: const EdgeInsets.symmetric(vertical: 16),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text('${resource['emoji']} ${resource['name']}'),
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.tv, size: 16),
                label: const Text('광고 보기'),
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.black,
                  foregroundColor: Colors.white,
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(8),
                  ),
                ),
              ),
            ],
          ),
        );
      },
    );
  }
}
