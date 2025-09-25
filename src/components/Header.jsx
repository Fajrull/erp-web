"use client";

import { useState } from "react";
import { Menu, X, Bell } from "lucide-react";
import LoginModal from "./LoginModal";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white text-center py-2 px-4 text-sm">
        <div className="flex items-center justify-center gap-2">
          <Bell size={16} />
          <span>Changelog update</span>
          <span className="mx-2">•</span>
          <span>Workflow feature is now available</span>
          <span className="ml-2 text-purple-200 hover:text-white cursor-pointer">Read Update →</span>
        </div>
      </div>

      <header className="bg-gray-900 text-white relative overflow-hidden h-screen flex flex-col">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-blue-900/30 to-purple-800/40"></div>

        {/* Navigation */}
        <div className="relative z-10">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <span className="text-xl font-bold">ERPFlow</span>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center space-x-8">
                <button onClick={() => scrollToSection("about")} className="text-gray-300 hover:text-white transition-colors">
                  ABOUT
                </button>
                <button onClick={() => scrollToSection("pricing")} className="text-gray-300 hover:text-white transition-colors">
                  PRICING
                </button>
                <button onClick={() => scrollToSection("contact")} className="text-gray-300 hover:text-white transition-colors">
                  CONTACT
                </button>
              </nav>

              {/* Auth Buttons */}
              <div className="hidden md:flex items-center space-x-4">
                <button onClick={() => setIsLoginModalOpen(true)} className="text-gray-300 hover:text-white transition-colors">
                  Sign In
                </button>
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors">Start for Free</button>
              </div>

              {/* Mobile Menu Button */}
              <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
              <div className="md:hidden mt-4 pb-4 border-t border-gray-700 pt-4">
                <nav className="flex flex-col space-y-4">
                  <button onClick={() => scrollToSection("about")} className="text-left text-gray-300 hover:text-white transition-colors">
                    ABOUT
                  </button>
                  <button onClick={() => scrollToSection("pricing")} className="text-left text-gray-300 hover:text-white transition-colors">
                    PRICING
                  </button>
                  <button onClick={() => scrollToSection("contact")} className="text-left text-gray-300 hover:text-white transition-colors">
                    CONTACT
                  </button>
                  <div className="flex flex-col space-y-2 pt-4">
                    <button onClick={() => setIsLoginModalOpen(true)} className="text-left text-gray-300 hover:text-white transition-colors">
                      Sign In
                    </button>
                    <button className="w-fit bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors">Start for Free</button>
                  </div>
                </nav>
              </div>
            )}
          </div>
        </div>

        <div className="relative z-10 container mx-auto px-4 flex-1 flex items-center">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
            {/* Left Content */}
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight mb-4 lg:mb-6">
                Empower Your Business with <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Smarter ERP Solutions</span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-300 mb-6 lg:mb-8 leading-relaxed">
                Streamline your finance, operations, supply chain, and human resources with an all-in-one ERP platform designed to help you optimize processes, improve efficiency, and scale your business faster.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 lg:gap-4">
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 lg:px-8 py-3 text-base lg:text-lg rounded-lg transition-colors">Get Started for Free</button>
                <button className="border border-gray-600 text-white hover:bg-gray-800 px-6 lg:px-8 py-3 text-base lg:text-lg rounded-lg bg-transparent transition-colors">Book a Demo</button>
              </div>
            </div>

            {/* Right Content - Product Preview */}
            <div className="relative mt-8 lg:mt-0">
              <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-2xl p-4 lg:p-8 backdrop-blur-sm border border-purple-500/20">
                <div className="bg-gray-800 rounded-lg p-4 lg:p-6 shadow-2xl">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-purple-600 rounded-lg p-4">
                      <h3 className="text-white font-semibold mb-2">Empower Your Business with Smarter ERP Solutions</h3>
                      <p className="text-purple-200 text-sm"> Streamline your finance, operations, supply chain, and human resources with an all-in-one ERP platform ...</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-700 rounded-lg p-3">
                        <div className="w-full h-2 bg-purple-600 rounded mb-2"></div>
                        <div className="w-3/4 h-2 bg-gray-600 rounded"></div>
                      </div>
                      <div className="bg-gray-700 rounded-lg p-3">
                        <div className="w-full h-2 bg-blue-600 rounded mb-2"></div>
                        <div className="w-2/3 h-2 bg-gray-600 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </>
  );
}
