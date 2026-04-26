import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  useEffect(() => {
    // Floating particle generator
    const container = document.querySelector(".particles");
    for (let i = 0; i < 30; i++) {
      const span = document.createElement("span");
      span.className = "particle";
      span.style.left = Math.random() * 100 + "vw";
      span.style.top = Math.random() * 100 + "vh";
      span.style.animationDuration = 5 + Math.random() * 10 + "s";
      container.appendChild(span);
    }

    // Cursor spotlight
    const spotlight = document.querySelector(".spotlight");
    const moveSpotlight = (e) => {
      spotlight.style.left = e.clientX + "px";
      spotlight.style.top = e.clientY + "px";
    };
    window.addEventListener("mousemove", moveSpotlight);
    return () => window.removeEventListener("mousemove", moveSpotlight);
  }, []);

  return (
    <div className="relative bg-black min-h-screen flex flex-col text-white font-[Inter] overflow-hidden">
      {/* Cyber grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      {/* Spotlight glow */}
      <div className="spotlight pointer-events-none absolute w-[400px] h-[400px] bg-blue-500/20 blur-[200px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>

      {/* Floating particles */}
      <div className="particles absolute inset-0 pointer-events-none"></div>

      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 sm:px-12 py-5 sticky top-0 z-50 bg-black/70 backdrop-blur-xl border-b border-blue-900 shadow-[0_0_20px_rgba(0,0,255,0.3)]">
        <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient-x">
          🎓 Student Counselling App
        </div>
        <div className="flex gap-4">
          <Link to="/login">
            <button className="relative px-6 py-2 rounded-xl font-bold overflow-hidden group">
              <span className="absolute inset-0 bg-gradient-to-r from-teal-400 via-cyan-500 to-blue-500 animate-gradient-x"></span>
              <span className="absolute inset-0 bg-white/20 blur-xl"></span>
              <span className="relative z-10">Login</span>
            </button>
          </Link>
          <Link to="/register">
            <button className="relative px-6 py-2 rounded-xl font-bold overflow-hidden group">
              <span className="absolute inset-0 bg-gradient-to-r from-orange-400 via-pink-500 to-red-500 animate-gradient-x"></span>
              <span className="absolute inset-0 bg-white/20 blur-xl"></span>
              <span className="relative z-10">Register</span>
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative text-center py-32 px-6 sm:px-10 z-10">
        <h1 className="text-5xl sm:text-7xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient-x drop-shadow-[0_0_20px_rgba(0,0,255,0.7)]">
          The Future of Student Counselling
        </h1>
        <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10 animate-fade-in">
          Plan your future with confidence — a smart platform that connects
          students and administrators for seamless counselling and guidance.
        </p>
        <div className="flex justify-center gap-6">
          <Link to="/register">
            <button className="relative px-10 py-4 rounded-2xl font-bold text-lg overflow-hidden group shadow-lg">
              <span className="absolute inset-0 bg-gradient-to-r from-teal-400 via-cyan-500 to-blue-500 animate-gradient-x"></span>
              <span className="absolute inset-0 bg-white/20 blur-lg"></span>
              <span className="relative z-10">Get Started</span>
            </button>
          </Link>
          <Link to="/login">
            <button className="relative px-10 py-4 rounded-2xl font-bold text-lg overflow-hidden group border border-gray-600 hover:border-gray-400 transition-all">
              <span className="relative z-10">Login</span>
            </button>
          </Link>
        </div>
      </section>

      {/* Portals */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 px-6 sm:px-12 max-w-7xl mx-auto py-24">
        <div className="relative bg-white/5 p-8 rounded-2xl border border-blue-500/50 backdrop-blur-xl transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.8)] animate-float">
          <div className="absolute inset-0 rounded-2xl border-2 border-transparent animate-border-gradient"></div>
          <div className="text-5xl mb-4 text-blue-400">👤</div>
          <h2 className="text-2xl font-bold mb-3">Student Portal</h2>
          <p className="text-gray-300 mb-4">
            Submit details, view allocations, and manage your academic journey.
          </p>
          <ul className="list-disc list-inside text-gray-400 space-y-2">
            <li>Submit personal details and marks</li>
            <li>Select branch preferences</li>
            <li>View seat allocations</li>
            <li>Upload payment receipts</li>
            <li>Download offer letters</li>
          </ul>
        </div>

        <div className="relative bg-white/5 p-8 rounded-2xl border border-green-500/50 backdrop-blur-xl transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(34,197,94,0.8)] animate-float-delay">
          <div className="absolute inset-0 rounded-2xl border-2 border-transparent animate-border-gradient-green"></div>
          <div className="text-5xl mb-4 text-green-400">🛡️</div>
          <h2 className="text-2xl font-bold mb-3">Admin Portal</h2>
          <p className="text-gray-300 mb-4">
            Manage students, allocate seats, and verify payments.
          </p>
          <ul className="list-disc list-inside text-gray-400 space-y-2">
            <li>View rankings by marks</li>
            <li>Allocate seats by preference</li>
            <li>Verify payment receipts</li>
            <li>Generate offer letters</li>
            <li>Track seat availability</li>
          </ul>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 sm:px-12 relative z-10">
        <h2 className="text-center text-4xl font-extrabold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 animate-pulse">
          Why Choose Our Platform?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          <div className="group bg-white/5 p-10 rounded-2xl backdrop-blur-xl border border-purple-500/50 hover:scale-105 transition-all duration-500 shadow-[0_0_20px_rgba(168,85,247,0.5)]">
            <div className="text-6xl mb-4">📈</div>
            <h3 className="font-bold text-xl mb-2">Merit-Based Allocation</h3>
            <p className="text-gray-300">
              Smart, rank-based seat allocation respecting branch preferences.
            </p>
          </div>
          <div className="group bg-white/5 p-10 rounded-2xl backdrop-blur-xl border border-blue-500/50 hover:scale-105 transition-all duration-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]">
            <div className="text-6xl mb-4">🔒</div>
            <h3 className="font-bold text-xl mb-2">Secure Authentication</h3>
            <p className="text-gray-300">
              Multi-factor authentication with modern security protocols.
            </p>
          </div>
          <div className="group bg-white/5 p-10 rounded-2xl backdrop-blur-xl border border-green-500/50 hover:scale-105 transition-all duration-500 shadow-[0_0_20px_rgba(34,197,94,0.5)]">
            <div className="text-6xl mb-4">👥</div>
            <h3 className="font-bold text-xl mb-2">Dual Portals</h3>
            <p className="text-gray-300">
              Exclusive dashboards for students and administrators.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/80 backdrop-blur-xl border-t border-gray-800 py-12 text-center relative">
        <div className="font-extrabold text-2xl bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
          🎓 Student Counselling App
        </div>
        <p className="text-gray-500 text-sm mb-6">
          © 2025 Student Counselling App. All rights reserved.
        </p>
        <div className="flex justify-center gap-6 text-gray-400">
          <a href="#" className="hover:text-blue-400 transition">
            Twitter
          </a>
          <a href="#" className="hover:text-pink-400 transition">
            Instagram
          </a>
          <a href="#" className="hover:text-green-400 transition">
            LinkedIn
          </a>
        </div>
      </footer>

      {/* Extra CSS animations */}
      <style>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 5s ease infinite;
        }
        .particle {
          position: absolute;
          width: 6px;
          height: 6px;
          background: white;
          border-radius: 50%;
          opacity: 0.3;
          animation: floatParticle linear infinite;
        }
        @keyframes floatParticle {
          from { transform: translateY(0); opacity: 0.6; }
          to { transform: translateY(-100vh); opacity: 0; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delay {
          animation: float 6s ease-in-out infinite 3s;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        @keyframes border-gradient {
          0% { border-color: rgba(59,130,246,0.5); }
          50% { border-color: rgba(147,51,234,0.8); }
          100% { border-color: rgba(59,130,246,0.5); }
        }
        .animate-border-gradient {
          animation: border-gradient 5s linear infinite;
        }
        .animate-border-gradient-green {
          animation: border-gradient 5s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;
