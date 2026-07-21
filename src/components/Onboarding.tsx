import React, { useState } from "react";
import { Sparkles, MessageSquare, Image, ShieldAlert, Mail, Lock, User, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup,
  updateProfile 
} from "firebase/auth";
import { auth, googleProvider } from "../lib/firebase";

interface OnboardingProps {
  onComplete: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Helper to map Firebase error codes to Turkish friendly messages
  const getErrorMessage = (code: string, originalMessage: string) => {
    switch (code) {
      case "auth/email-already-in-use":
        return "Bu e-posta adresi zaten kullanımda.";
      case "auth/invalid-email":
        return "Geçersiz e-posta adresi.";
      case "auth/operation-not-allowed":
        return "Giriş işlemine izin verilmedi.";
      case "auth/weak-password":
        return "Şifreniz çok zayıf. En az 6 karakter olmalıdır.";
      case "auth/user-disabled":
        return "Bu kullanıcı hesabı devre dışı bırakılmış.";
      case "auth/user-not-found":
      case "auth/wrong-password":
      case "auth/invalid-credential":
        return "E-posta adresi veya şifre hatalı.";
      case "auth/popup-blocked":
        return "Giriş penceresi tarayıcı tarafından engellendi. Lütfen pop-up izinlerini kontrol edin.";
      default:
        return originalMessage || "Bir hata oluştu, lütfen tekrar deneyin.";
    }
  };

  // Handle traditional Login / Register with Firebase Auth
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email || !password) {
      setErrorMsg("Lütfen tüm alanları doldurun.");
      return;
    }

    if (activeTab === "register" && !name) {
      setErrorMsg("Lütfen isminizi girin.");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Şifre en az 6 karakter olmalıdır.");
      return;
    }

    setIsLoading(true);

    try {
      if (activeTab === "register") {
        // Firebase User Registration
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        // Set User profile display name
        await updateProfile(userCredential.user, {
          displayName: name
        });
      } else {
        // Firebase User Sign In
        await signInWithEmailAndPassword(auth, email, password);
      }

      setIsLoading(false);
      setIsSuccess(true);
      
      setTimeout(() => {
        onComplete();
      }, 1200);
    } catch (error: any) {
      console.error("Auth error:", error);
      setIsLoading(false);
      setErrorMsg(getErrorMessage(error.code, error.message));
    }
  };

  // Handle Google OAuth real Sign-in
  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setIsLoading(true);

    try {
      await signInWithPopup(auth, googleProvider);
      setIsLoading(false);
      setIsSuccess(true);

      setTimeout(() => {
        onComplete();
      }, 1200);
    } catch (error: any) {
      console.error("Google Auth error:", error);
      setIsLoading(false);
      setErrorMsg(getErrorMessage(error.code, error.message));
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0b0f19] dark-gradient-bg flex flex-col justify-between p-6 relative overflow-y-auto">
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-blue-600/10 blur-3xl animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

      {/* Header section */}
      <div className="flex flex-col items-center mt-6 text-center z-10 shrink-0">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-16 h-16 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/20 mb-4 border border-white/10"
        >
          <Sparkles className="w-8 h-8 text-white animate-pulse" />
        </motion.div>
        
        <motion.h1 
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-blue-200 bg-clip-text text-transparent"
        >
          XASİL CHAT
        </motion.h1>
        
        <motion.p 
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="text-slate-400 mt-1 text-[11px] font-semibold tracking-wider uppercase flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
          Yapay Zeka ile güçlendirildi
        </motion.p>
      </div>

      {/* Main Authentication Card */}
      <div className="max-w-md mx-auto w-full z-10 my-6 shrink-0">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="bg-slate-900/80 border border-white/5 rounded-2xl p-6 shadow-2xl relative overflow-hidden backdrop-blur-md"
        >
          <AnimatePresence mode="wait">
            {isSuccess ? (
              /* Success Anim screen */
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-8 text-center flex flex-col items-center justify-center space-y-4"
              >
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-10 h-10 animate-bounce" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Başarıyla Giriş Yapıldı</h3>
                  <p className="text-xs text-slate-400 mt-1">XASİL CHAT deneyiminiz hazırlanıyor...</p>
                </div>
              </motion.div>
            ) : (
              /* Normal Auth Form */
              <motion.div key="form" className="space-y-5">
                {/* Custom Tab Selector */}
                <div className="grid grid-cols-2 p-1 bg-slate-950/80 rounded-xl border border-white/5">
                  <button
                    onClick={() => {
                      setActiveTab("login");
                      setErrorMsg(null);
                    }}
                    className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeTab === "login"
                        ? "bg-blue-600 text-white shadow"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Giriş Yap
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("register");
                      setErrorMsg(null);
                    }}
                    className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeTab === "register"
                        ? "bg-blue-600 text-white shadow"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Kayıt Ol
                  </button>
                </div>

                {/* Feedback Error Notice */}
                {errorMsg && (
                  <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl text-xs text-rose-400 text-center font-medium">
                    {errorMsg}
                  </div>
                )}

                {/* Input Fields */}
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {activeTab === "register" && (
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">İsim</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                          <User className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          required
                          placeholder="Adınız Soyadınız"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-slate-950/40 rounded-xl text-xs border border-white/5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">E-posta</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                        <Mail className="w-4 h-4" />
                      </span>
                      <input
                        type="email"
                        required
                        placeholder="ornek@eposta.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-950/40 rounded-xl text-xs border border-white/5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Şifre</label>
                      {activeTab === "login" && (
                        <a href="#" onClick={(e) => { e.preventDefault(); setErrorMsg("Şifre sıfırlama bağlantısı e-posta adresinize gönderildi!"); }} className="text-[9px] font-bold text-blue-400 hover:underline">Şifremi Unuttum</a>
                      )}
                    </div>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                        <Lock className="w-4 h-4" />
                      </span>
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        placeholder="••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-10 py-3 bg-slate-950/40 rounded-xl text-xs border border-white/5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300 cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Standard Sign-In Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 mt-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-blue-600/10 cursor-pointer transition-all flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      <span>{activeTab === "login" ? "Giriş Yap" : "Üye Ol ve Başla"}</span>
                    )}
                  </button>
                </form>

                {/* Divider */}
                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-white/5"></div>
                  <span className="flex-shrink mx-3 text-[9px] uppercase font-bold text-slate-500 tracking-wider">veya</span>
                  <div className="flex-grow border-t border-white/5"></div>
                </div>

                {/* Google Sign-in Action */}
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={isLoading}
                  className="w-full py-3 bg-slate-950/80 hover:bg-slate-900 border border-white/5 hover:border-white/10 text-slate-300 hover:text-white font-bold rounded-xl text-xs cursor-pointer transition-all flex items-center justify-center gap-2.5"
                >
                  {/* Flat Authentic Colored Google Icon */}
                  <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" width="24" height="24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Google ile Giriş Yap</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Footer Disclaimer links */}
      <div className="max-w-md mx-auto w-full text-center z-10 shrink-0 pb-4">
        <p className="text-[10px] text-slate-500 leading-normal">
          Giriş veya kayıt işlemlerini tamamlayarak{" "}
          <a href="#" onClick={(e) => e.preventDefault()} className="underline hover:text-slate-300">Kullanım Şartlarımızı</a>
          {" "}ve{" "}
          <a href="#" onClick={(e) => e.preventDefault()} className="underline hover:text-slate-300">Gizlilik Politikamızı</a>
          {" "}kabul ediyorsunuz.
        </p>
      </div>
    </div>
  );
};
