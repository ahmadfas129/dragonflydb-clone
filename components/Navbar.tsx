"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { useState } from "react";

const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "it", name: "Italiano", flag: "🇮🇹" },
  { code: "pt", name: "Português", flag: "🇵🇹" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
  { code: "ja", name: "日本語", flag: "🇯🇵" },
  { code: "ko", name: "한국어", flag: "🇰🇷" },
  { code: "ar", name: "العربية", flag: "🇸🇦" },
  { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
  { code: "tr", name: "Türkçe", flag: "🇹🇷" },
  { code: "nl", name: "Nederlands", flag: "🇳🇱" },
  { code: "pl", name: "Polski", flag: "🇵🇱" },
  { code: "sv", name: "Svenska", flag: "🇸🇪" },
  { code: "da", name: "Dansk", flag: "🇩🇰" },
  { code: "fi", name: "Suomi", flag: "🇫🇮" },
  { code: "no", name: "Norsk", flag: "🇳🇴" },
  { code: "cs", name: "Čeština", flag: "🇨🇿" },
];

export default function Navbar() {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);

  return (
    <nav className="bg-white border-b border-gray-200 fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3">
              <Image 
                src="/dragonflydb.png" 
                alt="Dragonfly DB Logo" 
                width={40} 
                height={40}
                className="object-contain"
                priority
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent">
                DRAGONFLY DB
              </span>
            </Link>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              <Link href="/developers" className="text-gray-700 hover:text-red-600 px-3 py-2 text-sm font-medium">
                Developers
              </Link>
              <Link href="/products" className="text-gray-700 hover:text-red-600 px-3 py-2 text-sm font-medium">
                Products
              </Link>
              <Link href="/docs" className="text-gray-700 hover:text-red-600 px-3 py-2 text-sm font-medium">
                Docs
              </Link>
              <Link href="/pricing" className="text-gray-700 hover:text-red-600 px-3 py-2 text-sm font-medium">
                Pricing
              </Link>
              <Link href="/company" className="text-gray-700 hover:text-red-600 px-3 py-2 text-sm font-medium">
                Company
              </Link>
            </div>
          </div>
          
          <div className="hidden md:flex md:items-center md:space-x-4">
            {/* Language Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLanguageOpen(!languageOpen)}
                className="flex items-center gap-2 text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium"
              >
                <Globe size={18} />
                <span>{selectedLanguage.flag}</span>
                <ChevronDown size={16} />
              </button>
              {languageOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 max-h-96 overflow-y-auto">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setSelectedLanguage(lang);
                        setLanguageOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-blue-50 transition-colors flex items-center gap-3"
                    >
                      <span className="text-xl">{lang.flag}</span>
                      <span className="text-sm text-gray-700">{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Admin Button */}
            <Link href="/admin" className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg hover:shadow-lg transition-all flex items-center gap-2">
              🛡️ Admin
            </Link>

            {session ? (
              <>
                <Link href="/dashboard" className="text-gray-700 hover:text-red-600 px-3 py-2 text-sm font-medium">
                  Dashboard
                </Link>
                <button
                  onClick={() => signOut()}
                  className="px-4 py-2 text-sm font-medium text-white bg-gray-700 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-700 hover:text-red-600 px-3 py-2 text-sm font-medium">
                  Sign In
                </Link>
                <Link href="/signup" className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-red-600 to-orange-500 rounded-lg hover:shadow-lg transition-all">
                  Start Free
                </Link>
              </>
            )}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-blue-600"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link href="/developers" className="block text-gray-700 hover:text-red-600 px-3 py-2 text-base font-medium">
              Developers
            </Link>
            <Link href="/products" className="block text-gray-700 hover:text-red-600 px-3 py-2 text-base font-medium">
              Products
            </Link>
            <Link href="/docs" className="block text-gray-700 hover:text-red-600 px-3 py-2 text-base font-medium">
              Docs
            </Link>
            <Link href="/pricing" className="block text-gray-700 hover:text-red-600 px-3 py-2 text-base font-medium">
              Pricing
            </Link>
            <Link href="/company" className="block text-gray-700 hover:text-red-600 px-3 py-2 text-base font-medium">
              Company
            </Link>
            
            {/* Admin Button - Mobile */}
            <Link href="/admin" className="block px-3 py-2 text-base font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg hover:shadow-lg transition-all">
              🛡️ Admin
            </Link>
            
            {session ? (
              <>
                <Link href="/dashboard" className="block text-gray-700 hover:text-red-600 px-3 py-2 text-base font-medium">
                  Dashboard
                </Link>
                <button
                  onClick={() => signOut()}
                  className="w-full text-left px-3 py-2 text-base font-medium text-red-600 hover:text-red-700"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="block text-gray-700 hover:text-red-600 px-3 py-2 text-base font-medium">
                  Sign In
                </Link>
                <Link href="/signup" className="block text-white bg-gradient-to-r from-red-600 to-orange-500 hover:shadow-lg px-3 py-2 text-base font-medium rounded-lg">
                  Start Free
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
