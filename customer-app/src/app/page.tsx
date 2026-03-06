// @ts-nocheck
"use client";

import React, { useState, useEffect } from "react";
import {
  Home,
  Search,
  MapPin,
  Calculator,
  User,
  Bell,
  ChevronRight,
  Briefcase,
  Box,
  Archive,
  Plane,
  ArrowRight,
  Menu,
  ChevronLeft,
  Scan,
  Clock,
  MessageCircle,
  Truck,
  CheckCircle2,
  ShieldCheck,
  Info,
  Lock,
  Building2,
  FileText,
  UploadCloud,
  Mail,
  Phone,
  Scale,
  Maximize,
  Globe,
  Zap,
  Navigation,
  Loader2,
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  Calendar,
  HelpCircle,
  X,
  Plus,
  Settings,
  LogOut,
  Coins,
  Gift,
  Copy,
  Share2,
  Edit3,
  Trash2,
  HeartHandshake,
  Headset,
  Ticket,
  Send,
  PhoneCall,
} from "lucide-react";

// --- Global Styles Injection ---
const StyleLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;700;800;900&display=swap');
    
    :root {
      /* Brand Palette */
      --transit-mauve: #a767a7;
      --express-yellow: #f7bd1e;
      --cargo-grey: #414042;
      --clearpath-white: #ffffff;
      
      /* UI Tints */
      --bg-soft: #f6eff6;
    }

    * {
      font-family: 'Gotham', 'Montserrat', sans-serif !important;
    }

    .scrollbar-hide::-webkit-scrollbar {
      display: none;
    }
    
    .animate-float {
      animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
      100% { transform: translateY(0px); }
    }

    .pulse-btn {
      animation: shadowPulse 2s infinite;
    }

    @keyframes shadowPulse {
      0% { box-shadow: 0 0 0 0 rgba(167, 103, 167, 0.4); }
      70% { box-shadow: 0 0 0 15px rgba(167, 103, 167, 0); }
      100% { box-shadow: 0 0 0 0 rgba(167, 103, 167, 0); }
    }
  `}</style>
);

// --- Custom Components ---

const AvaanLogo = ({ dark = true }) => (
  <div
    className={`flex items-center font-extrabold text-[26px] tracking-tighter select-none ${dark ? "text-[#a767a7]" : "text-white"}`}
  >
    <span>av</span>
    <div className="relative mx-0.5">
      <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-[#f7bd1e] absolute -top-2 left-1/2 -translate-x-1/2 drop-shadow-sm"></div>
      <span>aa</span>
    </div>
    <span>n</span>
  </div>
);

// --- Skeleton Loaders ---
const Skeleton = ({ className }) => (
  <div className={`animate-pulse bg-[#f6eff6] ${className}`}></div>
);

const App = () => {
  // Navigation & App State
  const [appState, setAppState] = useState("splash"); // splash -> main -> login -> otp -> profile1 -> profile2 -> main
  const [currentPage, setCurrentPage] = useState("home");
  const [activeTab, setActiveTab] = useState("home");
  const [selectedDocket, setSelectedDocket] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [trackMethod, setTrackMethod] = useState("id"); // 'id' or 'barcode'
  const [isFabOpen, setIsFabOpen] = useState(false);

  // Account State
  const [activeProfileTab, setActiveProfileTab] = useState("menu"); // menu, details, orders, addresses, coins, refer
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Global Wallet State
  const [walletBalance, setWalletBalance] = useState(2440.0);
  const [walletSpent, setWalletSpent] = useState(1930.0);
  const [walletTransactions, setWalletTransactions] = useState([
    {
      id: 1,
      type: "spent",
      title: "Shipment #DKT-992",
      date: "2024-02-22",
      amount: 450,
    },
    {
      id: 2,
      type: "added",
      title: "Wallet Top Up",
      date: "2024-02-20",
      amount: 2000,
    },
    {
      id: 3,
      type: "spent",
      title: "Smart-Box Order",
      date: "2024-02-18",
      amount: 150,
    },
    {
      id: 4,
      type: "spent",
      title: "International Freight",
      date: "2024-02-15",
      amount: 1250,
    },
  ]);

  // Global Support Tickets State
  const [supportTickets, setSupportTickets] = useState([
    {
      id: "TKT-8901",
      subject: "Delay in pickup for DKT-992",
      date: "2024-02-24",
      status: "In Process",
      type: "Personal",
    },
    {
      id: "TKT-8842",
      subject: "GST Invoice discrepancy",
      date: "2024-01-15",
      status: "Resolved",
      type: "Business",
    },
  ]);

  // Global Mock Data for Account Features
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: "Home",
      name: "Rahul Sharma",
      address: "123 Palm Avenue, Andheri West, Mumbai, Maharashtra 400053",
      phone: "+91 98765 43210",
    },
    {
      id: 2,
      type: "Work",
      name: "TechCorp Logistics",
      address: "Block B, Sector 4, Cyber City, Gurugram, Haryana 122001",
      phone: "+91 91234 56789",
    },
    {
      id: 3,
      type: "Other",
      name: "Ravi Kumar",
      address: "45 Lake View Road, Powai, Mumbai, Maharashtra 400076",
      phone: "+91 99887 76655",
    },
    {
      id: 4,
      type: "Work",
      name: "Branch Office",
      address: "12 Tech Park, Whitefield, Bangalore, Karnataka 560066",
      phone: "+91 98765 12345",
    },
    {
      id: 5,
      type: "Home",
      name: "Parent House",
      address: "88 Heritage Layout, Pune, Maharashtra 411001",
      phone: "+91 99999 88888",
    },
  ]);

  const [coinBalance, setCoinBalance] = useState(1250);
  const [coinHistory, setCoinHistory] = useState([
    {
      id: 1,
      type: "earned",
      title: "Referral Bonus (John D.)",
      date: "2024-02-28",
      amount: 500,
      expiry: "2024-08-28",
    },
    {
      id: 2,
      type: "spent",
      title: "Discount on #DKT-992",
      date: "2024-02-22",
      amount: 250,
      expiry: "-",
    },
    {
      id: 3,
      type: "earned",
      title: "First Booking Bonus",
      date: "2024-01-15",
      amount: 1000,
      expiry: "2024-07-15",
    },
    {
      id: 4,
      type: "earned",
      title: "Referral Bonus (Sara W.)",
      date: "2024-01-10",
      amount: 500,
      expiry: "2024-07-10",
    },
    {
      id: 5,
      type: "spent",
      title: "Discount on #DKT-881",
      date: "2023-12-20",
      amount: 150,
      expiry: "-",
    },
    {
      id: 6,
      type: "earned",
      title: "Festival Offer",
      date: "2023-11-05",
      amount: 200,
      expiry: "2024-05-05",
    },
    {
      id: 7,
      type: "spent",
      title: "Discount on #DKT-554",
      date: "2023-10-12",
      amount: 100,
      expiry: "-",
    },
  ]);

  const [mockOrders, setMockOrders] = useState([
    {
      id: "DKT-9928341",
      date: "22 Feb 2024",
      status: "In Transit",
      items: "2 Packages",
      total: 450,
    },
    {
      id: "DKT-8810293",
      date: "15 Jan 2024",
      status: "Delivered",
      items: "1 Baggage",
      total: 850,
    },
    {
      id: "DKT-7721904",
      date: "10 Dec 2023",
      status: "Delivered",
      items: "1 Smart-Box",
      total: 150,
    },
    {
      id: "DKT-6639201",
      date: "05 Nov 2023",
      status: "Delivered",
      items: "3 Packages",
      total: 1200,
    },
    {
      id: "DKT-5548392",
      date: "12 Oct 2023",
      status: "Delivered",
      items: "1 Baggage",
      total: 600,
    },
    {
      id: "DKT-4457483",
      date: "28 Sep 2023",
      status: "Delivered",
      items: "2 Smart-Boxes",
      total: 400,
    },
  ]);

  // Splash Screen Logic
  useEffect(() => {
    if (appState === "splash") {
      const timer = setTimeout(() => {
        setAppState("main");
        simulateLoading();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [appState]);

  // Loading Simulation for Skeleton Screens
  const simulateLoading = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 800);
  };

  const navigateTo = (page) => {
    if (currentPage !== page) {
      setCurrentPage(page);
      setActiveTab(
        page === "detail" ? "track" : page === "account" ? "user" : page,
      );
      simulateLoading();
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowLogoutModal(false);
    setActiveTab("home");
    setCurrentPage("home");
    setAppState("main");
  };

  // Authentication Guard
  const requireAuth = (callback) => {
    if (isAuthenticated) {
      callback();
    } else {
      setAppState("login");
    }
  };

  // User Profile Data
  const [profile, setProfile] = useState({
    username: "Rahul Sharma",
    email: "rahul.s@example.com",
    purpose: "Personal", // Personal or Business
    companyName: "",
    monthlyPackages: "",
    gstNumber: "",
    companyPhone: "",
    preferredAddress: "",
    companyAddress: "",
    kycStatus: "pending",
  });

  // Utility to format dates consistently
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    if (isNaN(date)) return dateString;
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // --- Views ---

  const LoginView = () => (
    <div className="h-full flex flex-col p-[24px] bg-[#a767a7] text-white animate-in fade-in duration-500">
      <div className="mt-[32px] flex justify-center">
        <AvaanLogo dark={false} />
      </div>
      <div className="mt-[32px]">
        <h1 className="text-[36px] font-bold leading-tight">
          Welcome to the future of logistics.
        </h1>
        <p className="mt-[6px] text-[16px] text-white/90">
          Seamless shipping for you and your business.
        </p>
      </div>
      <div className="mt-auto space-y-[12px] pb-[32px]">
        <div className="bg-white/20 p-2 rounded-2xl flex border border-white/30 backdrop-blur-sm">
          <div className="bg-[#414042]/10 px-[12px] py-[6px] rounded-xl flex items-center text-[16px] font-bold">
            +91
          </div>
          <input
            type="tel"
            placeholder="Enter mobile number"
            className="bg-transparent flex-1 px-[12px] outline-none placeholder:text-white/60 font-semibold text-[16px]"
          />
        </div>
        <button
          onClick={() => setAppState("otp")}
          className="w-full bg-[#f7bd1e] text-[#414042] py-[12px] rounded-2xl font-bold text-[16px] shadow-xl shadow-black/10 active:scale-95 transition-transform"
        >
          Send OTP
        </button>
      </div>
    </div>
  );

  const OTPView = () => (
    <div className="h-full flex flex-col p-[24px] bg-white animate-in slide-in-from-right duration-300">
      <button onClick={() => setAppState("login")} className="text-[#a767a7]">
        <ChevronLeft size={24} />
      </button>
      <div className="mt-[24px]">
        <h2 className="text-[26px] font-bold text-[#a767a7]">
          Verify Identity
        </h2>
        <p className="text-[16px] text-gray-500 mt-[6px]">
          Enter the 4-digit code sent to your mobile.
        </p>
      </div>
      <div className="mt-[32px] flex justify-between space-x-[12px]">
        {[0, 1, 2, 3].map((i) => (
          <input
            key={i}
            type="text"
            maxLength="1"
            className="w-14 h-14 bg-[#f6eff6] border border-transparent rounded-2xl text-center text-[26px] font-bold text-[#a767a7] outline-none focus:border-[#a767a7]/30 focus:bg-white transition-colors"
          />
        ))}
      </div>
      <button
        onClick={() => setAppState("profile1")}
        className="mt-[32px] w-full bg-[#a767a7] text-white py-[12px] rounded-2xl font-bold text-[16px] shadow-xl shadow-[#a767a7]/30"
      >
        Verify & Continue
      </button>
      <p className="mt-[20px] text-center text-[13px] text-gray-400">
        Didn't receive code?{" "}
        <span className="text-[#a767a7] font-bold">Resend</span>
      </p>
    </div>
  );

  const ProfileStep1 = () => (
    <div className="h-full flex flex-col p-[24px] bg-white overflow-y-auto scrollbar-hide animate-in slide-in-from-bottom-8 duration-500">
      <div className="mt-[12px]">
        <h2 className="text-[26px] font-bold text-[#a767a7]">
          Complete Profile
        </h2>
        <p className="text-[16px] text-gray-500 mt-[6px]">
          Tell us a bit about yourself.
        </p>
      </div>

      <div className="mt-[24px] space-y-[20px]">
        <div>
          <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest ml-1 block mb-[6px]">
            Username
          </label>
          <div className="relative">
            <User
              className="absolute left-[12px] top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              value={profile.username}
              onChange={(e) =>
                setProfile({ ...profile, username: e.target.value })
              }
              placeholder="e.g. Rahul Sharma"
              className="w-full bg-[#f6eff6] rounded-[24px] py-[12px] pl-[40px] pr-[12px] text-[16px] text-[#414042] outline-none border border-transparent focus:border-[#a767a7]/30 focus:bg-white transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest ml-1 block mb-[6px]">
            Email Address
          </label>
          <div className="relative">
            <Mail
              className="absolute left-[12px] top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              value={profile.email}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
              placeholder="rahul@example.com"
              className="w-full bg-[#f6eff6] rounded-[24px] py-[12px] pl-[40px] pr-[12px] text-[16px] text-[#414042] outline-none border border-transparent focus:border-[#a767a7]/30 focus:bg-white transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest ml-1 block mb-[6px]">
            Primary Purpose
          </label>
          <div className="grid grid-cols-2 gap-[12px] mt-[6px]">
            {["Personal", "Business"].map((type) => (
              <button
                key={type}
                onClick={() => setProfile({ ...profile, purpose: type })}
                className={`py-[12px] rounded-[24px] border-[1.5px] transition-all font-bold text-[16px] ${profile.purpose === type ? "bg-[#a767a7] border-[#a767a7] text-white shadow-lg shadow-[#a767a7]/20" : "bg-white border-[#f6eff6] text-gray-400 hover:border-[#a767a7]/30"}`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => setAppState("profile2")}
        className="mt-[32px] w-full bg-[#a767a7] text-white py-[12px] rounded-[24px] font-bold text-[16px] shadow-lg shadow-[#a767a7]/30"
      >
        Next Step
      </button>
    </div>
  );

  const ProfileStep2 = () => (
    <div className="h-full flex flex-col p-[24px] bg-white overflow-y-auto scrollbar-hide animate-in slide-in-from-right duration-400">
      <button
        onClick={() => setAppState("profile1")}
        className="text-[#a767a7] mb-[20px]"
      >
        <ChevronLeft size={24} />
      </button>

      {profile.purpose === "Business" ? (
        <div className="space-y-[20px]">
          <div>
            <h2 className="text-[26px] font-bold text-[#a767a7]">
              Business KYC
            </h2>
            <p className="text-[16px] text-gray-500 mt-[6px]">
              Let's verify your company details.
            </p>
          </div>

          <div className="space-y-[12px]">
            <div className="space-y-[6px]">
              <label className="text-[13px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                Company Details
              </label>
              <input
                placeholder="Registered Company Name"
                className="w-full bg-[#f6eff6] rounded-[24px] py-[12px] px-[20px] text-[16px] text-[#414042] outline-none border border-transparent focus:border-[#a767a7]/30 focus:bg-white transition-colors"
                onChange={(e) =>
                  setProfile({ ...profile, companyName: e.target.value })
                }
              />
              <div className="flex gap-[12px]">
                <input
                  placeholder="GSTIN"
                  className="w-1/2 bg-[#f6eff6] rounded-[24px] py-[12px] px-[20px] text-[16px] text-[#414042] outline-none border border-transparent focus:border-[#a767a7]/30 focus:bg-white transition-colors"
                  onChange={(e) =>
                    setProfile({ ...profile, gstNumber: e.target.value })
                  }
                />
                <input
                  placeholder="Monthly Vol."
                  className="w-1/2 bg-[#f6eff6] rounded-[24px] py-[12px] px-[20px] text-[16px] text-[#414042] outline-none border border-transparent focus:border-[#a767a7]/30 focus:bg-white transition-colors"
                  onChange={(e) =>
                    setProfile({ ...profile, monthlyPackages: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-[6px]">
              <label className="text-[13px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                Contact & Address
              </label>
              <input
                placeholder="Company Phone Number"
                className="w-full bg-[#f6eff6] rounded-[24px] py-[12px] px-[20px] text-[16px] text-[#414042] outline-none border border-transparent focus:border-[#a767a7]/30 focus:bg-white transition-colors"
                onChange={(e) =>
                  setProfile({ ...profile, companyPhone: e.target.value })
                }
              />
              <textarea
                placeholder="Registered Company Address"
                className="w-full bg-[#f6eff6] rounded-[24px] py-[12px] px-[20px] text-[16px] text-[#414042] outline-none h-24 resize-none border border-transparent focus:border-[#a767a7]/30 focus:bg-white transition-colors"
                onChange={(e) =>
                  setProfile({ ...profile, companyAddress: e.target.value })
                }
              />
            </div>

            <div className="bg-[#f6eff6]/50 border-[1.5px] border-dashed border-[#a767a7]/30 rounded-[24px] p-[20px] text-center space-y-[6px]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto text-[#a767a7] shadow-sm">
                <UploadCloud size={24} />
              </div>
              <h4 className="font-bold text-[#a767a7] text-[16px]">
                Upload Registration Docs
              </h4>
              <p className="text-[13px] text-gray-400">
                PDF, JPG or PNG (Max 5MB)
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-center items-center text-center space-y-[20px]">
          <div className="w-24 h-24 bg-[#f6eff6] rounded-full flex items-center justify-center text-[#a767a7]">
            <CheckCircle2 size={64} className="animate-float" />
          </div>
          <h2 className="text-[26px] font-bold text-[#a767a7]">All Set!</h2>
          <p className="text-[16px] text-[#414042]">
            Your personal profile is ready. You can start shipping immediately.
          </p>
        </div>
      )}

      <button
        onClick={() => {
          setIsAuthenticated(true);
          setActiveTab("home");
          setCurrentPage("home");
          setAppState("main");
          simulateLoading();
        }}
        className="mt-[32px] w-full bg-[#a767a7] text-white py-[12px] rounded-[24px] font-bold text-[16px] shadow-xl shadow-[#a767a7]/30"
      >
        Complete Registration
      </button>
    </div>
  );

  // --- Account Sub-Views ---

  const AccountMenuView = () => (
    <div className="space-y-[24px] pb-[32px] animate-in slide-in-from-right duration-300">
      <div className="flex items-center space-x-[12px] mt-[12px]">
        <button
          onClick={() => {
            setActiveTab("home");
            navigateTo("home");
          }}
          className="p-[6px] bg-white rounded-full text-[#a767a7] shadow-sm"
        >
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-[20px] font-bold text-[#414042]">My Account</h1>
      </div>

      <section className="flex items-center space-x-[16px]">
        <div className="w-16 h-16 bg-[#f7bd1e] rounded-full flex items-center justify-center text-[#414042] text-[24px] font-black shadow-md border-2 border-white">
          {profile.username.charAt(0)}
        </div>
        <div>
          <h1 className="text-[24px] font-bold text-[#414042] tracking-tight leading-tight">
            {profile.username}
          </h1>
          <p className="text-[#a767a7] text-[14px] font-medium">
            {profile.email}
          </p>
        </div>
      </section>

      <div className="bg-white rounded-[24px] shadow-sm border border-gray-50 overflow-hidden">
        {[
          {
            id: "details",
            icon: <User size={20} />,
            label: "My Profile",
            desc: "Personal & company info",
          },
          {
            id: "orders",
            icon: <Box size={20} />,
            label: "My Orders",
            desc: "Active & past shipments",
          },
          {
            id: "addresses",
            icon: <MapPin size={20} />,
            label: "Saved Addresses",
            desc: "Manage pickup & drop locations",
          },
          {
            id: "coins",
            icon: <Coins size={20} />,
            label: "Avaan Coins",
            desc: "View balance & history",
            badge: coinBalance,
          },
          {
            id: "refer",
            icon: <Gift size={20} />,
            label: "Refer & Earn",
            desc: "Invite friends, earn rewards",
          },
        ].map((item, idx, arr) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveProfileTab(item.id);
              simulateLoading();
            }}
            className={`w-full flex items-center justify-between p-[16px] hover:bg-[#f6eff6]/50 transition-colors ${idx !== arr.length - 1 ? "border-b border-gray-50" : ""}`}
          >
            <div className="flex items-center space-x-[16px]">
              <div className="w-10 h-10 rounded-xl bg-[#f6eff6] text-[#a767a7] flex items-center justify-center">
                {item.icon}
              </div>
              <div className="text-left">
                <h4 className="text-[15px] font-bold text-[#414042]">
                  {item.label}
                </h4>
                <p className="text-[12px] text-gray-400 mt-0.5">{item.desc}</p>
              </div>
            </div>
            <div className="flex items-center space-x-[12px]">
              {item.badge && (
                <span className="bg-[#f7bd1e]/20 text-[#f7bd1e] text-[12px] font-bold px-2 py-1 rounded-lg flex items-center">
                  <Coins size={12} className="mr-1" /> {item.badge}
                </span>
              )}
              <ChevronRight size={18} className="text-gray-300" />
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[24px] shadow-sm border border-gray-50 overflow-hidden">
        <button
          onClick={() => {
            navigateTo("support");
          }}
          className="w-full flex items-center justify-between p-[16px] hover:bg-[#f6eff6]/50 transition-colors border-b border-gray-50"
        >
          <div className="flex items-center space-x-[16px]">
            <div className="w-10 h-10 rounded-xl bg-gray-50 text-gray-500 flex items-center justify-center">
              <HelpCircle size={20} />
            </div>
            <div className="text-left">
              <h4 className="text-[15px] font-bold text-[#414042]">
                Support & FAQ
              </h4>
            </div>
          </div>
          <ChevronRight size={18} className="text-gray-300" />
        </button>
        <button
          onClick={() => setShowLogoutModal(true)}
          className="w-full flex items-center space-x-[16px] p-[16px] hover:bg-red-50 transition-colors text-red-500"
        >
          <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
            <LogOut size={20} />
          </div>
          <h4 className="text-[15px] font-bold">Logout securely</h4>
        </button>
      </div>
    </div>
  );

  const MyProfileView = () => (
    <div className="space-y-[20px] pb-[32px] animate-in slide-in-from-right duration-300">
      <div className="flex items-center space-x-[12px] mt-[12px]">
        <button
          onClick={() => setActiveProfileTab("menu")}
          className="p-[6px] bg-white rounded-full text-[#a767a7] shadow-sm"
        >
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-[20px] font-bold text-[#414042]">My Profile</h1>
      </div>

      <div className="bg-white p-[20px] rounded-[24px] shadow-sm border border-gray-50 space-y-[16px]">
        <div className="flex justify-center mb-[24px]">
          <div className="relative">
            <div className="w-24 h-24 bg-[#f7bd1e] rounded-full flex items-center justify-center text-[#414042] text-[36px] font-black shadow-md border-4 border-white">
              {profile.username.charAt(0)}
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#a767a7] rounded-full text-white flex items-center justify-center shadow-sm border-2 border-white">
              <Edit3 size={14} />
            </button>
          </div>
        </div>

        {[
          { label: "Full Name", value: profile.username },
          { label: "Email Address", value: profile.email },
          { label: "Phone Number", value: "+91 98765 43210" },
          { label: "Account Type", value: profile.purpose },
        ].map((field, idx) => (
          <div key={idx}>
            <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest ml-1">
              {field.label}
            </label>
            <div className="w-full bg-[#f6eff6] rounded-[16px] py-[12px] px-[16px] text-[15px] font-medium text-[#414042] mt-[4px]">
              {field.value}
            </div>
          </div>
        ))}

        <button className="w-full bg-[#a767a7] text-white py-[12px] rounded-[20px] font-bold text-[15px] shadow-md shadow-[#a767a7]/20 mt-[8px]">
          Save Changes
        </button>
      </div>
    </div>
  );

  const MyOrdersView = () => {
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const filteredOrders = mockOrders.filter((o) =>
      o.id.toLowerCase().includes(search.toLowerCase()),
    );

    // Pagination logic
    const itemsPerPage = 4;
    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
    const paginatedOrders = filteredOrders.slice(
      (page - 1) * itemsPerPage,
      page * itemsPerPage,
    );

    return (
      <div className="space-y-[20px] pb-[32px] animate-in slide-in-from-right duration-300">
        <div className="flex items-center space-x-[12px] mt-[12px]">
          <button
            onClick={() => setActiveProfileTab("menu")}
            className="p-[6px] bg-white rounded-full text-[#a767a7] shadow-sm"
          >
            <ChevronLeft size={20} />
          </button>
          <h1 className="text-[20px] font-bold text-[#414042]">My Orders</h1>
        </div>

        <div className="relative">
          <Search
            className="absolute left-[12px] top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search by docket or tracking ID..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full bg-white rounded-[20px] py-[12px] pl-[36px] pr-[12px] text-[14px] text-[#414042] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#a767a7]/30 border border-transparent"
          />
        </div>

        <div className="space-y-[12px]">
          {paginatedOrders.length > 0 ? (
            paginatedOrders.map((order, idx) => (
              <div
                key={idx}
                className="bg-white p-[16px] rounded-[24px] shadow-sm border border-gray-50 flex flex-col space-y-[12px]"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                      Docket ID
                    </span>
                    <h4 className="text-[16px] font-bold text-[#414042]">
                      {order.id}
                    </h4>
                  </div>
                  <span
                    className={`text-[11px] font-bold uppercase px-[8px] py-[4px] rounded-lg ${order.status === "Delivered" ? "bg-green-100 text-green-700" : "bg-[#f7bd1e]/20 text-[#f7bd1e]"}`}
                  >
                    {order.status}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-[12px] border-t border-gray-100">
                  <div className="flex items-center space-x-[12px] text-[13px] text-gray-500 font-medium">
                    <span className="flex items-center">
                      <Calendar size={14} className="mr-1" /> {order.date}
                    </span>
                    <span className="flex items-center">
                      <Box size={14} className="mr-1" /> {order.items}
                    </span>
                  </div>
                  <span className="text-[15px] font-bold text-[#a767a7]">
                    ₹{order.total}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-400 text-[14px] py-[20px]">
              No orders found.
            </p>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center pt-[10px]">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-[6px] bg-white rounded-full shadow-sm text-[#a767a7] disabled:opacity-30 disabled:shadow-none transition-opacity"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="text-[13px] font-bold text-gray-500">
                Page {page} of {totalPages}
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-[6px] bg-white rounded-full shadow-sm text-[#a767a7] disabled:opacity-30 disabled:shadow-none transition-opacity"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const SavedAddressesView = () => {
    const [page, setPage] = useState(1);

    // Pagination logic
    const itemsPerPage = 3;
    const totalPages = Math.ceil(addresses.length / itemsPerPage);
    const paginatedAddresses = addresses.slice(
      (page - 1) * itemsPerPage,
      page * itemsPerPage,
    );

    return (
      <div className="space-y-[20px] pb-[32px] animate-in slide-in-from-right duration-300 relative h-full">
        <div className="flex items-center space-x-[12px] mt-[12px]">
          <button
            onClick={() => setActiveProfileTab("menu")}
            className="p-[6px] bg-white rounded-full text-[#a767a7] shadow-sm"
          >
            <ChevronLeft size={20} />
          </button>
          <h1 className="text-[20px] font-bold text-[#414042]">
            Saved Addresses
          </h1>
        </div>

        <div className="space-y-[12px]">
          {paginatedAddresses.map((addr) => (
            <div
              key={addr.id}
              className="bg-white p-[16px] rounded-[24px] shadow-sm border border-gray-50 relative group"
            >
              <div className="absolute top-[16px] right-[16px] flex space-x-[8px] opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 bg-[#f6eff6] rounded-lg text-[#a767a7] hover:bg-[#a767a7] hover:text-white transition-colors">
                  <Edit3 size={14} />
                </button>
                <button className="p-1.5 bg-red-50 rounded-lg text-red-500 hover:bg-red-500 hover:text-white transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="flex items-center space-x-[8px] mb-[8px]">
                <div className="bg-[#414042] text-white text-[10px] uppercase font-bold px-[8px] py-[2px] rounded-md tracking-wider">
                  {addr.type}
                </div>
              </div>
              <h4 className="text-[16px] font-bold text-[#414042] mb-[4px]">
                {addr.name}
              </h4>
              <p className="text-[13px] text-gray-500 leading-relaxed mb-[8px] pr-[40px]">
                {addr.address}
              </p>
              <p className="text-[13px] font-medium text-[#a767a7] flex items-center">
                <Phone size={14} className="mr-1" /> {addr.phone}
              </p>
            </div>
          ))}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center pt-[10px]">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-[6px] bg-white rounded-full shadow-sm text-[#a767a7] disabled:opacity-30 disabled:shadow-none transition-opacity"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="text-[13px] font-bold text-gray-500">
                Page {page} of {totalPages}
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-[6px] bg-white rounded-full shadow-sm text-[#a767a7] disabled:opacity-30 disabled:shadow-none transition-opacity"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>

        <button className="w-full bg-white border-2 border-dashed border-[#a767a7]/30 text-[#a767a7] py-[16px] rounded-[24px] font-bold text-[15px] flex items-center justify-center space-x-[8px] hover:bg-[#f6eff6] transition-colors">
          <Plus size={18} />
          <span>Add New Address</span>
        </button>
      </div>
    );
  };

  const AvaanCoinsView = () => {
    const [page, setPage] = useState(1);

    // Pagination logic
    const itemsPerPage = 4;
    const totalPages = Math.ceil(coinHistory.length / itemsPerPage);
    const paginatedHistory = coinHistory.slice(
      (page - 1) * itemsPerPage,
      page * itemsPerPage,
    );

    return (
      <div className="space-y-[20px] pb-[32px] animate-in slide-in-from-right duration-300">
        <div className="flex items-center space-x-[12px] mt-[12px]">
          <button
            onClick={() => setActiveProfileTab("menu")}
            className="p-[6px] bg-white rounded-full text-[#a767a7] shadow-sm"
          >
            <ChevronLeft size={20} />
          </button>
          <h1 className="text-[20px] font-bold text-[#414042]">Avaan Coins</h1>
        </div>

        {/* Coins Balance Card */}
        <div className="bg-gradient-to-br from-[#f7bd1e] to-[#e5a90e] p-[24px] rounded-[28px] shadow-lg shadow-[#f7bd1e]/20 text-[#414042] relative overflow-hidden">
          <div className="absolute -right-8 -top-8 opacity-20">
            <Coins size={140} strokeWidth={1.5} />
          </div>
          <div className="relative z-10">
            <p className="text-[14px] font-bold opacity-80 uppercase tracking-widest mb-[4px]">
              Available Balance
            </p>
            <div className="flex items-end space-x-[8px]">
              <h2 className="text-[44px] font-black tracking-tight leading-none">
                {coinBalance}
              </h2>
              <span className="text-[16px] font-bold mb-[6px]">Coins</span>
            </div>
            <p className="text-[13px] font-medium mt-[12px] opacity-90">
              1 Coin = ₹1. Use coins to get discounts on your next shipment.
            </p>
          </div>
        </div>

        {/* History List Section */}
        <div className="space-y-[12px]">
          <div className="flex justify-between items-end mb-[16px]">
            <h3 className="text-[18px] font-bold text-[#414042]">
              Coin History
            </h3>
            <button className="text-[#a767a7] text-[13px] font-bold flex items-center">
              Filter <Calendar size={14} className="ml-1" />
            </button>
          </div>

          <div className="space-y-[10px]">
            {paginatedHistory.map((tx) => (
              <div
                key={tx.id}
                className="bg-white p-[14px] rounded-[20px] shadow-sm flex items-center justify-between border border-transparent hover:border-[#f7bd1e]/30 transition-colors"
              >
                <div className="flex items-center space-x-[12px]">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.type === "earned" ? "bg-[#f7bd1e]/20 text-[#e5a90e]" : "bg-[#f6eff6] text-[#a767a7]"}`}
                  >
                    {tx.type === "earned" ? (
                      <ArrowDownLeft size={20} />
                    ) : (
                      <ArrowUpRight size={20} />
                    )}
                  </div>
                  <div>
                    <h4 className="text-[14px] font-bold text-[#414042] leading-tight">
                      {tx.title}
                    </h4>
                    <div className="flex items-center space-x-[8px] mt-[2px]">
                      <p className="text-[11px] text-gray-400">
                        {formatDate(tx.date)}
                      </p>
                      {tx.expiry !== "-" && (
                        <span className="text-[10px] bg-red-50 text-red-500 px-[6px] py-[1px] rounded-md font-bold">
                          Exp: {formatDate(tx.expiry)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <p
                  className={`font-bold text-[16px] ${tx.type === "earned" ? "text-[#e5a90e]" : "text-[#414042]"}`}
                >
                  {tx.type === "earned" ? "+" : "-"}
                  {tx.amount}
                </p>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center pt-[10px]">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-[6px] bg-white rounded-full shadow-sm text-[#a767a7] disabled:opacity-30 disabled:shadow-none transition-opacity"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="text-[13px] font-bold text-gray-500">
                Page {page} of {totalPages}
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-[6px] bg-white rounded-full shadow-sm text-[#a767a7] disabled:opacity-30 disabled:shadow-none transition-opacity"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const ReferEarnView = () => (
    <div className="space-y-[20px] pb-[32px] animate-in slide-in-from-right duration-300">
      <div className="flex items-center space-x-[12px] mt-[12px]">
        <button
          onClick={() => setActiveProfileTab("menu")}
          className="p-[6px] bg-white rounded-full text-[#a767a7] shadow-sm"
        >
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-[20px] font-bold text-[#414042]">Refer & Earn</h1>
      </div>

      <div className="bg-white rounded-[28px] shadow-sm border border-gray-50 overflow-hidden text-center pb-[24px]">
        <div className="bg-[#f6eff6] pt-[32px] pb-[40px] px-[24px] rounded-b-[40px] relative">
          <div className="w-20 h-20 bg-[#f7bd1e] rounded-full mx-auto flex items-center justify-center text-white shadow-lg mb-[16px]">
            <Gift size={40} />
          </div>
          <h2 className="text-[24px] font-bold text-[#414042] leading-tight">
            Invite friends, <br />
            Earn 500 Coins!
          </h2>
          <p className="text-[14px] text-gray-500 mt-[8px]">
            They get a 20% discount on their first shipment, and you get 500
            Avaan coins when they complete it.
          </p>
        </div>

        <div className="px-[24px] mt-[-20px] relative z-10">
          <div className="bg-white rounded-[20px] shadow-lg border border-gray-100 p-[16px]">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-[8px]">
              Your Referral Code
            </p>
            <div className="flex items-center justify-between bg-[#f6eff6] p-[12px] rounded-[16px]">
              <span className="text-[20px] font-black text-[#a767a7] tracking-widest">
                AVAAN2026
              </span>
              <button
                onClick={() => console.log("Copied")}
                className="p-[8px] bg-white rounded-xl text-[#a767a7] shadow-sm hover:bg-[#a767a7] hover:text-white transition-colors"
              >
                <Copy size={18} />
              </button>
            </div>
            <button className="w-full mt-[12px] bg-[#a767a7] text-white py-[12px] rounded-[16px] font-bold text-[15px] flex items-center justify-center space-x-[8px] shadow-md shadow-[#a767a7]/20 active:scale-95 transition-transform">
              <Share2 size={18} />
              <span>Share Code</span>
            </button>
          </div>
        </div>

        <div className="px-[24px] mt-[32px] text-left">
          <h3 className="text-[16px] font-bold text-[#414042] mb-[16px]">
            How it works
          </h3>
          <div className="space-y-[16px]">
            {[
              {
                icon: <Share2 size={18} />,
                title: "Share your code",
                desc: "Send your unique code to friends.",
              },
              {
                icon: <HeartHandshake size={18} />,
                title: "They book a shipment",
                desc: "They get 20% off their first order.",
              },
              {
                icon: <Coins size={18} />,
                title: "You earn coins",
                desc: "Get 500 coins added to your wallet.",
              },
            ].map((step, idx) => (
              <div key={idx} className="flex items-start space-x-[16px]">
                <div className="w-10 h-10 rounded-full bg-[#f6eff6] text-[#a767a7] flex items-center justify-center shrink-0">
                  {step.icon}
                </div>
                <div>
                  <h4 className="text-[14px] font-bold text-[#414042]">
                    {step.title}
                  </h4>
                  <p className="text-[12px] text-gray-500 mt-[2px]">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const AccountView = () => {
    if (isLoading) {
      return (
        <div className="space-y-[20px] pb-[32px]">
          <div className="mt-[12px] flex items-center space-x-[16px]">
            <Skeleton className="h-16 w-16 rounded-full" />
            <div className="space-y-[6px]">
              <Skeleton className="h-6 w-32 rounded-full" />
              <Skeleton className="h-4 w-48 rounded-full" />
            </div>
          </div>
          <Skeleton className="h-[360px] w-full rounded-[24px]" />
        </div>
      );
    }

    return (
      <>
        {activeProfileTab === "menu" && <AccountMenuView />}
        {activeProfileTab === "details" && <MyProfileView />}
        {activeProfileTab === "orders" && <MyOrdersView />}
        {activeProfileTab === "addresses" && <SavedAddressesView />}
        {activeProfileTab === "coins" && <AvaanCoinsView />}
        {activeProfileTab === "refer" && <ReferEarnView />}
      </>
    );
  };

  const SupportView = () => {
    const [supportTab, setSupportTab] = useState("raise"); // 'raise', 'history'
    const [supportType, setSupportType] = useState("personal"); // 'personal', 'business'
    const [ticketSubject, setTicketSubject] = useState("");
    const [ticketDesc, setTicketDesc] = useState("");
    const [showTicketModal, setShowTicketModal] = useState(false);
    const [newTicketId, setNewTicketId] = useState("");

    const handleCreateTicket = () => {
      if (!ticketSubject.trim() || !ticketDesc.trim()) return;
      const newId = `TKT-${Math.floor(1000 + Math.random() * 9000)}`;
      const newTicket = {
        id: newId,
        subject: ticketSubject,
        date: new Date().toISOString().split("T")[0],
        status: "Initialized",
        type: supportType === "personal" ? "Personal" : "Business",
      };
      setSupportTickets([newTicket, ...supportTickets]);
      setNewTicketId(newId);
      setShowTicketModal(true);
      setTicketSubject("");
      setTicketDesc("");
    };

    if (isLoading) {
      return (
        <div className="space-y-[20px] pb-[32px]">
          <div className="flex items-center justify-between mt-[12px]">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-6 w-32 rounded-full" />
            <div className="w-8 h-8"></div>
          </div>
          <div className="flex gap-[12px]">
            <Skeleton className="h-[48px] flex-1 rounded-[20px]" />
            <Skeleton className="h-[48px] flex-1 rounded-[20px]" />
          </div>
          <Skeleton className="h-[400px] w-full rounded-[24px]" />
        </div>
      );
    }

    return (
      <div className="space-y-[20px] pb-[32px] animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex items-center justify-between mt-[12px]">
          <button
            onClick={() => navigateTo("home")}
            className="p-[6px] bg-white rounded-full text-[#a767a7] shadow-sm"
          >
            <ChevronLeft size={20} />
          </button>
          <h1 className="text-[20px] font-bold text-[#414042]">
            Help & Support
          </h1>
          <div className="w-8 h-8"></div>
        </div>

        {/* Quick Contact Buttons */}
        <div className="flex gap-[12px]">
          <button className="flex-1 bg-white py-[12px] rounded-[20px] shadow-sm flex items-center justify-center space-x-[8px] text-[#414042] font-bold text-[14px] border border-transparent hover:border-[#a767a7]/20 transition-all active:scale-95">
            <PhoneCall size={18} className="text-[#a767a7]" />
            <span>Call Us</span>
          </button>
          <button className="flex-1 bg-white py-[12px] rounded-[20px] shadow-sm flex items-center justify-center space-x-[8px] text-[#414042] font-bold text-[14px] border border-transparent hover:border-[#a767a7]/20 transition-all active:scale-95">
            <Mail size={18} className="text-[#a767a7]" />
            <span>Email Us</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex bg-[#f6eff6] p-1.5 rounded-[20px]">
          <button
            onClick={() => setSupportTab("raise")}
            className={`flex-1 py-[10px] text-[13px] font-bold rounded-xl transition-all ${supportTab === "raise" ? "bg-white text-[#a767a7] shadow-sm" : "text-[#414042] hover:text-[#a767a7]"}`}
          >
            Raise a Ticket
          </button>
          <button
            onClick={() => setSupportTab("history")}
            className={`flex-1 py-[10px] text-[13px] font-bold rounded-xl transition-all ${supportTab === "history" ? "bg-white text-[#a767a7] shadow-sm" : "text-[#414042] hover:text-[#a767a7]"}`}
          >
            My Tickets
          </button>
        </div>

        {/* Raise Ticket Form */}
        {supportTab === "raise" ? (
          <div className="bg-white p-[20px] rounded-[24px] shadow-sm border border-gray-50 space-y-[20px] animate-in fade-in duration-300">
            <div>
              <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest ml-1 block mb-[8px]">
                Support Type
              </label>
              <div className="grid grid-cols-2 gap-[10px]">
                <button
                  onClick={() => setSupportType("personal")}
                  className={`py-[12px] rounded-[16px] border-[1.5px] transition-all font-bold text-[14px] ${supportType === "personal" ? "bg-[#a767a7] border-[#a767a7] text-white shadow-md" : "bg-white border-[#f6eff6] text-gray-500 hover:border-[#a767a7]/30"}`}
                >
                  Personal
                </button>
                <button
                  onClick={() => setSupportType("business")}
                  className={`py-[12px] rounded-[16px] border-[1.5px] transition-all font-bold text-[14px] ${supportType === "business" ? "bg-[#a767a7] border-[#a767a7] text-white shadow-md" : "bg-white border-[#f6eff6] text-gray-500 hover:border-[#a767a7]/30"}`}
                >
                  Business
                </button>
              </div>
            </div>

            <div>
              <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest ml-1 block mb-[8px]">
                Subject
              </label>
              <div className="relative">
                <Ticket
                  className="absolute left-[12px] top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  type="text"
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  placeholder="e.g. Delay in pickup"
                  className="w-full bg-[#f6eff6] rounded-[20px] py-[12px] pl-[40px] pr-[12px] text-[15px] text-[#414042] outline-none border border-transparent focus:border-[#a767a7]/30 focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest ml-1 block mb-[8px]">
                Description
              </label>
              <textarea
                value={ticketDesc}
                onChange={(e) => setTicketDesc(e.target.value)}
                placeholder="Explain your issue in detail..."
                className="w-full bg-[#f6eff6] rounded-[20px] py-[16px] px-[16px] text-[15px] text-[#414042] outline-none border border-transparent focus:border-[#a767a7]/30 focus:bg-white transition-colors h-[120px] resize-none"
              />
            </div>

            <button
              onClick={handleCreateTicket}
              disabled={!ticketSubject.trim() || !ticketDesc.trim()}
              className="w-full mt-[10px] bg-[#a767a7] text-white py-[14px] rounded-[20px] font-bold text-[15px] shadow-lg shadow-[#a767a7]/30 flex items-center justify-center space-x-[8px] disabled:opacity-50 disabled:shadow-none transition-all active:scale-95"
            >
              <Send size={18} />
              <span>Submit Ticket</span>
            </button>
          </div>
        ) : (
          <div className="space-y-[12px] animate-in fade-in duration-300">
            {supportTickets.length > 0 ? (
              supportTickets.map((ticket) => {
                // Status Styling logic
                let statusStyle = "bg-gray-100 text-gray-600";
                if (ticket.status === "Resolved")
                  statusStyle = "bg-green-100 text-green-700";
                if (ticket.status === "In Process")
                  statusStyle = "bg-[#f7bd1e]/20 text-[#f7bd1e]";
                if (ticket.status === "Initialized")
                  statusStyle = "bg-[#f6eff6] text-[#a767a7]";

                return (
                  <div
                    key={ticket.id}
                    className="bg-white p-[16px] rounded-[24px] shadow-sm border border-gray-50 hover:border-[#a767a7]/20 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-[12px]">
                      <div>
                        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                          {ticket.id} • {ticket.type}
                        </span>
                        <h4 className="text-[15px] font-bold text-[#414042] mt-[2px] leading-snug">
                          {ticket.subject}
                        </h4>
                      </div>
                    </div>
                    <div className="flex justify-between items-center pt-[12px] border-t border-gray-50">
                      <span className="text-[12px] text-gray-400 font-medium flex items-center">
                        <Calendar size={14} className="mr-1" />{" "}
                        {formatDate(ticket.date)}
                      </span>
                      <span
                        className={`text-[11px] font-bold uppercase px-[8px] py-[4px] rounded-lg ${statusStyle}`}
                      >
                        {ticket.status}
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-[40px] bg-white rounded-[24px] shadow-sm border border-gray-50">
                <Ticket size={40} className="mx-auto text-gray-300 mb-[12px]" />
                <p className="text-gray-400 text-[14px] font-medium">
                  No tickets raised yet.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Success Modal */}
        {showTicketModal && (
          <div className="absolute inset-0 z-50 bg-[#414042]/40 backdrop-blur-[2px] flex items-center justify-center p-[24px] animate-in fade-in">
            <div className="bg-white rounded-[32px] p-[24px] w-full max-w-[320px] shadow-2xl animate-in zoom-in-95 duration-200 text-center">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-500 mx-auto mb-[16px]">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-[20px] font-bold text-[#414042] mb-[8px]">
                Ticket Raised!
              </h3>
              <p className="text-[14px] text-gray-500 mb-[16px]">
                Your support request has been successfully submitted. Our team
                will contact you shortly.
              </p>
              <div className="bg-[#f6eff6] py-[10px] rounded-[16px] mb-[24px]">
                <p className="text-[11px] font-bold text-[#a767a7] uppercase tracking-widest">
                  Ticket ID
                </p>
                <p className="text-[18px] font-black text-[#414042] tracking-wider">
                  {newTicketId}
                </p>
              </div>
              <button
                onClick={() => {
                  setShowTicketModal(false);
                  setSupportTab("history");
                }}
                className="w-full py-[14px] rounded-[20px] font-bold text-[14px] text-white bg-[#a767a7] shadow-lg shadow-[#a767a7]/30 transition-transform active:scale-95"
              >
                View Tickets
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  const WalletView = () => {
    const [txFilter, setTxFilter] = useState("all"); // all, added, spent
    const [searchQuery, setSearchQuery] = useState("");
    const [page, setPage] = useState(1);

    // Top up & Date filtering state
    const [showTopUp, setShowTopUp] = useState(false);
    const [topUpAmount, setTopUpAmount] = useState("");
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [selectedDate, setSelectedDate] = useState("");

    // Handle Adding Money
    const handleTopUp = () => {
      const amount = parseFloat(topUpAmount);
      if (!isNaN(amount) && amount > 0) {
        const newTx = {
          id: Date.now(),
          type: "added",
          title: "Wallet Top Up",
          date: new Date().toISOString().split("T")[0],
          amount: amount,
        };
        setWalletTransactions([newTx, ...walletTransactions]);
        setWalletBalance((prev) => prev + amount);
        setShowTopUp(false);
        setTopUpAmount("");
      }
    };

    // Filter Logic
    const filtered = walletTransactions.filter((t) => {
      if (txFilter !== "all" && t.type !== txFilter) return false;
      if (
        searchQuery &&
        !t.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
        return false;
      if (selectedDate && t.date !== selectedDate) return false;
      return true;
    });

    // Pagination Logic
    const itemsPerPage = 4;
    const paginated = filtered.slice(
      (page - 1) * itemsPerPage,
      page * itemsPerPage,
    );
    const totalPages = Math.ceil(filtered.length / itemsPerPage);

    if (isLoading) {
      return (
        <div className="space-y-[20px] pb-[32px]">
          <div className="flex items-center justify-between mt-[12px]">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-6 w-24 rounded-full" />
            <div className="w-8 h-8"></div>
          </div>
          <Skeleton className="h-[100px] w-full rounded-[24px]" />
          <div className="flex gap-[12px]">
            <Skeleton className="h-[48px] flex-1 rounded-[16px]" />
            <Skeleton className="h-[48px] flex-1 rounded-[16px]" />
          </div>
          <Skeleton className="h-[40px] w-full rounded-[16px]" />
          <div className="space-y-[10px]">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-[68px] w-full rounded-[20px]" />
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-[20px] pb-[96px] animate-in slide-in-from-right duration-300 relative h-full">
        {/* Header */}
        <div className="flex items-center justify-between mt-[12px]">
          <button
            onClick={() => navigateTo("home")}
            className="p-[6px] bg-white rounded-full text-[#a767a7] shadow-sm"
          >
            <ChevronLeft size={20} />
          </button>
          <h1 className="text-[20px] font-bold text-[#414042]">My Wallet</h1>
          <button className="p-[6px] bg-white rounded-full text-[#a767a7] shadow-sm">
            <HelpCircle size={20} />
          </button>
        </div>

        {/* Balance Card */}
        <div className="bg-[#414042] p-[20px] rounded-[24px] shadow-lg shadow-black/10 flex justify-between items-center text-white">
          <div>
            <p className="text-[14px] text-white/70 mb-[4px]">Your balance</p>
            <h2 className="text-[36px] font-bold tracking-tight leading-none">
              ₹{walletBalance.toFixed(2)}
            </h2>
            <p className="text-[13px] text-white/50 mt-[6px]">
              Total Spent: ₹{walletSpent.toFixed(2)}
            </p>
          </div>
          <button
            onClick={() => setShowTopUp(true)}
            className="bg-[#f7bd1e] text-[#414042] px-[16px] py-[10px] rounded-[16px] font-bold text-[14px] shadow-sm active:scale-95 transition-transform"
          >
            Top up
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-[12px]">
          <button className="flex-1 bg-white py-[12px] rounded-[16px] flex items-center justify-center space-x-[8px] shadow-sm font-bold text-[14px] text-[#414042] active:scale-95 transition-transform border border-transparent hover:border-[#a767a7]/20">
            <Truck size={16} className="text-[#a767a7]" />
            <span>Order us</span>
          </button>
          <button className="flex-1 bg-white py-[12px] rounded-[16px] flex items-center justify-center space-x-[8px] shadow-sm font-bold text-[14px] text-[#414042] active:scale-95 transition-transform border border-transparent hover:border-[#a767a7]/20">
            <Clock size={16} className="text-[#a767a7]" />
            <span>Recent booked</span>
          </button>
        </div>

        {/* Search & Date Filter */}
        <div className="flex gap-[10px] relative z-20">
          <div className="relative flex-1">
            <Search
              className="absolute left-[12px] top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              className="w-full bg-white rounded-[16px] py-[10px] pl-[36px] pr-[12px] text-[14px] text-[#414042] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#a767a7]/30 border border-transparent"
            />
          </div>

          <div className="relative">
            <button
              onClick={() => setShowDatePicker(!showDatePicker)}
              className={`p-[10px] rounded-[16px] shadow-sm transition-colors ${selectedDate || showDatePicker ? "bg-[#a767a7] text-white" : "bg-white text-[#a767a7] hover:bg-[#f6eff6]"}`}
            >
              <Calendar size={20} />
            </button>

            {/* Calendar Dropdown */}
            {showDatePicker && (
              <div className="absolute top-full right-0 mt-[8px] bg-white p-[16px] rounded-[20px] shadow-xl border border-gray-100 w-[220px] animate-in fade-in slide-in-from-top-2">
                <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest block mb-[8px]">
                  Filter Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value);
                    setPage(1);
                    setShowDatePicker(false);
                  }}
                  className="w-full bg-[#f6eff6] text-[#414042] rounded-[12px] p-[10px] text-[14px] outline-none focus:ring-2 focus:ring-[#a767a7]/30 border border-transparent mb-[12px]"
                />
                <div className="flex gap-[8px]">
                  <button
                    onClick={() => {
                      setSelectedDate("");
                      setPage(1);
                      setShowDatePicker(false);
                    }}
                    className="flex-1 bg-gray-100 text-gray-600 py-[8px] rounded-[10px] text-[13px] font-bold hover:bg-gray-200 transition-colors"
                  >
                    Clear
                  </button>
                  <button
                    onClick={() => setShowDatePicker(false)}
                    className="flex-1 bg-[#a767a7] text-white py-[8px] rounded-[10px] text-[13px] font-bold shadow-sm"
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* History List Section */}
        <div className="space-y-[12px]">
          <h3 className="text-[18px] font-bold text-[#414042]">
            Current tracking & history
          </h3>

          {/* Filter Toggles */}
          <div className="flex bg-[#f6eff6] p-1 rounded-[12px] mb-[12px]">
            {["all", "added", "spent"].map((type) => (
              <button
                key={type}
                onClick={() => {
                  setTxFilter(type);
                  setPage(1);
                }}
                className={`flex-1 py-[6px] text-[13px] font-bold rounded-[10px] capitalize transition-all ${txFilter === type ? "bg-white text-[#a767a7] shadow-sm" : "text-[#414042] hover:text-[#a767a7]"}`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Transactions List */}
          <div className="space-y-[10px]">
            {paginated.length > 0 ? (
              paginated.map((tx) => (
                <div
                  key={tx.id}
                  className="bg-white p-[14px] rounded-[20px] shadow-sm flex items-center justify-between border border-transparent hover:border-[#a767a7]/20 transition-colors"
                >
                  <div className="flex items-center space-x-[12px]">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.type === "added" ? "bg-[#f7bd1e]/20 text-[#f7bd1e]" : "bg-[#f6eff6] text-[#a767a7]"}`}
                    >
                      {tx.type === "added" ? (
                        <ArrowDownLeft size={20} />
                      ) : (
                        <ArrowUpRight size={20} />
                      )}
                    </div>
                    <div>
                      <h4 className="text-[15px] font-bold text-[#414042] leading-tight">
                        {tx.title}
                      </h4>
                      <p className="text-[12px] text-gray-400 mt-[2px]">
                        {formatDate(tx.date)}
                      </p>
                    </div>
                  </div>
                  <p
                    className={`font-bold text-[16px] ${tx.type === "added" ? "text-[#f7bd1e]" : "text-[#414042]"}`}
                  >
                    {tx.type === "added" ? "+" : "-"} ₹{tx.amount.toFixed(2)}
                  </p>
                </div>
              ))
            ) : (
              <div className="text-center py-[32px] bg-white rounded-[24px] shadow-sm border border-gray-50">
                <p className="text-gray-400 text-[14px] font-medium">
                  No transactions found.
                </p>
                {selectedDate && (
                  <button
                    onClick={() => setSelectedDate("")}
                    className="text-[#a767a7] text-[13px] font-bold mt-[8px]"
                  >
                    Clear Date Filter
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center pt-[10px]">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-[6px] bg-white rounded-full shadow-sm text-[#a767a7] disabled:opacity-30 disabled:shadow-none transition-opacity"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="text-[13px] font-bold text-gray-500">
                Page {page} of {totalPages}
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-[6px] bg-white rounded-full shadow-sm text-[#a767a7] disabled:opacity-30 disabled:shadow-none transition-opacity"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Top-up Bottom Sheet Modal */}
        {showTopUp && (
          <div className="absolute inset-0 z-50 bg-[#414042]/40 backdrop-blur-[2px] flex items-end justify-center rounded-[40px] overflow-hidden animate-in fade-in">
            <div className="bg-white w-full rounded-t-[32px] p-[24px] pb-[40px] animate-in slide-in-from-bottom shadow-2xl">
              <div className="flex justify-between items-center mb-[24px]">
                <h3 className="font-bold text-[20px] text-[#414042]">
                  Top Up Wallet
                </h3>
                <button
                  onClick={() => setShowTopUp(false)}
                  className="p-2 bg-[#f6eff6] rounded-full text-[#a767a7] hover:bg-[#a767a7] hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-[20px]">
                <div>
                  <label className="text-[13px] font-bold text-gray-400 uppercase tracking-widest ml-2 mb-[6px] block">
                    Enter Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-[16px] top-1/2 -translate-y-1/2 text-[#a767a7] font-bold text-[20px]">
                      ₹
                    </span>
                    <input
                      type="number"
                      value={topUpAmount}
                      onChange={(e) => setTopUpAmount(e.target.value)}
                      placeholder="0.00"
                      autoFocus
                      className="w-full bg-[#f6eff6] rounded-[20px] py-[16px] pl-[40px] pr-[16px] text-[24px] font-black text-[#414042] outline-none border border-transparent focus:border-[#a767a7]/30 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="flex gap-[10px]">
                  {[500, 1000, 2000].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setTopUpAmount(amt.toString())}
                      className="flex-1 py-[8px] bg-white border border-[#f6eff6] rounded-[12px] text-[14px] font-bold text-[#414042] shadow-sm hover:border-[#a767a7] hover:text-[#a767a7] transition-colors"
                    >
                      +₹{amt}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleTopUp}
                  disabled={!topUpAmount || parseFloat(topUpAmount) <= 0}
                  className="w-full mt-[10px] bg-[#a767a7] text-white py-[16px] rounded-[24px] font-bold text-[16px] shadow-lg shadow-[#a767a7]/30 disabled:opacity-50 disabled:shadow-none transition-all active:scale-95"
                >
                  Add Money Securely
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const HomeView = () => {
    const [currentBanner, setCurrentBanner] = useState(0);

    const banners = [
      {
        badge: "NEW",
        title: "Price Drop Alert",
        heading: "National Courier",
        desc: "Send 10kg+ packages across India at reduced rates.",
        bg: "bg-[#a767a7]",
        icon: <Plane size={180} strokeWidth={1} />,
      },
      {
        badge: "PROMO",
        title: "Secure Packaging",
        heading: "Smart-Box",
        desc: "Get 20% off on our premium packing services.",
        bg: "bg-[#414042]",
        icon: <Archive size={180} strokeWidth={1} />,
      },
      {
        badge: "GLOBAL",
        title: "Expand Borders",
        heading: "International",
        desc: "Fast and reliable worldwide shipping solutions.",
        bg: "bg-[#f7bd1e]",
        textColor: "text-[#414042]",
        icon: <Globe size={180} strokeWidth={1} />,
      },
    ];

    // Auto-scroll logic for banners
    useEffect(() => {
      if (isLoading) return;
      const timer = setInterval(() => {
        setCurrentBanner((prev) => (prev + 1) % banners.length);
      }, 3500); // Scrolls every 3.5 seconds
      return () => clearInterval(timer);
    }, [isLoading, banners.length]);

    const nextBanner = () =>
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    const prevBanner = () =>
      setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);

    if (isLoading) {
      return (
        <div className="space-y-[32px] pb-[96px]">
          <div className="mt-[16px] space-y-[8px]">
            <Skeleton className="h-4 w-32 rounded-full" />
            <Skeleton className="h-8 w-48 rounded-full" />
          </div>
          {/* Banner Skeleton Carousel */}
          <Skeleton className="h-48 w-full rounded-[28px]" />
          <div className="space-y-[12px]">
            <Skeleton className="h-6 w-32 rounded-full mb-[8px]" />
            {/* Services Skeleton Carousel showing 2.5 cards */}
            <div className="flex gap-[12px] -mx-[24px] px-[24px] py-[8px] overflow-hidden">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton
                  key={i}
                  className="h-36 min-w-[132px] rounded-[24px] shrink-0"
                />
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-[32px] pb-[96px] animate-in fade-in duration-500">
        <section className="mt-[16px]">
          <h2 className="text-[#a767a7] text-[13px] font-bold tracking-[0.2em] uppercase opacity-80">
            {isAuthenticated && profile.purpose === "Business"
              ? "Corporate Account"
              : "Global Delivery"}
          </h2>
          <h1 className="text-[28px] font-bold text-[#414042] mt-[8px] tracking-tight">
            Hello, {isAuthenticated ? profile.username || "Guest" : "Guest"}
          </h1>
        </section>

        {isAuthenticated && profile.purpose === "Business" && (
          <section className="bg-white p-[16px] rounded-[24px] border border-[#a767a7]/10 flex items-center space-x-[16px] shadow-sm">
            <div className="w-14 h-14 bg-[#414042] rounded-2xl flex items-center justify-center text-white shrink-0">
              <Building2 size={24} />
            </div>
            <div className="flex-1">
              <h4 className="text-[16px] font-bold text-[#414042]">
                {profile.companyName || "Business Mode"}
              </h4>
              <p className="text-[13px] text-gray-400 mt-1">
                GST: {profile.gstNumber || "Pending verification"}
              </p>
            </div>
            <button className="text-[13px] font-bold text-[#a767a7] bg-[#f6eff6] px-[12px] py-[6px] rounded-xl shrink-0 transition-colors hover:bg-[#a767a7] hover:text-white">
              DASHBOARD
            </button>
          </section>
        )}

        {/* Animated Banner Carousel */}
        <section>
          <div className="relative rounded-[28px] overflow-hidden shadow-lg shadow-black/5 group border border-gray-100">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentBanner * 100}%)` }}
            >
              {banners.map((banner, idx) => (
                <div
                  key={idx}
                  className={`relative w-full shrink-0 ${banner.bg} ${banner.textColor || "text-white"} p-[24px]`}
                >
                  <div className="relative z-10 w-[85%]">
                    <div className="flex items-center space-x-[8px] mb-[12px]">
                      <span
                        className={`${banner.textColor ? "bg-white text-[#414042]" : "bg-[#f7bd1e] text-[#414042]"} text-[11px] font-black px-[8px] py-[4px] rounded-md tracking-wide`}
                      >
                        {banner.badge}
                      </span>
                      <span className="text-[12px] font-bold opacity-90 uppercase tracking-wider">
                        {banner.title}
                      </span>
                    </div>
                    <h2 className="text-[28px] font-bold leading-tight">
                      {banner.heading}
                    </h2>
                    <p className="text-[15px] mt-[8px] opacity-80 leading-relaxed font-medium">
                      {banner.desc}
                    </p>
                    <button
                      onClick={() =>
                        requireAuth(() => console.log("Booking triggered"))
                      }
                      className={`mt-[24px] ${banner.textColor ? "bg-[#414042] text-white" : "bg-white text-[#414042]"} px-[20px] py-[10px] rounded-[24px] text-[14px] font-bold flex items-center group/btn shadow-md hover:scale-105 transition-transform`}
                    >
                      Book Now
                      <ArrowRight
                        size={16}
                        className="ml-[6px] group-hover/btn:translate-x-1 transition-transform"
                      />
                    </button>
                  </div>
                  <div className="absolute -right-8 -bottom-8 opacity-10">
                    {banner.icon}
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevBanner}
              className="absolute left-[8px] top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-[6px] rounded-full text-white backdrop-blur-md transition-colors z-20"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextBanner}
              className="absolute right-[8px] top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-[6px] rounded-full text-white backdrop-blur-md transition-colors z-20"
            >
              <ChevronRight size={20} />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-[12px] left-1/2 -translate-x-1/2 flex gap-[6px] z-20">
              {banners.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-[6px] h-[6px] rounded-full transition-colors duration-300 ${idx === currentBanner ? "bg-white scale-125" : "bg-white/40"}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Services Carousel - 2.5 visible cards */}
        <section>
          <div className="flex justify-between items-center mb-[8px]">
            <h3 className="text-[20px] font-bold text-[#414042]">
              Our Services
            </h3>
            <button className="text-[13px] font-bold text-[#a767a7] hover:text-[#414042] transition-colors">
              View All
            </button>
          </div>
          <div className="-mx-[24px]">
            <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-[12px] px-[24px] py-[8px]">
              {[
                {
                  title: "Baggage",
                  sub: "Door-to-door",
                  icon: <Briefcase className="w-6 h-6" />,
                },
                {
                  title: "Package",
                  sub: "Swift delivery",
                  icon: <Box className="w-6 h-6" />,
                },
                {
                  title: "Smart-Box",
                  sub: "Premium packing",
                  icon: <Archive className="w-6 h-6" />,
                },
                {
                  title: "Airport",
                  sub: "Meet & Greet",
                  icon: <Plane className="w-6 h-6" />,
                },
              ].map((service, idx) => (
                <button
                  key={idx}
                  onClick={() =>
                    requireAuth(() => console.log(`${service.title} selected`))
                  }
                  className="bg-white p-[16px] rounded-[24px] text-left shadow-sm hover:shadow-md transition-all border border-transparent hover:border-[#a767a7]/20 group w-[132px] snap-start shrink-0 flex flex-col justify-between"
                >
                  <div className="bg-[#f6eff6] text-[#a767a7] w-[44px] h-[44px] rounded-[16px] flex items-center justify-center mb-[16px] group-hover:bg-[#a767a7] group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div>
                  <h4 className="font-bold text-[#414042] text-[15px] leading-tight">
                    {service.title}
                  </h4>
                  <p className="text-[12px] text-gray-400 font-medium mt-[4px] leading-tight">
                    {service.sub}
                  </p>
                </button>
              ))}
              {/* Spacer to guarantee right edge padding on mobile browsers */}
              <div className="w-[12px] shrink-0"></div>
            </div>
          </div>
        </section>
      </div>
    );
  };

  const TrackView = () => {
    if (isLoading) {
      return (
        <div className="space-y-[20px] pb-[96px]">
          <div className="mt-[12px] space-y-[6px]">
            <Skeleton className="h-8 w-48 rounded-full" />
            <Skeleton className="h-4 w-64 rounded-full" />
          </div>
          <Skeleton className="h-40 w-full rounded-[24px]" />
          <div className="space-y-[12px]">
            <Skeleton className="h-6 w-32 rounded-full mb-[12px]" />
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20 w-full rounded-[24px]" />
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-[20px] pb-[96px] animate-in slide-in-from-right duration-300">
        <section className="mt-[12px]">
          <h1 className="text-[26px] font-bold text-[#414042] leading-tight">
            Track your orders
          </h1>
          <p className="text-gray-500 text-[16px] mt-[6px]">
            Get real-time updates on your shipment status.
          </p>
        </section>

        {/* Unified Tracking Component */}
        <div className="bg-white p-[20px] rounded-[24px] shadow-sm space-y-[20px] border border-gray-50">
          {/* Method Toggle */}
          <div className="flex bg-[#f6eff6] p-1.5 rounded-[20px]">
            <button
              onClick={() => setTrackMethod("id")}
              className={`flex-1 py-[10px] text-[13px] font-bold rounded-xl transition-all ${trackMethod === "id" ? "bg-white text-[#a767a7] shadow-sm" : "text-[#414042] hover:text-[#a767a7]"}`}
            >
              Tracking ID
            </button>
            <button
              onClick={() => setTrackMethod("barcode")}
              className={`flex-1 py-[10px] text-[13px] font-bold rounded-xl transition-all ${trackMethod === "barcode" ? "bg-white text-[#a767a7] shadow-sm" : "text-[#414042] hover:text-[#a767a7]"}`}
            >
              Barcode Scan
            </button>
          </div>

          {/* Dynamic Content based on tracking method */}
          {trackMethod === "id" ? (
            <div className="space-y-[20px] animate-in fade-in duration-300">
              <div>
                <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest ml-2 mb-[6px] block">
                  Docket Number
                </label>
                <div className="relative">
                  <Search
                    className="absolute left-[12px] top-1/2 -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Enter docket number"
                    className="w-full bg-[#f6eff6] rounded-[24px] py-[12px] pl-[40px] pr-[12px] text-[16px] text-[#414042] outline-none border border-transparent focus:border-[#a767a7]/30 focus:bg-white font-medium transition-colors"
                  />
                </div>
              </div>
              <button className="w-full bg-[#a767a7] text-white py-[12px] rounded-[24px] font-bold text-[16px] shadow-lg shadow-[#a767a7]/30 transition-transform active:scale-95">
                Track Now
              </button>
            </div>
          ) : (
            <div className="space-y-[20px] flex flex-col items-center py-[6px] animate-in fade-in duration-300">
              <div className="w-20 h-20 bg-[#f6eff6] rounded-[20px] flex items-center justify-center text-[#a767a7] border-2 border-dashed border-[#a767a7]/30 mb-[6px] relative overflow-hidden">
                <Scan size={40} />
                <div className="absolute top-0 left-0 w-full h-1 bg-[#a767a7]/50 animate-pulse"></div>
              </div>
              <div className="text-center">
                <h4 className="font-bold text-[16px] text-[#414042]">
                  Quick Scan
                </h4>
                <p className="text-[13px] text-gray-400 mt-[2px]">
                  Align the barcode within the frame
                </p>
              </div>
              <button className="w-full bg-[#a767a7] text-white py-[12px] rounded-[24px] font-bold text-[16px] shadow-lg shadow-[#a767a7]/30 transition-transform active:scale-95 flex items-center justify-center space-x-2">
                <Scan size={18} />
                <span>Open Camera</span>
              </button>
            </div>
          )}
        </div>

        <section>
          <h3 className="text-[20px] font-bold text-[#414042] mb-[12px]">
            Recently Shipped
          </h3>
          <div className="space-y-[12px]">
            {[
              {
                id: "SHP-9928341",
                status: "In Transit",
                time: "Exp. Friday",
                type: "Package",
              },
              {
                id: "SHP-8810293",
                status: "Delivered",
                time: "Yesterday",
                type: "Baggage",
              },
              {
                id: "SHP-7721904",
                status: "Booked",
                time: "Today",
                type: "Package",
              },
            ].map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSelectedDocket(item);
                  navigateTo("detail");
                }}
                className="w-full bg-white p-[12px] rounded-[24px] flex items-center justify-between shadow-sm border border-transparent hover:border-[#a767a7]/20 transition-colors"
              >
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-[#f6eff6] rounded-2xl flex items-center justify-center text-[#a767a7]">
                    {item.type === "Baggage" ? (
                      <Briefcase size={20} />
                    ) : (
                      <Box size={20} />
                    )}
                  </div>
                  <div className="ml-[12px] text-left">
                    <h4 className="font-bold text-[16px] text-[#414042]">
                      {item.id}
                    </h4>
                    <p className="text-[13px] text-gray-400 font-medium mt-[2px]">
                      {item.time}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-[13px] font-black uppercase px-[12px] py-[6px] rounded-xl ${item.status === "Delivered" ? "bg-green-100 text-green-600" : item.status === "Booked" ? "bg-[#f7bd1e]/20 text-[#f7bd1e]" : "bg-[#f6eff6] text-[#a767a7]"}`}
                >
                  {item.status}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  };

  const DetailView = () => {
    if (isLoading) {
      return (
        <div className="space-y-[20px] pb-[96px]">
          <div className="flex items-center justify-between mt-[12px]">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-8 w-8 rounded-full" />
          </div>
          <div className="pt-[12px] pb-[20px] space-y-[12px]">
            <Skeleton className="h-10 w-4/5 rounded-[12px]" />
            <Skeleton className="h-10 w-3/5 rounded-[12px]" />
          </div>
          <Skeleton className="h-40 w-full rounded-[24px]" />
          <Skeleton className="h-80 w-full rounded-[24px]" />
        </div>
      );
    }

    const currentStatus = selectedDocket?.status || "Booked";

    // Dynamic Massive Hero Message Configurator
    const getHeroContent = (status) => {
      switch (status) {
        case "Delivered":
          return (
            <>
              Your package has been <br />
              <span className="text-[#a767a7]">successfully delivered!</span>
            </>
          );
        case "In Transit":
          return (
            <>
              Your package is <br />
              <span className="text-[#a767a7]">currently in transit.</span>
            </>
          );
        case "Booked":
          return (
            <>
              Your shipment is <br />
              <span className="text-[#a767a7]">successfully booked!</span>
            </>
          );
        default:
          return (
            <>
              Here are your <br />
              <span className="text-[#a767a7]">shipment details.</span>
            </>
          );
      }
    };

    return (
      <div className="space-y-[20px] pb-[96px] animate-in slide-in-from-bottom duration-400">
        <div className="flex items-center justify-between mt-[12px]">
          <button
            onClick={() => navigateTo("track")}
            className="p-[6px] bg-white rounded-full text-[#a767a7] shadow-sm"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="w-8 h-8 flex items-center justify-center bg-white rounded-full text-[#a767a7] shadow-sm">
            <Info size={16} />
          </div>
        </div>

        {/* Large Hero Message Section */}
        <div className="pt-[12px] pb-[20px] pr-[12px]">
          <h1 className="text-[36px] font-bold leading-[1.05] tracking-tight text-[#414042]">
            {getHeroContent(currentStatus)}
          </h1>
        </div>

        <div className="bg-[#a767a7] rounded-[24px] p-[20px] text-white relative overflow-hidden shadow-lg shadow-[#a767a7]/20">
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <p className="text-[13px] font-bold opacity-80 uppercase tracking-widest text-[#f7bd1e]">
                Docket ID
              </p>
              <h2 className="text-[26px] font-black mt-[6px] tracking-tight">
                {selectedDocket?.id || "DKT-9928341"}
              </h2>
            </div>
            <div className="bg-white/20 p-[12px] rounded-[20px] backdrop-blur-md">
              <Truck size={28} />
            </div>
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#f7bd1e]/10 rounded-full blur-3xl"></div>
        </div>

        <section className="bg-white rounded-[24px] p-[24px] shadow-sm border border-gray-50">
          <h3 className="font-bold text-[#414042] mb-[24px] text-[20px] text-center">
            Delivery Progress
          </h3>
          <div className="space-y-[32px] relative">
            <div className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-[#f6eff6]"></div>
            {[
              {
                label: "Out for Delivery",
                time: "Today, 10:45",
                active:
                  currentStatus === "Delivered" ||
                  currentStatus === "Out for Delivery",
              },
              {
                label: "Arrived at Gateway",
                time: "Yesterday, 18:20",
                active: currentStatus !== "Booked",
              },
              {
                label: "In Transit",
                time: "Feb 26, 09:15",
                active: currentStatus !== "Booked",
              },
              { label: "Order Picked Up", time: "Feb 25, 14:00", active: true },
            ].map((step, idx) => (
              <div key={idx} className="flex relative z-10">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center ${step.active ? "bg-[#a767a7]" : "bg-[#f6eff6]"}`}
                >
                  {step.active ? (
                    <CheckCircle2 size={14} className="text-white" />
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                  )}
                </div>
                <div className="ml-[20px] flex-1">
                  <div className="flex justify-between items-start">
                    <h4
                      className={`text-[16px] font-bold ${step.active ? "text-[#414042]" : "text-gray-400"}`}
                    >
                      {step.label}
                    </h4>
                    <span className="text-[13px] text-gray-400 font-bold">
                      {step.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  };

  const CalcView = () => {
    const [shipmentType, setShipmentType] = useState("domestic"); // 'domestic' or 'international'
    const [pickup, setPickup] = useState("");
    const [destination, setDestination] = useState("");
    const [calcMode, setCalcMode] = useState("weight"); // 'weight' or 'dimensions'
    const [isCalculating, setIsCalculating] = useState(false);
    const [showResults, setShowResults] = useState(false);

    // Determine if user has filled location details to reveal dimensions
    const locationsFilled =
      shipmentType === "international"
        ? destination !== ""
        : pickup.trim().length > 0 && destination.trim().length > 0;

    const handleCalculate = () => {
      if (!locationsFilled) return;
      setIsCalculating(true);
      setShowResults(false);
      // Simulate API calculation delay
      setTimeout(() => {
        setIsCalculating(false);
        setShowResults(true);
      }, 1500);
    };

    if (isLoading) {
      return (
        <div className="space-y-[20px] pb-[96px]">
          <div className="mt-[12px] space-y-[6px]">
            <Skeleton className="h-6 w-48 rounded-full" />
            <Skeleton className="h-4 w-64 rounded-full" />
          </div>
          <Skeleton className="h-12 w-full rounded-2xl" />
          <Skeleton className="h-40 w-full rounded-[24px]" />
        </div>
      );
    }

    return (
      <div className="space-y-[20px] pb-[96px] animate-in slide-in-from-right duration-300">
        <section className="mt-[12px]">
          <h1 className="text-[26px] font-bold text-[#414042] leading-tight">
            Rate Calculator
          </h1>
          <p className="text-gray-500 text-[16px] mt-[6px]">
            Estimate your shipping costs instantly.
          </p>
        </section>

        {/* Domestic / International Toggle */}
        <div className="flex bg-[#f6eff6] p-1 rounded-[16px]">
          <button
            onClick={() => {
              setShipmentType("domestic");
              setShowResults(false);
              setDestination("");
            }}
            className={`flex-1 py-[10px] text-[14px] font-bold rounded-[12px] transition-all ${shipmentType === "domestic" ? "bg-white text-[#a767a7] shadow-sm" : "text-[#414042] hover:text-[#a767a7]"}`}
          >
            Domestic
          </button>
          <button
            onClick={() => {
              setShipmentType("international");
              setShowResults(false);
              setPickup("India");
              setDestination("");
            }}
            className={`flex-1 py-[10px] text-[14px] font-bold rounded-[12px] transition-all flex items-center justify-center space-x-[6px] ${shipmentType === "international" ? "bg-[#a767a7] text-white shadow-sm" : "text-[#414042] hover:text-[#a767a7]"}`}
          >
            <Globe size={16} />
            <span>International</span>
          </button>
        </div>

        {/* Location Inputs */}
        <div className="bg-white p-[20px] rounded-[24px] shadow-sm space-y-[12px] border border-gray-50">
          {shipmentType === "domestic" ? (
            <>
              {/* Domestic Inputs */}
              <div>
                <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest ml-2 mb-[6px] block">
                  Pickup Location
                </label>
                <div className="relative">
                  <MapPin
                    className="absolute left-[12px] top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    value={pickup}
                    onChange={(e) => {
                      setPickup(e.target.value);
                      setShowResults(false);
                    }}
                    placeholder="Pincode or City"
                    className="w-full bg-[#f6eff6] text-[#414042] rounded-[20px] py-[12px] pl-[36px] pr-[12px] text-[16px] border border-transparent focus:outline-none focus:border-[#a767a7]/30 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="flex justify-center -my-[6px] relative z-10">
                <div className="bg-[#f6eff6] p-1.5 rounded-full text-[#a767a7]">
                  <Navigation size={16} className="rotate-180" />
                </div>
              </div>

              <div>
                <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest ml-2 mb-[6px] block">
                  Destination
                </label>
                <div className="relative">
                  <MapPin
                    className="absolute left-[12px] top-1/2 -translate-y-1/2 text-[#a767a7]"
                    size={18}
                  />
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => {
                      setDestination(e.target.value);
                      setShowResults(false);
                    }}
                    placeholder="Pincode or City"
                    className="w-full bg-[#f6eff6] text-[#414042] rounded-[20px] py-[12px] pl-[36px] pr-[12px] text-[16px] border border-transparent focus:outline-none focus:border-[#a767a7]/30 focus:bg-white transition-colors"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              {/* International Inputs */}
              <div>
                <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest ml-2 mb-[6px] block">
                  Origin Country
                </label>
                <div className="relative">
                  <Globe
                    className="absolute left-[12px] top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    value="India"
                    disabled
                    className="w-full bg-gray-100 rounded-[20px] py-[12px] pl-[36px] pr-[12px] text-[16px] font-bold text-gray-500 cursor-not-allowed border border-transparent"
                  />
                </div>
              </div>

              <div className="flex justify-center -my-[6px] relative z-10">
                <div className="bg-[#f6eff6] p-1.5 rounded-full text-[#a767a7]">
                  <ArrowRight size={16} />
                </div>
              </div>

              <div>
                <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest ml-2 mb-[6px] block">
                  Destination Country
                </label>
                <div className="relative">
                  <MapPin
                    className="absolute left-[12px] top-1/2 -translate-y-1/2 text-[#a767a7]"
                    size={18}
                  />
                  <select
                    value={destination}
                    onChange={(e) => {
                      setDestination(e.target.value);
                      setShowResults(false);
                    }}
                    className="w-full bg-[#f6eff6] text-[#414042] rounded-[20px] py-[12px] pl-[36px] pr-[12px] text-[16px] border border-transparent focus:outline-none focus:border-[#a767a7]/30 focus:bg-white transition-colors appearance-none font-medium"
                  >
                    <option value="" disabled>
                      Select Country
                    </option>
                    <option value="USA">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="UAE">United Arab Emirates</option>
                    <option value="CAN">Canada</option>
                    <option value="AUS">Australia</option>
                    <option value="SGP">Singapore</option>
                    <option value="GER">Germany</option>
                  </select>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Package Details - Only shows after location is filled */}
        {locationsFilled && (
          <div className="animate-in fade-in slide-in-from-top-4 duration-500 space-y-[20px]">
            <div className="bg-white p-[20px] rounded-[24px] shadow-sm space-y-[20px] border border-gray-50">
              <div className="flex bg-[#f6eff6] p-1.5 rounded-[20px]">
                <button
                  onClick={() => setCalcMode("weight")}
                  className={`flex-1 py-[10px] text-[14px] font-bold rounded-[12px] transition-all flex items-center justify-center space-x-[6px] ${calcMode === "weight" ? "bg-white text-[#a767a7] shadow-sm" : "text-[#414042] hover:text-[#a767a7]"}`}
                >
                  <Scale size={16} />
                  <span>Weight</span>
                </button>
                <button
                  onClick={() => setCalcMode("dimensions")}
                  className={`flex-1 py-[10px] text-[14px] font-bold rounded-[12px] transition-all flex items-center justify-center space-x-[6px] ${calcMode === "dimensions" ? "bg-white text-[#a767a7] shadow-sm" : "text-[#414042] hover:text-[#a767a7]"}`}
                >
                  <Maximize size={16} />
                  <span>Dimensions</span>
                </button>
              </div>

              <div className="animate-in fade-in duration-300">
                {calcMode === "weight" ? (
                  <div>
                    <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest ml-2 mb-[6px] block">
                      Total Weight
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        placeholder="0.0"
                        className="w-full bg-[#f6eff6] rounded-[20px] py-[12px] pl-[16px] pr-[56px] text-[16px] font-bold text-[#414042] border border-transparent focus:outline-none focus:border-[#a767a7]/30 focus:bg-white transition-colors"
                      />
                      <span className="absolute right-[16px] top-1/2 -translate-y-1/2 text-gray-400 font-bold">
                        KG
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-[12px]">
                    <div>
                      <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest ml-2 mb-[6px] block">
                        Total Weight
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          placeholder="0.0"
                          className="w-full bg-[#f6eff6] rounded-[20px] py-[12px] pl-[16px] pr-[56px] text-[16px] font-bold text-[#414042] border border-transparent focus:outline-none focus:border-[#a767a7]/30 focus:bg-white transition-colors"
                        />
                        <span className="absolute right-[16px] top-1/2 -translate-y-1/2 text-gray-400 font-bold">
                          KG
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="text-[13px] font-bold text-[#a767a7] uppercase tracking-widest ml-2 mb-[6px] block">
                        Dimensions (L × W × H)
                      </label>
                      <div className="grid grid-cols-3 gap-[10px]">
                        <div className="relative">
                          <input
                            type="number"
                            placeholder="L"
                            className="w-full bg-[#f6eff6] rounded-[16px] py-[10px] pl-[12px] pr-[28px] text-[14px] font-bold text-[#414042] border border-transparent focus:outline-none focus:border-[#a767a7]/30 focus:bg-white transition-colors"
                          />
                          <span className="absolute right-[10px] top-1/2 -translate-y-1/2 text-[11px] text-gray-400 font-bold">
                            cm
                          </span>
                        </div>
                        <div className="relative">
                          <input
                            type="number"
                            placeholder="W"
                            className="w-full bg-[#f6eff6] rounded-[16px] py-[10px] pl-[12px] pr-[28px] text-[14px] font-bold text-[#414042] border border-transparent focus:outline-none focus:border-[#a767a7]/30 focus:bg-white transition-colors"
                          />
                          <span className="absolute right-[10px] top-1/2 -translate-y-1/2 text-[11px] text-gray-400 font-bold">
                            cm
                          </span>
                        </div>
                        <div className="relative">
                          <input
                            type="number"
                            placeholder="H"
                            className="w-full bg-[#f6eff6] rounded-[16px] py-[10px] pl-[12px] pr-[28px] text-[14px] font-bold text-[#414042] border border-transparent focus:outline-none focus:border-[#a767a7]/30 focus:bg-white transition-colors"
                          />
                          <span className="absolute right-[10px] top-1/2 -translate-y-1/2 text-[11px] text-gray-400 font-bold">
                            cm
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={handleCalculate}
                disabled={isCalculating}
                className={`w-full py-[12px] rounded-[24px] font-bold text-[16px] transition-all flex items-center justify-center ${isCalculating ? "bg-[#a767a7]/70 text-white" : "bg-[#a767a7] text-white shadow-xl shadow-[#a767a7]/30 pulse-btn active:scale-95"}`}
              >
                {isCalculating ? (
                  <>
                    <Loader2 className="animate-spin mr-2" size={20} />{" "}
                    Calculating...
                  </>
                ) : (
                  "Calculate Rates"
                )}
              </button>
            </div>
          </div>
        )}

        {/* Results Section */}
        {showResults && (
          <div className="space-y-[20px] animate-in slide-in-from-bottom duration-500">
            <h3 className="text-[20px] font-bold text-[#414042]">
              Available Services
            </h3>

            {shipmentType === "domestic" ? (
              // --- DOMESTIC RESULTS ---
              [
                { title: "Domestic Courier", icon: <Truck size={18} /> },
                { title: "Package", icon: <Box size={18} /> },
                { title: "Smart-Box", icon: <Archive size={18} /> },
                { title: "Airport Service", icon: <Plane size={18} /> },
              ].map((service, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-[24px] p-[16px] shadow-sm border border-gray-100"
                >
                  <div className="flex items-center space-x-[12px] mb-[12px]">
                    <div className="w-10 h-10 bg-[#f6eff6] text-[#a767a7] flex items-center justify-center rounded-xl">
                      {service.icon}
                    </div>
                    <h4 className="font-bold text-[16px] text-[#414042]">
                      {service.title}
                    </h4>
                  </div>

                  <div className="space-y-[10px]">
                    {/* Express Mode (Air) */}
                    <div className="flex items-center justify-between p-[12px] bg-[#f6eff6] rounded-[16px] hover:bg-[#a767a7]/10 transition-colors cursor-pointer border border-transparent hover:border-[#a767a7]/20">
                      <div>
                        <div className="flex items-center space-x-[6px]">
                          <span className="font-bold text-[#a767a7] text-[14px]">
                            Express
                          </span>
                          <span className="bg-[#f7bd1e] text-[#414042] text-[11px] uppercase font-black px-2 py-0.5 rounded-md">
                            By Air
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-500 font-medium mt-1">
                          Delivery in 1-2 days
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-[16px] text-[#a767a7]">
                          ₹{Math.floor(Math.random() * 500) + 400}
                        </p>
                      </div>
                    </div>

                    {/* Priority Mode (Road) */}
                    <div className="flex items-center justify-between p-[12px] bg-white rounded-[16px] border border-gray-200 hover:border-[#414042]/30 cursor-pointer transition-colors shadow-sm">
                      <div>
                        <div className="flex items-center space-x-[6px]">
                          <span className="font-bold text-[#414042] text-[14px]">
                            Priority
                          </span>
                          <span className="bg-[#414042] text-white text-[11px] uppercase font-black px-2 py-0.5 rounded-md">
                            By Road
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-500 font-medium mt-1">
                          Delivery in 3-5 days
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[16px] text-[#414042]">
                          ₹{Math.floor(Math.random() * 300) + 150}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              // --- INTERNATIONAL RESULTS ---
              <div className="bg-[#414042] rounded-[24px] p-[20px] shadow-xl text-white relative overflow-hidden">
                <div className="absolute right-0 top-0 opacity-10 text-white">
                  <Globe
                    size={140}
                    strokeWidth={1}
                    className="-translate-y-1/4 translate-x-1/4"
                  />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center space-x-[12px] mb-[20px]">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm text-white flex items-center justify-center rounded-xl">
                      <Globe size={18} />
                    </div>
                    <h4 className="font-bold text-[18px] text-white">
                      International
                    </h4>
                  </div>

                  <div className="space-y-[10px]">
                    {/* Int: Economy */}
                    <div className="flex items-center justify-between p-[12px] bg-white/10 backdrop-blur-md rounded-[16px] hover:bg-white/20 transition-colors cursor-pointer border border-white/10">
                      <div>
                        <p className="font-bold text-white text-[14px]">
                          Economy
                        </p>
                        <p className="text-[11px] text-white/70 font-medium mt-1">
                          7-14 Business Days
                        </p>
                      </div>
                      <p className="font-bold text-[16px]">₹1,250</p>
                    </div>

                    {/* Int: Express */}
                    <div className="flex items-center justify-between p-[12px] bg-[#f7bd1e] rounded-[16px] text-[#414042] cursor-pointer shadow-lg transform hover:scale-[1.02] transition-all">
                      <div>
                        <div className="flex items-center space-x-[6px]">
                          <Zap
                            size={14}
                            className="text-[#414042] fill-[#414042]"
                          />
                          <p className="font-black text-[14px]">
                            Express Int'l
                          </p>
                        </div>
                        <p className="text-[11px] text-[#414042]/70 font-medium mt-1">
                          2-4 Business Days
                        </p>
                      </div>
                      <p className="font-black text-[16px]">₹3,800</p>
                    </div>

                    {/* Int: Freight */}
                    <div className="flex items-center justify-between p-[12px] bg-white/5 backdrop-blur-md rounded-[16px] hover:bg-white/10 transition-colors cursor-pointer border border-transparent">
                      <div>
                        <p className="font-bold text-white/80 text-[14px]">
                          Heavy Freight
                        </p>
                        <p className="text-[11px] text-white/50 font-medium mt-1">
                          For shipments &gt; 50kg
                        </p>
                      </div>
                      <p className="font-bold text-[14px] text-[#f7bd1e]">
                        Request Quote
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // --- Main Layout Controller ---

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-[12px] antialiased">
      <StyleLink />

      <div className="w-full max-w-[390px] h-[844px] bg-[#ffffff] rounded-[48px] shadow-2xl overflow-hidden relative border-[12px] border-[#f6eff6] flex flex-col">
        {/* Onboarding Logic */}
        {appState === "splash" && (
          <div className="h-full flex flex-col items-center justify-center bg-[#a767a7] text-white animate-in fade-in duration-500">
            <div className="animate-pulse flex flex-col items-center">
              <AvaanLogo dark={false} />
            </div>
          </div>
        )}
        {appState === "login" && <LoginView />}
        {appState === "otp" && <OTPView />}
        {appState === "profile1" && <ProfileStep1 />}
        {appState === "profile2" && <ProfileStep2 />}

        {/* Main Application Flow */}
        {appState === "main" && (
          <>
            {/* Header */}
            <header className="px-[24px] pt-[24px] pb-[12px] flex justify-between items-center shrink-0">
              <AvaanLogo />
              <div className="flex items-center space-x-[6px]">
                <button
                  onClick={() => requireAuth(() => navigateTo("support"))}
                  className="p-[6px] text-[#414042] hover:bg-[#f6eff6] rounded-xl transition-all"
                >
                  <Headset size={22} />
                </button>
                <button
                  onClick={() => requireAuth(() => navigateTo("wallet"))}
                  className="p-[6px] text-[#414042] hover:bg-[#f6eff6] rounded-xl transition-all"
                >
                  <Wallet size={22} />
                </button>
                <button className="p-[6px] text-[#414042] hover:bg-[#f6eff6] rounded-xl transition-all relative">
                  <Bell size={22} />
                  <div className="absolute top-[6px] right-[6px] w-2 h-2 bg-[#f7bd1e] rounded-full border-2 border-white"></div>
                </button>
              </div>
            </header>

            {/* Content Area */}
            <main className="flex-1 overflow-y-auto px-[24px] scrollbar-hide relative bg-white">
              {currentPage === "home" && <HomeView />}
              {currentPage === "track" && <TrackView />}
              {currentPage === "detail" && <DetailView />}
              {currentPage === "calc" && <CalcView />}
              {currentPage === "wallet" && <WalletView />}
              {currentPage === "account" && <AccountView />}
              {currentPage === "support" && <SupportView />}
            </main>

            {/* Logout Modal */}
            {showLogoutModal && (
              <div className="absolute inset-0 z-50 bg-[#414042]/40 backdrop-blur-[2px] flex items-center justify-center p-[24px] animate-in fade-in">
                <div className="bg-white rounded-[32px] p-[24px] w-full max-w-[320px] shadow-2xl animate-in zoom-in-95 duration-200">
                  <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-500 mx-auto mb-[16px]">
                    <LogOut size={32} />
                  </div>
                  <h3 className="text-[20px] font-bold text-center text-[#414042] mb-[8px]">
                    Sign Out?
                  </h3>
                  <p className="text-[14px] text-center text-gray-500 mb-[24px]">
                    Are you sure you want to sign out of your account?
                  </p>

                  <div className="flex gap-[12px]">
                    <button
                      onClick={() => setShowLogoutModal(false)}
                      className="flex-1 py-[12px] rounded-[16px] font-bold text-[14px] text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleLogout}
                      className="flex-1 py-[12px] rounded-[16px] font-bold text-[14px] text-white bg-red-500 hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* FAB Backdrop Overlay */}
            {isFabOpen && (
              <div
                className="absolute inset-0 bg-[#414042]/20 backdrop-blur-[2px] z-40 animate-in fade-in duration-300"
                onClick={() => setIsFabOpen(false)}
              ></div>
            )}

            {/* Dock Navigation - Hidden when in Account or Support Section */}
            {currentPage !== "account" && currentPage !== "support" && (
              <div className="absolute bottom-[24px] left-0 right-0 px-[24px] z-50 pointer-events-none">
                <div className="bg-white/95 backdrop-blur-xl rounded-[32px] h-[72px] flex items-center justify-between px-[20px] shadow-[0_4px_30px_rgba(0,0,0,0.1)] border border-gray-100 pointer-events-auto relative">
                  <button
                    onClick={() => {
                      setIsFabOpen(false);
                      navigateTo("home");
                    }}
                    className={`flex flex-col items-center justify-center w-[44px] transition-all ${activeTab === "home" ? "text-[#a767a7]" : "text-gray-400 hover:text-[#414042]"}`}
                  >
                    <Home
                      size={22}
                      strokeWidth={activeTab === "home" ? 2.5 : 2}
                    />
                    <span className="text-[11px] font-bold mt-[4px]">Home</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsFabOpen(false);
                      navigateTo("track");
                    }}
                    className={`flex flex-col items-center justify-center w-[44px] transition-all ${activeTab === "track" ? "text-[#a767a7]" : "text-gray-400 hover:text-[#414042]"}`}
                  >
                    <MapPin
                      size={22}
                      strokeWidth={activeTab === "track" ? 2.5 : 2}
                    />
                    <span className="text-[11px] font-bold mt-[4px]">
                      Track
                    </span>
                  </button>

                  {/* Center Floating Action Button & Menu */}
                  <div className="relative w-[64px] h-[72px] flex justify-center">
                    {/* Floating Services Menu */}
                    {isFabOpen && (
                      <div className="absolute bottom-[72px] left-1/2 -translate-x-1/2 bg-white rounded-[32px] p-[16px] pb-[40px] shadow-[0_10px_40px_rgba(0,0,0,0.12)] grid grid-cols-2 gap-[12px] w-[280px] animate-in slide-in-from-bottom-8 zoom-in-95 fade-in duration-200 z-40">
                        {[
                          {
                            title: "Baggage",
                            icon: <Briefcase size={26} strokeWidth={1.2} />,
                          },
                          {
                            title: "Package",
                            icon: <Box size={26} strokeWidth={1.2} />,
                          },
                          {
                            title: "Smart-Box",
                            icon: <Archive size={26} strokeWidth={1.2} />,
                          },
                          {
                            title: "Airport",
                            icon: <Plane size={26} strokeWidth={1.2} />,
                          },
                        ].map((item, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              setIsFabOpen(false);
                              console.log(`${item.title} selected`);
                            }}
                            className="flex flex-col items-center justify-center gap-[10px] py-[12px] px-[8px] rounded-[24px] hover:bg-[#f6eff6]/50 transition-all group"
                          >
                            <div className="w-[56px] h-[56px] rounded-[20px] bg-transparent border border-[#a767a7]/30 text-[#a767a7] flex items-center justify-center group-hover:border-[#a767a7] group-hover:bg-[#f6eff6] transition-colors duration-300">
                              {item.icon}
                            </div>
                            <span className="text-[14px] font-extrabold text-[#414042] leading-tight text-center">
                              {item.title}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Dynamic FAB */}
                    <button
                      className={`absolute -top-[24px] z-50 w-[64px] h-[64px] rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-105 border-[6px] border-white ${isFabOpen ? "rotate-45 bg-[#ff4b63] shadow-[#ff4b63]/30 text-white" : "rotate-0 bg-[#a767a7] shadow-[#a767a7]/30 text-white"}`}
                      onClick={() =>
                        requireAuth(() => setIsFabOpen(!isFabOpen))
                      }
                    >
                      <Plus size={32} strokeWidth={2.5} />
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      setIsFabOpen(false);
                      navigateTo("calc");
                    }}
                    className={`flex flex-col items-center justify-center w-[44px] transition-all ${activeTab === "calc" ? "text-[#a767a7]" : "text-gray-400 hover:text-[#414042]"}`}
                  >
                    <Calculator
                      size={22}
                      strokeWidth={activeTab === "calc" ? 2.5 : 2}
                    />
                    <span className="text-[11px] font-bold mt-[4px]">Calc</span>
                  </button>

                  <button
                    onClick={() =>
                      requireAuth(() => {
                        setIsFabOpen(false);
                        setActiveTab("user");
                        setCurrentPage("account");
                        setActiveProfileTab("menu");
                      })
                    }
                    className={`flex flex-col items-center justify-center w-[44px] transition-all ${activeTab === "user" ? "text-[#a767a7]" : "text-gray-400 hover:text-[#414042]"}`}
                  >
                    <User
                      size={22}
                      strokeWidth={activeTab === "user" ? 2.5 : 2}
                    />
                    <span className="text-[11px] font-bold mt-[4px]">
                      Account
                    </span>
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default App;
