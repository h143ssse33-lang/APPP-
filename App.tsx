import { useState } from 'react';
import { BellRing, CheckCircle2, X } from 'lucide-react';
import { ActionModals } from './components/ActionModals';
import { BottomNav, DesktopSidebar } from './components/BottomNav';
import { EverythingView } from './components/EverythingView';
import { GamesStoresView } from './components/GamesStoresView';
import { HistoryView } from './components/HistoryView';
import { HomeView } from './components/HomeView';
import { LoginScreen } from './components/LoginScreen';
import { ProfileView } from './components/ProfileView';
import { TopBar } from './components/TopBar';
import { WalletView } from './components/WalletView';
import { WalletProvider, useWallet } from './context/WalletContext';
import { ASSETS } from './data/catalog';

function WalletShell() {
  const {
    isAuthenticated,
    activeTab,
    toastMessage,
    darkMode,
    incomingAlert,
    dismissIncomingAlert,
    openNotifications,
  } = useWallet();
  const [bgFailed, setBgFailed] = useState(false);

  if (!isAuthenticated) {
    return (
      <>
        <LoginScreen />
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold shadow-xl max-w-[90vw] text-center"
          >
            {toastMessage}
          </div>
        )}
      </>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-[#EAEEF3] dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      {/* Modern Banking Architecture Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {!bgFailed ? (
          <img
            src={ASSETS.bankingBg}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className={`w-full h-full object-cover ${darkMode ? 'opacity-45' : 'opacity-90'}`}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-200 via-stone-100 to-emerald-50 dark:from-slate-800 dark:to-slate-900" />
        )}
        <div
          className={`absolute inset-0 ${
            darkMode
              ? 'bg-gradient-to-b from-slate-950/65 via-slate-900/70 to-slate-950/85'
              : 'bg-gradient-to-b from-white/55 via-slate-50/45 to-slate-100/65'
          }`}
        />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <TopBar />

        {incomingAlert && (
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
            <div
              role="alert"
              className="rounded-2xl bg-emerald-600 text-white px-4 py-3.5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-emerald-400/50"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold flex items-center gap-1.5">
                    <BellRing className="w-4 h-4" />
                    <span>{incomingAlert.title}</span>
                  </p>
                  <p className="text-xs text-emerald-50 mt-0.5 leading-relaxed">
                    {incomingAlert.body}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    dismissIncomingAlert();
                    openNotifications();
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  عرض الرسالة
                </button>
                <button
                  type="button"
                  onClick={dismissIncomingAlert}
                  className="px-3.5 py-1.5 rounded-xl bg-white text-emerald-700 hover:bg-emerald-50 text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  تم الاستلام
                </button>
                <button
                  type="button"
                  onClick={dismissIncomingAlert}
                  aria-label="إغلاق التنبيه"
                  className="p-1.5 rounded-lg hover:bg-white/20 text-white cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 lg:pb-12 flex gap-6 items-start">
          <DesktopSidebar />

          <main className="flex-1 min-w-0">
            {activeTab === 'home' && <HomeView />}
            {activeTab === 'wallet' && <WalletView />}
            {activeTab === 'games' && <GamesStoresView />}
            {activeTab === 'everything' && <EverythingView />}
            {activeTab === 'history' && <HistoryView />}
            {activeTab === 'profile' && <ProfileView />}
          </main>
        </div>

        <footer className="hidden lg:block border-t border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md py-5 text-center text-xs text-slate-600 dark:text-slate-300">
          Warginltiqafa · محفظة رقمية مصرفية شاملة (الحسابات والتحويلات بين مستخدمي الموقع تعمل بشكل فوري)
        </footer>
      </div>

      <BottomNav />
      <ActionModals />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold shadow-xl max-w-[90vw] text-center"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <WalletProvider>
      <WalletShell />
    </WalletProvider>
  );
}
