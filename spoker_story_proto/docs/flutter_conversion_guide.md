# SpoKer! 앱 UI/UX 설계 및 Flutter 변환 가이드

## 1. UI/UX 구조 분석 (현재 React 코드 기반)

### 전체 레이아웃
- **디바이스 프레임**: iPhone 16 Pro (393px x 852px) 시뮬레이션
- **구조**: 헤더(Header) + 메인 콘텐츠(Main) + 하단 내비게이션(Bottom Navigation)

### 화면 구성 요소

#### 1. 헤더 (Header)
- **좌측**: 뒤로가기 또는 빈 공간 (상태에 따라 변경)
- **중앙**: "SpoKer!" 로고 (클릭 시 홈으로 이동)
- **우측**: 상점(Store) 아이콘 버튼 (홈 화면일 때만 표시)

#### 2. 하단 내비게이션 (Bottom Navigation)
5개의 탭으로 구성:
1.  **운동 (Exercise)**: 아이콘 `Dumbbell`
2.  **보상 (Rewards)**: 아이콘 `Gift`
3.  **홈 (Home)**: 아이콘 `Home` (중앙)
4.  **커뮤니티 (Community)**: 아이콘 `Users`
5.  **마이 (My)**: 아이콘 `User`

#### 3. 주요 페이지 (Pages)
- **HomePage**: 메인 대시보드
- **ExercisePage**: 운동 관련 기능
- **RewardsPage**: 보상 및 혜택 확인
- **CommunityPage**: 사용자 커뮤니티
- **ProfilePage**: 사용자 프로필 및 설정
- **StoreModal**: 상점 오버레이 (헤더의 상점 아이콘 클릭 시)

---

## 2. Flutter 변환 전략

### 기술 스택 매핑
| React (Web) | Flutter (App) |
| :--- | :--- |
| `div` (Container) | `Container`, `SizedBox`, `Padding` |
| `flex` (Layout) | `Row`, `Column`, `Flex` |
| `useState` (State) | `StatefulWidget`, `setState`, 또는 상태 관리 라이브러리 (Provider, Riverpod 등) |
| `lucide-react` (Icons) | `lucide_icons` 패키지 또는 `CupertinoIcons`/`Icons` |
| `onClick` | `onTap` (GestureDetector, InkWell) |
| `className` (Tailwind) | `BoxDecoration`, `TextStyle`, `Theme` |

### 주요 컴포넌트 변환 구조

1.  **`MaterialApp`**: 앱의 진입점.
2.  **`Scaffold`**: 기본 레이아웃 구조 (AppBar, Body, BottomNavigationBar).
3.  **`IndexedStack`**: 하단 탭 전환 시 페이지 상태 유지를 위해 사용 (또는 단순 조건부 렌더링).
4.  **`BottomNavigationBar`**: 하단 탭 구현.

---

## 3. 페이지별 상세 디자인 및 구현

### 1. 홈 화면 (HomePage)
- **UI 구성**:
  - 화면 중앙에 메인 캐릭터 이미지 배치.
  - 깔끔한 흰색 배경.
- **Flutter 구현 포인트**:
  - `Container`로 배경색 지정.
  - `Center` 위젯을 사용하여 이미지 중앙 정렬.
  - `Image.asset`을 사용하며, 이미지 로드 실패 시 `errorBuilder`로 대체 아이콘(`Icons.person`) 표시.

### 2. 상점 페이지 (StorePage)
- **UI 구성**:
  - **레이아웃**: 좌측 사이드바(내비게이션) + 우측 콘텐츠 영역의 2단 구조.
  - **좌측 내비게이션**: '목표 달성', '상점', '코인' 3개의 탭 버튼. 선택 시 시각적 강조(흰색 배경, 우측 테두리).
  - **우측 콘텐츠**: 선택된 탭에 따라 다른 내용을 표시.
- **Flutter 구현 포인트**:
  - `Row` 위젯을 사용하여 좌우 영역 분할.
  - **좌측**: `Container` (회색 배경) 내부의 `Column`으로 버튼 배치. `GestureDetector`로 탭 전환 이벤트 처리.
  - **우측**: `Expanded` 위젯으로 남은 공간을 모두 차지하도록 설정.

#### 세부 탭 구현
1.  **목표 달성 (GoalsTab)**
    - **기능**: 현재 걸음 수 대비 목표 달성도 시각화, 다음 단계 캐릭터 잠금 표시.
    - **구현**: `ListView`로 스크롤 가능하게 구성. `LinearProgressIndicator`로 진행률 표시. 잠금된 항목은 `Opacity`와 `Stack`을 사용하여 자물쇠 아이콘 오버레이.

2.  **상점 (StoreTab)**
    - **기능**: 보유 자원(쌀, 베 등) 확인 및 자원 교환.
    - **구현**: `GridView`로 보유 현황 표시. 교환 항목은 `Row`와 `ElevatedButton`으로 리스트 형태 구성.

3.  **코인 (CoinsTab)**
    - **기능**: 자원 목록 확인 및 광고 보고 얻기.
    - **구현**: `ListView.separated`를 사용하여 리스트 아이템 사이에 구분선(`Divider`) 추가. `ElevatedButton.icon`으로 아이콘이 포함된 버튼 구현.

### 3. 운동 페이지 (ExercisePage)
- **UI 구성**:
  - **상단 통계**: 걸음 수, 거리(km), 시간, 페이스를 4열 그리드로 표시.
  - **하단 지도**: 화면의 나머지 영역을 차지하며, 경로와 현재 위치를 시각화.
- **Flutter 구현 포인트**:
  - `Column`을 사용하여 상단 통계와 하단 지도를 배치.
  - **통계**: `Row` 내부에 `Expanded` 위젯을 사용하여 4개의 정보 영역을 균등 분할.
  - **지도**: `Expanded` 위젯으로 남은 공간을 채우고, `CustomPaint` 위젯을 사용하여 SVG 경로와 유사한 곡선(`Path`) 및 현재 위치(`Circle`)를 그리기. (실제 앱에서는 Google Maps 또는 Naver Maps 패키지 사용 권장)

### 4. 보상 페이지 (RewardsPage)
- **UI 구성**:
  - **일일 걸음 수 카드**: 현재 걸음 수와 목표치, 진행률 바 표시.
  - **메뉴 버튼**: '오늘의 래플', '운동 시작', '오늘의 화랑 훈련' 버튼. 각 버튼은 아이콘과 텍스트로 구성.
  - **추천 훈련 리스트**: 추천 미션 목록을 카드 형태로 나열.
- **Flutter 구현 포인트**:
  - `ListView` 또는 `SingleChildScrollView` + `Column`으로 스크롤 가능한 구조.
  - **카드 UI**: `Container`에 `BoxDecoration` (흰색 배경, `borderRadius`, `boxShadow`) 적용.
  - **진행률 바**: `LinearProgressIndicator` 사용 (커스텀 높이 및 색상 적용).
  - **화면 전환**: 버튼 클릭 시 `Navigator.push`를 통해 `RaffleList` 또는 `MissionList` 페이지로 이동.

### 5. 커뮤니티 페이지 (CommunityPage)
- **UI 구성**:
  - **헤더**: '내 지역 화랑도 보기' 타이틀과 '화랑도 조직하기' 버튼.
  - **리스트**: 지역별 화랑도(그룹) 이름과 멤버 수 표시.
- **Flutter 구현 포인트**:
  - `Column` 구조.
  - **리스트**: `ListView.builder`를 사용하여 데이터 목록을 효율적으로 렌더링.
  - **아이템**: `ListTile` 위젯을 사용하면 타이틀, 서브타이틀(멤버 수), 탭 이벤트(`onTap`)를 쉽게 구현 가능.
  - **채팅방 이동**: 리스트 아이템 탭 시 `ChatRoom` 페이지로 이동.

### 6. 프로필 페이지 (ProfilePage)
- **UI 구성**:
  - **프로필 정보**: 닉네임과 '오늘의 운동 기록' 요약 카드.
  - **캘린더**: 월별 달력 그리드. 운동한 날짜는 배경색으로 표시. 날짜 선택 시 상세 정보 표시.
  - **상세 정보**: 선택한 날짜의 사진, 메모, 운동 통계 표시.
- **Flutter 구현 포인트**:
  - `SingleChildScrollView`로 전체 스크롤 구현.
  - **캘린더**: `GridView.builder` (7열)를 사용하여 날짜 그리드 구현.
  - **상태 관리**: 선택된 날짜(`selectedDate`)를 상태(`State`)로 관리하여 하단 상세 정보 영역을 동적으로 갱신.
  - **조건부 렌더링**: `if (selectedDate != null)` 조건을 사용하여 상세 정보 위젯 표시.
새로운 화면 소스 생성:

### 7.래플 리스트(RaffleListScreen)
- 상세 화면(RaffleDetailScreen)을 포함하며, React 코드의 RaffleList, RaffleDetail 컴포넌트 로직을 Flutter로 변환했습니다.

### 8. 오늘의 화랑 훈련 
- 훈련 미션 리스트(TrainingListScreen)와 상세 화면(TrainingDetailScreen)을 포함하며, React 코드의 MissionList, MissionDetail 컴포넌트를 기반으로 구현했습니다.

- RewardsPage에서 각 버튼('오늘의 래플', '오늘의 화랑 훈련')을 누르면 해당 화면으로 이동하도록 내비게이션 로직을 추가했습니다.
- 이를 위해 _buildMenuButton 함수를 수정하여 클릭 이벤트(onTap)를 처리하도록 했습니다.

