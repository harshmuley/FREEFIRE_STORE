import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Lock, Shield, Skull, Terminal, Zap } from 'lucide-react';

interface MarketplaceItem {
  id: number;
  title: string;
  code: string;
  price: string;
  level: string;
  tier: 'common' | 'rare' | 'epic' | 'legendary';
}

const items: MarketplaceItem[] = [
  {
    id: 1,
    title: 'CREATOR-LIKE ENTITY',
    code: '0xFF-A17',
    price: '24,999',
    level: 'REDACTED',
    tier: 'common',
  },
  {
    id: 2,
    title: 'FOOTBALL ICON ENTITY',
    code: '0xFF-K9',
    price: '34,999',
    level: 'REDACTED',
    tier: 'rare',
  },
  {
    id: 3,
    title: 'TECH VISIONARY ENTITY',
    code: '0xFF-X0',
    price: '49,999',
    level: 'REDACTED',
    tier: 'epic',
  },
  {
    id: 4,
    title: 'LEADER-LIKE ENTITY',
    code: '0xFF-Z9',
    price: '79,999',
    level: 'REDACTED',
    tier: 'legendary',
  },
];

const challenges = [
  'Win 1 Classic Match (Solo)',
  'Get 5 Headshots in Any Mode',
  'Survive 10 Minutes Without Revive',
];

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

export default function Marketplace() {
  const [showFunny, setShowFunny] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [showChoice, setShowChoice] = useState(false);
  const [showChallenges, setShowChallenges] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [showCreds, setShowCreds] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [buyCount, setBuyCount] = useState(0);
  const [selectedItem, setSelectedItem] = useState<MarketplaceItem | null>(null);

  const randomId = useMemo(
    () => Math.floor(1000000000 + Math.random() * 9000000000),
    []
  );

  const handleBuyClick = (item: MarketplaceItem) => {
    setSelectedItem(item);
    if (buyCount === 0) {
      setShowFunny(true);
      setBuyCount(1);
    } else {
      setShowWarning(true);
    }
  };

  const handleUnderstand = () => {
    setShowWarning(false);
    setShowChoice(true);
  };

  const startChallenge = () => {
    if (selected === null) return;
    setShowChallenges(false);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      setTimeout(() => setShowCreds(true), 8000);
    }, 6000);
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
  };

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,255,0,0.12),transparent_60%)] animate-pulse-glow" />
        <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,255,0,0.1)_2px,rgba(0,255,0,0.1)_4px)]" />
      </div>

      <div className="min-h-screen bg-black text-green-300 font-mono p-4 md:p-6 relative overflow-hidden">
        <header className="max-w-6xl mx-auto mb-8 md:mb-10">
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
            <div className="flex items-center gap-2 text-red-400 text-xs font-semibold bg-red-900/20 px-3 py-1.5 border border-red-500/30">
              <AlertTriangle className="w-4 h-4" />
              <span data-testid="text-educational-warning">EDUCATIONAL SIMULATION ONLY</span>
            </div>
          </div>
          <div className="mt-4 text-xs text-green-500/60 tracking-wide">
            <span className="mr-4">[SESSION: {randomId}]</span>
            <span className="mr-4">[STATUS: CONNECTED]</span>
            <span>[ENCRYPTION: AES-256]</span>
          </div>
        </header>

        <section className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.04, y: -4 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative group"
              data-testid={`card-entity-${item.id}`}
            >
              <Card
                className={`bg-[#050505] border ${tierColors[item.tier]} rounded-none ${tierGlows[item.tier]} transition-all duration-300`}
              >
                <CardContent className="p-4 md:p-5 space-y-3 text-green-300">
                  <div className="flex justify-between items-center text-xs text-green-400/80">
                    <span className="font-semibold tracking-wider">
                      ID: {item.code}
                    </span>
                    <Lock className="w-4 h-4 text-green-500/60" />
                  </div>

                  <div className="w-full h-28 md:h-32 border border-green-500/20 bg-gradient-to-br from-green-900/20 to-black flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,255,0,0.05),transparent)] animate-scan" />
                    <Skull className="w-12 h-12 text-green-500/30" />
                    <div className="absolute bottom-1 right-1 text-[10px] text-green-500/40">
                      [CLASSIFIED]
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h2 
                      className="text-sm md:text-base font-semibold text-green-300 uppercase tracking-wide"
                      data-testid={`text-entity-title-${item.id}`}
                    >
                      {item.title}
                    </h2>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-green-400/60">
                        <Shield className="w-3 h-3" />
                        <span>LEVEL: {item.level}</span>
                      </div>
                      <span
                        className={`text-[10px] uppercase px-1.5 py-0.5 ${
                          item.tier === 'legendary'
                            ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                            : item.tier === 'epic'
                              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                              : item.tier === 'rare'
                                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                : 'bg-green-500/20 text-green-400 border border-green-500/30'
                        }`}
                      >
                        {item.tier}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-green-500/20">
                    <p 
                      className="text-lg font-bold text-green-400 mb-3"
                      data-testid={`text-entity-price-${item.id}`}
                    >
                      <span className="text-sm font-normal text-green-500/60 mr-1">INR</span>
                      {item.price}
                    </p>
                    <Button
                      onClick={() => handleBuyClick(item)}
                      className="w-full bg-green-700/20 border border-green-500/60 rounded-none text-green-300 uppercase tracking-wider text-xs transition-all duration-200 no-default-hover-elevate no-default-active-elevate hover:bg-green-600/30 hover:border-green-400 hover:text-green-200 active:bg-green-600/40"
                      data-testid={`button-buy-${item.id}`}
                    >
                      <Zap className="w-3 h-3 mr-2" />
                      ACQUIRE NOW
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </section>

        <footer className="max-w-6xl mx-auto mt-10 pt-6 border-t border-green-500/20">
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
                onClick={() => setShowFunny(false)}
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
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="border border-red-600/60 bg-black/95 p-6 md:p-8 text-center max-w-md mx-4 shadow-[0_0_30px_rgba(220,38,38,0.3)]"
            >
              <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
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
                  onClick={resetFlow}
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
                <p className="text-green-500/60 text-sm mb-6">
                  Target: {selectedItem.title}
                </p>
              )}
              <div className="space-y-4">
                <Button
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
                onClick={resetFlow}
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
              <p className="text-green-500/60 text-xs text-center mb-6">
                Complete one challenge to unlock access
              </p>
              <div className="space-y-3">
                {challenges.map((challenge, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setSelected(i)}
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
                  onClick={resetFlow}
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
              <Shield className="w-12 h-12 text-green-400 mx-auto mb-4" />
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
              </div>
              <p className="text-red-400/80 text-xs mt-4 mb-6">
                This is a simulation. No real credentials are generated.
              </p>
              <Button
                onClick={resetFlow}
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
