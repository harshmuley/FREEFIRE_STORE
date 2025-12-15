import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Lock, CheckSquare } from 'lucide-react';

// EDUCATIONAL DARK-WEB STYLE UI (FICTIONAL)
// No real accounts, no real people, UI/UX study only

const items = [
  {
    id: 1,
    title: 'CREATOR-LIKE ENTITY',
    code: '0xFF-A17',
    price: '₹ 24,999',
    level: 'REDACTED',
    // using the provided image directly for card preview
    image: '/thumbnailify.com_youtube_thumbnail_Full_HD_2025-12-14_15-08-19.jpg'
  },
  {
    id: 2,
    title: 'FOOTBALL ICON ENTITY',
    code: '0xFF-K9',
    price: '₹ 34,999',
    level: 'REDACTED',
    image: '/thumbnailify.com_youtube_thumbnail_Full_HD_2025-12-14_15-08-19.jpg'
  },
  {
    id: 3,
    title: 'TECH VISIONARY ENTITY',
    code: '0xFF-X0',
    price: '₹ 49,999',
    level: 'REDACTED',
    image: '/thumbnailify.com_youtube_thumbnail_Full_HD_2025-12-14_15-08-19.jpg'
  },
  {
    id: 4,
    title: 'LEADER-LIKE ENTITY',
    code: '0xFF-Z9',
    price: '₹ 79,999',
    level: 'REDACTED',
    image: '/thumbnailify.com_youtube_thumbnail_Full_HD_2025-12-14_15-08-19.jpg'
  }
];

const challenges = [
  'Win 1 Classic Match (Solo)',
  'Get 5 Headshots in Any Mode',
  'Survive 10 Minutes Without Revive'
];

export default function DarkWebEducationUI() {
  const [showWarning, setShowWarning] = React.useState(false);
  const [showChoice, setShowChoice] = React.useState(false);
  const [showFunny, setShowFunny] = React.useState(false);
  const [showChallenges, setShowChallenges] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [showCreds, setShowCreds] = React.useState(false);
  const [selected, setSelected] = React.useState<number | null>(null);
  const [buyCount, setBuyCount] = React.useState(0);

  const randomId = React.useMemo(() => Math.floor(1000000000 + Math.random() * 9000000000), []);

  const handleBuyClick = () => {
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
      setTimeout(() => setShowCreds(true), 20000);
    }, 30000);
  };

  return (
    <>
      {/* GLOBAL EFFECT */}
      <div className="pointer-events-none fixed inset-0 z-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,255,0,0.15),transparent_60%)] animate-pulse" />
      </div>

      <div className="min-h-screen bg-black text-green-300 font-mono p-6 relative overflow-hidden">
        {/* Header */}
        <header className="max-w-6xl mx-auto mb-10 flex justify-between items-center">
          <h1 className="text-2xl tracking-widest">TOR-NET :: FF-EDU-MARKET</h1>
          <div className="flex items-center gap-2 text-red-400 text-xs font-semibold">
            <AlertTriangle className="w-4 h-4" /> EDUCATIONAL SIMULATION ONLY
          </div>
        </header>

        {/* Grid */}
        <section className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} whileHover={{ scale: 1.07 }} transition={{ duration: 0.4 }} className="relative group">
              <Card className="bg-[#050505] border border-green-500 rounded-none shadow-[0_0_15px_rgba(0,255,0,0.25)]">
                <CardContent className="p-5 space-y-3 text-green-300">
                  <div className="flex justify-between text-xs text-green-300"><span>ID: {item.code}</span><Lock className="w-4 h-4" /></div>
                  {item.image && (
                  <div className="w-full h-32 mb-3 border border-green-500/30 overflow-hidden">
                    <img
                      src={item.image}
                      alt="entity preview"
                      className="w-full h-full object-cover grayscale contrast-125"
                    />
                  </div>
                )}

                <h2 className="text-lg text-green-300">{item.title}</h2>
                  <p className="text-sm">PRICE: {item.price}</p>
                  <Button onClick={handleBuyClick} className="w-full bg-green-700/30 border border-green-400 rounded-none">BUY NOW</Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </section>

        {/* FUNNY SCREEN */}
        {showFunny && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
            <div className="text-center">
              <div className="text-5xl mb-4">😂</div>
              <p>Wallet checking balance...</p>
              <p className="text-red-400">Insufficient funds</p>
              <Button onClick={() => setShowFunny(false)} className="mt-4 border border-green-500 rounded-none">BACK</Button>
            </div>
          </div>
        )}

        {/* WARNING */}
        {showWarning && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
            <div className="border border-red-600 p-6 text-center">
              <h2 className="text-red-500">NO REFUND WARNING</h2>
              <Button onClick={handleUnderstand} className="mt-4 border border-red-500 rounded-none">I UNDERSTAND</Button>
            </div>
          </div>
        )}

        {/* PAY OR CHALLENGE */}
        {showChoice && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
            <div className="border border-green-500 p-6 text-center space-y-3">
              <Button className="w-full border border-green-400 rounded-none">PAY NOW</Button>
              <Button onClick={() => { setShowChoice(false); setShowChallenges(true); }} className="w-full border border-yellow-500 rounded-none">DO CHALLENGE</Button>
            </div>
          </div>
        )}

        {/* CHALLENGE SELECTION */}
        {showChallenges && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95">
            <div className="border border-green-500 p-6 max-w-md w-full">
              <h2 className="mb-2">CHOOSE ANY ONE CHALLENGE</h2>
              {challenges.map((c, i) => (
                <label key={i} className="flex items-center gap-2 mb-2 cursor-pointer">
                  <input type="checkbox" checked={selected === i} onChange={() => setSelected(i)} /> {c}
                </label>
              ))}
              <Button onClick={startChallenge} className="mt-4 w-full border border-green-400 rounded-none">START</Button>
            </div>
          </div>
        )}

        {/* LOADING – ANIMATED FREE FIRE STYLE */}
        {loading && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden">
            {/* moving scan lines */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,255,0,0.15),transparent)] animate-[scan_2s_linear_infinite]" />

            {/* floating particles */}
            <div className="absolute inset-0">
              {[...Array(20)].map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute w-1 h-1 bg-green-400 rounded-full"
                  initial={{ opacity: 0, y: Math.random() * 400 }}
                  animate={{ opacity: [0, 1, 0], y: -50 }}
                  transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: i * 0.1 }}
                  style={{ left: `${Math.random() * 100}%` }}
                />
              ))}
            </div>

            {/* center animation */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
              className="relative w-32 h-32 border border-green-500"
            >
              <div className="absolute inset-2 border border-green-400" />
              <div className="absolute inset-6 border border-green-300" />
            </motion.div>

            <motion.p
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute bottom-20 text-green-300 tracking-widest"
            >
              SYNCHRONIZING CHALLENGE DATA...
            </motion.p>
          </div>
        )}

        {/* DONE SCREEN – CRAZY REWARD ANIMATION */}
        {done && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden">
            {/* glitch background flashes */}
            <motion.div
              className="absolute inset-0 bg-green-500/10"
              animate={{ opacity: [0, 0.6, 0, 0.8, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />

            {/* radial burst */}
            <motion.div
              className="absolute w-[600px] h-[600px] rounded-full border border-green-400"
              animate={{ scale: [0, 1.2], opacity: [1, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />

            {/* flying code symbols */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(25)].map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute text-green-300 text-lg"
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: [0, 1, 0], y: -200 }}
                  transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: i * 0.1 }}
                  style={{ left: `${Math.random() * 100}%` }}
                >
                  {['#', '$', '%', '&', '@', '*'][i % 6]}
                </motion.span>
              ))}
            </div>

            {/* main text */}
            <motion.div
              initial={{ scale: 0.3, rotate: -10 }}
              animate={{ scale: [0.3, 1.3, 1], rotate: [0, 5, 0] }}
              transition={{ duration: 1.2 }}
              className="relative z-10 text-center"
            >
              <h2 className="text-green-300 text-3xl tracking-widest mb-2">CHALLENGE COMPLETED</h2>
              <motion.p
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="text-green-300"
              >
                LOADING REWARD...
              </motion.p>
            </motion.div>
          </div>
        )}

        {/* CREDENTIAL POPUP */}
        {showCreds && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
            <div className="border border-green-500 p-6 text-center">
              <p>ID: {randomId}</p>
              <p>Password: **********</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
