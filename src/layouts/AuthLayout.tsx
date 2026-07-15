import React from 'react';
import { Outlet } from 'react-router-dom';
import { Github } from 'lucide-react';
import { motion } from 'framer-motion';

function AuthLayout() {
  return (
    <div className="min-h-screen flex">
      {/* Left side - animated gradient */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 animated-gradient-bg" />
        <div className="absolute inset-0 bg-black/30" />

        {/* Gradient mesh overlay */}
        <div className="absolute inset-0 gradient-mesh opacity-60" />

        {/* Floating orbs */}
        <motion.div
          animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-20 h-32 w-32 rounded-full bg-white/10 blur-xl"
        />
        <motion.div
          animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-32 right-20 h-40 w-40 rounded-full bg-purple-500/20 blur-2xl"
        />
        <motion.div
          animate={{ y: [-15, 15, -15] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/3 h-24 w-24 rounded-full bg-blue-500/20 blur-xl"
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center w-full p-12 text-white">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }} className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="rounded-2xl bg-white/10 backdrop-blur-xl p-5 inline-block mb-8 border border-white/20"
            >
              <Github className="h-12 w-12" />
            </motion.div>
            <h1 className="text-5xl font-bold mb-4 tracking-tight">
              GitHub Profile
              <br />
              <span className="gradient-text-alt">Analyzer Pro</span>
            </h1>
            <p className="text-xl text-white/70 max-w-md leading-relaxed">
              Analyze any GitHub profile with detailed insights, repository analytics, and beautiful visualizations.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2 justify-center mt-8">
              {['Analytics', 'Repositories', 'Languages', 'Favorites'].map((feature, i) => (
                <motion.span
                  key={feature}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="rounded-full bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-1.5 text-sm"
                >
                  {feature}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right side - form */}
      <div className="flex-1 flex items-center justify-center p-8 relative">
        {/* Subtle gradient bg on right */}
        <div className="absolute inset-0 gradient-mesh opacity-30 pointer-events-none" />
        <div className="w-full max-w-md relative z-10">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
