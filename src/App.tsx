import React, { useState, useEffect } from "react";
import { MessageSquare, Compass, Image, MoreHorizontal, Sparkles } from "lucide-react";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { doc, setDoc, updateDoc, onSnapshot } from "firebase/firestore";
import { auth, db } from "./lib/firebase";
import { Onboarding } from "./components/Onboarding";
import { Paywall } from "./components/Paywall";
import { ChatView } from "./components/ChatView";
import { ExploreView } from "./components/ExploreView";
import { GorsellerView } from "./components/GorsellerView";
import { DahaFazlaView } from "./components/DahaFazlaView";

interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  isPremium: boolean;
  messageCount: number;
  imageCount: number;
  lastActiveDate: string;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loadingAuth, setLoadingAuth] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>("Sohbet");
  const [showPaywall, setShowPaywall] = useState<boolean>(false);
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);

  useEffect(() => {
    // Listen to Firebase auth state changes
    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setCurrentUser(firebaseUser);
        const userDocRef = doc(db, "users", firebaseUser.uid);

        // Listen to the Firestore user document in real-time
        const unsubscribeProfile = onSnapshot(userDocRef, async (docSnap) => {
          const today = new Date().toISOString().split("T")[0];

          if (!docSnap.exists()) {
            // First time login - create new user document
            const newProfile: UserProfile & { createdAt: string } = {
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName || firebaseUser.email?.split("@")[0] || "Yapay Zeka Sever",
              email: firebaseUser.email || "",
              isPremium: false,
              messageCount: 0,
              imageCount: 0,
              lastActiveDate: today,
              createdAt: new Date().toISOString()
            };
            try {
              await setDoc(userDocRef, newProfile);
              setUserProfile(newProfile);
            } catch (err) {
              console.error("Error creating user profile:", err);
            }
            setLoadingAuth(false);
          } else {
            const data = docSnap.data();
            
            // Check if active day has changed, if so, reset the daily limits
            if (data.lastActiveDate !== today) {
              try {
                await updateDoc(userDocRef, {
                  messageCount: 0,
                  imageCount: 0,
                  lastActiveDate: today
                });
              } catch (err) {
                console.error("Error resetting daily limits:", err);
              }
            } else {
              setUserProfile({
                uid: data.uid,
                displayName: data.displayName || "Yapay Zeka Sever",
                email: data.email || "",
                isPremium: data.isPremium ?? false,
                messageCount: data.messageCount ?? 0,
                imageCount: data.imageCount ?? 0,
                lastActiveDate: data.lastActiveDate || today
              });
              setLoadingAuth(false);
            }
          }
        }, (error) => {
          console.error("Profile snapshot error:", error);
          setLoadingAuth(false);
        });

        return () => {
          unsubscribeProfile();
        };
      } else {
        setCurrentUser(null);
        setUserProfile(null);
        setLoadingAuth(false);
      }
    });

    return () => {
      unsubscribeAuth();
    };
  }, []);

  const handleSubscribe = async () => {
    if (currentUser) {
      try {
        const userDocRef = doc(db, "users", currentUser.uid);
        await updateDoc(userDocRef, {
          isPremium: true
        });
        setShowPaywall(false);
      } catch (err) {
        console.error("Subscription error:", err);
      }
    }
  };

  const handleIncrementMessageCount = async () => {
    if (currentUser && userProfile) {
      try {
        const userDocRef = doc(db, "users", currentUser.uid);
        await updateDoc(userDocRef, {
          messageCount: userProfile.messageCount + 1
        });
      } catch (err) {
        console.error("Error incrementing message count:", err);
      }
    }
  };

  const handleIncrementImageCount = async () => {
    if (currentUser && userProfile) {
      try {
        const userDocRef = doc(db, "users", currentUser.uid);
        await updateDoc(userDocRef, {
          imageCount: userProfile.imageCount + 1
        });
      } catch (err) {
        console.error("Error incrementing image count:", err);
      }
    }
  };

  const handleResetMessageCount = async () => {
    if (currentUser) {
      try {
        const userDocRef = doc(db, "users", currentUser.uid);
        await updateDoc(userDocRef, {
          messageCount: 0,
          imageCount: 0
        });
      } catch (err) {
        console.error("Error resetting usage counts:", err);
      }
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setActiveTab("Sohbet");
    } catch (err) {
      console.error("Sign out error:", err);
    }
  };

  const handleSelectPromptFromExplore = (promptText: string) => {
    setSelectedPrompt(promptText);
    setActiveTab("Sohbet");
  };

  // 1. Beautiful authentication load state
  if (loadingAuth) {
    return (
      <div className="min-h-screen w-full bg-[#0b0f19] flex flex-col items-center justify-center space-y-4">
        <div className="relative w-16 h-16 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-blue-500/10" />
          <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin" />
          <Sparkles className="w-6 h-6 text-blue-400 animate-pulse" />
        </div>
        <div className="text-center">
          <h3 className="text-base font-extrabold text-white tracking-wide uppercase">XASİL CHAT</h3>
          <p className="text-xs text-slate-400 mt-1">Güvenli oturum açılıyor...</p>
        </div>
      </div>
    );
  }

  // 2. Render Onboarding/Login screen if user is not signed in
  if (!currentUser) {
    return <Onboarding onComplete={() => {}} />;
  }

  const isPremium = userProfile?.isPremium ?? false;
  const messageCount = userProfile?.messageCount ?? 0;
  const imageCount = userProfile?.imageCount ?? 0;

  // 3. Render Paywall Overlay
  if (showPaywall) {
    return <Paywall onClose={() => setShowPaywall(false)} onSubscribe={handleSubscribe} />;
  }

  return (
    <div className="min-h-screen bg-[#080b13] text-slate-100 flex flex-col justify-between max-w-md mx-auto relative border-x border-white/5 shadow-2xl overflow-hidden">
      
      {/* Dynamic Screen View Container */}
      <main className="flex-1 flex flex-col overflow-hidden bg-[#0a0e17]">
        {activeTab === "Sohbet" && (
          <ChatView 
            onNavigateToTab={setActiveTab}
            triggerPremium={() => setShowPaywall(true)}
            isPremium={isPremium}
            messageCount={messageCount}
            incrementMessageCount={handleIncrementMessageCount}
            selectedPrompt={selectedPrompt}
            clearSelectedPrompt={() => setSelectedPrompt(null)}
          />
        )}

        {activeTab === "Keşfet" && (
          <ExploreView onSelectPrompt={handleSelectPromptFromExplore} />
        )}

        {activeTab === "Görseller" && (
          <GorsellerView 
            isPremium={isPremium}
            triggerPremium={() => setShowPaywall(true)}
            imageCount={imageCount}
            incrementImageCount={handleIncrementImageCount}
          />
        )}

        {activeTab === "Daha Fazla" && (
          <DahaFazlaView 
            isPremium={isPremium}
            triggerPremium={() => setShowPaywall(true)}
            messageCount={messageCount}
            imageCount={imageCount}
            onResetCount={handleResetMessageCount}
            displayName={userProfile?.displayName}
            email={userProfile?.email}
            onSignOut={handleSignOut}
          />
        )}
      </main>

      {/* Premium Sticky Footer Bottom Navbar */}
      <nav className="bg-slate-950/90 border-t border-white/5 py-2.5 px-3 flex justify-around items-center z-10 glow-card backdrop-blur-md">
        
        {/* Tab: Sohbet */}
        <button 
          onClick={() => setActiveTab("Sohbet")}
          className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${activeTab === "Sohbet" ? "text-blue-500 scale-105" : "text-slate-400 hover:text-slate-200"}`}
        >
          <MessageSquare className="w-5.5 h-5.5" />
          <span className="text-[10px] font-extrabold tracking-wide uppercase">Sohbet</span>
        </button>

        {/* Tab: Keşfet */}
        <button 
          onClick={() => setActiveTab("Keşfet")}
          className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${activeTab === "Keşfet" ? "text-blue-500 scale-105" : "text-slate-400 hover:text-slate-200"}`}
        >
          <Compass className="w-5.5 h-5.5" />
          <span className="text-[10px] font-extrabold tracking-wide uppercase">Keşfet</span>
        </button>

        {/* Tab: Görseller */}
        <button 
          onClick={() => setActiveTab("Görseller")}
          className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${activeTab === "Görseller" ? "text-blue-500 scale-105" : "text-slate-400 hover:text-slate-200"}`}
        >
          <Image className="w-5.5 h-5.5" />
          <span className="text-[10px] font-extrabold tracking-wide uppercase">Görseller</span>
        </button>

        {/* Tab: Daha Fazla */}
        <button 
          onClick={() => setActiveTab("Daha Fazla")}
          className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${activeTab === "Daha Fazla" ? "text-blue-500 scale-105" : "text-slate-400 hover:text-slate-200"}`}
        >
          <MoreHorizontal className="w-5.5 h-5.5" />
          <span className="text-[10px] font-extrabold tracking-wide uppercase">Daha Fazla</span>
        </button>

      </nav>
    </div>
  );
}
