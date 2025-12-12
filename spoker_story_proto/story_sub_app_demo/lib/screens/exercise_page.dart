import 'package:flutter/material.dart';

class ExercisePage extends StatelessWidget {
  const ExercisePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        // Stats
        Container(
          padding: const EdgeInsets.all(16),
          decoration: const BoxDecoration(
            border: Border(bottom: BorderSide(color: Color(0xFFE5E7EB))),
          ),
          child: Row(
            children: [
              _buildStatItem('8,542', '걸음 수'),
              _buildStatItem('6.2', 'km'),
              _buildStatItem('1:24', '시간'),
              _buildStatItem("5'32\"", '페이스'),
            ],
          ),
        ),
        // Map
        Expanded(
          child: Container(
            color: Colors.grey[100],
            child: CustomPaint(painter: MapPainter(), size: Size.infinite),
          ),
        ),
      ],
    );
  }

  Widget _buildStatItem(String value, String label) {
    return Expanded(
      child: Column(
        children: [
          Text(
            value,
            style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
          ),
          Text(label, style: const TextStyle(fontSize: 12, color: Colors.grey)),
        ],
      ),
    );
  }
}

class MapPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = Colors.black
      ..style = PaintingStyle.stroke
      ..strokeWidth = 3;

    final path = Path();
    path.moveTo(50, 100);
    path.quadraticBezierTo(100, 120, 110, 180);
    path.quadraticBezierTo(170, 260, 230, 380); // Simplified curve
    path.quadraticBezierTo(320, 500, 350, 520);

    canvas.drawPath(path, paint);

    // Current Location
    final locationPaint = Paint()..color = const Color(0xFF1E3A8A);
    canvas.drawCircle(const Offset(350, 520), 10, locationPaint);

    final borderPaint = Paint()
      ..color = Colors.white
      ..style = PaintingStyle.stroke
      ..strokeWidth = 3;
    canvas.drawCircle(const Offset(350, 520), 10, borderPaint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
