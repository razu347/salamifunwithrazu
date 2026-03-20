import React, { useState, useEffect, useRef } from "react";
import { collection, addDoc, serverTimestamp, doc, getDoc, setDoc, updateDoc, increment } from "firebase/firestore";
import { db } from "./firebase";
import { Header, Profile, EidMessage, SocialButtons, ShareSection } from "./components/Layout";
import { SpinWheel, SpinWheelRef } from "./components/SpinWheel";
import { UserInputModal, ResultModal } from "./components/Modals";
import { AdminPanel } from "./components/AdminPanel";
import { getRandomAmount, canUserSpin, formatBanglaNumber } from "./utils";
import { SPIN_LIMIT } from "./constants";
import confetti from "canvas-confetti";
import { AlertCircle, RotateCcw, ShieldCheck } from "lucide-react";

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showInputModal, setShowInputModal] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);
  const [userName, setUserName] = useState("");
  const [wonAmount, setWonAmount] = useState(0);
  const [userSpinCount, setUserSpinCount] = useState(0);
  const [lastSpinAt, setLastSpinAt] = useState<number | undefined>();
  const [userId, setUserId] = useState<string | null>(localStorage.getItem("salami_user_id"));
  const [currentHash, setCurrentHash] = useState(window.location.hash);
  const spinWheelRef = useRef<SpinWheelRef>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (userId) {
      fetchUserData(userId);
    }
  }, [userId]);

  const fetchUserData = async (uid: string) => {
    try {
      const userDoc = await getDoc(doc(db, "users", uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setUserSpinCount(data.spinCount || 0);
        setLastSpinAt(data.lastSpinAt);
        setUserName(data.name || "");
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const handleSpinClick = () => {
    if (!canUserSpin(userSpinCount, lastSpinAt)) {
      alert("আপনি আজকের জন্য স্পিন শেষ করেছেন! ৩ ঘণ্টা পর আবার চেষ্টা করুন।");
      return;
    }

    if (!userName) {
      setShowInputModal(true);
    } else {
      startSpin();
    }
  };

  const startSpin = () => {
    const amount = getRandomAmount();
    setWonAmount(amount);
    if (spinWheelRef.current) {
      spinWheelRef.current.spin(amount);
    }
  };

  const onSpinComplete = async (amount: number) => {
    if (amount >= 10) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#10b981", "#fbbf24", "#ffffff"]
      });
    }
    setShowResultModal(true);
  };

  const handleUserSubmit = async (name: string) => {
    setUserName(name);
    setShowInputModal(false);
    
    let uid = userId;
    if (!uid) {
      uid = Math.random().toString(36).substring(2, 15);
      setUserId(uid);
      localStorage.setItem("salami_user_id", uid);
    }

    try {
      await setDoc(doc(db, "users", uid), {
        name,
        spinCount: userSpinCount,
        lastSpinAt: lastSpinAt || null
      }, { merge: true });
      
      startSpin();
    } catch (error) {
      console.error("Error saving user:", error);
    }
  };

  const handleMobileSubmit = async (mobile: string) => {
    if (!userId) return;

    try {
      const now = Date.now();
      await updateDoc(doc(db, "users", userId), {
        mobile,
        spinCount: increment(1),
        lastSpinAt: now
      });

      await addDoc(collection(db, "spins"), {
        userId,
        userName,
        amount: wonAmount,
        mobile,
        createdAt: now
      });

      setUserSpinCount(prev => prev + 1);
      setLastSpinAt(now);
      setShowResultModal(false);
    } catch (error) {
      console.error("Error saving spin:", error);
    }
  };

  if (currentHash === "#admin") {
    return <AdminPanel />;
  }

  return (
    <div className="min-h-screen pb-12">
      <Header />
      
      <main className="max-w-xl mx-auto px-4">
        <Profile />
        <EidMessage />
        <SocialButtons />

        {/* Spin Section */}
        <div className="glass-card p-10 rounded-[3rem] text-center mb-12 shadow-2xl border-emerald-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-emerald-500"></div>
          <h3 className="text-3xl font-black text-emerald-900 mb-8">সালামি স্পিন</h3>
          
          <SpinWheel 
            ref={spinWheelRef}
            onSpinComplete={onSpinComplete} 
            isSpinning={isSpinning} 
            setIsSpinning={setIsSpinning} 
          />

          <div className="mt-10 space-y-4">
            <button
              onClick={handleSpinClick}
              disabled={isSpinning || !canUserSpin(userSpinCount, lastSpinAt)}
              className={`w-full py-5 rounded-3xl font-black text-xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 ${
                canUserSpin(userSpinCount, lastSpinAt)
                  ? "bg-amber-500 text-white hover:bg-amber-600 shadow-amber-200"
                  : "bg-neutral-200 text-neutral-400 cursor-not-allowed"
              }`}
            >
              {isSpinning ? (
                <RotateCcw className="w-6 h-6 animate-spin" />
              ) : (
                "স্পিন করুন"
              )}
            </button>
            
            <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold">
              <AlertCircle className="w-4 h-4" />
              <span>বাকি স্পিন: {formatBanglaNumber(Math.max(0, SPIN_LIMIT - userSpinCount))} টি</span>
            </div>
          </div>
        </div>

        <ShareSection />

        <footer className="text-center py-8 border-t border-emerald-100">
          <p className="text-emerald-800 font-bold opacity-60">© রাজু ইসলাম</p>
          <button 
            onClick={() => window.location.hash = "#admin"}
            className="mt-4 text-xs text-emerald-300 hover:text-emerald-500 transition-colors flex items-center justify-center gap-1 mx-auto"
          >
            <ShieldCheck className="w-3 h-3" />
            অ্যাডমিন লগইন
          </button>
        </footer>
      </main>

      <UserInputModal 
        isOpen={showInputModal} 
        onClose={() => setShowInputModal(false)} 
        onSubmit={handleUserSubmit} 
      />

      <ResultModal 
        isOpen={showResultModal} 
        onClose={() => setShowResultModal(false)} 
        name={userName} 
        amount={wonAmount} 
        onSubmitMobile={handleMobileSubmit} 
      />
    </div>
  );
}
