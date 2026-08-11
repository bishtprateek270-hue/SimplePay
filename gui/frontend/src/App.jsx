import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Search,
  Plus,
  QrCode,
  User,
  Settings,
  History,
  Shield,
  Eye,
  EyeOff,
  Copy,
  Check,
  Send,
  Database,
  ArrowRight,
  RotateCcw,
  Trash2,
  Moon,
  Sun,
  Camera,
  Upload,
  RefreshCw,
  SlidersHorizontal,
  ChevronRight,
  Sparkles,
  HelpCircle,
  Building,
  LogOut,
  Bell,
  Minus,
  TrendingUp,
  Star,
  FileText,
  Smartphone,
  LayoutGrid,
  Home,
  Menu,
  ArrowUp,
  ArrowDown,
  CreditCard
} from 'lucide-react';
import { getCurrencyForLocale } from './utils/localeCurrency';

// Reference image default mock payments
const REFERENCE_DEFAULT_PAYMENTS = [
  {
    transaction_id: 'tx-ref-1',
    customer_name: 'Amazon Pay',
    amount: 1245.00,
    currency: 'INR',
    type: 'DEBIT',
    payment_method: 'UPI',
    created_at: new Date().toISOString(),
    display_time: 'Today, 10:24 AM',
    status: 'SUCCESS',
    description: 'Online Purchase'
  },
  {
    transaction_id: 'tx-ref-2',
    customer_name: 'Farid Safi',
    amount: 2500.00,
    currency: 'INR',
    type: 'CREDIT',
    payment_method: 'Bank Transfer',
    created_at: new Date(Date.now() - 86400000).toISOString(),
    display_time: 'Yesterday, 6:45 PM',
    status: 'SUCCESS',
    description: 'P2P Transfer'
  },
  {
    transaction_id: 'tx-ref-3',
    customer_name: 'Zomato',
    amount: 356.80,
    currency: 'INR',
    type: 'DEBIT',
    payment_method: 'UPI',
    created_at: new Date(Date.now() - 90000000).toISOString(),
    display_time: 'Yesterday, 1:15 PM',
    status: 'SUCCESS',
    description: 'Food Delivery'
  },
  {
    transaction_id: 'tx-ref-4',
    customer_name: 'Salary',
    amount: 35000.00,
    currency: 'INR',
    type: 'CREDIT',
    payment_method: 'NEFT',
    created_at: '2026-05-25T09:30:00Z',
    display_time: '25 May, 09:30 AM',
    status: 'SUCCESS',
    description: 'Monthly Salary Credit'
  }
];

const detectDevicePlatform = () => {
  if (typeof window === 'undefined') return 'responsive';
  const ua = navigator.userAgent || navigator.vendor || window.opera || '';
  if (/iPad|iPhone|iPod/.test(ua) && !window.MSStream) {
    return 'ios';
  }
  if (/android/i.test(ua)) {
    return 'android';
  }
  return 'responsive';
};

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard'); // dashboard, send, history, cards, qr, profile
  const [deviceMode, setDeviceMode] = useState(detectDevicePlatform); // auto-detected: 'responsive', 'ios', or 'android'
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem('simplepay_token') || '';
    } catch (e) {
      return '';
    }
  });
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('simplepay_user');
      return saved && saved !== 'undefined' ? JSON.parse(saved) : { full_name: 'Prateek Singh', email: 'prateek@simplepay.io' };
    } catch (e) {
      return { full_name: 'Prateek Singh', email: 'prateek@simplepay.io' };
    }
  });
  const [authView, setAuthView] = useState('login'); // login, register
  
  // Auth Form State
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authOrg, setAuthOrg] = useState('');
  const [authAlert, setAuthAlert] = useState(null);
  
  // Global App States
  const [stats, setStats] = useState(null);
  const [payments, setPayments] = useState([]);
  const [cards, setCards] = useState([]);
  const [profile, setProfile] = useState({});
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(document.documentElement.classList.contains('dark'));
  const [showAuthPassword, setShowAuthPassword] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [lockoutCooldown, setLockoutCooldown] = useState(0);

  // Lockout countdown timer
  useEffect(() => {
    if (lockoutCooldown > 0) {
      const timer = setTimeout(() => setLockoutCooldown(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [lockoutCooldown]);

  // --- Digital Wallet & Banking States ---
  const [walletBalance, setWalletBalance] = useState(() => {
    try {
      const saved = localStorage.getItem('simplepay_wallet_balance');
      return saved && saved !== 'undefined' ? parseFloat(saved) : 52480.50;
    } catch (e) {
      return 52480.50;
    }
  });

  const [linkedBanks, setLinkedBanks] = useState(() => {
    try {
      const saved = localStorage.getItem('simplepay_linked_banks');
      return saved && saved !== 'undefined' ? JSON.parse(saved) : [
        { id: 'bank-1', name: 'State Bank of India (SBI)', type: 'Savings', number: '•••• 8904', routing: 'SBIN0001234' },
        { id: 'bank-2', name: 'HDFC Bank', type: 'Current', number: '•••• 1120', routing: 'HDFC0000240' }
      ];
    } catch (e) {
      return [
        { id: 'bank-1', name: 'State Bank of India (SBI)', type: 'Savings', number: '•••• 8904', routing: 'SBIN0001234' },
        { id: 'bank-2', name: 'HDFC Bank', type: 'Current', number: '•••• 1120', routing: 'HDFC0000240' }
      ];
    }
  });
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem('simplepay_notifications');
      return saved && saved !== 'undefined' ? JSON.parse(saved) : [
        { id: 1, title: 'Welcome to SimplePay!', msg: 'Manage your wallet deposits, withdraws, and linked banks easily.', time: new Date().toLocaleTimeString(), read: false },
        { id: 2, title: 'Cashback Earned 🎁', msg: 'You earned $5.00 cashback on your last utility payment simulation.', time: '10 mins ago', read: false }
      ];
    } catch (e) {
      return [
        { id: 1, title: 'Welcome to SimplePay!', msg: 'Manage your wallet deposits, withdraws, and linked banks easily.', time: new Date().toLocaleTimeString(), read: false },
        { id: 2, title: 'Cashback Earned 🎁', msg: 'You earned $5.00 cashback on your last utility payment simulation.', time: '10 mins ago', read: false }
      ];
    }
  });
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('simplepay_favorites');
      return saved && saved !== 'undefined' ? JSON.parse(saved) : ['prateek@simplepay.io', 'jane@company.com'];
    } catch (e) {
      return ['prateek@simplepay.io', 'jane@company.com'];
    }
  });
  const [contacts, setContacts] = useState(() => {
    try {
      const saved = localStorage.getItem('simplepay_contacts');
      return saved && saved !== 'undefined' ? JSON.parse(saved) : [
        { name: 'Prateek Bisht', email: 'prateek@simplepay.io', initials: 'PB', color: 'bg-emerald-500/10 text-emerald-500' },
        { name: 'Jane Doe', email: 'jane@company.com', initials: 'JD', color: 'bg-amber-500/10 text-amber-500' },
        { name: 'Enterprise Corp', email: 'billing@enterprise.com', initials: 'EC', color: 'bg-blue-500/10 text-blue-500' }
      ];
    } catch (e) {
      return [
        { name: 'Prateek Bisht', email: 'prateek@simplepay.io', initials: 'PB', color: 'bg-emerald-500/10 text-emerald-500' },
        { name: 'Jane Doe', email: 'jane@company.com', initials: 'JD', color: 'bg-amber-500/10 text-amber-500' },
        { name: 'Enterprise Corp', email: 'billing@enterprise.com', initials: 'EC', color: 'bg-blue-500/10 text-blue-500' }
      ];
    }
  });
  const [pendingRequests, setPendingRequests] = useState(() => {
    try {
      const saved = localStorage.getItem('simplepay_pending_requests');
      return saved && saved !== 'undefined' ? JSON.parse(saved) : [
        { id: 'req-1', from: 'jane@company.com', name: 'Jane Doe', amount: 50.00, desc: 'Shared lunch', date: 'Yesterday' }
      ];
    } catch (e) {
      return [
        { id: 'req-1', from: 'jane@company.com', name: 'Jane Doe', amount: 50.00, desc: 'Shared lunch', date: 'Yesterday' }
      ];
    }
  });
  const [coupons, setCoupons] = useState([
    { code: 'CASHBACK10', desc: 'Get 10% cashback on utility bill payments.', active: true },
    { code: 'FREEPASS', desc: 'No service fees on transactions this month.', active: true }
  ]);
  const [securitySettings, setSecuritySettings] = useState(() => {
    try {
      const saved = localStorage.getItem('simplepay_security_settings');
      return saved && saved !== 'undefined' ? JSON.parse(saved) : { pinEnabled: true, biometricEnabled: false };
    } catch (e) {
      return { pinEnabled: true, biometricEnabled: false };
    }
  });
  const [appSettings, setAppSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('simplepay_app_settings');
      if (saved && saved !== 'undefined') {
        const parsed = JSON.parse(saved);
        if (parsed.currency) return parsed;
      }
      return { language: 'English', pushEnabled: true, emailAlerts: true, currency: 'INR' };
    } catch (e) {
      return { language: 'English', pushEnabled: true, emailAlerts: true, currency: 'INR' };
    }
  });
  const [showNotifications, setShowNotifications] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('simplepay_wallet_balance', walletBalance);
  }, [walletBalance]);
  useEffect(() => {
    localStorage.setItem('simplepay_linked_banks', JSON.stringify(linkedBanks));
  }, [linkedBanks]);
  useEffect(() => {
    localStorage.setItem('simplepay_notifications', JSON.stringify(notifications));
  }, [notifications]);
  useEffect(() => {
    localStorage.setItem('simplepay_favorites', JSON.stringify(favorites));
  }, [favorites]);
  useEffect(() => {
    localStorage.setItem('simplepay_contacts', JSON.stringify(contacts));
  }, [contacts]);
  useEffect(() => {
    localStorage.setItem('simplepay_pending_requests', JSON.stringify(pendingRequests));
  }, [pendingRequests]);
  useEffect(() => {
    localStorage.setItem('simplepay_security_settings', JSON.stringify(securitySettings));
  }, [securitySettings]);
  useEffect(() => {
    localStorage.setItem('simplepay_app_settings', JSON.stringify(appSettings));
  }, [appSettings]);

  // Modals
  const [showChargeModal, setShowChargeModal] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  // Process Charge 4-Digit Security OTP States
  const [showChargeOtpModal, setShowChargeOtpModal] = useState(false);
  const [chargeOtpCode, setChargeOtpCode] = useState('');
  const [enteredChargeOtp, setEnteredChargeOtp] = useState('');
  const [chargeOtpError, setChargeOtpError] = useState('');
  const [chargeResendNotice, setChargeResendNotice] = useState('');
  const [pendingChargeData, setPendingChargeData] = useState(null);

  const handleInitiateCharge = (e) => {
    e.preventDefault();
    const customerName = document.getElementById('charge_customer').value;
    const amount = parseFloat(document.getElementById('charge_amount').value);
    const currency = document.getElementById('charge_currency').value;
    const description = document.getElementById('charge_desc').value;

    if (!customerName || isNaN(amount) || amount <= 0) {
      alert("Please enter a valid customer name and amount greater than 0");
      return;
    }

    setPendingChargeData({ customerName, amount, currency, description });
    const newCode = Math.floor(1000 + Math.random() * 9000).toString();
    setChargeOtpCode(newCode);
    setEnteredChargeOtp('');
    setChargeOtpError('');
    setChargeResendNotice(`📱 SMS Security Alert: Your 4-digit OTP code to authorize charge is ${newCode}`);
    setShowChargeOtpModal(true);
  };

  const handleExecuteChargeWithOtp = async (e) => {
    e.preventDefault();
    if (enteredChargeOtp.trim() !== chargeOtpCode) {
      setChargeOtpError('❌ Incorrect OTP code. Please enter the 4-digit code shown above.');
      return;
    }

    setLoading(true);
    setChargeOtpError('');
    const { customerName, amount, currency, description } = pendingChargeData;

    try {
      const resIntent = await fetch('/api/proxy/payments/create-intent', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          customer_name: customerName,
          amount: amount,
          currency: currency,
          description: description
        })
      });

      if (!resIntent.ok) {
        const errorData = await resIntent.json();
        throw new Error(errorData.error || "Failed to initiate payment transaction");
      }

      const intentData = await resIntent.json();
      const { client_secret, transaction_id, mock } = intentData;

      if (mock) {
        await new Promise(r => setTimeout(r, 1000));

        const resConfirm = await fetch('/api/proxy/payments/confirm', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            transaction_id: transaction_id,
            status: 'SUCCESS',
            card_last4: '4242',
            brand: 'Visa'
          })
        });

        if (resConfirm.ok) {
          alert('✅ Charge authorized & processed successfully with 4-Digit OTP!');
          setShowChargeOtpModal(false);
          setShowChargeModal(false);
          refreshData();
        } else {
          throw new Error("Stripe mock confirmation failed");
        }
      } else {
        if (!stripe || !stripeCardElement) {
          throw new Error("Stripe components failed to initialize properly");
        }

        const result = await stripe.confirmCardPayment(client_secret, {
          payment_method: {
            card: stripeCardElement,
            billing_details: { name: customerName }
          }
        });

        if (result.error) {
          await fetch('/api/proxy/payments/confirm', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              transaction_id: transaction_id,
              status: 'FAILED'
            })
          });
          throw new Error(result.error.message);
        } else {
          if (result.paymentIntent.status === 'succeeded') {
            const last4 = result.paymentIntent.payment_method_details?.card?.last4 || '4242';
            const brand = result.paymentIntent.payment_method_details?.card?.brand || 'Visa';

            const resConfirm = await fetch('/api/proxy/payments/confirm', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
              },
              body: JSON.stringify({
                transaction_id: transaction_id,
                status: 'SUCCESS',
                card_last4: last4,
                brand: brand
              })
            });

            if (resConfirm.ok) {
              alert('✅ Payment authorized & processed via Stripe with 4-Digit OTP!');
              setShowChargeOtpModal(false);
              setShowChargeModal(false);
              refreshData();
            } else {
              throw new Error("Payment succeeded but server transaction log failed");
            }
          }
        }
      }
    } catch(err) {
      setChargeOtpError(`❌ Charge failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Stripe Integration States
  const [stripe, setStripe] = useState(null);
  const [stripeKey, setStripeKey] = useState('');
  const [stripeCardElement, setStripeCardElement] = useState(null);

  // Fetch publishable key & initialize Stripe client
  useEffect(() => {
    const initStripe = async () => {
      try {
        const res = await fetch('/api/proxy/stripe-key');
        if (res.ok) {
          const data = await res.json();
          if (data.publishable_key) {
            setStripeKey(data.publishable_key);
            if (window.Stripe) {
              const stripeInstance = window.Stripe(data.publishable_key);
              setStripe(stripeInstance);
            }
          }
        }
      } catch (err) {
        console.error("Failed to initialize Stripe client:", err);
      }
    };
    initStripe();
  }, []);

  // Handle Stripe Card Element mounting/unmounting dynamically
  useEffect(() => {
    if (showChargeModal && stripe) {
      const timer = setTimeout(() => {
        const el = document.getElementById('card-element');
        if (el && !stripeCardElement) {
          const elements = stripe.elements();
          const card = elements.create('card', {
            style: {
              base: {
                color: document.documentElement.classList.contains('dark') ? '#ffffff' : '#0f172a',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSmoothing: 'antialiased',
                fontSize: '14px',
                '::placeholder': {
                  color: '#94a3b8'
                }
              },
              invalid: {
                color: '#ef4444',
                iconColor: '#ef4444'
              }
            }
          });
          card.mount('#card-element');
          setStripeCardElement(card);
        }
      }, 150);
      return () => clearTimeout(timer);
    } else if (!showChargeModal && stripeCardElement) {
      try {
        stripeCardElement.destroy();
      } catch (e) {}
      setStripeCardElement(null);
    }
  }, [showChargeModal, stripe]);

  // Theme Toggler
  const toggleTheme = () => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.remove('dark');
      setDarkMode(false);
    } else {
      root.classList.add('dark');
      setDarkMode(true);
    }
  };

  // Fetch initial dashboard stats & lists
  const refreshData = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const headers = { 'Authorization': `Bearer ${token}` };
      
      // Fetch Stats
      const resStats = await fetch('/api/proxy/stats', { headers });
      if (resStats.status === 401) {
        handleLogout();
        return;
      }
      if (resStats.ok) setStats(await resStats.json());

      // Fetch Payments
      const resPayments = await fetch('/api/proxy/payments', { headers });
      if (resPayments.ok) {
        const payData = await resPayments.json();
        setPayments(payData.data || []);
      }

      // Fetch Cards
      const resCards = await fetch('/api/proxy/cards', { headers });
      if (resCards.ok) {
        const cardData = await resCards.json();
        setCards(cardData.data || []);
      }

      // Fetch Profile
      const resProf = await fetch('/api/proxy/profile', { headers });
      if (resProf.ok) {
        const profData = await resProf.json();
        setProfile(profData.data || {});
      }

      // Fetch Logs
      const resLogs = await fetch('/api/proxy/activity-logs', { headers });
      if (resLogs.ok) setLogs(await resLogs.json());

      // Fetch Health
      const resHealth = await fetch('/api/proxy/health', { headers });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) refreshData();
  }, [token]);

  // Auth Operations
  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthAlert(null);

    if (authView === 'login' && lockoutCooldown > 0) {
      setAuthAlert({ type: 'error', msg: `Locked out. Please wait ${lockoutCooldown} seconds.` });
      return;
    }

    const endpoint = authView === 'login' ? '/api/proxy/auth/login' : '/api/proxy/auth/register';
    const payload = authView === 'login' 
      ? { email: authEmail, password: authPassword }
      : { full_name: authName, email: authEmail, organization: authOrg || 'Enterprise Corp', password: authPassword };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      
      if (res.ok) {
        localStorage.setItem('simplepay_token', data.token);
        localStorage.setItem('simplepay_user', JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
        setLoginAttempts(0);
        setLockoutCooldown(0);
      } else {
        let errorMsg = data.error || 'Authentication failed';
        
        if (authView === 'login') {
          const nextAttempts = loginAttempts + 1;
          setLoginAttempts(nextAttempts);
          if (nextAttempts >= 5) {
            setLockoutCooldown(30);
            errorMsg = "Too many failed attempts. You are locked out for 30 seconds.";
          } else {
            errorMsg = `${errorMsg} (Attempt ${nextAttempts}/5)`;
          }
        }
        
        setAuthAlert({ type: 'error', msg: errorMsg });
      }
    } catch (err) {
      setAuthAlert({ type: 'error', msg: `Connection error: ${err.message}` });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('simplepay_token');
    localStorage.removeItem('simplepay_user');
    setToken('');
    setUser(null);
  };

  const addTransaction = async (txData) => {
    try {
      const res = await fetch('/api/proxy/payments', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(txData)
      });
      if (res.ok) {
        await refreshData();
      }
    } catch(e) {
      console.error("Failed to add transaction:", e);
    }
  };

  if (!token) {
    return (
      <div className="min-height-screen min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 py-8 relative overflow-hidden transition-colors duration-300">
        {/* Glow Effects */}
        <div className="absolute top-[-30%] left-[-20%] w-[60%] h-[60%] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-[-30%] right-[-20%] w-[60%] h-[60%] rounded-full bg-indigo-600/10 blur-[120px]" />

        <div className="w-full max-w-md bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl border border-white/40 dark:border-white/5 rounded-[32px] p-8 shadow-xl relative z-10">
          <div className="flex justify-center gap-3 items-center mb-8">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">SimplePay</span>
          </div>

          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight text-center mb-2">
            {authView === 'login' ? 'Welcome Back' : 'Create Merchant Account'}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 text-center mb-6">
            {authView === 'login' ? 'Sign in to access your premium dashboard' : 'Join SimplePay and start accepting payments today'}
          </p>

          {authAlert && (
            <div className={`p-4 rounded-2xl text-xs font-semibold mb-6 border text-center ${
              authAlert.type === 'error' 
                ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' 
                : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
            }`}>
              {authAlert.msg}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            {authView === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-slate-100/50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 dark:text-white"
                    placeholder="John Doe"
                    value={authName}
                    onChange={e => setAuthName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Organization</label>
                  <input
                    type="text"
                    className="w-full bg-slate-100/50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 dark:text-white"
                    placeholder="Acme Inc"
                    value={authOrg}
                    onChange={e => setAuthOrg(e.target.value)}
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
              <input
                type="email"
                className="w-full bg-slate-100/50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 dark:text-white"
                placeholder="admin@antipay.io"
                value={authEmail}
                onChange={e => setAuthEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Password</label>
                {authView === 'login' && (
                  <button
                    type="button"
                    onClick={() => alert("Please contact administrator at support@simplepay.io to reset your password.")}
                    className="text-xs font-bold text-indigo-500 dark:text-indigo-400 hover:underline hover:scale-[1.01] active:scale-[0.99] transition-all"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type={showAuthPassword ? 'text' : 'password'}
                  className="w-full bg-slate-100/50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800 rounded-2xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-indigo-500 dark:text-white"
                  placeholder="••••••••"
                  value={authPassword}
                  onChange={e => setAuthPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowAuthPassword(!showAuthPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  {showAuthPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={authView === 'login' && lockoutCooldown > 0}
              className={`w-full py-3 bg-gradient-to-tr from-indigo-600 to-pink-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-glow-primary hover:scale-[1.01] active:scale-[0.99] transition-all text-sm mt-6 ${
                authView === 'login' && lockoutCooldown > 0 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {authView === 'login' 
                ? (lockoutCooldown > 0 ? `Locked Out (${lockoutCooldown}s)` : 'Sign In') 
                : 'Create Account'}
            </button>
          </form>

          <div className="text-center mt-6 text-sm text-slate-500 dark:text-slate-400">
            {authView === 'login' ? (
              <>Don't have an account? <button onClick={() => setAuthView('register')} className="text-blue-500 font-semibold hover:underline">Register</button></>
            ) : (
              <>Already have an account? <button onClick={() => setAuthView('login')} className="text-blue-500 font-semibold hover:underline">Sign In</button></>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F6F3] text-[#1A1A1A] font-sans transition-colors duration-300 relative overflow-x-hidden">
      {/* Top Application Header */}
      <header className="bg-[#F7F6F3] border-b border-[#E5E7EB] py-2.5 px-4 sm:px-6 flex items-center justify-between gap-3 sticky top-0 z-[60]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-xl bg-[#1A1A1A] text-white flex items-center justify-center font-bold text-sm shadow-sm">
            S
          </div>
          <div>
            <span className="text-sm font-bold text-[#1A1A1A] tracking-tight">SimplePay</span>
            <span className="text-[10px] text-[#6B7280] font-medium ml-2 hidden sm:inline">Minimal Premium Wallet</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-white border border-[#E5E7EB] text-[#6B7280] hover:text-[#1A1A1A] transition-all shadow-sm"
            title="Toggle Light/Dark Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-[#1A1A1A]" />}
          </button>
          <button
            onClick={() => setShowChargeModal(true)}
            className="px-3.5 py-1.5 bg-[#1A1A1A] hover:bg-neutral-800 text-white font-semibold text-xs rounded-full shadow-sm flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-3.5 h-3.5" /> Process Charge
          </button>
        </div>
      </header>

      {/* Main Container depending on deviceMode */}
      {deviceMode === 'both' ? (
        /* Dual Side-by-Side Device Frames (matches reference image screenshot directly) */
        <div className="max-w-[1300px] mx-auto p-4 sm:p-8 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 min-h-[calc(100vh-60px)]">
          {/* Left Device: iPhone Frame */}
          <div className="w-full max-w-[400px] bg-neutral-900 p-3.5 rounded-[52px] shadow-2xl border-[4px] border-neutral-700 relative">
            <div className="bg-[#F7F6F3] rounded-[42px] overflow-hidden text-[#1A1A1A] relative min-h-[780px] flex flex-col justify-between shadow-inner">
              {/* iPhone Status Bar & Notch */}
              <div className="bg-[#F7F6F3] pt-3 px-6 pb-2 flex justify-between items-center text-xs font-semibold text-[#1A1A1A]">
                <span>9:41</span>
                {/* Dynamic Island Notch */}
                <div className="w-24 h-5 bg-black rounded-full mx-auto shadow-sm" />
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.2.2-.2.51 0 .71.2.2.51.2.71 0l1.83-1.83C8.43 19.38 10.15 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9z"/></svg>
                  <div className="w-5 h-2.5 border border-black rounded-sm p-0.5 flex items-center"><div className="w-full h-full bg-black rounded-xs" /></div>
                </div>
              </div>

              {/* iPhone Screen Header */}
              <div className="px-5 pt-2 pb-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xl font-extrabold text-[#1A1A1A] tracking-tight">SimplePay</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setShowNotifications(!showNotifications)} className="w-8 h-8 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-[#1A1A1A] shadow-sm relative">
                      <Bell className="w-4 h-4 text-[#1A1A1A]" />
                      {notifications.some(n => !n.read) && <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#E87A71] rounded-full" />}
                    </button>
                    <div className="w-8 h-8 rounded-full bg-slate-300 border border-[#E5E7EB] overflow-hidden flex items-center justify-center font-bold text-xs text-[#1A1A1A]">
                      {profile?.full_name ? profile.full_name.split(' ').map(n=>n[0]).join('') : 'PS'}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-[#6B7280] font-medium">Welcome back, <strong className="text-[#1A1A1A] font-semibold">{profile?.full_name || 'Prateek Singh'}</strong></div>
              </div>

              {/* Screen Body */}
              <div className="px-4 pb-20 space-y-4 overflow-y-auto max-h-[660px]">
                {currentTab === 'dashboard' && (
                  <DashboardView
                    stats={stats}
                    payments={payments}
                    profile={profile}
                    setCurrentTab={setCurrentTab}
                    setSelectedReceipt={setSelectedReceipt}
                    triggerSeed={async () => {
                      setLoading(true);
                      await fetch('/api/proxy/seed', { method: 'POST', headers: { 'Authorization': `Bearer ${token}` } });
                      await refreshData();
                    }}
                    walletBalance={walletBalance}
                    setWalletBalance={setWalletBalance}
                    linkedBanks={linkedBanks}
                    addTransaction={addTransaction}
                    setNotifications={setNotifications}
                    coupons={coupons}
                  />
                )}
                {currentTab === 'send' && <SendMoneyView token={token} profile={profile} onSuccess={() => { setCurrentTab('dashboard'); refreshData(); }} favorites={favorites} setFavorites={setFavorites} contacts={contacts} setContacts={setContacts} pendingRequests={pendingRequests} setPendingRequests={setPendingRequests} walletBalance={walletBalance} setWalletBalance={setWalletBalance} addTransaction={addTransaction} setNotifications={setNotifications} appSettings={appSettings} />}
                {currentTab === 'bills' && <BillsView walletBalance={walletBalance} setWalletBalance={setWalletBalance} addTransaction={addTransaction} setNotifications={setNotifications} />}
                {currentTab === 'history' && <HistoryView token={token} payments={payments} setSelectedReceipt={setSelectedReceipt} refreshData={refreshData} />}
                {currentTab === 'cards' && <CardsView token={token} cards={cards} profile={profile} refreshData={refreshData} linkedBanks={linkedBanks} setLinkedBanks={setLinkedBanks} setNotifications={setNotifications} />}
                {currentTab === 'qr' && <QrView profile={profile} onScanSuccess={(payload) => { setCurrentTab('dashboard'); setShowChargeModal(true); }} />}
                {currentTab === 'profile' && <ProfileView token={token} profile={profile} refreshData={refreshData} securitySettings={securitySettings} setSecuritySettings={setSecuritySettings} appSettings={appSettings} setAppSettings={setAppSettings} darkMode={darkMode} toggleTheme={toggleTheme} />}
              </div>

              {/* iPhone Bottom Navigation Bar */}
              <PhoneBottomBar currentTab={currentTab} setCurrentTab={setCurrentTab} setShowChargeModal={setShowChargeModal} />
            </div>
          </div>

          {/* Right Device: Android Frame */}
          <div className="w-full max-w-[400px] bg-neutral-900 p-3.5 rounded-[44px] shadow-2xl border-[4px] border-neutral-700 relative">
            <div className="bg-[#F7F6F3] rounded-[36px] overflow-hidden text-[#1A1A1A] relative min-h-[780px] flex flex-col justify-between shadow-inner">
              {/* Android Status Bar with Hole Punch Camera */}
              <div className="bg-[#F7F6F3] pt-3 px-5 pb-2 flex justify-between items-center text-xs font-semibold text-[#1A1A1A]">
                <span>9:30</span>
                {/* Punch Hole Camera */}
                <div className="w-3.5 h-3.5 bg-black rounded-full border border-neutral-800 shadow-inner" />
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.2.2-.2.51 0 .71.2.2.51.2.71 0l1.83-1.83C8.43 19.38 10.15 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9z"/></svg>
                  <div className="w-4 h-2 bg-black rounded-xs" />
                </div>
              </div>

              {/* Android Screen Header */}
              <div className="px-5 pt-2 pb-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    <button onClick={() => setCurrentTab('dashboard')} className="text-[#1A1A1A] hover:opacity-80">
                      <Menu className="w-5 h-5" />
                    </button>
                    <span className="text-xl font-extrabold text-[#1A1A1A] tracking-tight">SimplePay</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setShowNotifications(!showNotifications)} className="w-8 h-8 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-[#1A1A1A] shadow-sm relative">
                      <Bell className="w-4 h-4 text-[#1A1A1A]" />
                      {notifications.some(n => !n.read) && <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#E87A71] rounded-full" />}
                    </button>
                    <div className="w-8 h-8 rounded-full bg-slate-300 border border-[#E5E7EB] overflow-hidden flex items-center justify-center font-bold text-xs text-[#1A1A1A]">
                      {profile?.full_name ? profile.full_name.split(' ').map(n=>n[0]).join('') : 'PS'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Screen Body */}
              <div className="px-4 pb-20 space-y-4 overflow-y-auto max-h-[660px]">
                {currentTab === 'dashboard' && (
                  <DashboardView
                    stats={stats}
                    payments={payments}
                    profile={profile}
                    setCurrentTab={setCurrentTab}
                    setSelectedReceipt={setSelectedReceipt}
                    triggerSeed={async () => {
                      setLoading(true);
                      await fetch('/api/proxy/seed', { method: 'POST', headers: { 'Authorization': `Bearer ${token}` } });
                      await refreshData();
                    }}
                    walletBalance={walletBalance}
                    setWalletBalance={setWalletBalance}
                    linkedBanks={linkedBanks}
                    addTransaction={addTransaction}
                    setNotifications={setNotifications}
                    coupons={coupons}
                    showSummaryGauge={true}
                  />
                )}
                {currentTab === 'send' && <SendMoneyView token={token} profile={profile} onSuccess={() => { setCurrentTab('dashboard'); refreshData(); }} favorites={favorites} setFavorites={setFavorites} contacts={contacts} setContacts={setContacts} pendingRequests={pendingRequests} setPendingRequests={setPendingRequests} walletBalance={walletBalance} setWalletBalance={setWalletBalance} addTransaction={addTransaction} setNotifications={setNotifications} appSettings={appSettings} />}
                {currentTab === 'bills' && <BillsView walletBalance={walletBalance} setWalletBalance={setWalletBalance} addTransaction={addTransaction} setNotifications={setNotifications} />}
                {currentTab === 'history' && <HistoryView token={token} payments={payments} setSelectedReceipt={setSelectedReceipt} refreshData={refreshData} />}
                {currentTab === 'cards' && <CardsView token={token} cards={cards} profile={profile} refreshData={refreshData} linkedBanks={linkedBanks} setLinkedBanks={setLinkedBanks} setNotifications={setNotifications} />}
                {currentTab === 'qr' && <QrView profile={profile} onScanSuccess={(payload) => { setCurrentTab('dashboard'); setShowChargeModal(true); }} />}
                {currentTab === 'profile' && <ProfileView token={token} profile={profile} refreshData={refreshData} securitySettings={securitySettings} setSecuritySettings={setSecuritySettings} appSettings={appSettings} setAppSettings={setAppSettings} darkMode={darkMode} toggleTheme={toggleTheme} />}
              </div>

              {/* Android Bottom Navigation Bar */}
              <PhoneBottomBar currentTab={currentTab} setCurrentTab={setCurrentTab} setShowChargeModal={setShowChargeModal} />
            </div>
          </div>
        </div>
      ) : deviceMode === 'ios' ? (
        /* Single iPhone Frame View */
        <div className="max-w-[1250px] mx-auto p-4 sm:p-8 flex justify-center items-center min-h-[calc(100vh-60px)]">
          <div className="w-full max-w-[420px] bg-neutral-900 p-4 rounded-[56px] shadow-2xl border-[4px] border-neutral-700 relative">
            <div className="bg-[#F7F6F3] rounded-[44px] overflow-hidden text-[#1A1A1A] relative min-h-[820px] flex flex-col justify-between shadow-inner">
              {/* iPhone Status Bar & Notch */}
              <div className="bg-[#F7F6F3] pt-3.5 px-6 pb-2 flex justify-between items-center text-xs font-semibold text-[#1A1A1A]">
                <span>9:41</span>
                <div className="w-24 h-5 bg-black rounded-full mx-auto shadow-sm" />
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.2.2-.2.51 0 .71.2.2.51.2.71 0l1.83-1.83C8.43 19.38 10.15 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9z"/></svg>
                  <div className="w-5 h-2.5 border border-black rounded-sm p-0.5 flex items-center"><div className="w-full h-full bg-black rounded-xs" /></div>
                </div>
              </div>

              {/* iPhone Header */}
              <div className="px-5 pt-2 pb-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xl font-extrabold text-[#1A1A1A] tracking-tight">SimplePay</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setShowNotifications(!showNotifications)} className="w-8.5 h-8.5 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-[#1A1A1A] shadow-sm relative">
                      <Bell className="w-4 h-4 text-[#1A1A1A]" />
                      {notifications.some(n => !n.read) && <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#E87A71] rounded-full" />}
                    </button>
                    <div className="w-8.5 h-8.5 rounded-full bg-slate-300 border border-[#E5E7EB] overflow-hidden flex items-center justify-center font-bold text-xs text-[#1A1A1A]">
                      {profile?.full_name ? profile.full_name.split(' ').map(n=>n[0]).join('') : 'PS'}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-[#6B7280] font-medium">Welcome back, <strong className="text-[#1A1A1A] font-semibold">{profile?.full_name || 'Prateek Singh'}</strong></div>
              </div>

              {/* Screen Body */}
              <div className="px-4 pb-20 space-y-4 overflow-y-auto max-h-[700px]">
                {currentTab === 'dashboard' && (
                  <DashboardView
                    stats={stats}
                    payments={payments}
                    profile={profile}
                    setCurrentTab={setCurrentTab}
                    setSelectedReceipt={setSelectedReceipt}
                    triggerSeed={async () => {
                      setLoading(true);
                      await fetch('/api/proxy/seed', { method: 'POST', headers: { 'Authorization': `Bearer ${token}` } });
                      await refreshData();
                    }}
                    walletBalance={walletBalance}
                    setWalletBalance={setWalletBalance}
                    linkedBanks={linkedBanks}
                    addTransaction={addTransaction}
                    setNotifications={setNotifications}
                    coupons={coupons}
                  />
                )}
                {currentTab === 'send' && <SendMoneyView token={token} profile={profile} onSuccess={() => { setCurrentTab('dashboard'); refreshData(); }} favorites={favorites} setFavorites={setFavorites} contacts={contacts} setContacts={setContacts} pendingRequests={pendingRequests} setPendingRequests={setPendingRequests} walletBalance={walletBalance} setWalletBalance={setWalletBalance} addTransaction={addTransaction} setNotifications={setNotifications} appSettings={appSettings} />}
                {currentTab === 'bills' && <BillsView walletBalance={walletBalance} setWalletBalance={setWalletBalance} addTransaction={addTransaction} setNotifications={setNotifications} />}
                {currentTab === 'history' && <HistoryView token={token} payments={payments} setSelectedReceipt={setSelectedReceipt} refreshData={refreshData} />}
                {currentTab === 'cards' && <CardsView token={token} cards={cards} profile={profile} refreshData={refreshData} linkedBanks={linkedBanks} setLinkedBanks={setLinkedBanks} setNotifications={setNotifications} />}
                {currentTab === 'qr' && <QrView profile={profile} onScanSuccess={(payload) => { setCurrentTab('dashboard'); setShowChargeModal(true); }} />}
                {currentTab === 'profile' && <ProfileView token={token} profile={profile} refreshData={refreshData} securitySettings={securitySettings} setSecuritySettings={setSecuritySettings} appSettings={appSettings} setAppSettings={setAppSettings} darkMode={darkMode} toggleTheme={toggleTheme} />}
              </div>

              {/* iPhone Bottom Bar */}
              <PhoneBottomBar currentTab={currentTab} setCurrentTab={setCurrentTab} setShowChargeModal={setShowChargeModal} />
            </div>
          </div>
        </div>
      ) : deviceMode === 'android' ? (
        /* Single Android Frame View */
        <div className="max-w-[1250px] mx-auto p-4 sm:p-8 flex justify-center items-center min-h-[calc(100vh-60px)]">
          <div className="w-full max-w-[420px] bg-neutral-900 p-4 rounded-[48px] shadow-2xl border-[4px] border-neutral-700 relative">
            <div className="bg-[#F7F6F3] rounded-[40px] overflow-hidden text-[#1A1A1A] relative min-h-[820px] flex flex-col justify-between shadow-inner">
              {/* Android Status Bar */}
              <div className="bg-[#F7F6F3] pt-3.5 px-6 pb-2 flex justify-between items-center text-xs font-semibold text-[#1A1A1A]">
                <span>9:30</span>
                <div className="w-3.5 h-3.5 bg-black rounded-full border border-neutral-800 shadow-inner" />
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.2.2-.2.51 0 .71.2.2.51.2.71 0l1.83-1.83C8.43 19.38 10.15 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9z"/></svg>
                  <div className="w-4 h-2 bg-black rounded-xs" />
                </div>
              </div>

              {/* Android Header */}
              <div className="px-5 pt-2 pb-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    <button onClick={() => setCurrentTab('dashboard')} className="text-[#1A1A1A] hover:opacity-80">
                      <Menu className="w-5 h-5" />
                    </button>
                    <span className="text-xl font-extrabold text-[#1A1A1A] tracking-tight">SimplePay</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setShowNotifications(!showNotifications)} className="w-8.5 h-8.5 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-[#1A1A1A] shadow-sm relative">
                      <Bell className="w-4 h-4 text-[#1A1A1A]" />
                      {notifications.some(n => !n.read) && <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#E87A71] rounded-full" />}
                    </button>
                    <div className="w-8.5 h-8.5 rounded-full bg-slate-300 border border-[#E5E7EB] overflow-hidden flex items-center justify-center font-bold text-xs text-[#1A1A1A]">
                      {profile?.full_name ? profile.full_name.split(' ').map(n=>n[0]).join('') : 'PS'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Screen Body */}
              <div className="px-4 pb-20 space-y-4 overflow-y-auto max-h-[700px]">
                {currentTab === 'dashboard' && (
                  <DashboardView
                    stats={stats}
                    payments={payments}
                    profile={profile}
                    setCurrentTab={setCurrentTab}
                    setSelectedReceipt={setSelectedReceipt}
                    triggerSeed={async () => {
                      setLoading(true);
                      await fetch('/api/proxy/seed', { method: 'POST', headers: { 'Authorization': `Bearer ${token}` } });
                      await refreshData();
                    }}
                    walletBalance={walletBalance}
                    setWalletBalance={setWalletBalance}
                    linkedBanks={linkedBanks}
                    addTransaction={addTransaction}
                    setNotifications={setNotifications}
                    coupons={coupons}
                    showSummaryGauge={true}
                  />
                )}
                {currentTab === 'send' && <SendMoneyView token={token} profile={profile} onSuccess={() => { setCurrentTab('dashboard'); refreshData(); }} favorites={favorites} setFavorites={setFavorites} contacts={contacts} setContacts={setContacts} pendingRequests={pendingRequests} setPendingRequests={setPendingRequests} walletBalance={walletBalance} setWalletBalance={setWalletBalance} addTransaction={addTransaction} setNotifications={setNotifications} appSettings={appSettings} />}
                {currentTab === 'bills' && <BillsView walletBalance={walletBalance} setWalletBalance={setWalletBalance} addTransaction={addTransaction} setNotifications={setNotifications} />}
                {currentTab === 'history' && <HistoryView token={token} payments={payments} setSelectedReceipt={setSelectedReceipt} refreshData={refreshData} />}
                {currentTab === 'cards' && <CardsView token={token} cards={cards} profile={profile} refreshData={refreshData} linkedBanks={linkedBanks} setLinkedBanks={setLinkedBanks} setNotifications={setNotifications} />}
                {currentTab === 'qr' && <QrView profile={profile} onScanSuccess={(payload) => { setCurrentTab('dashboard'); setShowChargeModal(true); }} />}
                {currentTab === 'profile' && <ProfileView token={token} profile={profile} refreshData={refreshData} securitySettings={securitySettings} setSecuritySettings={setSecuritySettings} appSettings={appSettings} setAppSettings={setAppSettings} darkMode={darkMode} toggleTheme={toggleTheme} />}
              </div>

              {/* Android Bottom Bar */}
              <PhoneBottomBar currentTab={currentTab} setCurrentTab={setCurrentTab} setShowChargeModal={setShowChargeModal} />
            </div>
          </div>
        </div>
      ) : (
        /* Full Responsive Web Layout */
        <div className="min-h-[calc(100vh-60px)] sm:pl-64 flex flex-col justify-between">
          {/* Desktop Sidebar Navigation */}
          <aside className="fixed left-0 top-[53px] bottom-0 w-64 bg-white border-r border-[#E5E7EB] p-6 hidden sm:flex flex-col justify-between z-40">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-9 h-9 rounded-xl bg-[#1A1A1A] text-white flex items-center justify-center font-bold text-sm shadow-sm">
                  S
                </div>
                <span className="text-lg font-extrabold text-[#1A1A1A] tracking-tight">SimplePay</span>
              </div>

              <nav className="space-y-1.5">
                {[
                  { id: 'dashboard', label: 'Dashboard', icon: Home },
                  { id: 'send', label: 'Send Money', icon: Send },
                  { id: 'bills', label: 'Pay Bills & Recharge', icon: FileText },
                  { id: 'history', label: 'History', icon: History },
                  { id: 'cards', label: 'Cards Wallet', icon: CreditCardIcon },
                  { id: 'qr', label: 'QR Payments', icon: QrCode },
                  { id: 'profile', label: 'Profile', icon: User }
                ].map(item => {
                  const Icon = item.icon;
                  const isActive = currentTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentTab(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                        isActive 
                          ? 'bg-[#1A1A1A] text-white shadow-sm' 
                          : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#1A1A1A]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#E5E7EB]">
              <div className="flex justify-between items-center">
                <button
                  onClick={toggleTheme}
                  className="p-2.5 rounded-xl bg-white border border-[#E5E7EB] text-[#6B7280] hover:text-[#1A1A1A] shadow-sm transition-all"
                >
                  {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-[#1A1A1A]" />}
                </button>
                <button
                  onClick={handleLogout}
                  className="text-xs font-bold text-[#E87A71] hover:underline"
                >
                  Log Out
                </button>
              </div>
            </div>
          </aside>

          {/* Main Workspace Body */}
          <main className="p-4 sm:p-6 lg:p-8 max-w-[1250px] mx-auto w-full pb-28 sm:pb-8">
            {/* Header toolbar */}
            <header className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-[#1A1A1A] tracking-tight flex items-center gap-2">
                  SimplePay Wallet
                  {loading && <RefreshCw className="w-4 h-4 text-[#6B7280] animate-spin" />}
                </h1>
                <p className="text-xs md:text-sm text-[#6B7280] font-medium mt-0.5">
                  Welcome back, <strong className="text-[#1A1A1A] font-semibold">{profile.full_name || user?.full_name || 'Prateek Singh'}</strong>
                </p>
              </div>

              <div className="flex items-center gap-2 md:gap-3">
                <button
                  onClick={refreshData}
                  className="p-2.5 rounded-xl bg-white border border-[#E5E7EB] hover:bg-gray-50 transition-all text-[#6B7280] shadow-sm"
                  title="Refresh Dashboard"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>

                {/* Notification Bell */}
                <div className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2.5 rounded-xl bg-white border border-[#E5E7EB] hover:bg-gray-50 transition-all text-[#6B7280] shadow-sm relative"
                    title="Notifications"
                  >
                    <Bell className="w-4 h-4 text-[#1A1A1A]" />
                    {notifications.some(n => !n.read) && (
                      <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E87A71] rounded-full" />
                    )}
                  </button>

                  <AnimatePresence>
                    {showNotifications && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-72 bg-white border border-[#E5E7EB] rounded-2xl shadow-xl z-[110] p-4 space-y-3 max-h-96 overflow-y-auto"
                      >
                        <div className="flex justify-between items-center border-b border-[#E5E7EB] pb-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">Notifications</span>
                          <button
                            onClick={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}
                            className="text-[10px] font-bold text-[#1A1A1A] hover:underline"
                          >
                            Mark all read
                          </button>
                        </div>
                        {notifications.length === 0 ? (
                          <p className="text-xs text-[#6B7280] text-center py-4">No new notifications</p>
                        ) : (
                          <div className="space-y-2.5">
                            {notifications.map(n => (
                              <div key={n.id} className={`p-2.5 rounded-xl text-xs transition-colors ${n.read ? 'opacity-65' : 'bg-[#F7F6F3] font-medium border-l-2 border-[#1A1A1A]'}`}>
                                <div className="flex justify-between items-start gap-1">
                                  <span className="text-[#1A1A1A] font-semibold">{n.title}</span>
                                  <span className="text-[8px] text-[#6B7280] font-normal">{n.time}</span>
                                </div>
                                <p className="text-[10px] text-[#6B7280] mt-0.5">{n.msg}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </header>

            {/* Tab views layout with animation */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
              >
                {currentTab === 'dashboard' && (
                  <DashboardView
                    stats={stats}
                    payments={payments}
                    profile={profile}
                    setCurrentTab={setCurrentTab}
                    setSelectedReceipt={setSelectedReceipt}
                    triggerSeed={async () => {
                      setLoading(true);
                      await fetch('/api/proxy/seed', {
                        method: 'POST',
                        headers: { 'Authorization': `Bearer ${token}` }
                      });
                      await refreshData();
                    }}
                    walletBalance={walletBalance}
                    setWalletBalance={setWalletBalance}
                    linkedBanks={linkedBanks}
                    addTransaction={addTransaction}
                    setNotifications={setNotifications}
                    coupons={coupons}
                    showSummaryGauge={true}
                  />
                )}
                
                {currentTab === 'send' && (
                  <SendMoneyView
                    token={token}
                    profile={profile}
                    onSuccess={() => {
                      setCurrentTab('dashboard');
                      refreshData();
                    }}
                    favorites={favorites}
                    setFavorites={setFavorites}
                    contacts={contacts}
                    setContacts={setContacts}
                    pendingRequests={pendingRequests}
                    setPendingRequests={setPendingRequests}
                    walletBalance={walletBalance}
                    setWalletBalance={setWalletBalance}
                    addTransaction={addTransaction}
                    setNotifications={setNotifications}
                    appSettings={appSettings}
                  />
                )}

                {currentTab === 'bills' && (
                  <BillsView
                    walletBalance={walletBalance}
                    setWalletBalance={setWalletBalance}
                    addTransaction={addTransaction}
                    setNotifications={setNotifications}
                  />
                )}

                {currentTab === 'history' && (
                  <HistoryView
                    token={token}
                    payments={payments}
                    setSelectedReceipt={setSelectedReceipt}
                    refreshData={refreshData}
                  />
                )}

                {currentTab === 'cards' && (
                  <CardsView
                    token={token}
                    cards={cards}
                    profile={profile}
                    refreshData={refreshData}
                    linkedBanks={linkedBanks}
                    setLinkedBanks={setLinkedBanks}
                    setNotifications={setNotifications}
                  />
                )}

                {currentTab === 'qr' && (
                  <QrView
                    profile={profile}
                    onScanSuccess={(payload) => {
                      setCurrentTab('dashboard');
                      setShowChargeModal(true);
                      setTimeout(() => {
                        document.getElementById('charge_customer').value = payload.merchant_name || '';
                        document.getElementById('charge_amount').value = payload.amount || '0';
                        document.getElementById('charge_desc').value = `[QR Scan] ${payload.description || ''}`;
                      }, 100);
                    }}
                  />
                )}

                {currentTab === 'profile' && (
                  <ProfileView
                    token={token}
                    profile={profile}
                    refreshData={refreshData}
                    securitySettings={securitySettings}
                    setSecuritySettings={setSecuritySettings}
                    appSettings={appSettings}
                    setAppSettings={setAppSettings}
                    darkMode={darkMode}
                    toggleTheme={toggleTheme}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Bottom Navigation - Mobile Responsive View */}
          <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E5E7EB] flex justify-around items-center py-2.5 sm:hidden z-50 rounded-t-2xl shadow-lg">
            {[
              { id: 'dashboard', label: 'Home', icon: Home },
              { id: 'history', label: 'History', icon: History },
              { id: 'send', label: 'Action', icon: Plus, isFab: true },
              { id: 'cards', label: 'Cards', icon: CreditCardIcon },
              { id: 'profile', label: 'Profile', icon: User }
            ].map(item => {
              if (item.isFab) {
                return (
                  <button
                    key={item.id}
                    onClick={() => setShowChargeModal(true)}
                    className="flex flex-col items-center relative -top-4 shrink-0"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#1A1A1A] hover:bg-neutral-800 text-white flex items-center justify-center shadow-md border-4 border-[#F7F6F3] active:scale-95 transition-all">
                      <Plus className="w-6 h-6" />
                    </div>
                  </button>
                );
              }
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`flex flex-col items-center gap-0.5 text-[10px] font-medium transition-colors ${
                    isActive ? 'text-[#1A1A1A]' : 'text-[#9CA3AF]'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-[#1A1A1A]' : 'text-[#9CA3AF]'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Modal: Process Payment */}
      <AnimatePresence>
        {showChargeModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4 py-8 z-[100]">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md bg-white rounded-[20px] overflow-hidden border border-[#E5E7EB] shadow-2xl"
            >
              <div className="p-6 border-b border-[#E5E7EB] flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-base text-[#1A1A1A]">Process Instant Charge</h3>
                </div>
                <button onClick={() => setShowChargeModal(false)} className="text-[#9CA3AF] hover:text-[#1A1A1A] font-semibold text-lg">&times;</button>
              </div>

              <form onSubmit={handleInitiateCharge}>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-2">Customer / Business Name</label>
                    <input id="charge_customer" type="text" className="w-full bg-[#F7F6F3] border border-[#E5E7EB] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A1A1A] text-[#1A1A1A]" placeholder="e.g. Acme Corp" required />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-2">Amount</label>
                      <input id="charge_amount" type="number" step="0.01" className="w-full bg-[#F7F6F3] border border-[#E5E7EB] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A1A1A] text-[#1A1A1A]" defaultValue="0.00" required />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-2">Currency</label>
                      <select id="charge_currency" defaultValue={appSettings?.currency || 'INR'} key={appSettings?.currency || 'INR'} className="w-full bg-[#F7F6F3] border border-[#E5E7EB] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A1A1A] text-[#1A1A1A]">
                        <option value="INR">INR (₹)</option>
                        <option value="USD">USD ($)</option>
                        <option value="EUR">EUR (€)</option>
                        <option value="GBP">GBP (£)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-2">Description / Invoice Ref</label>
                    <input id="charge_desc" type="text" className="w-full bg-[#F7F6F3] border border-[#E5E7EB] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A1A1A] text-[#1A1A1A]" placeholder="e.g. SaaS Subscription" />
                  </div>
                </div>

                <div className="p-6 bg-[#F7F6F3] border-t border-[#E5E7EB] flex justify-end gap-3">
                  <button type="button" onClick={() => setShowChargeModal(false)} className="px-4 py-2 text-xs font-semibold text-[#6B7280] hover:text-[#1A1A1A]">Cancel</button>
                  <button type="submit" className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-neutral-800 text-white text-xs font-semibold rounded-full shadow-sm">Authorize Charge</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4-Digit Security OTP Modal for Charge Authorization */}
      <AnimatePresence>
        {showChargeOtpModal && pendingChargeData && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-[110]">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-white rounded-[20px] overflow-hidden border border-[#E5E7EB] shadow-2xl p-6 space-y-6 relative"
            >
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-[#1A1A1A] rounded-full flex items-center justify-center mx-auto text-white shadow-sm">
                  <Shield className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#1A1A1A]">Authorize Charge OTP</h3>
                <p className="text-xs text-[#6B7280]">
                  Enter the 4-digit security code to confirm transaction authorization.
                </p>
              </div>

              <div className="p-3 bg-[#F7F6F3] border border-[#E5E7EB] rounded-xl flex items-center gap-3">
                <Bell className="w-4 h-4 text-[#1A1A1A] shrink-0" />
                <div className="text-xs font-medium text-[#1A1A1A]">
                  {chargeResendNotice}
                </div>
              </div>

              <form onSubmit={handleExecuteChargeWithOtp} className="space-y-4">
                <div>
                  <input
                    type="text"
                    maxLength={4}
                    autoFocus
                    className="w-full bg-[#F7F6F3] border border-[#E5E7EB] rounded-xl px-4 py-3 text-center text-2xl font-bold tracking-[0.6em] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                    placeholder="••••"
                    value={enteredChargeOtp}
                    onChange={e => setEnteredChargeOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    required
                  />
                </div>

                {chargeOtpError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-[#E87A71] rounded-xl text-xs text-center font-medium">
                    {chargeOtpError}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowChargeOtpModal(false);
                      setEnteredChargeOtp('');
                      setChargeOtpError('');
                    }}
                    className="py-2.5 bg-[#F7F6F3] text-[#1A1A1A] font-semibold text-xs rounded-full border border-[#E5E7EB]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading || enteredChargeOtp.length !== 4}
                    className="py-2.5 bg-[#1A1A1A] hover:bg-neutral-800 disabled:opacity-50 text-white font-semibold text-xs rounded-full shadow-sm"
                  >
                    {loading ? <RefreshCw className="w-4 h-4 animate-spin mx-auto" /> : 'Authorize & Charge'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal: Receipt View */}
      <AnimatePresence>
        {selectedReceipt && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4 py-8 z-[100]">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm bg-white rounded-[20px] overflow-hidden border border-[#E5E7EB] shadow-2xl p-6 space-y-4"
            >
              <div className="text-center space-y-1">
                <div className="text-xs text-[#6B7280] font-medium uppercase tracking-wider">Transaction Receipt</div>
                <div className="text-2xl font-bold text-[#1A1A1A]">{formatCurrency(selectedReceipt.amount, selectedReceipt.currency)}</div>
                <div className="text-xs text-[#6B7280] font-medium">{selectedReceipt.customer_name}</div>
              </div>

              <div className="space-y-2 pt-3 border-t border-[#E5E7EB]">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#6B7280]">Transaction ID</span>
                  <span className="font-mono font-medium text-[#1A1A1A]">{selectedReceipt.transaction_id}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#6B7280]">Status</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    selectedReceipt.status === 'SUCCESS' ? 'bg-[#2DB99D]/10 text-[#2DB99D]' : 'bg-[#E87A71]/10 text-[#E87A71]'
                  }`}>{selectedReceipt.status}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] flex justify-center">
                <button
                  onClick={() => setSelectedReceipt(null)}
                  className="w-full py-2.5 bg-[#1A1A1A] hover:bg-neutral-800 text-white font-semibold rounded-full text-xs shadow-sm"
                >
                  Close Receipt
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Phone Bottom Navigation Bar Component
function PhoneBottomBar({ currentTab, setCurrentTab, setShowChargeModal }) {
  return (
    <div className="bg-white border-t border-[#E5E7EB] py-2.5 px-6 flex justify-between items-center rounded-t-2xl shadow-md absolute bottom-0 left-0 right-0 z-40">
      <button onClick={() => setCurrentTab('dashboard')} className={`flex flex-col items-center gap-0.5 text-[10px] font-medium ${currentTab === 'dashboard' ? 'text-[#1A1A1A]' : 'text-[#9CA3AF]'}`}>
        <Home className={`w-5 h-5 ${currentTab === 'dashboard' ? 'text-[#1A1A1A]' : 'text-[#9CA3AF]'}`} />
        <span>Home</span>
      </button>

      <button onClick={() => setCurrentTab('history')} className={`flex flex-col items-center gap-0.5 text-[10px] font-medium ${currentTab === 'history' ? 'text-[#1A1A1A]' : 'text-[#9CA3AF]'}`}>
        <History className={`w-5 h-5 ${currentTab === 'history' ? 'text-[#1A1A1A]' : 'text-[#9CA3AF]'}`} />
        <span>History</span>
      </button>

      {/* Floating Plus (+) Action Button */}
      <button onClick={() => setShowChargeModal(true)} className="flex flex-col items-center relative -top-3 shrink-0">
        <div className="w-12 h-12 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center shadow-md hover:bg-neutral-800 transition-all border-4 border-[#F7F6F3]">
          <Plus className="w-6 h-6" />
        </div>
      </button>

      <button onClick={() => setCurrentTab('cards')} className={`flex flex-col items-center gap-0.5 text-[10px] font-medium ${currentTab === 'cards' ? 'text-[#1A1A1A]' : 'text-[#9CA3AF]'}`}>
        <CreditCardIcon className={`w-5 h-5 ${currentTab === 'cards' ? 'text-[#1A1A1A]' : 'text-[#9CA3AF]'}`} />
        <span>Cards</span>
      </button>

      <button onClick={() => setCurrentTab('profile')} className={`flex flex-col items-center gap-0.5 text-[10px] font-medium ${currentTab === 'profile' ? 'text-[#1A1A1A]' : 'text-[#9CA3AF]'}`}>
        <User className={`w-5 h-5 ${currentTab === 'profile' ? 'text-[#1A1A1A]' : 'text-[#9CA3AF]'}`} />
        <span>Profile</span>
      </button>
    </div>
  );
}

// Icons placeholders
function CreditCardIcon(props) {
  return <Wallet {...props} />;
}

// Stacked Credit Cards Graphic matching reference image
function StackedCardsGraphic() {
  return (
    <div className="relative w-24 h-16 shrink-0 pointer-events-none select-none">
      {/* Back Teal Card */}
      <div 
        className="absolute top-0 right-3 w-16 h-11 rounded-xl shadow-sm transform -rotate-12 flex flex-col justify-between p-1.5"
        style={{ background: 'linear-gradient(135deg, #2DB99D 0%, #1FA388 100%)' }}
      >
        <div className="w-2.5 h-2 rounded bg-white/40" />
        <div className="w-5 h-1.5 rounded bg-white/50" />
      </div>
      {/* Front Tan Card */}
      <div 
        className="absolute top-2.5 right-0 w-16 h-11 rounded-xl shadow-md transform rotate-6 flex flex-col justify-between p-1.5 border border-amber-200/40"
        style={{ background: 'linear-gradient(135deg, #EAD8B7 0%, #D4B986 100%)' }}
      >
        <div className="flex justify-between items-center">
          <div className="w-2.5 h-2 rounded bg-amber-900/30" />
          <div className="w-2 h-2 rounded-full bg-amber-900/20" />
        </div>
        <div className="flex justify-between items-end">
          <div className="w-6 h-1 rounded bg-amber-900/40" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-800/30" />
        </div>
      </div>
    </div>
  );
}

// Summary Net Balance Half-Doughnut Gauge Chart
function SummaryGaugeChart({ netBalance = "25,049.20" }) {
  return (
    <div className="relative flex flex-col items-center justify-center w-32 h-20 shrink-0">
      <svg className="w-28 h-16 overflow-visible" viewBox="0 0 100 55">
        {/* Background Arc (Expense - Tan #EAD8B7) */}
        <path
          d="M 10 50 A 40 40 0 0 1 90 50"
          fill="none"
          stroke="#EAD8B7"
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* Soft Green Arc (Income - #2DB99D) */}
        <path
          d="M 10 50 A 40 40 0 0 1 70 16"
          fill="none"
          stroke="#2DB99D"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute top-5 text-center">
        <div className="text-[9px] font-medium text-[#6B7280]">Net Balance</div>
        <div className="text-xs font-bold text-[#1A1A1A]">₹{netBalance}</div>
      </div>
    </div>
  );
}

// --- SUB-VIEWS ---

function DashboardView({ 
  stats, 
  payments, 
  profile,
  setCurrentTab, 
  setSelectedReceipt, 
  triggerSeed,
  walletBalance,
  setWalletBalance,
  linkedBanks,
  addTransaction,
  setNotifications,
  coupons,
  showSummaryGauge = true
}) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [addAmount, setAddAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [selectedBank, setSelectedBank] = useState(linkedBanks[0]?.name || 'Chase Bank');
  const [showBalance, setShowBalance] = useState(true);

  // Use payments array or reference default payments
  const displayPayments = payments && payments.length > 0 ? payments : REFERENCE_DEFAULT_PAYMENTS;

  const handleAddFunds = (e) => {
    e.preventDefault();
    const amt = parseFloat(addAmount);
    if (!amt || amt <= 0) return;
    
    setWalletBalance(prev => prev + amt);
    addTransaction({
      customer_name: "Wallet Deposit",
      amount: amt,
      currency: "INR",
      payment_method: "Bank Account",
      description: `Deposit from ${selectedBank}`,
      status: "SUCCESS"
    });
    
    setNotifications(prev => [
      { id: Date.now(), title: 'Funds Deposited 💰', msg: `₹${amt.toFixed(2)} added to your wallet.`, time: 'Just now', read: false },
      ...prev
    ]);
    
    setShowAddModal(false);
    setAddAmount('');
  };

  return (
    <div className="space-y-4">
      {/* 1. Total Balance Card */}
      <div className="bg-white border border-[#E5E7EB] rounded-[16px] p-4 sm:p-5 shadow-sm relative overflow-hidden">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#6B7280]">Total Balance</span>
              <button 
                onClick={() => setShowBalance(!showBalance)}
                className="text-[#9CA3AF] hover:text-[#1A1A1A] transition-colors"
                title={showBalance ? "Hide Balance" : "Show Balance"}
              >
                {showBalance ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="text-2xl sm:text-3xl font-bold text-[#1A1A1A] tracking-tight py-1">
              {showBalance ? formatCurrency(walletBalance, 'INR') : '••••••••'}
            </div>
          </div>

          {/* Stacked Cards Illustration */}
          <StackedCardsGraphic />
        </div>

        {/* Action Buttons Row inside Balance Card */}
        <div className="flex items-center gap-3 mt-4 pt-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex-1 bg-[#1A1A1A] hover:bg-neutral-800 text-white font-semibold text-xs py-2.5 px-4 rounded-full flex items-center justify-center gap-1.5 shadow-sm transition-all active:scale-95"
          >
            <span>Add Money</span>
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setCurrentTab('send')}
            className="flex-1 bg-white hover:bg-gray-50 text-[#1A1A1A] border border-[#E5E7EB] font-semibold text-xs py-2.5 px-4 rounded-full flex items-center justify-center gap-1.5 shadow-sm transition-all active:scale-95"
          >
            <span>Send Money</span>
            <Send className="w-3.5 h-3.5 text-[#1A1A1A]" />
          </button>
        </div>
      </div>

      {/* 2. Quick Actions Section */}
      <div>
        <div className="text-xs font-bold text-[#1A1A1A] mb-2.5">Quick Actions</div>
        <div className="grid grid-cols-4 gap-2.5">
          <button
            onClick={() => setCurrentTab('qr')}
            className="bg-white border border-[#E5E7EB] rounded-[16px] p-3 flex flex-col items-center justify-center text-center shadow-sm hover:border-gray-300 transition-all cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#F7F6F3] flex items-center justify-center text-[#1A1A1A] group-hover:scale-105 transition-transform">
              <QrCode className="w-4.5 h-4.5" />
            </div>
            <span className="text-[10px] font-semibold text-[#1A1A1A] mt-1.5 leading-tight">Scan & Pay</span>
          </button>

          <button
            onClick={() => setCurrentTab('send')}
            className="bg-white border border-[#E5E7EB] rounded-[16px] p-3 flex flex-col items-center justify-center text-center shadow-sm hover:border-gray-300 transition-all cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#F7F6F3] flex items-center justify-center text-[#1A1A1A] group-hover:scale-105 transition-transform">
              <Send className="w-4.5 h-4.5" />
            </div>
            <span className="text-[10px] font-semibold text-[#1A1A1A] mt-1.5 leading-tight">Send Money</span>
          </button>

          <button
            onClick={() => setCurrentTab('bills')}
            className="bg-white border border-[#E5E7EB] rounded-[16px] p-3 flex flex-col items-center justify-center text-center shadow-sm hover:border-gray-300 transition-all cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#F7F6F3] flex items-center justify-center text-[#1A1A1A] group-hover:scale-105 transition-transform">
              <FileText className="w-4.5 h-4.5" />
            </div>
            <span className="text-[10px] font-semibold text-[#1A1A1A] mt-1.5 leading-tight">Pay Bills</span>
          </button>

          <button
            onClick={() => setCurrentTab('bills')}
            className="bg-white border border-[#E5E7EB] rounded-[16px] p-3 flex flex-col items-center justify-center text-center shadow-sm hover:border-gray-300 transition-all cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#F7F6F3] flex items-center justify-center text-[#1A1A1A] group-hover:scale-105 transition-transform">
              <LayoutGrid className="w-4.5 h-4.5" />
            </div>
            <span className="text-[10px] font-semibold text-[#1A1A1A] mt-1.5 leading-tight">More</span>
          </button>
        </div>
      </div>

      {/* 3. Summary Section (Income & Expense + Half Doughnut Gauge) */}
      {showSummaryGauge && (
        <div className="bg-white border border-[#E5E7EB] rounded-[16px] p-4 shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-[#1A1A1A]">Summary</h3>
            <div className="flex items-center gap-1 text-[10px] font-semibold text-[#6B7280] bg-[#F7F6F3] border border-[#E5E7EB] px-2.5 py-1 rounded-lg">
              <span>This Month</span>
              <ChevronRight className="w-3 h-3 rotate-90" />
            </div>
          </div>

          <div className="flex justify-between items-center pt-1">
            <div className="space-y-2.5">
              <div>
                <div className="text-[10px] font-medium text-[#6B7280]">Income</div>
                <div className="text-sm font-bold text-[#2DB99D]">+ ₹37,500.00</div>
              </div>
              <div>
                <div className="text-[10px] font-medium text-[#6B7280]">Expense</div>
                <div className="text-sm font-bold text-[#1A1A1A]">- ₹12,450.80</div>
              </div>
            </div>

            {/* Gauge Arc Component */}
            <SummaryGaugeChart netBalance="25,049.20" />
          </div>
        </div>
      )}

      {/* 4. Recent Transactions Section */}
      <div>
        <div className="flex justify-between items-center mb-2.5">
          <h3 className="text-xs font-bold text-[#1A1A1A]">Recent Transactions</h3>
          <button onClick={() => setCurrentTab('history')} className="text-xs font-medium text-[#6B7280] hover:text-[#1A1A1A]">
            View All
          </button>
        </div>

        <div className="bg-white rounded-[16px] border border-[#E5E7EB] p-3.5 sm:p-4 shadow-sm space-y-3">
          {displayPayments.slice(0, 4).map(item => {
            const isCredit = item.type === 'CREDIT';
            const initialLetter = (item.customer_name || 'A')[0].toUpperCase();

            return (
              <div
                key={item.transaction_id}
                onClick={() => setSelectedReceipt(item)}
                className="flex justify-between items-center p-2 rounded-xl hover:bg-[#F7F6F3] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#EFECE6] text-[#1A1A1A] font-semibold text-xs flex items-center justify-center shrink-0">
                    {initialLetter}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#1A1A1A]">{item.customer_name}</div>
                    <div className="text-[10px] text-[#6B7280]">{new Date(item.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className={`text-xs font-bold ${isCredit ? 'text-[#2DB99D]' : 'text-[#1A1A1A]'}`}>
                    {isCredit ? '+ ' : '- '}
                    {formatCurrency(item.amount, item.currency || 'INR')}
                    {isCredit ? ' ↑' : ' ↓'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal: Add Funds */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4 py-8 z-[100]">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm bg-white border border-[#E5E7EB] rounded-[20px] overflow-hidden shadow-2xl p-6 space-y-4"
            >
              <h3 className="text-base font-bold text-[#1A1A1A] flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#1A1A1A]" /> Add Money to Wallet
              </h3>
              
              <form onSubmit={handleAddFunds} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#6B7280] uppercase mb-1.5">Funding Account</label>
                  <select
                    value={selectedBank}
                    onChange={e => setSelectedBank(e.target.value)}
                    className="w-full bg-[#F7F6F3] border border-[#E5E7EB] rounded-xl px-4 py-2.5 text-xs focus:outline-none text-[#1A1A1A]"
                  >
                    {linkedBanks.map(bank => (
                      <option key={bank.id} value={bank.name}>{bank.name} ({bank.number})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6B7280] uppercase mb-1.5">Amount (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    className="w-full bg-[#F7F6F3] border border-[#E5E7EB] rounded-xl px-4 py-2.5 text-xs focus:outline-none text-[#1A1A1A]"
                    placeholder="0.00"
                    value={addAmount}
                    onChange={e => setAddAmount(e.target.value)}
                    required
                  />
                </div>

                <div className="flex gap-3 justify-end pt-3 border-t border-[#E5E7EB]">
                  <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 text-xs font-semibold text-[#6B7280]">Cancel</button>
                  <button type="submit" className="px-5 py-2 bg-[#1A1A1A] hover:bg-neutral-800 text-white text-xs font-semibold rounded-full shadow-sm">Confirm</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SendMoneyView({ 
  token,
  profile, 
  onSuccess,
  favorites,
  setFavorites,
  contacts,
  setContacts,
  pendingRequests,
  setPendingRequests,
  walletBalance,
  setWalletBalance,
  addTransaction,
  setNotifications,
  appSettings
}) {
  const [mode, setMode] = useState('send'); // send, request
  const [recipient, setRecipient] = useState('');
  const [useMobile, setUseMobile] = useState(false);
  const [amount, setAmount] = useState('0.00');
  const [currency, setCurrency] = useState(appSettings?.currency || 'INR');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (appSettings?.currency) {
      setCurrency(appSettings.currency);
    }
  }, [appSettings?.currency]);
  
  // Beneficiary form state
  const [showAddBeneficiary, setShowAddBeneficiary] = useState(false);
  // 4-Digit OTP state for transaction security
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [resendNotice, setResendNotice] = useState('');
  const [newBName, setNewBName] = useState('');
  const [newBEmail, setNewBEmail] = useState('');

  const generateNewOtpCode = () => {
    // Generate a fresh, random 4-digit code (1000 - 9999) every time
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(code);
    setEnteredOtp('');
    setOtpError('');
    return code;
  };

  const handleSendSubmit = (e) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) {
      alert('Please enter a valid amount greater than 0');
      return;
    }
    if (!recipient) {
      alert('Please enter a valid recipient');
      return;
    }
    if (amt > walletBalance) {
      alert('Insufficient wallet balance to perform this transfer');
      return;
    }

    // Generate a unique 4-digit OTP code on every transaction attempt
    const newCode = generateNewOtpCode();
    setResendNotice(`📱 SMS Security Alert: Your SimplePay 4-digit OTP is ${newCode}`);
    setShowOtpModal(true);
  };

  const handleResendOtp = () => {
    const newCode = generateNewOtpCode();
    setResendNotice(`📱 New SMS Security Code: ${newCode}`);
  };

  const handleVerifyAndPay = async (e) => {
    e.preventDefault();
    if (enteredOtp.trim() !== generatedOtp) {
      setOtpError('❌ Incorrect OTP. Please enter the 4-digit code shown above.');
      return;
    }

    setLoading(true);
    setOtpError('');
    const amt = parseFloat(amount);

    const payload = {
      amount: amt,
      currency,
      customer_name: useMobile ? `Mobile (${recipient})` : recipient,
      ...(useMobile ? { mobile_number: recipient } : {})
    };

    try {
      const res = await fetch('/api/proxy/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setWalletBalance(prev => prev - amt);
        addTransaction({
          id: 'tx-' + Date.now(),
          type: 'send',
          recipient,
          amount: amt,
          currency,
          date: 'Just now',
          status: 'SUCCESS'
        });
        setNotifications(prev => [
          { id: Date.now(), title: 'Money Sent 💸', msg: `Successfully sent ${formatCurrency(amt, currency)} to ${recipient}.`, time: 'Just now', read: false },
          ...prev
        ]);
        alert(`✅ Succeeded! Sent ${formatCurrency(payload.amount, payload.currency)} to ${payload.customer_name ?? payload.mobile_number}`);
        setShowOtpModal(false);
        setRecipient('');
        setAmount('0.00');
        setNote('');
        onSuccess();
      } else {
        const d = await res.json();
        setOtpError(`❌ Transfer failed: ${d.error || 'Server error'}`);
      }
    } catch (err) {
      setOtpError(`❌ Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleRequest = (e) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!amt || amt <= 0 || !recipient) return;

    const newReq = {
      id: 'req-' + Date.now(),
      from: recipient,
      name: recipient,
      amount: amt,
      desc: note || 'Payment request',
      date: 'Just now'
    };

    setPendingRequests(prev => [newReq, ...prev]);
    
    setNotifications(prev => [
      { id: Date.now(), title: 'Money Request Sent 📨', msg: `Requested ${formatCurrency(amt, currency)} from ${recipient}.`, time: 'Just now', read: false },
      ...prev
    ]);

    alert(`✅ Money request of ${formatCurrency(amt, currency)} sent to ${recipient}`);
    setRecipient('');
    setAmount('0.00');
    setNote('');
  };

  const toggleFavorite = (email) => {
    if (favorites.includes(email)) {
      setFavorites(prev => prev.filter(f => f !== email));
    } else {
      setFavorites(prev => [...prev, email]);
    }
  };

  const handleAddBeneficiary = (e) => {
    e.preventDefault();
    if (!newBName || !newBEmail) return;

    const initials = newBName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    const colorOptions = [
      'bg-emerald-500/10 text-emerald-500',
      'bg-amber-500/10 text-amber-500',
      'bg-blue-500/10 text-blue-500',
      'bg-pink-500/10 text-pink-500',
      'bg-indigo-500/10 text-indigo-500'
    ];
    const randomColor = colorOptions[contacts.length % colorOptions.length];

    const newContact = {
      name: newBName,
      email: newBEmail,
      initials,
      color: randomColor
    };

    setContacts(prev => [newContact, ...prev]);
    setNewBName('');
    setNewBEmail('');
    setShowAddBeneficiary(false);
    
    setNotifications(prev => [
      { id: Date.now(), title: 'Beneficiary Saved 👥', msg: `${newBName} added as a saved contact.`, time: 'Just now', read: false },
      ...prev
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Segmented Mode Control */}
      <div className="bg-slate-100 dark:bg-slate-800/80 border border-slate-200/40 dark:border-white/5 p-1 rounded-full flex max-w-sm">
        <button
          onClick={() => setMode('send')}
          className={`flex-1 py-2 text-xs font-bold rounded-full transition-all ${mode === 'send' ? 'bg-slate-950 dark:bg-slate-100 text-white dark:text-slate-900 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-foreground'}`}
        >
          Send Money
        </button>
        <button
          onClick={() => setMode('request')}
          className={`flex-1 py-2 text-xs font-bold rounded-full transition-all ${mode === 'request' ? 'bg-slate-950 dark:bg-slate-100 text-white dark:text-slate-900 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-foreground'}`}
        >
          Request Money
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Side: Form */}
        <div className="lg:col-span-2 soft-card rounded-[24px] p-6 md:p-8 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              {mode === 'send' ? 'Send Instant Transfer' : 'Inbound Payment Request'}
            </h3>
            <button
              onClick={() => setShowAddBeneficiary(!showAddBeneficiary)}
              className="px-3.5 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 font-bold rounded-full text-xs transition-all"
            >
              {showAddBeneficiary ? 'Close Form' : '+ New Beneficiary'}
            </button>
          </div>

          {/* Add Beneficiary Sub-Form */}
          <AnimatePresence>
            {showAddBeneficiary && (
              <motion.form
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                onSubmit={handleAddBeneficiary}
                className="p-4 bg-secondary/30 border border-border rounded-2xl space-y-3 overflow-hidden"
              >
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Add Saved Contact</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full bg-card border border-border rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                    value={newBName}
                    onChange={e => setNewBName(e.target.value)}
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full bg-card border border-border rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                    value={newBEmail}
                    onChange={e => setNewBEmail(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700">
                  Save Contact
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Recent / Favorite Contacts Selection */}
          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3">Saved Beneficiaries</label>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {contacts.map(contact => {
                const isFav = favorites.includes(contact.email);
                return (
                  <div key={contact.email} className="flex flex-col items-center gap-1 shrink-0 relative group">
                    <button
                      type="button"
                      onClick={() => setRecipient(contact.email)}
                      className="flex flex-col items-center gap-1.5 focus:outline-none"
                    >
                      <div className={`w-12 h-12 rounded-full ${contact.color} flex items-center justify-center text-sm font-extrabold border border-border relative`}>
                        {contact.initials}
                        {isFav && (
                          <span className="absolute -top-1 -right-1 bg-amber-500 rounded-full p-0.5 border border-card">
                            <Star className="w-2 h-2 text-white fill-white" />
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">{contact.name.split(' ')[0]}</span>
                    </button>
                    
                    {/* Favorite toggle overlay */}
                    <button
                      type="button"
                      onClick={() => toggleFavorite(contact.email)}
                      className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 bg-black/60 hover:bg-black text-white rounded-full p-1 transition-all"
                      title={isFav ? "Remove Favorite" : "Add Favorite"}
                    >
                      <Star className={`w-2 h-2 ${isFav ? 'fill-amber-500 text-amber-500' : ''}`} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        {/* Transaction input form */}
          <form onSubmit={mode === 'send' ? handleSendSubmit : handleRequest} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                {mode === 'send' ? 'Recipient Name or Email' : 'Request From Name or Email'}
              </label>
              <input
                type="text"
                className="w-full bg-slate-100 dark:bg-slate-800/40 border border-slate-200/50 dark:border-white/5 rounded-full px-5 py-3 text-xs focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-500 transition-all text-foreground"
                placeholder="Enter name, email or mobile number"
                value={recipient}
                onChange={e => setRecipient(e.target.value)}
                required
              />
              <div className="flex items-center mt-2">
                <input type="checkbox" checked={useMobile} onChange={e => setUseMobile(e.target.checked)} className="w-4 h-4 mr-2" />
                <span className="text-xs text-slate-500">Send to Mobile Number</span>
              </div>
            </div>

            {/* Dynamic Amount Input Widget */}
            <div className="p-6 bg-slate-50 dark:bg-slate-800/20 border border-slate-200/40 dark:border-white/5 rounded-3xl text-center">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Enter Amount</label>
              <div className="flex justify-center items-center gap-2">
                <select
                  className="bg-transparent text-xl font-extrabold text-blue-600 dark:text-blue-400 focus:outline-none cursor-pointer"
                  value={currency}
                  onChange={e => setCurrency(e.target.value)}
                >
                  <option value="INR">INR (₹)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
                <input
                  type="number"
                  step="0.01"
                  className="bg-transparent text-3xl font-black text-slate-900 dark:text-white max-w-[160px] text-center focus:outline-none"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  required
                />
              </div>
              {mode === 'send' && (
                <div className="text-[10px] text-slate-400 mt-2 font-medium">
                  Wallet Balance: {formatCurrency(walletBalance)}
                </div>
              )}
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Note / Description</label>
              <input
                type="text"
                className="w-full bg-slate-100 dark:bg-slate-800/40 border border-slate-200/50 dark:border-white/5 rounded-full px-5 py-3 text-xs focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-500 transition-all text-foreground"
                placeholder="invoice, invoice reference, notes..."
                value={note}
                onChange={e => setNote(e.target.value)}
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full lg:w-auto lg:px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-full shadow-lg flex items-center justify-center gap-1.5 active:scale-95 transition-all lg:ml-auto mt-4"
              >
                {loading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : mode === 'send' ? (
                  <>
                    <Send className="w-3.5 h-3.5" /> Send Wallet Funds
                  </>
                ) : (
                  <>
                    <Bell className="w-3.5 h-3.5" /> Request Funds Now
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right Side: Requests Sidebar */}
        <div className="soft-card rounded-[24px] p-6 shadow-sm space-y-4">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pending Requests</div>
          
          <div className="space-y-3">
            {pendingRequests.map(req => (
              <div key={req.id} className="p-3.5 bg-secondary/35 border border-border rounded-2xl text-xs space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-slate-800 dark:text-slate-200">{req.name}</div>
                    <div className="text-[9px] text-slate-400">{req.date}</div>
                  </div>
                  <div className="font-extrabold text-slate-900 dark:text-white">{formatCurrency(req.amount)}</div>
                </div>
                {req.desc && <div className="text-[10px] text-slate-400 bg-card p-1.5 rounded border border-border">{req.desc}</div>}
                
                {/* Pay option for inbound request */}
                <div className="flex gap-2 justify-end pt-1">
                  <button
                    onClick={() => {
                      setPendingRequests(prev => prev.filter(r => r.id !== req.id));
                      setNotifications(prev => [
                        { id: Date.now(), title: 'Request Cancelled ❌', msg: `Cancelled money request from ${req.name}.`, time: 'Just now', read: false },
                        ...prev
                      ]);
                    }}
                    className="px-2.5 py-1.5 text-[9px] font-bold text-rose-500 bg-rose-500/10 hover:bg-rose-500/20 rounded-lg"
                  >
                    Decline
                  </button>
                  <button
                    onClick={() => {
                      // Autocomplete and switch to send
                      setMode('send');
                      setRecipient(req.from);
                      setAmount(req.amount.toString());
                      setNote(`Pay requested: ${req.desc}`);
                      // Delete item
                      setPendingRequests(prev => prev.filter(r => r.id !== req.id));
                    }}
                    className="px-2.5 py-1.5 text-[9px] font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm shadow-blue-600/10"
                  >
                    Pay Request
                  </button>
                </div>
              </div>
            ))}
            
            {pendingRequests.length === 0 && (
              <p className="text-[11px] text-slate-400 text-center py-6">No pending money requests.</p>
            )}
          </div>
        </div>
      </div>

      {/* 4-Digit Security OTP Modal Verification */}
      <AnimatePresence>
        {showOtpModal && (
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 z-[100]">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-slate-200/50 dark:border-white/10 shadow-2xl p-6 sm:p-8 space-y-6 relative"
            >
              {/* Header */}
              <div className="text-center space-y-2">
                <div className="w-14 h-14 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto text-white shadow-lg shadow-blue-500/20">
                  <Shield className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Security OTP Verification</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  A unique 4-digit security OTP code is required to authorize this money transfer.
                </p>
              </div>

              {/* Simulated SMS Alert Banner */}
              <div className="p-3.5 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center gap-3">
                <Bell className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 animate-bounce" />
                <div className="text-xs font-semibold text-blue-900 dark:text-blue-200">
                  {resendNotice}
                </div>
              </div>

              {/* Summary details */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200/50 dark:border-white/5 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Transfer Amount:</span>
                  <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                    {formatCurrency(parseFloat(amount), currency)}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Recipient:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{recipient}</span>
                </div>
              </div>

              {/* Form Input */}
              <form onSubmit={handleVerifyAndPay} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center mb-2">
                    Enter 4-Digit Security OTP
                  </label>
                  <input
                    type="text"
                    maxLength={4}
                    autoFocus
                    className="w-full bg-slate-100 dark:bg-slate-800/60 border border-slate-300 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-center text-2xl font-black tracking-[0.8em] text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all font-mono"
                    placeholder="••••"
                    value={enteredOtp}
                    onChange={e => setEnteredOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    required
                  />
                </div>

                {otpError && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl text-xs text-center font-semibold">
                    {otpError}
                  </div>
                )}

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-400">Didn't receive code?</span>
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                  >
                    Resend New OTP 🔄
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowOtpModal(false);
                      setEnteredOtp('');
                      setOtpError('');
                    }}
                    className="py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-2xl transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading || enteredOtp.length !== 4}
                    className="py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs rounded-2xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-1.5"
                  >
                    {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Verify & Send 🚀'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HistoryView({ token, payments, setSelectedReceipt, refreshData }) {
  const [filter, setFilter] = useState('ALL'); // ALL, SUCCESS, FAILED, REFUNDED
  const [search, setSearch] = useState('');

  // Fallback to reference default payments if empty
  const listPayments = payments && payments.length > 0 ? payments : REFERENCE_DEFAULT_PAYMENTS;

  const filtered = listPayments.filter(p => {
    const matchesFilter = filter === 'ALL' || p.status === filter;
    const matchesSearch = p.customer_name.toLowerCase().includes(search.toLowerCase()) || (p.transaction_id || '').includes(search);
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-4">
      {/* Search and Filters Header */}
      <div className="flex flex-col md:flex-row gap-3 justify-between items-center">
        <div className="relative w-full md:max-w-xs">
          <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            className="w-full bg-white border border-[#E5E7EB] rounded-full pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-[#1A1A1A] text-[#1A1A1A]"
            placeholder="Search customer, transaction ID..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Dynamic Filters Pills Row */}
        <div className="flex p-1 bg-white border border-[#E5E7EB] rounded-full w-full md:w-auto shadow-sm">
          {['ALL', 'SUCCESS', 'FAILED', 'REFUNDED'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`flex-1 md:flex-none px-4 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 ${
                filter === tab 
                  ? 'bg-[#1A1A1A] text-white shadow-sm' 
                  : 'text-[#6B7280] hover:text-[#1A1A1A]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Transaction List Feed */}
      <div className="space-y-2.5">
        {filtered.map(item => {
          const isCredit = item.type === 'CREDIT' || (item.status === 'SUCCESS' && (item.customer_name === 'Salary' || item.customer_name === 'Farid Safi'));
          const initialLetter = (item.customer_name || 'A')[0].toUpperCase();

          return (
            <div
              key={item.transaction_id}
              onClick={() => setSelectedReceipt(item)}
              className="flex justify-between items-center p-3.5 bg-white border border-[#E5E7EB] rounded-[16px] hover:border-gray-300 transition-all cursor-pointer shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EFECE6] text-[#1A1A1A] font-semibold text-xs flex items-center justify-center shrink-0">
                  {initialLetter}
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#1A1A1A]">{item.customer_name}</div>
                  <div className="text-[10px] text-[#6B7280]">{item.display_time || new Date(item.created_at).toLocaleString()}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className={`text-xs font-bold ${
                    item.status === 'FAILED' ? 'text-[#E87A71] line-through' :
                    isCredit ? 'text-[#2DB99D]' : 'text-[#1A1A1A]'
                  }`}>
                    {isCredit ? '+ ' : '- '}
                    {formatCurrency(item.amount, item.currency || 'INR')}
                    {isCredit ? ' ↑' : ' ↓'}
                  </div>
                  <div className="text-[9px] text-[#6B7280] font-medium uppercase">{item.payment_method}</div>
                </div>

                {/* Action list */}
                <div className="flex gap-1">
                  {item.status !== 'REFUNDED' && (
                    <button
                      onClick={async (e) => {
                        e.stopPropagation();
                        if (!confirm('Refund this record?')) return;
                        await fetch(`/api/proxy/payments/${item.transaction_id}/refund`, {
                          method: 'PUT',
                          headers: { 'Authorization': `Bearer ${token}` }
                        });
                        refreshData();
                      }}
                      className="p-1.5 rounded-lg bg-[#F7F6F3] text-[#6B7280] hover:text-[#1A1A1A] transition-colors"
                      title="Refund Transaction"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (!confirm('Delete record permanently?')) return;
                      await fetch(`/api/proxy/payments/${item.transaction_id}`, {
                        method: 'DELETE',
                        headers: { 'Authorization': `Bearer ${token}` }
                      });
                      refreshData();
                    }}
                    className="p-1.5 rounded-lg bg-[#F7F6F3] text-[#E87A71] hover:bg-red-50 transition-colors"
                    title="Delete Record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center p-8 bg-white border border-[#E5E7EB] rounded-[16px] text-xs text-[#6B7280]">
            No payments found matching selected filter.
          </div>
        )}
      </div>
    </div>
  );
}

function CardsView({ 
  token,
  cards, 
  profile, 
  refreshData,
  linkedBanks,
  setLinkedBanks,
  setNotifications
}) {
  const [showAddCard, setShowAddCard] = useState(false);
  const [showAddBank, setShowAddBank] = useState(false);
  const [cardHolder, setCardHolder] = useState(profile.full_name || 'Alexander Bisht');
  const [cardNum, setCardNum] = useState('');
  const [expMonth, setExpMonth] = useState('12');
  const [expYear, setExpYear] = useState('2028');
  const [cvv, setCvv] = useState('');

  const [liveNum, setLiveNum] = useState('•••• •••• •••• 8812');
  const [liveBrand, setLiveBrand] = useState('MASTERCARD');

  // Bank Form State
  const [bankName, setBankName] = useState('State Bank of India (SBI)');
  const [accType, setAccType] = useState('Checking');
  const [routingNum, setRoutingNum] = useState('');
  const [accNum, setAccNum] = useState('');

  const getCardStyle = (brandName) => {
    const brand = (brandName || '').toUpperCase();
    if (brand === 'VISA') {
      return {
        bg: 'bg-gradient-to-tr from-blue-900 via-blue-700 to-indigo-900 border-blue-500/30',
        brandLogo: (
          <span className="text-base font-black italic tracking-tighter text-white select-none">
            <span className="text-blue-300">V</span>ISA
          </span>
        ),
        textColor: 'text-white',
        secColor: 'text-blue-200'
      };
    } else if (brand === 'MASTERCARD') {
      return {
        bg: 'bg-gradient-to-tr from-neutral-950 via-neutral-900 to-neutral-800 border-neutral-700/50',
        brandLogo: (
          <div className="flex items-center -space-x-2 select-none">
            <div className="w-5 h-5 rounded-full bg-[#EB001B] opacity-90 shadow-sm" />
            <div className="w-5 h-5 rounded-full bg-[#F79E1B] opacity-90 shadow-sm" />
          </div>
        ),
        textColor: 'text-white',
        secColor: 'text-neutral-400'
      };
    } else if (brand === 'AMEX' || brand === 'AMERICAN EXPRESS') {
      return {
        bg: 'bg-gradient-to-tr from-slate-400 via-slate-200 to-slate-350 dark:from-slate-700 dark:via-slate-800 dark:to-slate-600 border-slate-300/40',
        brandLogo: (
          <div className="bg-[#0070D1] border border-white/20 rounded px-1.5 py-0.5 text-[8px] font-black tracking-tighter text-white uppercase text-center leading-none select-none">
            AMEX
          </div>
        ),
        textColor: 'text-slate-900 dark:text-white',
        secColor: 'text-slate-600 dark:text-slate-400'
      };
    } else {
      return {
        bg: 'bg-gradient-to-tr from-rose-950 via-neutral-900 to-neutral-900 border-rose-950/30',
        brandLogo: (
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 select-none">SimplePay</span>
        ),
        textColor: 'text-white',
        secColor: 'text-slate-400'
      };
    }
  };

  const renderCard = (c) => {
    const style = getCardStyle(c.brand);
    const number = c.last4 ? `•••• •••• •••• ${c.last4}` : c.card_number || '•••• •••• •••• 4242';
    const holder = c.cardholder_name || 'Alexander Bisht';
    const m = c.exp_month || '12';
    const y = c.exp_year || '2028';
    
    return (
      <div className={`w-full aspect-[1.58/1] rounded-[20px] p-5 ${style.bg} relative overflow-hidden shadow-lg border flex flex-col justify-between group/card transition-all duration-300`}>
        {/* Iridescent gloss glare */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08] pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-br from-white/[0.05] via-transparent to-transparent pointer-events-none" />
        
        {/* Card Header: Chip, Contactless Icon, and Brand Logo */}
        <div className="flex justify-between items-center z-10">
          <div className="flex items-center gap-3">
            {/* Real Gold Microchip */}
            <div className="w-9 h-6.5 rounded bg-gradient-to-tr from-yellow-300 via-amber-400 to-yellow-200 p-0.5 relative overflow-hidden border border-amber-500/30 shadow-inner shrink-0">
              <div className="absolute inset-0 opacity-20 border border-slate-900/60 rounded-[2px]" />
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1px] bg-slate-900/30" />
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-slate-900/30" />
              <div className="absolute inset-y-1 left-1/4 right-1/4 border-x border-slate-900/30" />
              <div className="absolute inset-x-1 top-1/4 bottom-1/4 border-y border-slate-900/30" />
            </div>
            
            {/* Contactless waves symbol */}
            <svg className={`w-3.5 h-3.5 ${style.textColor} opacity-60`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M2 8a7.5 7.5 0 0 1 0 8M6 5.5a11 11 0 0 1 0 13M10 3a14.5 14.5 0 0 1 0 18" />
            </svg>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Hologram patch for extra premium look */}
            <div className="w-5 h-4.5 rounded bg-gradient-to-tr from-cyan-300 via-pink-400 to-yellow-300 opacity-50 border border-white/10 shadow-sm shrink-0 mix-blend-screen" />
            {style.brandLogo}
          </div>
        </div>

        {/* Card Number: styled mono font */}
        <div className={`text-base sm:text-lg font-mono tracking-widest text-center ${style.textColor} font-semibold z-10`}>
          {number}
        </div>

        {/* Card Footer: Cardholder and Expiry */}
        <div className="flex justify-between items-end z-10">
          <div>
            <span className={`text-[8px] uppercase tracking-wider ${style.secColor} block font-bold`}>Card Holder</span>
            <span className={`text-xs uppercase font-extrabold tracking-wide ${style.textColor}`}>{holder}</span>
          </div>
          <div>
            <span className={`text-[8px] uppercase tracking-wider ${style.secColor} block font-bold`}>Expires</span>
            <span className={`text-xs font-extrabold ${style.textColor}`}>{m}/{y.slice(-2)}</span>
          </div>
        </div>
      </div>
    );
  };

  const onCardNumChange = (val) => {
    setCardNum(val);
    if (val.length >= 4) {
      setLiveNum(`•••• •••• •••• ${val.replace(/\s+/g, '').slice(-4)}`);
    } else {
      setLiveNum('•••• •••• •••• 4242');
    }
    let brand = 'VISA';
    if (val.startsWith('5')) brand = 'MASTERCARD';
    else if (val.startsWith('3')) brand = 'AMEX';
    setLiveBrand(brand);
  };

  const handleSaveCard = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/proxy/cards', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          cardholder_name: cardHolder,
          card_number: cardNum,
          exp_month: expMonth,
          exp_year: expYear
        })
      });
      if (res.ok) {
        setNotifications(prev => [
          { id: Date.now(), title: 'Card Linked 💳', msg: `Credit card ending in ${cardNum.slice(-4)} linked.`, time: 'Just now', read: false },
          ...prev
        ]);
        alert('✅ Credit card registered successfully!');
        setShowAddCard(false);
        setCardNum('');
        refreshData();
      }
    } catch(err){}
  };

  const handleLinkBank = (e) => {
    e.preventDefault();
    if (!accNum || !routingNum) return;

    const maskedAcc = '•••• ' + accNum.slice(-4);
    const newBank = {
      id: 'bank-' + Date.now(),
      name: bankName,
      type: accType,
      number: maskedAcc,
      routing: routingNum
    };

    setLinkedBanks(prev => [...prev, newBank]);
    
    setNotifications(prev => [
      { id: Date.now(), title: 'Bank Account Linked 🏦', msg: `${bankName} ${accType} account linked.`, time: 'Just now', read: false },
      ...prev
    ]);

    alert('✅ Bank account linked successfully!');
    setRoutingNum('');
    setAccNum('');
    setShowAddBank(false);
  };

  const handleRemoveBank = (id, name) => {
    if (!confirm(`Unlink ${name} account?`)) return;
    setLinkedBanks(prev => prev.filter(b => b.id !== id));
    
    setNotifications(prev => [
      { id: Date.now(), title: 'Bank Account Unlinked 🏦', msg: `${name} account unlinked.`, time: 'Just now', read: false },
      ...prev
    ]);
  };

  return (
    <div className="space-y-8">
      {/* SECTION 1: CREDIT CARDS */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-extrabold text-sm tracking-wider uppercase text-slate-400 dark:text-slate-500">Stored Funding Cards</h3>
          <button
            onClick={() => setShowAddCard(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600/10 text-indigo-500 hover:bg-indigo-600 hover:text-white font-bold rounded-lg text-xs transition-all"
          >
            <Plus className="w-3.5 h-3.5" /> Add Card
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Card interactive widget */}
          <div className="bg-card/40 border border-border glass rounded-[32px] p-6 shadow-sm flex flex-col items-center">
            <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">Live Preview Widget</div>
            
            {renderCard({
              brand: liveBrand,
              card_number: cardNum || '•••• •••• •••• 4242',
              cardholder_name: cardHolder,
              exp_month: expMonth,
              exp_year: expYear
            })}
          </div>

          {/* Stored cards list */}
          <div className="space-y-6">
            {cards.map(c => (
              <div key={c.card_id} className="space-y-2 max-w-[380px] mx-auto w-full">
                {/* Action header bar */}
                <div className="flex justify-between items-center px-1">
                  <div className="flex items-center gap-1.5">
                    {c.is_default ? (
                      <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[9px] font-extrabold rounded-full uppercase tracking-wider">DEFAULT</span>
                    ) : (
                      <button
                        onClick={async () => {
                          await fetch(`/api/proxy/cards/${c.card_id}/default`, {
                            method: 'PUT',
                            headers: { 'Authorization': `Bearer ${token}` }
                          });
                          refreshData();
                        }}
                        className="text-[9px] font-extrabold text-blue-500 hover:text-blue-600 hover:underline"
                      >
                        Set Default
                      </button>
                    )}
                  </div>
                  <button
                    onClick={async () => {
                      if (!confirm('Remove card?')) return;
                      await fetch(`/api/proxy/cards/${c.card_id}`, {
                        method: 'DELETE',
                        headers: { 'Authorization': `Bearer ${token}` }
                      });
                      refreshData();
                    }}
                    className="text-rose-500 hover:bg-rose-500/10 p-1.5 rounded-full transition-all"
                    title="Remove Card"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                
                {/* Visual credit card component */}
                {renderCard(c)}
              </div>
            ))}

            {cards.length === 0 && (
              <div className="text-center p-12 border-2 border-dashed border-border rounded-3xl text-xs text-slate-400 bg-secondary/20">
                No credit cards registered. Click "Add Card" to save a card.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 2: BANK ACCOUNTS */}
      <div className="space-y-4 pt-6 border-t border-border">
        <div className="flex justify-between items-center">
          <h3 className="font-extrabold text-sm tracking-wider uppercase text-slate-400 dark:text-slate-500">Linked Bank Accounts</h3>
          <button
            onClick={() => setShowAddBank(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600/10 text-indigo-500 hover:bg-indigo-600 hover:text-white font-bold rounded-lg text-xs transition-all"
          >
            <Plus className="w-3.5 h-3.5" /> Link Bank Account
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {linkedBanks.map(bank => (
            <div
              key={bank.id}
              className="p-5 bg-card/45 border border-border rounded-[24px] shadow-sm hover:scale-[1.01] transition-all flex justify-between items-center"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/10 text-indigo-500 flex items-center justify-center font-bold">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-white">{bank.name}</div>
                  <div className="text-[10px] text-slate-400 font-semibold">{bank.type} &bull; Account {bank.number}</div>
                  <div className="text-[9px] text-slate-400">Routing &bull; {bank.routing}</div>
                </div>
              </div>

              <button
                onClick={() => handleRemoveBank(bank.id, bank.name)}
                className="text-rose-500 p-2 hover:bg-rose-500/10 rounded-xl transition-colors"
                title="Unlink bank account"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}

          {linkedBanks.length === 0 && (
            <div className="col-span-2 text-center p-12 border-2 border-dashed border-border rounded-3xl text-xs text-slate-400 bg-secondary/20">
              No bank accounts linked. Click "Link Bank Account" to connect checking/savings funds.
            </div>
          )}
        </div>
      </div>

      {/* Modal Add Stored Card */}
      <AnimatePresence>
        {showAddCard && (
          <div className="fixed inset-0 bg-slate-950/40 dark:bg-slate-950/60 backdrop-blur-md flex items-center justify-center px-4 py-8 z-[100]">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md bg-card border border-border rounded-[32px] overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-border flex justify-between items-center">
                <h3 className="font-extrabold text-base tracking-tight">Add Stored Credit Card</h3>
                <button onClick={() => setShowAddCard(false)} className="text-slate-400 font-semibold hover:text-slate-600 text-lg">&times;</button>
              </div>

              <form onSubmit={handleSaveCard}>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Cardholder Name</label>
                    <input
                      type="text"
                      className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
                      placeholder="e.g. ALEXANDER BISHT"
                      value={cardHolder}
                      onChange={e => setCardHolder(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Card Number</label>
                    <input
                      type="text"
                      className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
                      placeholder="4532 8910 4242 4242"
                      value={cardNum}
                      onChange={e => onCardNumChange(e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Month</label>
                      <select
                        className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
                        value={expMonth}
                        onChange={e => setExpMonth(e.target.value)}
                      >
                        <option value="01">01</option><option value="02">02</option>
                        <option value="03">03</option><option value="04">04</option>
                        <option value="05">05</option><option value="06">06</option>
                        <option value="07">07</option><option value="08">08</option>
                        <option value="09">09</option><option value="10">10</option>
                        <option value="11">11</option><option value="12">12</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Year</label>
                      <select
                        className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
                        value={expYear}
                        onChange={e => setExpYear(e.target.value)}
                      >
                        <option value="2026">2026</option>
                        <option value="2027">2027</option>
                        <option value="2028">2028</option>
                        <option value="2029">2029</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">CVV</label>
                      <input
                        type="password"
                        className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
                        placeholder="•••"
                        value={cvv}
                        onChange={e => setCvv(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-secondary/30 border-t border-border flex justify-end gap-3">
                  <button type="button" onClick={() => setShowAddCard(false)} className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800">Cancel</button>
                  <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-lg">Register Card</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal Link Bank Account */}
      <AnimatePresence>
        {showAddBank && (
          <div className="fixed inset-0 bg-slate-950/40 dark:bg-slate-950/60 backdrop-blur-md flex items-center justify-center px-4 py-8 z-[100]">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md bg-card border border-border rounded-[32px] overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-border flex justify-between items-center">
                <h3 className="font-extrabold text-base tracking-tight">Link Bank Account</h3>
                <button onClick={() => setShowAddBank(false)} className="text-slate-400 font-semibold hover:text-slate-600 text-lg">&times;</button>
              </div>

              <form onSubmit={handleLinkBank}>
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Select Bank</label>
                      <select
                        className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
                        value={bankName}
                        onChange={e => setBankName(e.target.value)}
                      >
                        <optgroup label="Popular Indian Banks">
                          <option value="State Bank of India (SBI)">State Bank of India (SBI)</option>
                          <option value="HDFC Bank">HDFC Bank</option>
                          <option value="ICICI Bank">ICICI Bank</option>
                          <option value="Punjab National Bank (PNB)">Punjab National Bank (PNB)</option>
                          <option value="Axis Bank">Axis Bank</option>
                          <option value="Bank of Baroda">Bank of Baroda</option>
                          <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                          <option value="Canara Bank">Canara Bank</option>
                          <option value="Union Bank of India">Union Bank of India</option>
                          <option value="IndusInd Bank">IndusInd Bank</option>
                          <option value="YES Bank">YES Bank</option>
                        </optgroup>
                        <optgroup label="International / US Banks">
                          <option value="Chase Bank">Chase Bank</option>
                          <option value="Wells Fargo">Wells Fargo</option>
                          <option value="Bank of America">Bank of America</option>
                          <option value="Citi Bank">Citi Bank</option>
                          <option value="Capital One">Capital One</option>
                        </optgroup>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Account Type</label>
                      <select
                        className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
                        value={accType}
                        onChange={e => setAccType(e.target.value)}
                      >
                        <option value="Savings">Savings Account</option>
                        <option value="Current">Current Account</option>
                        <option value="Checking">Checking Account</option>
                        <option value="Salary">Salary Account</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Routing Number / IFSC Code</label>
                    <input
                      type="text"
                      className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 uppercase"
                      placeholder="e.g. SBIN0001234 or 121000248"
                      maxLength={11}
                      value={routingNum}
                      onChange={e => setRoutingNum(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Account Number</label>
                    <input
                      type="text"
                      className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
                      placeholder="1204958302"
                      value={accNum}
                      onChange={e => setAccNum(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="p-6 bg-secondary/30 border-t border-border flex justify-end gap-3">
                  <button type="button" onClick={() => setShowAddBank(false)} className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800">Cancel</button>
                  <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-lg">Link Account</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function BillsView({ 
  walletBalance, 
  setWalletBalance, 
  addTransaction, 
  setNotifications 
}) {
  const [billType, setBillType] = useState('utility'); // utility, mobile
  const [utilityType, setUtilityType] = useState('Electricity'); // Electricity, Internet, Water
  const [biller, setBiller] = useState('');
  const [accountNum, setAccountNum] = useState('');
  const [amount, setAmount] = useState('0.00');
  
  // Mobile Recharge State
  const [phoneNum, setPhoneNum] = useState('');
  const [operator, setOperator] = useState('Verizon');
  const [rechargePlan, setRechargePlan] = useState('15'); // 15, 30, 45
  
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  // 4-Digit Security OTP State
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [resendNotice, setResendNotice] = useState('');
  const [pendingBillPayment, setPendingBillPayment] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateOtpCode = () => {
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(code);
    setEnteredOtp('');
    setOtpError('');
    return code;
  };

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'CASHBACK10') {
      setDiscountPercent(10);
      alert('Coupon Applied! You will get 10% cashback upon successful payment.');
    } else {
      alert('Invalid coupon code.');
    }
  };

  const handleInitiateUtilityPay = (e) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) {
      alert("Please enter a valid amount greater than 0");
      return;
    }

    if (amt > walletBalance) {
      alert("Insufficient wallet balance.");
      return;
    }

    const code = generateOtpCode();
    setPendingBillPayment({ type: 'utility', amt });
    setResendNotice(`📱 SMS Security Alert: Your 4-digit code to pay ${utilityType} bill is ${code}`);
    setShowOtpModal(true);
  };

  const handleInitiateMobileRecharge = (e) => {
    e.preventDefault();
    const amt = parseFloat(rechargePlan);
    if (!amt || amt <= 0) return;

    if (amt > walletBalance) {
      alert("Insufficient wallet balance.");
      return;
    }

    const code = generateOtpCode();
    setPendingBillPayment({ type: 'mobile', amt });
    setResendNotice(`📱 SMS Security Alert: Your 4-digit code for Mobile Recharge is ${code}`);
    setShowOtpModal(true);
  };

  const handleVerifyAndExecuteBill = async (e) => {
    e.preventDefault();
    if (enteredOtp.trim() !== generatedOtp) {
      setOtpError('❌ Incorrect OTP code. Please enter the 4-digit code shown above.');
      return;
    }

    setLoading(true);
    setOtpError('');

    if (pendingBillPayment.type === 'utility') {
      const amt = pendingBillPayment.amt;
      setWalletBalance(prev => prev - amt);
      
      await addTransaction({
        customer_name: biller || `${utilityType} Biller`,
        amount: amt,
        currency: "USD",
        payment_method: "Wallet",
        description: `${utilityType} Bill Payment (Acc: ${accountNum})`,
        status: "SUCCESS"
      });

      let cashbackMsg = '';
      if (discountPercent > 0) {
        const cbAmt = amt * (discountPercent / 100);
        setWalletBalance(prev => prev + cbAmt);
        cashbackMsg = ` You earned $${cbAmt.toFixed(2)} cashback!`;
        
        setNotifications(prev => [
          { id: Date.now() + 1, title: 'Cashback Received! 🎁', msg: `Earned $${cbAmt.toFixed(2)} cashback on ${utilityType} bill.`, time: 'Just now', read: false },
          ...prev
        ]);
      }

      setNotifications(prev => [
        { id: Date.now(), title: 'Bill Paid Successfully 🧾', msg: `Paid utility bill of $${amt.toFixed(2)} to ${biller || utilityType}.${cashbackMsg}`, time: 'Just now', read: false },
        ...prev
      ]);

      alert(`✅ Utility Bill Paid with 4-Digit OTP! $${amt.toFixed(2)} deducted from wallet.${cashbackMsg}`);
      setShowOtpModal(false);
      setBiller('');
      setAccountNum('');
      setAmount('0.00');
      setCouponCode('');
      setDiscountPercent(0);
    } else {
      const amt = pendingBillPayment.amt;
      setWalletBalance(prev => prev - amt);

      await addTransaction({
        customer_name: operator,
        amount: amt,
        currency: "USD",
        payment_method: "Wallet",
        description: `Mobile Recharge (${phoneNum})`,
        status: "SUCCESS"
      });

      setNotifications(prev => [
        { id: Date.now(), title: 'Mobile Recharged 📱', msg: `Successfully recharged ${phoneNum} with $${amt.toFixed(2)} plan.`, time: 'Just now', read: false },
        ...prev
      ]);

      alert(`✅ Mobile Recharge Successful with 4-Digit OTP! $${amt.toFixed(2)} deducted from wallet.`);
      setShowOtpModal(false);
      setPhoneNum('');
    }
    setLoading(false);
  };

  return (
    <div className="bg-card/45 border border-border glass rounded-[32px] p-6 md:p-8 shadow-xl max-w-2xl mx-auto space-y-6">
      <div className="bg-secondary/40 border border-border p-1 rounded-2xl flex max-w-sm">
        <button
          onClick={() => setBillType('utility')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${billType === 'utility' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-foreground'}`}
        >
          Pay Utility Bills
        </button>
        <button
          onClick={() => setBillType('mobile')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${billType === 'mobile' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-foreground'}`}
        >
          Mobile Recharge
        </button>
      </div>

      {billType === 'utility' ? (
        <form onSubmit={handleInitiateUtilityPay} className="space-y-4">
          <h3 className="text-base font-extrabold tracking-tight text-slate-800 dark:text-white">Pay Utility Bills</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Utility Category</label>
              <select
                value={utilityType}
                onChange={e => setUtilityType(e.target.value)}
                className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-xl px-4 py-2.5 text-xs focus:outline-none"
              >
                <option value="Electricity">Electricity</option>
                <option value="Water">Water</option>
                <option value="Internet / Broadband">Internet / Broadband</option>
                <option value="Gas Utility">Piped Gas / LPG</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Biller Name</label>
              <input
                type="text"
                placeholder="e.g. Comcast, PG&E, City Water"
                className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-xl px-4 py-2.5 text-xs focus:outline-none text-foreground"
                value={biller}
                onChange={e => setBiller(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Consumer / Account ID</label>
              <input
                type="text"
                placeholder="e.g. 1009849204"
                className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-xl px-4 py-2.5 text-xs focus:outline-none text-foreground"
                value={accountNum}
                onChange={e => setAccountNum(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Amount to Pay</label>
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-xl px-4 py-2.5 text-xs focus:outline-none text-foreground"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="pt-2">
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Have a Promo Coupon?</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter promo code (e.g. CASHBACK10)"
                className="flex-1 bg-secondary/50 dark:bg-secondary/40 border border-border rounded-xl px-4 py-2.5 text-xs focus:outline-none text-foreground"
                value={couponCode}
                onChange={e => setCouponCode(e.target.value)}
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="px-4 bg-secondary border border-border hover:bg-secondary/70 text-foreground rounded-xl text-xs font-bold transition-all"
              >
                Apply
              </button>
            </div>
            {discountPercent > 0 && (
              <p className="text-[10px] text-emerald-500 font-bold mt-1">✓ Promo active: 10% Cashback applied!</p>
            )}
          </div>

          <div className="pt-4 border-t border-border flex justify-between items-center">
            <span className="text-xs text-slate-400 font-medium">Wallet Balance: {formatCurrency(walletBalance)}</span>
            <button
              type="submit"
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-lg active:scale-95 transition-all"
            >
              Pay Utility Bill Now
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleInitiateMobileRecharge} className="space-y-4">
          <h3 className="text-base font-extrabold tracking-tight text-slate-800 dark:text-white">Mobile Prepaid/Postpaid Recharge</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Mobile Phone Number</label>
              <input
                type="tel"
                placeholder="+1 (555) 000-0000"
                className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-xl px-4 py-2.5 text-xs focus:outline-none text-foreground"
                value={phoneNum}
                onChange={e => setPhoneNum(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Network Operator</label>
              <select
                value={operator}
                onChange={e => setOperator(e.target.value)}
                className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-xl px-4 py-2.5 text-xs focus:outline-none"
              >
                <option value="Verizon">Verizon Wireless</option>
                <option value="AT&T">AT&T Mobility</option>
                <option value="T-Mobile">T-Mobile US</option>
                <option value="Mint Mobile">Mint Mobile</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Select Recharge Plan</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { val: '15', desc: '5 GB High Speed Data, Talk & Text - 30 Days' },
                { val: '30', desc: '15 GB High Speed Data, Talk & Text - 30 Days' },
                { val: '45', desc: 'Unlimited High Speed Data - 30 Days' }
              ].map(plan => (
                <label
                  key={plan.val}
                  className={`p-4 border rounded-2xl cursor-pointer flex flex-col justify-between hover:border-indigo-500 transition-all ${rechargePlan === plan.val ? 'border-indigo-600 bg-indigo-600/5' : 'border-border bg-secondary/20'}`}
                >
                  <input
                    type="radio"
                    name="mobilePlan"
                    value={plan.val}
                    checked={rechargePlan === plan.val}
                    onChange={e => setRechargePlan(e.target.value)}
                    className="sr-only"
                  />
                  <div>
                    <div className="text-sm font-extrabold text-slate-900 dark:text-white">${plan.val}.00</div>
                    <p className="text-[9px] text-slate-400 mt-1 font-medium leading-relaxed">{plan.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border flex justify-between items-center">
            <span className="text-xs text-slate-400 font-medium">Wallet Balance: {formatCurrency(walletBalance)}</span>
            <button
              type="submit"
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-lg active:scale-95 transition-all"
            >
              Recharge Mobile Account
            </button>
          </div>
        </form>
      )}

      {/* 4-Digit Security OTP Modal for Bills & Recharge */}
      <AnimatePresence>
        {showOtpModal && pendingBillPayment && (
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 z-[110]">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-slate-200/50 dark:border-white/10 shadow-2xl p-6 sm:p-8 space-y-6 relative"
            >
              <div className="text-center space-y-2">
                <div className="w-14 h-14 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto text-white shadow-lg shadow-indigo-500/20">
                  <Shield className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Security OTP Verification</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Enter the 4-digit security code to confirm authorization for this bill payment.
                </p>
              </div>

              <div className="p-3.5 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center gap-3">
                <Bell className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 animate-bounce" />
                <div className="text-xs font-semibold text-indigo-900 dark:text-indigo-200">
                  {resendNotice}
                </div>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200/50 dark:border-white/5 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Payment Amount:</span>
                  <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                    {formatCurrency(pendingBillPayment.amt)}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Category / Destination:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {pendingBillPayment.type === 'utility' ? (biller || utilityType) : `${operator} (${phoneNum})`}
                  </span>
                </div>
              </div>

              <form onSubmit={handleVerifyAndExecuteBill} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center mb-2">
                    Enter 4-Digit Security OTP
                  </label>
                  <input
                    type="text"
                    maxLength={4}
                    autoFocus
                    className="w-full bg-slate-100 dark:bg-slate-800/60 border border-slate-300 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-center text-2xl font-black tracking-[0.8em] text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-all font-mono"
                    placeholder="••••"
                    value={enteredOtp}
                    onChange={e => setEnteredOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    required
                  />
                </div>

                {otpError && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl text-xs text-center font-semibold">
                    {otpError}
                  </div>
                )}

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-400">Didn't receive code?</span>
                  <button
                    type="button"
                    onClick={() => {
                      const newCode = generateOtpCode();
                      setResendNotice(`📱 New SMS Code Sent: ${newCode}`);
                    }}
                    className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                  >
                    Resend New OTP 🔄
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowOtpModal(false);
                      setEnteredOtp('');
                      setOtpError('');
                    }}
                    className="py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-2xl transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading || enteredOtp.length !== 4}
                    className="py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs rounded-2xl shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-1.5"
                  >
                    {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Verify & Pay Bill 🧾'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function QrView({ profile, onScanSuccess }) {
  const [amount, setAmount] = useState('0.00');
  const [currency, setCurrency] = useState('USD');
  const [desc, setDesc] = useState('Merchant Subscription Ref');
  const [activeScannerTab, setActiveScannerTab] = useState('camera'); // camera, upload
  
  const merchantName = profile.full_name || 'Alexander Bisht';
  const merchantEmail = profile.email || 'admin@antipay.io';

  const payload = {
    app: "SimplePay",
    type: "PAYMENT_REQUEST",
    user_id: profile.user_id || 'USR-90218',
    merchant_name: merchantName,
    email: merchantEmail,
    amount: parseFloat(amount) || 0.00,
    currency: currency,
    description: desc,
    created_at: new Date().toISOString()
  };

  const encodedPayload = encodeURIComponent(JSON.stringify(payload));
  const qrImgSrc = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodedPayload}&color=000000&bgcolor=ffffff`;

  const copyLink = () => {
    const link = `https://simplepay.io/pay?user_id=${payload.user_id}&to=${encodeURIComponent(merchantName)}&amount=${amount}&currency=${currency}`;
    navigator.clipboard.writeText(link);
    alert('Unique paylink copied!');
  };

  // Run file decoder
  const handleUploadScan = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    // Simulate reader or invoke scanning lib
    if (window.Html5Qrcode) {
      const html5QrCode = new Html5Qrcode("scanner-viewport");
      html5QrCode.scanFile(file, true)
        .then(decodedText => {
          let parsed = JSON.parse(decodedText);
          alert('Scanned QR data successfully');
          onScanSuccess(parsed);
        })
        .catch(err => {
          alert('Decode error. Make sure it is a valid SimplePay request QR.');
        });
    } else {
      // Mock validation in sandbox context if HTML5Qrcode scanner library load fails
      setTimeout(() => {
        onScanSuccess({ merchant_name: 'Seed Merchant', amount: 250.00, currency: 'USD', description: 'Sample QR Import' });
      }, 500);
    }
  };

  // Launch camera
  useEffect(() => {
    let html5QrCode = null;
    let isMounted = true;

    if (activeScannerTab === 'camera' && window.Html5Qrcode) {
      try {
        html5QrCode = new Html5Qrcode("scanner-viewport");
        html5QrCode.start(
          { facingMode: "environment" },
          {
            fps: 15,
            qrbox: (width, height) => {
              const min = Math.min(width, height);
              return { width: Math.floor(min * 0.7), height: Math.floor(min * 0.7) };
            }
          },
          (decodedText) => {
            let parsedData;
            try {
              parsedData = JSON.parse(decodedText);
            } catch (e) {
              parsedData = {
                app: "SimplePay",
                type: "PAYMENT_REQUEST",
                merchant_name: "Scanned QR",
                amount: 0.00,
                currency: "USD",
                description: decodedText
              };
            }
            if (isMounted) {
              onScanSuccess(parsedData);
            }
          },
          (errorMessage) => {
            // Ignore scan failure logs
          }
        ).catch(err => {
          console.warn("Environmental camera start failed, trying default camera...", err);
          if (isMounted) {
            html5QrCode.start(
              {},
              {
                fps: 15,
                qrbox: (width, height) => {
                  const min = Math.min(width, height);
                  return { width: Math.floor(min * 0.7), height: Math.floor(min * 0.7) };
                }
              },
              (decodedText) => {
                let parsedData;
                try {
                  parsedData = JSON.parse(decodedText);
                } catch (e) {
                  parsedData = {
                    app: "SimplePay",
                    type: "PAYMENT_REQUEST",
                    merchant_name: "Scanned QR",
                    amount: 0.00,
                    currency: "USD",
                    description: decodedText
                  };
                }
                if (isMounted) {
                  onScanSuccess(parsedData);
                }
              },
              () => {}
            ).catch(err2 => {
              console.error("Default camera startup failed:", err2);
            });
          }
        });
      } catch (e) {
        console.error("Scanner setup failed:", e);
      }
    }

    return () => {
      isMounted = false;
      if (html5QrCode) {
        try {
          if (html5QrCode.isScanning) {
            html5QrCode.stop().catch(err => console.warn("Failed to stop scanner on unmount:", err));
          }
        } catch (e) {}
      }
    };
  }, [activeScannerTab]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      {/* QR Generator */}
      <div className="bg-white/70 dark:bg-slate-900/60 glass rounded-[32px] p-6 shadow-sm text-center">
        <h3 className="text-base font-extrabold tracking-tight mb-6 flex justify-center gap-2"><QrCode className="w-5 h-5 text-blue-500" /> Receiver QR Generator</h3>
        
        <div className="bg-white p-5 rounded-[24px] inline-block border border-slate-200/50 shadow-md mb-6">
          <img src={qrImgSrc} alt="Invoice QR" className="w-[180px] h-[180px] mx-auto rounded-lg" />
        </div>

        <div className="text-2xl font-black text-slate-800 dark:text-white mb-1">
          {formatCurrency(payload.amount, currency)}
        </div>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-6">Pay to: {merchantName}</p>

        <div className="space-y-4 text-left border-t border-slate-100 dark:border-white/5 pt-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Amount</label>
              <input type="number" step="0.01" className="w-full bg-slate-100/50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-500" value={amount} onChange={e=>setAmount(e.target.value)} />
            </div>
            <div>
              <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Currency</label>
              <select className="w-full bg-slate-100/50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-500" value={currency} onChange={e=>setCurrency(e.target.value)}>
                <option value="USD">USD ($)</option><option value="EUR">EUR (€)</option><option value="GBP">GBP (£)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Reference Note</label>
            <input type="text" className="w-full bg-slate-100/50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-500" value={desc} onChange={e=>setDesc(e.target.value)} />
          </div>
        </div>

        <div className="flex gap-3 justify-center mt-6">
          <a href={qrImgSrc} download={`simplepay-qr-${payload.user_id}.png`} className="flex-1 py-2.5 bg-blue-600 text-white text-xs font-bold rounded-xl shadow-lg hover:opacity-95 text-center">Download Image</a>
          <button onClick={copyLink} className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl border border-slate-200/50 dark:border-white/5">Copy Link</button>
        </div>
      </div>

      {/* QR Scanner */}
      <div className="bg-white/70 dark:bg-slate-900/60 glass rounded-[32px] p-6 shadow-sm">
        <h3 className="text-base font-extrabold tracking-tight mb-6 flex gap-2"><Camera className="w-5 h-5 text-blue-500" /> Scanner Terminal</h3>
        
        <div className="flex gap-2 p-1 bg-slate-100/50 dark:bg-slate-800/40 rounded-xl mb-6">
          <button onClick={()=>setActiveScannerTab('camera')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${activeScannerTab === 'camera' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' : 'text-slate-400'}`}>Camera</button>
          <button onClick={()=>setActiveScannerTab('upload')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${activeScannerTab === 'upload' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' : 'text-slate-400'}`}>Upload File</button>
        </div>

        <div className="aspect-square max-h-[360px] w-full rounded-[24px] bg-slate-950 flex flex-col items-center justify-center border border-slate-200/20 relative overflow-hidden">
          {activeScannerTab === 'camera' ? (
            <div className="relative w-full h-full">
              <div id="scanner-viewport" className="w-full h-full" />
              {/* Premium scanner guidelines overlay */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-[180px] h-[180px] border border-white/10 rounded-2xl relative shadow-[0_0_0_9999px_rgba(15,23,42,0.65)]">
                  {/* Glowing corners */}
                  <div className="absolute top-0 left-0 w-5 h-5 border-t-4 border-l-4 border-pink-500 -mt-1 -ml-1 rounded-tl-md" />
                  <div className="absolute top-0 right-0 w-5 h-5 border-t-4 border-r-4 border-pink-500 -mt-1 -mr-1 rounded-tr-md" />
                  <div className="absolute bottom-0 left-0 w-5 h-5 border-b-4 border-l-4 border-pink-500 -mb-1 -ml-1 rounded-bl-md" />
                  <div className="absolute bottom-0 right-0 w-5 h-5 border-b-4 border-r-4 border-pink-500 -mb-1 -mr-1 rounded-br-md" />
                  
                  {/* Pulsing scanner laser line */}
                  <div className="absolute left-2 right-2 h-[3px] bg-gradient-to-r from-transparent via-pink-500 to-transparent shadow-[0_0_10px_rgba(236,72,153,0.85)] scanner-laser" />
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center p-6 space-y-4">
              <Upload className="w-8 h-8 text-blue-500 mx-auto" />
              <div className="text-xs font-bold text-slate-400">Upload and scan invoice image</div>
              <input type="file" accept="image/*" className="hidden" id="file-qr" onChange={handleUploadScan} />
              <button onClick={()=>document.getElementById('file-qr').click()} className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-md">Select Image File</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProfileView({ 
  token,
  profile, 
  refreshData,
  securitySettings,
  setSecuritySettings,
  appSettings,
  setAppSettings,
  darkMode,
  toggleTheme
}) {
  const [name, setName] = useState(profile.full_name || '');
  const [email, setEmail] = useState(profile.email || '');
  const [org, setOrg] = useState(profile.organization || '');
  const [mobile, setMobile] = useState(profile.mobile_number || localStorage.getItem('simplepay_mobile_number') || '');
  const [selectedCurrency, setSelectedCurrency] = useState(profile.currency || appSettings.currency || 'INR');

  const handleCurrencyChange = (newCurr) => {
    setSelectedCurrency(newCurr);
    setAppSettings(prev => ({ ...prev, currency: newCurr }));
    try {
      const saved = localStorage.getItem('simplepay_app_settings');
      const parsed = saved ? JSON.parse(saved) : {};
      parsed.currency = newCurr;
      localStorage.setItem('simplepay_app_settings', JSON.stringify(parsed));
    } catch (e) {}
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/proxy/profile', {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          full_name: name,
          email: email,
          organization: org,
          mobile_number: mobile,
          currency: selectedCurrency
        })
      });
      if (res.ok) {
        alert('✅ Profile details updated!');
        setAppSettings(prev => ({ ...prev, currency: selectedCurrency }));
        refreshData();
        localStorage.setItem('simplepay_mobile_number', mobile);
      }
    } catch(err){}
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      {/* Profile Form */}
      <div className="bg-card/45 border border-border glass rounded-[32px] p-6 shadow-sm">
        <h3 className="text-base font-extrabold tracking-tight mb-6">Profile Settings</h3>
        
        <form onSubmit={handleUpdate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Merchant Name</label>
              <input type="text" className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-indigo-500 text-foreground" value={name} onChange={e=>setName(e.target.value)} required />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Email Handle</label>
              <input type="email" className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-indigo-500 text-foreground" value={email} onChange={e=>setEmail(e.target.value)} required />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Company / Organization</label>
            <input type="text" className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-indigo-500 text-foreground" value={org} onChange={e=>setOrg(e.target.value)} required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Mobile Number</label>
              <input type="text" value={mobile} onChange={e => setMobile(e.target.value)} placeholder="e.g. 9876543210" className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-indigo-500 text-foreground" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Default Account Currency</label>
              <select value={selectedCurrency} onChange={e => handleCurrencyChange(e.target.value)} className="w-full bg-secondary/50 dark:bg-secondary/40 border border-border rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-indigo-500 text-foreground">
                <option value="INR">INR (₹ Indian Rupee)</option>
                <option value="USD">USD ($ US Dollar)</option>
                <option value="EUR">EUR (€ Euro)</option>
                <option value="GBP">GBP (£ British Pound)</option>
              </select>
            </div>
          </div>

          <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-lg mt-6 active:scale-95 transition-all">Save Profile Changes</button>
        </form>
      </div>

      {/* Security Credentials */}
      <div className="space-y-6">
        {/* Security configuration */}
        <div className="bg-card/45 border border-border glass rounded-[32px] p-6 shadow-sm">
          <h3 className="text-base font-extrabold tracking-tight mb-6">Security configuration</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-secondary/30 p-4 rounded-2xl border border-border">
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Enable PIN Lockout Cooldown</div>
                <p className="text-[10px] text-slate-400 mt-0.5">Enforce a 5-attempt limit before a 30-sec lockout timer</p>
              </div>
              <input 
                type="checkbox" 
                className="w-4.5 h-4.5 rounded accent-indigo-600 cursor-pointer" 
                checked={securitySettings.pinEnabled}
                onChange={e => setSecuritySettings(prev => ({ ...prev, pinEnabled: e.target.checked }))}
              />
            </div>

            <div className="flex justify-between items-center bg-secondary/30 p-4 rounded-2xl border border-border">
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Biometric Unlock Toggle</div>
                <p className="text-[10px] text-slate-400 mt-0.5">Prompt fingerprint scanning on mobile transactions</p>
              </div>
              <input 
                type="checkbox" 
                className="w-4.5 h-4.5 rounded accent-indigo-600 cursor-pointer" 
                checked={securitySettings.biometricEnabled}
                onChange={e => setSecuritySettings(prev => ({ ...prev, biometricEnabled: e.target.checked }))}
              />
            </div>
          </div>
        </div>

        {/* App Settings configuration */}
        <div className="bg-card/45 border border-border glass rounded-[32px] p-6 shadow-sm space-y-4">
          <h3 className="text-base font-extrabold tracking-tight">App configuration</h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 items-center bg-secondary/30 p-4 rounded-2xl border border-border">
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Display Language</div>
                <p className="text-[10px] text-slate-400 mt-0.5">Preferred localization context</p>
              </div>
              <select
                value={appSettings.language}
                onChange={e => setAppSettings(prev => ({ ...prev, language: e.target.value }))}
                className="bg-card border border-border rounded-xl px-3 py-2 text-xs focus:outline-none w-full text-foreground"
              >
                <option value="English">English (US)</option>
                <option value="Spanish">Spanish (ES)</option>
                <option value="French">French (FR)</option>
                <option value="Hindi">Hindi (IN)</option>
              </select>

                {/* Currency Selector */}
                <div className="grid grid-cols-2 gap-4 items-center bg-secondary/30 p-4 rounded-2xl border border-border mt-4">
                  <div>
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Display Currency</div>
                    <p className="text-[10px] text-slate-400 mt-0.5">Preferred currency for amounts</p>
                  </div>
                  <select
                    value={selectedCurrency}
                    onChange={e => handleCurrencyChange(e.target.value)}
                    className="bg-card border border-border rounded-xl px-3 py-2 text-xs focus:outline-none w-full text-foreground"
                  >
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                  </select>
                </div>
            </div>

            <div className="flex justify-between items-center bg-secondary/30 p-4 rounded-2xl border border-border">
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Push Notifications</div>
                <p className="text-[10px] text-slate-400 mt-0.5">Instant browser alerts for incoming requests</p>
              </div>
              <input 
                type="checkbox" 
                className="w-4.5 h-4.5 rounded accent-indigo-600 cursor-pointer" 
                checked={appSettings.pushEnabled}
                onChange={e => setAppSettings(prev => ({ ...prev, pushEnabled: e.target.checked }))}
              />
            </div>

            <div className="flex justify-between items-center bg-secondary/30 p-4 rounded-2xl border border-border">
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Email statements</div>
                <p className="text-[10px] text-slate-400 mt-0.5">Receive immediate receipt statements in inbox</p>
              </div>
              <input 
                type="checkbox" 
                className="w-4.5 h-4.5 rounded accent-indigo-600 cursor-pointer" 
                checked={appSettings.emailAlerts}
                onChange={e => setAppSettings(prev => ({ ...prev, emailAlerts: e.target.checked }))}
              />
            </div>

            <div className="flex justify-between items-center bg-secondary/30 p-4 rounded-2xl border border-border">
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Dark Mode Interface</div>
                <p className="text-[10px] text-slate-400 mt-0.5">Toggle sleek high-contrast dark theme background</p>
              </div>
              <input 
                type="checkbox" 
                className="w-4.5 h-4.5 rounded accent-indigo-600 cursor-pointer" 
                checked={darkMode}
                onChange={toggleTheme}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



// Utility: format currency
function formatCurrency(amount, currency) {
  const cur = currency || (() => {
    try {
      const saved = localStorage.getItem('simplepay_app_settings');
      const settings = saved ? JSON.parse(saved) : {};
      return settings.currency || getCurrencyForLocale();
    } catch (e) {
      return getCurrencyForLocale();
    }
  })();

  const formatter = new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: cur,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return formatter.format(parseFloat(amount || 0));
}









