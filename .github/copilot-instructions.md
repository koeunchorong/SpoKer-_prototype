# Sporker Story 프로젝트 지침
이 문서는 GitHub Copilot이 사용자의 질문에 답변하거나 코드를 생성할 때 항상 자동으로 참조하는 시스템 프롬프트 역할을 합니다.
따라서 제가 별도로 파일을 읽지 않아도, 이 문서에 정의된 프로젝트 구조, 코딩 컨벤션, 아키텍처 규칙 등을 기본 지식으로 탑재하고 답변하게 됩니다. 프로젝트의 "헌법" 같은 역할을 한다고 보시면 됩니다

## 프로젝트 개요
Sporker Story 는 스토리전개에 따라 액티비티(waling, running, cycling, hiking)를 수행하는 Spoker Tracker Hub 플랫폼의 하위 앱입니다. 이 작업 공간은 다음을 포함합니다:
1.  **`design_mockups`**: "Tracker hub 플랫폼의 하위 앱" 개념을 시연하는 Flutter 애플리케이션 
2.  **`docs`**: flutter 변환 가이드, UI/UX 구성 및 설계 문서.

## Flutter 아키텍처 (`story_sub_app_demo`)

### 핵심 패턴: MVVM과 Provider
-   **상태 관리**: `Provider` 패키지를 사용합니다. `DemoViewModel`이 데모 흐름의 단일 진실 공급원(Single Source of Truth)입니다.
-   **네비게이션**: 메인 화면 전환에 `Navigator.push`를 **사용하지 마십시오**. 네비게이션은 `DemoViewModel.currentScreen` (`ScreenId` 열거형)을 통해 상태 기반으로 관리됩니다.
    -   **흐름 제어**: `lib/main.dart`의 `DemoFlowShell`이 `ScreenId`에 따라 위젯을 전환합니다.
    -   **화면 추가 방법**:
        1.  `lib/models/demo_models.dart`의 `ScreenId` 열거형에 항목 추가.
        2.  `lib/main.dart`의 `DemoFlowShell`에 case 추가.
        3.  `lib/screens/`에 `DemoScaffold`를 사용하여 화면 위젯 생성.

### 코딩 컨벤션
-   **Dart 3.x**: 최신 Dart 기능을 사용하십시오.
    -   **색상 투명도**: deprecated된 `withOpacity` 대신 `Colors.red.withValues(alpha: 0.5)`를 사용하십시오.
-   **지도**: 지도 시각화는 이 데모를 위해 실제 지도 SDK 대신 `CustomPainter`(예: `lib/screens/scenario2_splash_body.dart`의 `_SplashRoutePainter`)를 사용하여 구현됩니다.
-   **Private 위젯**: 복잡한 UI 부분은 해당 화면에 특화된 경우 동일한 파일 내에서 private 위젯(예: `_SplashMapCard`)으로 추출하십시오.

## 디렉토리 구조
-   `lib/`: Flutter 애플리케이션 소스 코드.
    -   `main.dart`: 진입점 및 데모 흐름 제어.
    -   `models/`: 데이터 모델 및 열거형.
    -   `screens/`: 화면 위젯.
    -   `view_models/`: 상태 관리 뷰모델.