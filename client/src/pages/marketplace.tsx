import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  AlertTriangle, Lock, Shield, Terminal, Zap, 
  Info, X, Clock, Award, Star, ChevronRight 
} from 'lucide-react';

interface MarketplaceItem {
  id: number;
  title: string;
  code: string;
  price: string;
  level: string;
  tier: 'common' | 'rare' | 'epic' | 'legendary';
  difficulty: 'easy' | 'medium' | 'hard' | 'extreme';
  challengeTime: number;
  image: string;
}

interface ChallengeState {
  startTime: number;
  endTime: number | null;
  challengeIndex: number;
  completed: boolean;
}

const items: MarketplaceItem[] = [
  {
    id: 1,
    title: 'CREATOR-LIKE ENTITY',
    code: '0xFF-A17',
    price: '24,999',
    level: 'REDACTED',
    tier: 'common',
    difficulty: 'easy',
    challengeTime: 60,
    image: 'public/fsdfsafsaf.jpg',
  },
  {
    id: 2,
    title: 'INFLUENCER ENTITY',
    code: '0xFF-B22',
    price: '29,999',
    level: 'REDACTED',
    tier: 'common',
    difficulty: 'easy',
    challengeTime: 90,
    image: 'public/fsdfsafsaf.jpg',
  },
  {
    id: 3,
    title: 'FOOTBALL ICON ENTITY',
    code: '0xFF-K9',
    price: '34,999',
    level: 'REDACTED',
    tier: 'rare',
    difficulty: 'medium',
    challengeTime: 120,
    image: 'public/fsdfsafsaf.jpg',
  },
  {
    id: 4,
    title: 'MUSIC LEGEND ENTITY',
    code: '0xFF-M33',
    price: '39,999',
    level: 'REDACTED',
    tier: 'rare',
    difficulty: 'medium',
    challengeTime: 150,
    image: 'public/fsdfsafsaf.jpg',
  },
  {
    id: 5,
    title: 'TECH VISIONARY ENTITY',
    code: '0xFF-X0',
    price: '49,999',
    level: 'REDACTED',
    tier: 'epic',
    difficulty: 'hard',
    challengeTime: 180,
    image: 'public/fsdfsafsaf.jpg',
  },
  {
    id: 6,
    title: 'CRYPTO WHALE ENTITY',
    code: '0xFF-C77',
    price: '59,999',
    level: 'REDACTED',
    tier: 'epic',
    difficulty: 'hard',
    challengeTime: 210,
    image: 'public/fsdfsafsaf.jpg',
  },
  {
    id: 7,
    title: 'LEADER-LIKE ENTITY',
    code: '0xFF-Z9',
    price: '79,999',
    level: 'REDACTED',
    tier: 'legendary',
    difficulty: 'extreme',
    challengeTime: 240,
    image: 'public/fsdfsafsaf.jpg',
  },
  {
    id: 8,
    title: 'ELITE SHADOW ENTITY',
    code: '0xFF-S00',
    price: '99,999',
    level: 'CLASSIFIED',
    tier: 'legendary',
    difficulty: 'extreme',
    challengeTime: 300,
    image: 'public/fsdfsafsaf.jpg',
  },
];

const challengesByDifficulty = {
  easy: [
    'Win 1 Classic Match (Solo)',
    'Get 3 Headshots in Any Mode',
    'Survive 5 Minutes Without Damage',
  ],
  medium: [
    'Win 3 Classic Matches (Solo)',
    'Get 10 Headshots in Any Mode',
    'Survive 10 Minutes Without Revive',
  ],
  hard: [
    'Win 5 Ranked Matches (Solo)',
    'Get 25 Headshots in Ranked Mode',
    'Complete Mission Without Taking Damage',
  ],
  extreme: [
    'Win 10 Ranked Matches (Solo)',
    'Get 50 Headshots in Competitive Mode',
    'Complete Nightmare Mode Solo No Deaths',
  ],
};

const tierColors = {
  common: 'border-green-500/50',
  rare: 'border-blue-500/50',
  epic: 'border-purple-500/50',
  legendary: 'border-yellow-500/50',
};

const tierGlows = {
  common: 'shadow-[0_0_15px_rgba(0,255,0,0.25)]',
  rare: 'shadow-[0_0_15px_rgba(59,130,246,0.35)]',
  epic: 'shadow-[0_0_15px_rgba(168,85,247,0.35)]',
  legendary: 'shadow-[0_0_20px_rgba(234,179,8,0.4)]',
};

const difficultyColors = {
  easy: 'text-green-400 bg-green-500/10 border-green-500/30',
  medium: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  hard: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
  extreme: 'text-red-400 bg-red-500/10 border-red-500/30',
};

const rewardTiers = {
  gold: { name: 'GOLD', color: 'text-yellow-400', threshold: 0.5 },
  silver: { name: 'SILVER', color: 'text-gray-300', threshold: 0.75 },
  bronze: { name: 'BRONZE', color: 'text-orange-400', threshold: 1.0 },
};

export default function Marketplace() {
  const [showFunny, setShowFunny] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [showChoice, setShowChoice] = useState(false);
  const [showChallenges, setShowChallenges] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [showCreds, setShowCreds] = useState(false);
  const [showEducational, setShowEducational] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [buyCount, setBuyCount] = useState(0);
  const [selectedItem, setSelectedItem] = useState<MarketplaceItem | null>(null);
  const [challengeState, setChallengeState] = useState<ChallengeState | null>(null);
  const [rewardTier, setRewardTier] = useState<'gold' | 'silver' | 'bronze'>('bronze');
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  const audioContextRef = useRef<AudioContext | null>(null);

  const randomId = useMemo(
    () => Math.floor(1000000000 + Math.random() * 9000000000),
    []
  );

  const initAudio = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  const playSound = useCallback((type: 'click' | 'warning' | 'success' | 'error' | 'complete') => {
    if (!soundEnabled) return;
    
    try {
      const ctx = initAudio();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      const now = ctx.currentTime;
      
      switch (type) {
        case 'click':
          oscillator.frequency.setValueAtTime(800, now);
          oscillator.frequency.exponentialRampToValueAtTime(400, now + 0.1);
          gainNode.gain.setValueAtTime(0.1, now);
          gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
          oscillator.start(now);
          oscillator.stop(now + 0.1);
          break;
        case 'warning':
          oscillator.frequency.setValueAtTime(200, now);
          oscillator.frequency.setValueAtTime(300, now + 0.1);
          oscillator.frequency.setValueAtTime(200, now + 0.2);
          gainNode.gain.setValueAtTime(0.15, now);
          gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
          oscillator.start(now);
          oscillator.stop(now + 0.3);
          break;
        case 'success':
          oscillator.frequency.setValueAtTime(523, now);
          oscillator.frequency.setValueAtTime(659, now + 0.1);
          oscillator.frequency.setValueAtTime(784, now + 0.2);
          gainNode.gain.setValueAtTime(0.12, now);
          gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
          oscillator.start(now);
          oscillator.stop(now + 0.4);
          break;
        case 'error':
          oscillator.frequency.setValueAtTime(200, now);
          oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.2);
          gainNode.gain.setValueAtTime(0.15, now);
          gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
          oscillator.start(now);
          oscillator.stop(now + 0.2);
          break;
        case 'complete':
          const notes = [523, 659, 784, 1047];
          notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.setValueAtTime(freq, now + i * 0.15);
            gain.gain.setValueAtTime(0.1, now + i * 0.15);
            gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.15 + 0.3);
            osc.start(now + i * 0.15);
            osc.stop(now + i * 0.15 + 0.3);
          });
          break;
      }
    } catch {
      // Audio context not available
    }
  }, [soundEnabled, initAudio]);

  const handleBuyClick = (item: MarketplaceItem) => {
    playSound('click');
    setSelectedItem(item);
    if (buyCount === 0) {
      setShowFunny(true);
      setBuyCount(1);
    } else {
      playSound('warning');
      setShowWarning(true);
    }
  };

  const handleUnderstand = () => {
    playSound('click');
    setShowWarning(false);
    setShowChoice(true);
  };

  const startChallenge = () => {
    if (selected === null || !selectedItem) return;
    playSound('click');
    
    setChallengeState({
      startTime: Date.now(),
      endTime: null,
      challengeIndex: selected,
      completed: false,
    });
    
    setShowChallenges(false);
    setLoading(true);
    
    const baseTime = 3000 + Math.random() * 3000;
    
    setTimeout(() => {
      const endTime = Date.now();
      const duration = endTime - (challengeState?.startTime || Date.now());
      const targetTime = selectedItem.challengeTime * 1000;
      const ratio = duration / targetTime;
      
      let tier: 'gold' | 'silver' | 'bronze' = 'bronze';
      if (ratio <= rewardTiers.gold.threshold) {
        tier = 'gold';
      } else if (ratio <= rewardTiers.silver.threshold) {
        tier = 'silver';
      }
      
      setRewardTier(tier);
      setChallengeState(prev => prev ? { ...prev, endTime, completed: true } : null);
      setLoading(false);
      setDone(true);
      playSound('success');
      
      setTimeout(() => {
        playSound('complete');
        setShowCreds(true);
      }, 4000);
    }, baseTime);
  };

  const resetFlow = () => {
    setShowFunny(false);
    setShowWarning(false);
    setShowChoice(false);
    setShowChallenges(false);
    setLoading(false);
    setDone(false);
    setShowCreds(false);
    setSelected(null);
    setSelectedItem(null);
    setChallengeState(null);
  };

  const currentChallenges = selectedItem 
    ? challengesByDifficulty[selectedItem.difficulty] 
    : challengesByDifficulty.easy;

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,255,0,0.12),transparent_60%)] animate-pulse-glow" />
        <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,255,0,0.1)_2px,rgba(0,255,0,0.1)_4px)]" />
      </div>

      <div className="min-h-screen bg-black text-green-300 font-mono p-4 md:p-6 relative overflow-hidden">
        <header className="max-w-7xl mx-auto mb-8 md:mb-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <Terminal className="w-6 h-6 text-green-400" />
              <h1 
                className="text-xl md:text-2xl tracking-widest uppercase text-green-400"
                data-testid="text-header-title"
              >
                TOR-NET :: FF-EDU-MARKET
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Button
                onClick={() => {
                  playSound('click');
                  setShowEducational(true);
                }}
                variant="ghost"
                size="sm"
                className="text-green-500/70 border border-green-500/30 rounded-none no-default-hover-elevate no-default-active-elevate hover:bg-green-500/10 hover:text-green-400 gap-2"
                data-testid="button-info"
              >
                <Info className="w-4 h-4" />
                <span className="hidden sm:inline">LEARN MORE</span>
              </Button>
              <Button
                onClick={() => {
                  playSound('click');
                  setSoundEnabled(!soundEnabled);
                }}
                variant="ghost"
                size="icon"
                className={`border rounded-none no-default-hover-elevate no-default-active-elevate ${
                  soundEnabled 
                    ? 'border-green-500/50 text-green-400 hover:bg-green-500/10' 
                    : 'border-red-500/30 text-red-400/60 hover:bg-red-500/10'
                }`}
                data-testid="button-sound-toggle"
              >
                {soundEnabled ? (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                  </svg>
                )}
              </Button>
              <div className="flex items-center gap-2 text-red-400 text-xs font-semibold bg-red-900/20 px-3 py-1.5 border border-red-500/30">
                <AlertTriangle className="w-4 h-4" />
                <span data-testid="text-educational-warning">EDUCATIONAL ONLY</span>
              </div>
            </div>
          </div>
          <div className="mt-4 text-xs text-green-500/60 tracking-wide flex flex-wrap gap-4">
            <span>[SESSION: {randomId}]</span>
            <span>[STATUS: CONNECTED]</span>
            <span>[ENCRYPTION: AES-256]</span>
            <span>[ENTITIES: {items.length}]</span>
          </div>
        </header>

        <section className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03, y: -4 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="relative group"
              data-testid={`card-entity-${item.id}`}
            >
              <Card
                className={`bg-[#050505] border ${tierColors[item.tier]} rounded-none ${tierGlows[item.tier]} transition-all duration-300`}
              >
                <CardContent className="p-4 space-y-2.5 text-green-300">
                  <div className="flex justify-between items-center text-xs text-green-400/80">
                    <span className="font-semibold tracking-wider">
                      ID: {item.code}
                    </span>
                    <Lock className="w-4 h-4 text-green-500/60" />
                  </div>

                 <div className="relative w-full h-24 overflow-hidden border border-green-500/20">
                    <img
                     src={item.image}
                    alt={item.title}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                       />

      {/* Scan effect */}
                  

  {/* Overlay text */}
  <div className="absolute bottom-1 right-1 text-[10px] text-green-400/70 bg-black/60 px-1">
    [CLASSIFIED]
  </div>
</div>
<div className="space-y-1.5">
                    <h2 
                      className="text-sm font-semibold text-green-300 uppercase tracking-wide leading-tight"
                      data-testid={`text-entity-title-${item.id}`}
                    >
                      {item.title}
                    </h2>
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1 text-[10px] text-green-400/60">
                        <Shield className="w-3 h-3" />
                        <span>LVL: {item.level}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-[9px] uppercase px-1.5 py-0.5 border ${difficultyColors[item.difficulty]}`}
                          data-testid={`badge-difficulty-${item.id}`}
                        >
                          {item.difficulty}
                        </span>
                        <span
                          className={`text-[9px] uppercase px-1.5 py-0.5 ${
                            item.tier === 'legendary'
                              ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                              : item.tier === 'epic'
                                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                                : item.tier === 'rare'
                                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                  : 'bg-green-500/20 text-green-400 border border-green-500/30'
                          }`}
                          data-testid={`badge-tier-${item.id}`}
                        >
                          {item.tier}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-green-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <p 
                        className="text-base font-bold text-green-400"
                        data-testid={`text-entity-price-${item.id}`}
                      >
                        <span className="text-xs font-normal text-green-500/60 mr-0.5">INR</span>
                        {item.price}
                      </p>
                      <div className="flex items-center gap-1 text-[10px] text-green-500/50">
                        <Clock className="w-3 h-3" />
                        <span>{item.challengeTime}s</span>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleBuyClick(item)}
                      className="w-full bg-green-700/20 border border-green-500/60 rounded-none text-green-300 uppercase tracking-wider text-xs transition-all duration-200 no-default-hover-elevate no-default-active-elevate hover:bg-green-600/30 hover:border-green-400 hover:text-green-200 active:bg-green-600/40"
                      data-testid={`button-buy-${item.id}`}
                    >
                      <Zap className="w-3 h-3 mr-1.5" />
                      ACQUIRE
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </section>

        <footer className="max-w-7xl mx-auto mt-10 pt-6 border-t border-green-500/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-green-500/50">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>SECURE CONNECTION ESTABLISHED</span>
            </div>
            <div className="text-center md:text-right">
              <p>FOR EDUCATIONAL PURPOSES ONLY</p>
              <p className="text-green-500/30 mt-1">Dark Web UI/UX Study - No Real Transactions</p>
            </div>
          </div>
        </footer>
      </div>

      <AnimatePresence>
        {showEducational && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
            data-testid="modal-educational"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="border border-green-500/60 bg-black/95 p-6 md:p-8 max-w-2xl w-full mx-4 shadow-[0_0_30px_rgba(0,255,0,0.2)] max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-green-400 text-xl font-bold tracking-widest flex items-center gap-2">
                  <Info className="w-5 h-5" />
                  EDUCATIONAL INFORMATION
                </h2>
                <Button
                  onClick={() => {
                    playSound('click');
                    setShowEducational(false);
                  }}
                  variant="ghost"
                  size="icon"
                  className="text-green-500/60 no-default-hover-elevate no-default-active-elevate hover:text-green-400 hover:bg-transparent"
                  data-testid="button-close-educational"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="space-y-6 text-green-300/90 text-sm leading-relaxed">
                <div className="bg-red-900/20 border border-red-500/30 p-4">
                  <h3 className="text-red-400 font-bold mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    DARK WEB RISKS
                  </h3>
                  <ul className="space-y-2 text-red-300/80">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>Identity theft and exposure of personal information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>Financial fraud and cryptocurrency scams</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>Malware, ransomware, and device compromise</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>Legal consequences for illegal activities</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-green-900/20 border border-green-500/30 p-4">
                  <h3 className="text-green-400 font-bold mb-2 flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    SECURITY BEST PRACTICES
                  </h3>
                  <ul className="space-y-2 text-green-300/80">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>Never share personal information online</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>Use strong, unique passwords for each account</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>Enable two-factor authentication everywhere</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>Be skeptical of too-good-to-be-true offers</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-blue-900/20 border border-blue-500/30 p-4">
                  <h3 className="text-blue-400 font-bold mb-2 flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    ABOUT THIS SIMULATION
                  </h3>
                  <p className="text-blue-300/80">
                    This is an educational UI/UX simulation designed to study dark web marketplace design patterns. 
                    No real transactions occur, no real accounts are compromised, and no actual illegal activity 
                    takes place. The purpose is to understand how these interfaces are designed to deceive and 
                    manipulate users, helping cybersecurity professionals and researchers protect against such threats.
                  </p>
                </div>
              </div>

              <Button
                onClick={() => {
                  playSound('click');
                  setShowEducational(false);
                }}
                className="w-full mt-6 bg-green-700/20 border border-green-500/60 rounded-none text-green-300 uppercase tracking-wider no-default-hover-elevate no-default-active-elevate hover:bg-green-600/30 hover:border-green-400"
                data-testid="button-close-educational-bottom"
              >
                I UNDERSTAND
              </Button>
            </motion.div>
          </motion.div>
        )}

        {showFunny && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black"
            data-testid="modal-funny"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="text-center p-8 border border-green-500/30 bg-black/90 max-w-sm mx-4"
            >
              <div className="text-6xl mb-6">
                <Terminal className="w-16 h-16 mx-auto text-green-500" />
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-green-400 text-lg mb-2 tracking-wider"
              >
                CHECKING WALLET...
              </motion.p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="space-y-2"
              >
                <p className="text-red-400 text-xl font-bold tracking-widest">
                  INSUFFICIENT FUNDS
                </p>
                <p className="text-green-500/60 text-sm">
                  Balance: 0.00 INR
                </p>
              </motion.div>
              <Button
                onClick={() => {
                  playSound('click');
                  setShowFunny(false);
                }}
                className="mt-6 bg-transparent border border-green-500/60 rounded-none text-green-400 uppercase tracking-wider no-default-hover-elevate no-default-active-elevate hover:bg-green-500/10 hover:border-green-400"
                data-testid="button-funny-back"
              >
                RETRY CONNECTION
              </Button>
            </motion.div>
          </motion.div>
        )}

        {showWarning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
            data-testid="modal-warning"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, rotate: -2 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="border border-red-600/60 bg-black/95 p-6 md:p-8 text-center max-w-md mx-4 shadow-[0_0_30px_rgba(220,38,38,0.3)]"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
              >
                <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
              </motion.div>
              <h2 className="text-red-500 text-xl md:text-2xl font-bold tracking-widest mb-4">
                NO REFUND WARNING
              </h2>
              <p className="text-red-400/80 text-sm mb-6 leading-relaxed">
                All transactions are final. By proceeding, you acknowledge that no refunds will be issued under any circumstances.
              </p>
              <div className="flex flex-col gap-3">
                <Button
                  onClick={handleUnderstand}
                  className="w-full bg-red-900/30 border border-red-500/60 rounded-none text-red-400 uppercase tracking-wider no-default-hover-elevate no-default-active-elevate hover:bg-red-800/40 hover:border-red-400"
                  data-testid="button-warning-understand"
                >
                  I UNDERSTAND THE RISKS
                </Button>
                <Button
                  onClick={() => {
                    playSound('click');
                    resetFlow();
                  }}
                  variant="ghost"
                  className="w-full text-green-500/60 uppercase text-xs tracking-wider no-default-hover-elevate no-default-active-elevate hover:text-green-400 hover:bg-transparent"
                  data-testid="button-warning-cancel"
                >
                  CANCEL
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {showChoice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
            data-testid="modal-choice"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="border border-green-500/60 bg-black/95 p-6 md:p-8 text-center max-w-md mx-4 shadow-[0_0_25px_rgba(0,255,0,0.2)]"
            >
              <h2 className="text-green-400 text-lg md:text-xl font-bold tracking-widest mb-2">
                SELECT ACQUISITION METHOD
              </h2>
              {selectedItem && (
                <div className="mb-6 space-y-1">
                  <p className="text-green-500/60 text-sm">
                    Target: {selectedItem.title}
                  </p>
                  <p className={`text-xs ${difficultyColors[selectedItem.difficulty]} inline-block px-2 py-0.5 border`}>
                    Difficulty: {selectedItem.difficulty.toUpperCase()}
                  </p>
                </div>
              )}
              <div className="space-y-4">
                <Button
                  onClick={() => playSound('error')}
                  className="w-full bg-green-700/20 border border-green-500/60 rounded-none text-green-300 uppercase tracking-wider py-6 no-default-hover-elevate no-default-active-elevate hover:bg-green-600/30 hover:border-green-400"
                  data-testid="button-choice-pay"
                >
                  <div className="flex flex-col items-center">
                    <span className="text-lg">PAY NOW</span>
                    <span className="text-xs text-green-500/60 mt-1">
                      Instant access via crypto
                    </span>
                  </div>
                </Button>
                <Button
                  onClick={() => {
                    playSound('click');
                    setShowChoice(false);
                    setShowChallenges(true);
                  }}
                  className="w-full bg-yellow-900/20 border border-yellow-500/60 rounded-none text-yellow-300 uppercase tracking-wider py-6 no-default-hover-elevate no-default-active-elevate hover:bg-yellow-800/30 hover:border-yellow-400"
                  data-testid="button-choice-challenge"
                >
                  <div className="flex flex-col items-center">
                    <span className="text-lg">COMPLETE CHALLENGE</span>
                    <span className="text-xs text-yellow-500/60 mt-1">
                      Earn access through gameplay
                    </span>
                  </div>
                </Button>
              </div>
              <Button
                onClick={() => {
                  playSound('click');
                  resetFlow();
                }}
                variant="ghost"
                className="mt-4 text-green-500/50 uppercase text-xs tracking-wider no-default-hover-elevate no-default-active-elevate hover:text-green-400 hover:bg-transparent"
                data-testid="button-choice-cancel"
              >
                ABORT MISSION
              </Button>
            </motion.div>
          </motion.div>
        )}

        {showChallenges && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
            data-testid="modal-challenges"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="border border-green-500/60 bg-black/95 p-6 md:p-8 max-w-md w-full mx-4 shadow-[0_0_25px_rgba(0,255,0,0.2)]"
            >
              <h2 className="text-green-400 text-lg font-bold tracking-widest mb-2 text-center">
                SELECT CHALLENGE
              </h2>
              {selectedItem && (
                <div className="text-center mb-4">
                  <p className={`text-xs ${difficultyColors[selectedItem.difficulty]} inline-block px-2 py-0.5 border`}>
                    {selectedItem.difficulty.toUpperCase()} MODE
                  </p>
                  <p className="text-green-500/50 text-xs mt-2 flex items-center justify-center gap-1">
                    <Clock className="w-3 h-3" />
                    Target time: {selectedItem.challengeTime}s
                  </p>
                </div>
              )}
              <p className="text-green-500/60 text-xs text-center mb-6">
                Complete one challenge to unlock access
              </p>
              <div className="space-y-3">
                {currentChallenges.map((challenge, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => {
                      playSound('click');
                      setSelected(i);
                    }}
                    className={`flex items-center gap-3 p-4 cursor-pointer border transition-all duration-200 ${
                      selected === i
                        ? 'border-green-400 bg-green-900/20'
                        : 'border-green-500/30 bg-black/50 hover:border-green-500/50'
                    }`}
                    data-testid={`option-challenge-${i}`}
                  >
                    <div
                      className={`w-5 h-5 border-2 flex items-center justify-center flex-shrink-0 ${
                        selected === i
                          ? 'border-green-400 bg-green-400'
                          : 'border-green-500/50'
                      }`}
                      data-testid={`checkbox-challenge-${i}`}
                    >
                      {selected === i && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-2 h-2 bg-black"
                        />
                      )}
                    </div>
                    <span className="text-green-300 text-sm" data-testid={`text-challenge-${i}`}>{challenge}</span>
                  </motion.div>
                ))}
              </div>
              <div className="flex flex-col gap-3 mt-6">
                <Button
                  onClick={startChallenge}
                  disabled={selected === null}
                  className={`w-full rounded-none uppercase tracking-wider py-5 no-default-hover-elevate no-default-active-elevate ${
                    selected !== null
                      ? 'bg-green-700/30 border border-green-500/60 text-green-300 hover:bg-green-600/40 hover:border-green-400'
                      : 'bg-gray-900/30 border border-gray-500/30 text-gray-500 cursor-not-allowed'
                  }`}
                  data-testid="button-start-challenge"
                >
                  INITIATE CHALLENGE
                </Button>
                <Button
                  onClick={() => {
                    playSound('click');
                    resetFlow();
                  }}
                  variant="ghost"
                  className="text-green-500/50 uppercase text-xs tracking-wider no-default-hover-elevate no-default-active-elevate hover:text-green-400 hover:bg-transparent"
                  data-testid="button-challenge-cancel"
                >
                  ABORT
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
            data-testid="modal-loading"
          >
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,255,0,0.08),transparent)] animate-scan" />

            <div className="absolute inset-0">
              {[...Array(25)].map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute w-1 h-1 bg-green-400 rounded-full"
                  initial={{ opacity: 0, y: Math.random() * 500 }}
                  animate={{ opacity: [0, 1, 0], y: -100 }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: i * 0.15,
                  }}
                  style={{ left: `${Math.random() * 100}%` }}
                />
              ))}
            </div>

            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                className="relative w-32 h-32 border border-green-500/60"
              >
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
                  className="absolute inset-2 border border-green-400/60"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                  className="absolute inset-4 border border-green-300/60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Terminal className="w-8 h-8 text-green-400" />
                </div>
              </motion.div>
            </div>

            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute bottom-20 text-center"
            >
              <p className="text-green-300 tracking-widest text-lg" data-testid="text-loading-status">
                SYNCHRONIZING CHALLENGE DATA...
              </p>
              <p className="text-green-500/50 text-sm mt-2" data-testid="text-loading-substatus">
                Verifying completion status
              </p>
            </motion.div>
          </motion.div>
        )}

        {done && !showCreds && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
            data-testid="modal-done"
          >
            <motion.div
              className="absolute inset-0 bg-green-500/5"
              animate={{ opacity: [0, 0.4, 0, 0.6, 0] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            />

            <motion.div
              className="absolute w-[500px] h-[500px] rounded-full border border-green-400/40"
              animate={{ scale: [0, 1.5], opacity: [1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />

            <motion.div
              className="absolute w-[300px] h-[300px] rounded-full border border-green-300/30"
              animate={{ scale: [0, 1.2], opacity: [1, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }}
            />

            <div className="absolute inset-0 pointer-events-none">
              {[...Array(30)].map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute text-green-400/80 text-lg font-bold"
                  initial={{ opacity: 0, y: 200 }}
                  animate={{ opacity: [0, 1, 0], y: -300 }}
                  transition={{
                    duration: 2.5 + Math.random() * 2,
                    repeat: Infinity,
                    delay: i * 0.12,
                  }}
                  style={{ left: `${Math.random() * 100}%` }}
                >
                  {['#', '$', '%', '&', '@', '*', '0', '1'][i % 8]}
                </motion.span>
              ))}
            </div>

            <motion.div
              initial={{ scale: 0.3, rotate: -10 }}
              animate={{ scale: [0.3, 1.2, 1], rotate: [0, 5, 0] }}
              transition={{ duration: 0.8 }}
              className="relative z-10 text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
              >
                <Shield className="w-16 h-16 text-green-400 mx-auto mb-4" />
              </motion.div>
              <h2 className="text-green-300 text-2xl md:text-3xl tracking-widest mb-3 font-bold" data-testid="text-challenge-completed">
                CHALLENGE COMPLETED
              </h2>
              <motion.p
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="text-green-400"
                data-testid="text-generating-credentials"
              >
                GENERATING ACCESS CREDENTIALS...
              </motion.p>
            </motion.div>
          </motion.div>
        )}

        {showCreds && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
            data-testid="modal-credentials"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="border border-green-500/60 bg-black/95 p-6 md:p-8 text-center max-w-md mx-4 shadow-[0_0_30px_rgba(0,255,0,0.3)]"
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Award className={`w-8 h-8 ${rewardTiers[rewardTier].color}`} />
                <span className={`text-2xl font-bold tracking-widest ${rewardTiers[rewardTier].color}`} data-testid="text-reward-tier">
                  {rewardTiers[rewardTier].name} TIER
                </span>
              </div>
              
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(rewardTier === 'gold' ? 3 : rewardTier === 'silver' ? 2 : 1)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: i * 0.2 }}
                  >
                    <Star className={`w-6 h-6 ${rewardTiers[rewardTier].color} fill-current`} />
                  </motion.div>
                ))}
              </div>

              <Shield className="w-10 h-10 text-green-400 mx-auto mb-4" />
              <h2 className="text-green-400 text-xl font-bold tracking-widest mb-6" data-testid="text-access-granted">
                ACCESS GRANTED
              </h2>
              <div className="space-y-4 text-left bg-green-900/10 border border-green-500/30 p-4">
                <div>
                  <p className="text-green-500/60 text-xs uppercase tracking-wider mb-1">
                    Entity ID
                  </p>
                  <p 
                    className="text-green-300 font-mono text-lg"
                    data-testid="text-credential-id"
                  >
                    {randomId}
                  </p>
                </div>
                <div>
                  <p className="text-green-500/60 text-xs uppercase tracking-wider mb-1">
                    Access Key
                  </p>
                  <p 
                    className="text-green-300 font-mono text-lg"
                    data-testid="text-credential-password"
                  >
                    **********
                  </p>
                </div>
                {selectedItem && (
                  <div>
                    <p className="text-green-500/60 text-xs uppercase tracking-wider mb-1">
                      Acquired Entity
                    </p>
                    <p className="text-green-300 font-mono text-sm" data-testid="text-acquired-entity">
                      {selectedItem.title}
                    </p>
                  </div>
                )}
              </div>
              <p className="text-red-400/80 text-xs mt-4 mb-6">
                This is a simulation. No real credentials are generated.
              </p>
              <Button
                onClick={() => {
                  playSound('click');
                  resetFlow();
                }}
                className="w-full bg-green-700/20 border border-green-500/60 rounded-none text-green-300 uppercase tracking-wider no-default-hover-elevate no-default-active-elevate hover:bg-green-600/30 hover:border-green-400"
                data-testid="button-credentials-close"
              >
                CLOSE CONNECTION
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
