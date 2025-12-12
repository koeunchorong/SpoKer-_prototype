import { useState } from 'react';
import { Home, Dumbbell, Gift, Users, User, Store, X, Tv, ArrowLeft, Send, CheckSquare } from 'lucide-react';
import characterImg from 'figma:asset/2b62d6c98c4984937c2fb0325719039895895487.png';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [showStore, setShowStore] = useState(false);

  const navigateToHome = () => {
    setCurrentPage('home');
    setShowStore(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {/* iPhone 16 Pro Frame */}
      <div className="relative w-[393px] h-[852px] bg-white rounded-[60px] shadow-2xl overflow-hidden">
        {/* App Container */}
        <div className="h-full flex flex-col bg-white">
          {/* Header */}
          <header className="flex items-center justify-between h-20 px-4 relative">
            {showStore && (
              <button
                onClick={() => setShowStore(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            {!showStore && <div className="w-10"></div>}
            
            <button 
              onClick={navigateToHome}
              className="hover:opacity-70 transition-opacity flex-1 text-center"
              style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}
            >
              <h1 className="text-3xl tracking-tight" style={{ fontWeight: 800 }}>SpoKer!</h1>
            </button>
            
            {currentPage === 'home' && !showStore && (
              <button
                onClick={() => setShowStore(true)}
                className="p-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                <Store className="w-5 h-5" />
              </button>
            )}
            {(currentPage !== 'home' || showStore) && <div className="w-10"></div>}
          </header>

          {/* Content Area */}
          <main className="flex-1 overflow-hidden">
            {showStore ? (
              <StoreModal />
            ) : (
              <>
                {currentPage === 'home' && <HomePage />}
                {currentPage === 'exercise' && <ExercisePage />}
                {currentPage === 'rewards' && <RewardsPage />}
                {currentPage === 'community' && <CommunityPage />}
                {currentPage === 'profile' && <ProfilePage />}
              </>
            )}
          </main>

          {/* Bottom Navigation */}
          <nav className="h-20 border-t border-gray-200 bg-white">
            <div className="flex items-center justify-around h-full px-4">
              <NavButton
                icon={<Dumbbell className="w-6 h-6" />}
                label="운동"
                active={currentPage === 'exercise'}
                onClick={() => { setCurrentPage('exercise'); setShowStore(false); }}
              />
              <NavButton
                icon={<Gift className="w-6 h-6" />}
                label="보상"
                active={currentPage === 'rewards'}
                onClick={() => { setCurrentPage('rewards'); setShowStore(false); }}
              />
              <NavButton
                icon={<Home className="w-6 h-6" />}
                label="홈"
                active={currentPage === 'home'}
                onClick={() => { setCurrentPage('home'); setShowStore(false); }}
              />
              <NavButton
                icon={<Users className="w-6 h-6" />}
                label="커뮤니티"
                active={currentPage === 'community'}
                onClick={() => { setCurrentPage('community'); setShowStore(false); }}
              />
              <NavButton
                icon={<User className="w-6 h-6" />}
                label="마이"
                active={currentPage === 'profile'}
                onClick={() => { setCurrentPage('profile'); setShowStore(false); }}
              />
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}

function NavButton({ 
  icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: React.ReactNode; 
  label: string; 
  active: boolean; 
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-colors ${
        active ? 'text-black' : 'text-gray-400'
      }`}
    >
      {icon}
      <span className="text-xs">{label}</span>
    </button>
  );
}

function HomePage() {
  return (
    <div className="h-full bg-white flex items-center justify-center">
      <img 
        src={characterImg} 
        alt="Character" 
        className="w-48 h-48 object-contain"
      />
    </div>
  );
}

function StoreModal() {
  const [activeTab, setActiveTab] = useState('goals');

  return (
    <div className="h-full flex">
      {/* Left Navigation */}
      <div className="w-20 bg-gray-100 border-r border-gray-200 py-4">
        <button
          onClick={() => setActiveTab('goals')}
          className={`w-full py-4 text-xs ${
            activeTab === 'goals' ? 'bg-white border-r-2 border-black' : ''
          }`}
        >
          목표<br />달성
        </button>
        <button
          onClick={() => setActiveTab('store')}
          className={`w-full py-4 text-xs ${
            activeTab === 'store' ? 'bg-white border-r-2 border-black' : ''
          }`}
        >
          상점
        </button>
        <button
          onClick={() => setActiveTab('coins')}
          className={`w-full py-4 text-xs ${
            activeTab === 'coins' ? 'bg-white border-r-2 border-black' : ''
          }`}
        >
          코인
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'goals' && <GoalsTab />}
        {activeTab === 'store' && <StoreTab />}
        {activeTab === 'coins' && <CoinsTab />}
      </div>
    </div>
  );
}

function GoalsTab() {
  const currentSteps = 3016;
  const currentGoal = 10000;
  
  const lockedCharacters = [
    { steps: 50000, current: currentSteps },
    { steps: 100000, current: currentSteps },
    { steps: 200000, current: currentSteps },
    { steps: 500000, current: currentSteps },
  ];

  return (
    <div className="space-y-8">
      {/* Current Character */}
      <div className="flex flex-col items-center">
        <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
          <img 
            src={characterImg} 
            alt="Character" 
            className="w-24 h-24 object-contain"
          />
        </div>
        
        {/* Progress */}
        <div className="w-full max-w-xs">
          <div className="flex justify-between text-sm mb-2">
            <span>{currentSteps.toLocaleString()}</span>
            <span className="text-gray-500">{currentGoal.toLocaleString()}보</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-black transition-all"
              style={{ width: `${(currentSteps / currentGoal) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Locked Characters */}
      {lockedCharacters.map((char, index) => (
        <div key={index} className="flex flex-col items-center">
          <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center mb-4 relative">
            <img 
              src={characterImg} 
              alt="Character" 
              className="w-24 h-24 object-contain grayscale opacity-30"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-5xl grayscale" style={{ filter: 'grayscale(100%)' }}>🔒</span>
            </div>
          </div>
          
          {/* Progress */}
          <div className="w-full max-w-xs">
            <div className="flex justify-between text-sm mb-2">
              <span>{char.current.toLocaleString()}</span>
              <span className="text-gray-500">{char.steps.toLocaleString()}보</span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gray-300 transition-all"
                style={{ width: `${(char.current / char.steps) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function StoreTab() {
  return (
    <div className="space-y-4">
      {/* 보유 현황 */}
      <div className="bg-gray-100 p-4 rounded-lg mb-6">
        <h3 className="mb-3">나의 보유 현황</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>🌾 쌀: 10포대</div>
          <div>🧵 베: 1필</div>
          <div>🎋 모시: 0필</div>
          <div>✨ 비단: 0필</div>
        </div>
      </div>
      
      <div className="flex items-center justify-between py-4 border-b border-gray-200">
        <span>🧵 베 1필</span>
        <button className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
          🌾 쌀 10포대
        </button>
      </div>
      
      <div className="flex items-center justify-between py-4 border-b border-gray-200">
        <span>🎋 모시 1필</span>
        <button className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
          🧵 베 10필
        </button>
      </div>
      
      <div className="flex items-center justify-between py-4 border-b border-gray-200">
        <span>✨ 비단 1필</span>
        <button className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
          🎋 모시 10필
        </button>
      </div>
      
      <div className="flex items-center justify-between py-4 border-b border-gray-200">
        <span>🎩 화랑 모자</span>
        <button className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
          ✨ 비단 5필
        </button>
      </div>
    </div>
  );
}

function CoinsTab() {
  const resources = [
    { name: '쌀', emoji: '🌾' },
    { name: '베', emoji: '🧵' },
    { name: '모시', emoji: '🎋' },
    { name: '비단', emoji: '✨' }
  ];
  
  return (
    <div className="divide-y divide-gray-200">
      {resources.map((resource, index) => (
        <div key={index} className="flex items-center justify-between py-4">
          <span>{resource.emoji} {resource.name}</span>
          <button className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2">
            <Tv className="w-4 h-4" />
            <span>광고 보기</span>
          </button>
        </div>
      ))}
    </div>
  );
}

function ExercisePage() {
  const steps = 8542;
  const distance = 6.2;
  const time = '1시간 24분';
  const pace = "5'32\"";

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Stats */}
      <div className="p-4 border-b border-gray-200">
        <div className="grid grid-cols-4 gap-2">
          <div className="text-center">
            <div className="text-2xl mb-1">{steps.toLocaleString()}</div>
            <div className="text-xs text-gray-500">걸음 수</div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-1">{distance}</div>
            <div className="text-xs text-gray-500">km</div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-1">{time.split(' ')[0]}</div>
            <div className="text-xs text-gray-500">시간</div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-1">{pace}</div>
            <div className="text-xs text-gray-500">페이스</div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 bg-gray-100 relative">
        <svg className="w-full h-full" viewBox="0 0 400 600">
          {/* Grid */}
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="1"/>
          </pattern>
          <rect width="400" height="600" fill="url(#grid)" />
          
          {/* Curved Path */}
          <path
            d="M 50 100 Q 100 120, 110 180 T 170 260 Q 200 320, 230 380 T 290 460 Q 320 500, 350 520"
            fill="none"
            stroke="black"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Current Location - Navy circle with white border */}
          <circle cx="350" cy="520" r="10" fill="#1e3a8a" stroke="white" strokeWidth="3" />
        </svg>
      </div>
    </div>
  );
}

function RewardsPage() {
  const [showMissionList, setShowMissionList] = useState(false);
  const [selectedMission, setSelectedMission] = useState<number | null>(null);
  const [showRaffle, setShowRaffle] = useState(false);
  const [selectedRaffle, setSelectedRaffle] = useState<number | null>(null);

  const missions = [
    { title: '나이키 5% 할인 쿠폰', brand: '나이키', progress: 3, total: 5, location: '강남 러닝존', dates: '2025.05.01-05.31' },
    { title: '스타벅스 아메리카노', brand: '스타벅스', progress: 4, total: 5, location: '서울 전역', dates: '2025.04.15-05.15' },
    { title: '올리브영 10% 할인권', brand: '올리브영', progress: 2, total: 5, location: '명동 쇼핑존', dates: '2025.05.10-06.10' },
    { title: 'GS25 5천원 상품권', brand: 'GS25', progress: 5, total: 5, location: '전국 GS25', dates: '2025.04.01-05.31' },
    { title: '배스킨라빈스 파인트 교환권', brand: '배스킨라빈스', progress: 1, total: 5, location: '강남/송파 지역', dates: '2025.05.20-06.20' },
    { title: '이디야 커피 무료 쿠폰', brand: '이디야', progress: 3, total: 5, location: '서울/경기 전역', dates: '2025.05.01-05.31' },
    { title: 'CGV 영화 관람권', brand: 'CGV', progress: 2, total: 5, location: '홍대 문화존', dates: '2025.05.05-06.05' },
    { title: '던킨도너츠 세트 할인', brand: '던킨도너츠', progress: 4, total: 5, location: '강북/강남 지역', dates: '2025.04.20-05.20' },
    { title: '아디다스 10% 할인', brand: '아디다스', progress: 1, total: 5, location: '잠실 스포츠존', dates: '2025.05.15-06.15' },
    { title: '투썸플레이스 케이크 쿠폰', brand: '투썸플레이스', progress: 3, total: 5, location: '서울 전역', dates: '2025.05.01-05.31' },
  ];

  const raffleItems = [
    { name: '나이키 에어맥스 운동화', cost: '비단 2필', costEmoji: '✨', costAmount: 2 },
    { name: '아디다스 헤어 밴드', cost: '모시 30필', costEmoji: '🎋', costAmount: 30 },
    { name: '언더아머 반팔 티셔츠', cost: '베 15필', costEmoji: '🧵', costAmount: 15 },
    { name: '퓨마 러닝화', cost: '비단 3필', costEmoji: '✨', costAmount: 3 },
    { name: '나이키 드라이핏 반바지', cost: '모시 25필', costEmoji: '🎋', costAmount: 25 },
    { name: '요가 매트 프리미엄', cost: '베 20필', costEmoji: '🧵', costAmount: 20 },
    { name: '애플워치 SE', cost: '비단 10필', costEmoji: '✨', costAmount: 10 },
    { name: '삼성 갤럭시 버즈', cost: '비단 5필', costEmoji: '✨', costAmount: 5 },
    { name: '덤벨 세트 10kg', cost: '모시 18필', costEmoji: '🎋', costAmount: 18 },
    { name: '아디다스 트레이닝복 세트', cost: '비단 4필', costEmoji: '✨', costAmount: 4 },
    { name: '나이키 스포츠 양말 3켤레', cost: '베 8필', costEmoji: '🧵', costAmount: 8 },
    { name: '블루투스 무선 이어폰', cost: '모시 22필', costEmoji: '🎋', costAmount: 22 },
    { name: '스마트 체중계', cost: '베 12필', costEmoji: '🧵', costAmount: 12 },
    { name: '푸쉬업 바', cost: '쌀 50포대', costEmoji: '🌾', costAmount: 50 },
    { name: '짐백 스포츠 가방', cost: '모시 15필', costEmoji: '🎋', costAmount: 15 },
  ];

  if (selectedRaffle !== null) {
    return <RaffleDetail item={raffleItems[selectedRaffle]} onBack={() => setSelectedRaffle(null)} />;
  }

  if (showRaffle) {
    return <RaffleList items={raffleItems} onBack={() => setShowRaffle(false)} onSelect={(index) => setSelectedRaffle(index)} />;
  }

  if (selectedMission !== null) {
    return <MissionDetail mission={missions[selectedMission]} onBack={() => setSelectedMission(null)} />;
  }

  if (showMissionList) {
    return <MissionList missions={missions} onBack={() => setShowMissionList(false)} onSelect={(index) => setSelectedMission(index)} />;
  }

  return (
    <div className="h-full bg-gray-50 overflow-y-auto">
      <div className="p-4 space-y-4">
        {/* Daily Steps Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">👟</span>
            <h3>일일 걸음수</h3>
          </div>
          <div className="mb-2">
            <span className="text-2xl">6,450</span>
            <span className="text-gray-400"> / 10,000</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
            <div className="h-full bg-black transition-all" style={{ width: '64.5%' }}></div>
          </div>
          <p className="text-sm text-gray-500">3,550 걸음 남았어요!</p>
        </div>

        {/* Today's Raffle */}
        <button 
          onClick={() => setShowRaffle(true)}
          className="w-full bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:bg-gray-50 transition-colors"
        >
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
            <span className="text-2xl">🎁</span>
          </div>
          <div className="flex-1 text-left">
            <h3 className="mb-1">오늘의 래플</h3>
            <p className="text-sm text-gray-500">운동 용품 래플 참여하기</p>
          </div>
          <span className="text-gray-400">›</span>
        </button>

        {/* Start Workout Button */}
        <button className="w-full bg-black text-white py-4 rounded-2xl hover:bg-gray-800 transition-colors">
          운동 시작
        </button>

        {/* Today's Hwarang Training */}
        <button 
          onClick={() => setShowMissionList(true)}
          className="w-full bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:bg-gray-50 transition-colors"
        >
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
            <span className="text-2xl">⚔️</span>
          </div>
          <div className="flex-1 text-left">
            <h3 className="mb-1">오늘의 화랑 훈련</h3>
            <p className="text-sm text-gray-500">완료하고 보너스 쌀 받기</p>
          </div>
          <span className="text-gray-400">›</span>
        </button>

        {/* Recommended Missions */}
        <div>
          <h3 className="mb-3 px-1">추천 훈련</h3>
          
          <div className="space-y-3">
            <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🗺️</span>
              </div>
              <div className="flex-1">
                <h4 className="mb-1">아침 공원 산책</h4>
                <p className="text-sm text-gray-500">2.5 km  •  🌾 50 쌀</p>
              </div>
              <span className="text-gray-400">›</span>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              <div className="flex-1">
                <h4 className="mb-1">도심 탐험</h4>
                <p className="text-sm text-gray-500">5 km  •  🌾 120 쌀</p>
              </div>
              <span className="text-gray-400">›</span>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🏆</span>
              </div>
              <div className="flex-1">
                <h4 className="mb-1">주말 챌린지</h4>
                <p className="text-sm text-gray-500">10 km  •  🌾 300 쌀</p>
              </div>
              <span className="text-gray-400">›</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RaffleList({ 
  items, 
  onBack, 
  onSelect 
}: { 
  items: Array<{ name: string; cost: string; costEmoji: string; costAmount: number }>; 
  onBack: () => void;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="h-full bg-white flex flex-col">
      <div className="flex items-center gap-3 p-4 border-b border-gray-200">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2>오늘의 래플</h2>
      </div>

      <div className="p-4 border-b border-gray-200">
        <div className="bg-gray-100 p-4 rounded-lg">
          <h3 className="mb-3">나의 보유 현황</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>🌾 쌀: 10포대</div>
            <div>🧵 베: 1필</div>
            <div>🎋 모시: 0필</div>
            <div>✨ 비단: 0필</div>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        <h3 className="mb-3">현재 진행 중인 래플</h3>
        <div className="space-y-3">
          {items.map((item, index) => (
            <button
              key={index}
              onClick={() => onSelect(index)}
              className="w-full bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="text-left flex-1">
                  <h3 className="mb-1">{item.name}</h3>
                  <p className="text-sm text-gray-500">{item.costEmoji} {item.cost}</p>
                </div>
                <span className="text-gray-400">›</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function RaffleDetail({ 
  item, 
  onBack 
}: { 
  item: { name: string; cost: string; costEmoji: string; costAmount: number }; 
  onBack: () => void;
}) {
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleParticipate = () => {
    setShowSuccessModal(true);
    setTimeout(() => {
      setShowSuccessModal(false);
    }, 2000);
  };

  return (
    <div className="h-full bg-white flex flex-col">
      <div className="flex items-center gap-3 p-4 border-b border-gray-200">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2>래플 상세</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {/* Product Card */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-600 rounded-2xl p-5 text-white">
            <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm mb-3">
              운동 용품 래플
            </div>
            <h2 className="mb-4">{item.name}</h2>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span>💰</span>
                <span>참여 비용: {item.costEmoji} {item.cost}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📅</span>
                <span>추첨일: 매주 일요일 오후 8시</span>
              </div>
            </div>
          </div>

          {/* How to participate */}
          <div className="bg-gray-50 rounded-2xl p-5">
            <h3 className="mb-4 flex items-center gap-2">
              <span>⚡</span>
              래플 참여 방법
            </h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm">1</span>
                <p className="text-sm">필요한 자원을 보유하고 있는지 확인하세요</p>
              </div>
              <div className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm">2</span>
                <p className="text-sm">참여하기 버튼을 눌러 래플에 참여하세요</p>
              </div>
              <div className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm">3</span>
                <p className="text-sm">매주 일요일 당첨자가 발표됩니다</p>
              </div>
            </div>
          </div>

          {/* Prize Info */}
          <div className="bg-gray-50 rounded-2xl p-5">
            <h3 className="mb-4 flex items-center gap-2">
              <span>🎁</span>
              상품 정보
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-2">
                <span className="text-gray-600">당첨 인원</span>
                <span>1명</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">현재 참여자</span>
                <span>{Math.floor(Math.random() * 50) + 20}명</span>
              </div>
            </div>
          </div>

          {/* Participate Button */}
          <button 
            onClick={handleParticipate}
            className="w-full bg-black text-white py-4 rounded-2xl hover:bg-gray-800 transition-colors"
          >
            {item.costEmoji} {item.cost}로 참여하기
          </button>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 m-4 text-center">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="mb-2">참여되었습니다!</h3>
            <p className="text-sm text-gray-500">당첨을 기원합니다</p>
          </div>
        </div>
      )}
    </div>
  );
}

function MissionList({ 
  missions, 
  onBack, 
  onSelect 
}: { 
  missions: Array<{ title: string; brand: string; progress: number; total: number; location: string; dates: string }>; 
  onBack: () => void;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="h-full bg-white flex flex-col">
      <div className="flex items-center gap-3 p-4 border-b border-gray-200">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2>오늘의 화랑 훈련</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-3">
          {missions.map((mission, index) => (
            <button
              key={index}
              onClick={() => onSelect(index)}
              className="w-full bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="text-left">
                  <h3 className="mb-1">{mission.title}</h3>
                  <p className="text-sm text-gray-500">{mission.brand}</p>
                </div>
                <span className="text-gray-400">›</span>
              </div>
              
              {/* Progress */}
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">진행 상황</span>
                  <span>{mission.progress} / 목표 {mission.total}회</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-black transition-all" 
                    style={{ width: `${(mission.progress / mission.total) * 100}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500">목표 달성까지 {mission.total - mission.progress}회 남았습니다</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function MissionDetail({ 
  mission, 
  onBack 
}: { 
  mission: { title: string; brand: string; progress: number; total: number; location: string; dates: string }; 
  onBack: () => void;
}) {
  return (
    <div className="h-full bg-white flex flex-col">
      <div className="flex items-center gap-3 p-4 border-b border-gray-200">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2>훈련 상세</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {/* Campaign Card */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-600 rounded-2xl p-5 text-white">
            <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm mb-3">
              할인형 광고
            </div>
            <h2 className="mb-4">{mission.title}</h2>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span>📍</span>
                <span>{mission.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📅</span>
                <span>{mission.dates}</span>
              </div>
            </div>
          </div>

          {/* How to participate */}
          <div className="bg-gray-50 rounded-2xl p-5">
            <h3 className="mb-4 flex items-center gap-2">
              <span>⚡</span>
              어떻게 참여하나요?
            </h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm">1</span>
                <p className="text-sm">GPS를 켜고 {mission.location} 지역으로 이동하세요</p>
              </div>
              <div className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm">2</span>
                <p className="text-sm">참여형 광고 모드를 활성화하고 러닝을 시작하세요</p>
              </div>
              <div className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm">3</span>
                <p className="text-sm">AD 표시판 위치를 지나갈 때마다 자동으로 리워드를 획득합니다</p>
              </div>
            </div>
          </div>

          {/* Expected Rewards */}
          <div className="bg-gray-50 rounded-2xl p-5">
            <h3 className="mb-4 flex items-center gap-2">
              <span>🎁</span>
              예상 리워드
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 border-2 border-black rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-black rounded-full"></div>
                  </div>
                  <span className="text-sm">AD 표시판 1개당</span>
                </div>
                <span>🌾 50 쌀</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 border-2 border-gray-300 rounded-full"></div>
                  <span className="text-sm">훈련 완료 보너스</span>
                </div>
                <span className="text-gray-400">🌾 200 쌀</span>
              </div>
            </div>
          </div>

          {/* Today's Progress */}
          <div className="bg-gray-50 rounded-2xl p-5">
            <h3 className="mb-4">오늘의 진행 상황</h3>
            <div className="mb-3">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-500">오늘 노출</span>
                <span>{mission.progress}회 / 목표 {mission.total}회</span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-gray-700 to-gray-500 transition-all" 
                  style={{ width: `${(mission.progress / mission.total) * 100}%` }}
                ></div>
              </div>
            </div>
            <p className="text-sm text-gray-500">목표 달성까지 {mission.total - mission.progress}회 남았습니다</p>
          </div>

          {/* Start Button */}
          <button className="w-full bg-black text-white py-4 rounded-2xl hover:bg-gray-800 transition-colors">
            이 훈련으로 러닝 시작
          </button>
        </div>
      </div>
    </div>
  );
}

function CommunityPage() {
  const [selectedHwarangdo, setSelectedHwarangdo] = useState<string | null>(null);
  const [showMemberList, setShowMemberList] = useState(false);

  const hwarangdos = [
    { name: '행궁동 화랑도', members: 24 },
    { name: '인계동 화랑도', members: 18 },
    { name: '매교동 화랑도', members: 32 },
    { name: '매산동 화랑도', members: 15 },
    { name: '고등동 화랑도', members: 27 },
    { name: '화서동 화랑도', members: 21 },
    { name: '지동 화랑도', members: 19 },
  ];

  if (selectedHwarangdo) {
    return <ChatRoom 
      name={selectedHwarangdo} 
      onBack={() => setSelectedHwarangdo(null)}
      onShowMembers={() => setShowMemberList(true)}
      showMemberList={showMemberList}
      onCloseMemberList={() => setShowMemberList(false)}
    />;
  }

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h2 className="flex-1 text-center">내 지역 화랑도 보기</h2>
        <button className="px-3 py-1.5 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors text-sm">
          화랑도 조직하기
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {hwarangdos.map((hwarangdo, index) => (
          <div 
            key={index} 
            className="flex items-center justify-between px-6 py-4 border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
            onClick={() => setSelectedHwarangdo(hwarangdo.name)}
          >
            <span>{hwarangdo.name}</span>
            <span className="text-gray-500">{hwarangdo.members}명</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChatRoom({ 
  name, 
  onBack, 
  onShowMembers,
  showMemberList,
  onCloseMemberList 
}: { 
  name: string; 
  onBack: () => void;
  onShowMembers: () => void;
  showMemberList: boolean;
  onCloseMemberList: () => void;
}) {
  const [messages, setMessages] = useState([
    { type: 'notice', time: '오후 2:30', content: '📍 장소: 행궁동 기글드 제니 앞' },
    { sender: '활기찬 화랑', time: '오후 3:15', content: '오늘도 힘차게 달려봅시다!', isMe: false },
    { sender: '열정적인 화랑', time: '오후 3:42', content: '목표를 향해 한 걸음씩!', isMe: false },
    { sender: '성실한 화랑', time: '오후 4:20', content: '포기하지 않는 것이 승리의 비결이에요', isMe: false },
    { sender: '긍정적인 화랑', time: '오후 5:10', content: '오늘도 좋은 하루 보내세요 💪', isMe: false },
    { sender: '용감한 화랑', time: '오후 5:45', content: '내일은 더 나은 내가 되자!', isMe: false },
  ]);
  const [inputText, setInputText] = useState('');
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [isTraining, setIsTraining] = useState(false);

  const memberNicknames = [
    '활기찬 화랑', '열정적인 화랑', '성실한 화랑', '긍정적인 화랑', '용감한 화랑',
    '밝은 화랑', '강인한 화랑', '지혜로운 화랑', '친절한 화랑', '즐거운 화랑',
    '건강한 화랑', '빠른 화랑', '끈기있는 화랑', '멋진 화랑', '씩씩한 화랑',
    '상쾌한 화랑', '활발한 화랑', '당당한 화랑', '따뜻한 화랑', '근면한 화랑',
    '꾸준한 화랑', '재빠른 화랑', '명랑한 화랑', '침착한 화랑'
  ];

  const handleSendMessage = () => {
    if (inputText.trim()) {
      const now = new Date();
      const timeStr = `${now.getHours() > 12 ? '오후' : '오전'} ${now.getHours() % 12 || 12}:${now.getMinutes().toString().padStart(2, '0')}`;
      setMessages([...messages, {
        sender: '나',
        time: timeStr,
        content: inputText,
        isMe: true
      }]);
      setInputText('');
    }
  };

  const handleStartTraining = () => {
    setIsTraining(true);
    setShowJoinModal(false);
  };

  if (isTraining) {
    return <TrainingMode name={name} onBack={() => setIsTraining(false)} />;
  }

  if (showMemberList) {
    return (
      <div className="h-full bg-white flex flex-col">
        <div className="flex items-center gap-3 p-4 border-b border-gray-200">
          <button onClick={onCloseMemberList} className="p-2 hover:bg-gray-100 rounded-lg">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2>{name} 멤버</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {memberNicknames.map((nickname, index) => (
            <div key={index} className="px-6 py-3 border-b border-gray-100 hover:bg-gray-50">
              {nickname}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-200">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2 className="flex-1">{name}</h2>
        <button 
          onClick={() => setShowJoinModal(true)} 
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          <CheckSquare className="w-5 h-5" />
        </button>
        <button onClick={onShowMembers} className="p-2 hover:bg-gray-100 rounded-lg">
          <Users className="w-5 h-5" />
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        {messages.map((msg, index) => (
          <div key={index} className="mb-3">
            {msg.type === 'notice' ? (
              <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-3 text-sm">
                <div className="text-xs text-gray-600 mb-1">{msg.time}</div>
                <div>{msg.content}</div>
              </div>
            ) : (
              <div className={`rounded-lg p-3 shadow-sm ${msg.isMe ? 'bg-sky-100' : 'bg-white'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">{msg.sender}</span>
                  <span className="text-xs text-gray-500">{msg.time}</span>
                </div>
                <div className="text-sm">{msg.content}</div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="메시지를 입력하세요..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
          />
          <button
            onClick={handleSendMessage}
            className="p-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Join Modal */}
      {showJoinModal && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 m-4 max-w-xs">
            <h3 className="mb-4">화랑도 훈련 참여</h3>
            <p className="text-sm text-gray-600 mb-6">함께 운동을 시작하시겠습니까?</p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowJoinModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
              >
                취소
              </button>
              <button
                onClick={handleStartTraining}
                className="flex-1 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
              >
                참여하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TrainingMode({ name, onBack }: { name: string; onBack: () => void }) {
  const steps = 2341;
  const distance = 1.8;
  const time = '23분';

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-200">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
          <X className="w-5 h-5" />
        </button>
        <h2 className="flex-1 text-center">훈련 중</h2>
      </div>

      {/* Stats */}
      <div className="p-4 border-b border-gray-200">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="text-xl mb-1">{steps.toLocaleString()}</div>
            <div className="text-xs text-gray-500">걸음 수</div>
          </div>
          <div>
            <div className="text-xl mb-1">{distance}</div>
            <div className="text-xs text-gray-500">km</div>
          </div>
          <div>
            <div className="text-xl mb-1">{time}</div>
            <div className="text-xs text-gray-500">시간</div>
          </div>
        </div>
      </div>

      {/* Map with Multiple Paths */}
      <div className="flex-1 bg-gray-100 relative">
        <svg className="w-full h-full" viewBox="0 0 400 600">
          {/* Grid */}
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="1"/>
          </pattern>
          <rect width="400" height="600" fill="url(#grid)" />
          
          {/* Multiple paths from different users - very close together */}
          {/* Path 1 - Red */}
          <path
            d="M 50 100 Q 98 118, 108 178 T 168 258 Q 198 318, 228 378 T 288 458 Q 318 498, 348 518"
            fill="none"
            stroke="#ef4444"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />
          
          {/* Path 2 - Blue */}
          <path
            d="M 52 102 Q 102 122, 112 182 T 172 262 Q 202 322, 232 382 T 292 462 Q 322 502, 352 522"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />
          
          {/* Path 3 - Green */}
          <path
            d="M 48 98 Q 96 116, 106 176 T 166 256 Q 196 316, 226 376 T 286 456 Q 316 496, 346 516"
            fill="none"
            stroke="#22c55e"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />
          
          {/* Path 4 - Purple */}
          <path
            d="M 54 104 Q 104 124, 114 184 T 174 264 Q 204 324, 234 384 T 294 464 Q 324 504, 354 524"
            fill="none"
            stroke="#a855f7"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />
          
          {/* Path 5 - Orange */}
          <path
            d="M 46 96 Q 94 114, 104 174 T 164 254 Q 194 314, 224 374 T 284 454 Q 314 494, 344 514"
            fill="none"
            stroke="#f97316"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />
          
          {/* My Path - Navy (thicker) */}
          <path
            d="M 50 100 Q 100 120, 110 180 T 170 260 Q 200 320, 230 380 T 290 460 Q 320 500, 350 520"
            fill="none"
            stroke="#1e3a8a"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* My Location */}
          <circle cx="350" cy="520" r="10" fill="#1e3a8a" stroke="white" strokeWidth="3" />
        </svg>
      </div>
    </div>
  );
}

function ProfilePage() {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);

  // 간단한 달력 데이터 (1월 2025)
  const daysInMonth = 31;
  const firstDay = 3; // 2025년 1월 1일은 수요일 (0=일요일)
  
  const workoutDays = [1, 2, 3, 4, 5, 30, 31];

  const workoutRecords: Record<number, { steps: number; time: string; distance: number; note: string }> = {
    1: { steps: 12543, time: '1시간 24분', distance: 9.2, note: '오늘은 목표 러닝 페이스를 달성했다!' },
    2: { steps: 8921, time: '58분', distance: 6.5, note: '새해 아침 공기가 상쾌했다. 기분 좋은 시작!' },
    3: { steps: 15234, time: '1시간 52분', distance: 11.1, note: '친구와 함께 달려서 시간 가는 줄 몰랐다!' },
    4: { steps: 6789, time: '42분', distance: 4.9, note: '짧게 달렸지만 집중력 있게 완주!' },
    5: { steps: 10456, time: '1시간 12분', distance: 7.6, note: '날씨가 추웠지만 뛰고 나니 개운하다.' },
    30: { steps: 13892, time: '1시간 38분', distance: 10.1, note: '이번 달 마지막 주 힘내서 달렸다!' },
    31: { steps: 9234, time: '1시간 5분', distance: 6.7, note: '1월의 마지막 날, 다음 달도 화이팅!' }
  };

  return (
    <div className="h-full bg-white flex flex-col overflow-y-auto">
      {/* Profile Info */}
      <div className="p-6 border-b border-gray-200">
        <h2 className="mb-4">활발한 화랑</h2>
        
        {/* Today's Workout */}
        <div className="bg-gray-100 p-4 rounded-lg">
          <h3 className="mb-3">오늘의 운동 기록</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">운동 종류</span>
              <span>러닝</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">거리</span>
              <span>6.2 km</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">시간</span>
              <span>1시간 24분</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">페이스</span>
              <span>5{'\''}32{"\""}/km</span>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar */}
      <div className="p-6 border-b border-gray-200">
        <h3 className="mb-4">2025년 1월</h3>
        
        {/* Days of week */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {['일', '월', '화', '수', '목', '금', '토'].map((day, i) => (
            <div key={i} className="text-center text-xs text-gray-500">{day}</div>
          ))}
        </div>
        
        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const hasWorkout = workoutDays.includes(day);
            return (
              <button
                key={day}
                onClick={() => setSelectedDate(day)}
                className={`aspect-square flex items-center justify-center rounded-lg text-sm transition-colors ${
                  selectedDate === day
                    ? 'bg-black text-white'
                    : hasWorkout
                    ? 'bg-gray-200 hover:bg-gray-300'
                    : 'hover:bg-gray-100'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Detail */}
      {selectedDate && workoutRecords[selectedDate] && (
        <div className="p-6">
          <h3 className="mb-4">2025.01.{selectedDate.toString().padStart(2, '0')}</h3>
          
          {/* Photo */}
          <div className="w-full aspect-video bg-gray-100 rounded-lg flex items-center justify-center mb-3">
            <span className="text-6xl">📷</span>
          </div>
          
          {/* Caption */}
          <p className="mb-3 text-sm">{workoutRecords[selectedDate].note}</p>
          
          {/* Stats */}
          <div className="bg-gray-50 p-3 rounded-lg text-sm">
            <span>{workoutRecords[selectedDate].steps.toLocaleString()}걸음</span>
            <span className="mx-2">•</span>
            <span>{workoutRecords[selectedDate].time}</span>
            <span className="mx-2">•</span>
            <span>{workoutRecords[selectedDate].distance}km</span>
          </div>
        </div>
      )}
    </div>
  );
}
