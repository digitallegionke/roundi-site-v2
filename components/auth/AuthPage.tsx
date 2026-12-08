'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Eye, EyeOff, Menu } from 'lucide-react'

const inputClass =
  'w-full h-12 px-0 text-sm placeholder:text-[#717182] focus:outline-none transition ' +
  'border-0 border-b border-gray-200 rounded-none focus:border-[#162318] focus:ring-0 ' +
  'lg:border lg:border-gray-200 lg:rounded-lg lg:px-4 lg:focus:ring-1 lg:focus:ring-[#162318]'

const inputWithEyeClass =
  'w-full h-12 px-0 pr-12 text-sm placeholder:text-[#717182] focus:outline-none transition ' +
  'border-0 border-b border-gray-200 rounded-none focus:border-[#162318] focus:ring-0 ' +
  'lg:border lg:border-gray-200 lg:rounded-lg lg:px-4 lg:pr-12 lg:focus:ring-1 lg:focus:ring-[#162318]'

export function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false)

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      {/* Left/Top Panel - Hero Image with Overlay */}
      <div className="relative w-full lg:w-[50%] xl:w-[55%] min-h-[360px] md:min-h-[520px] lg:min-h-screen lg:m-4 lg:rounded-2xl overflow-hidden">
        <Image
          src="/hero-bg.webp"
          alt="Delivery logistics"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Content over image */}
        <div className="relative z-10 flex flex-col h-full p-6 sm:p-8 lg:p-10">
          {/* Navbar */}
          <nav className="flex items-center justify-between">
            {/* Mobile/Tablet: plain logo + hamburger */}
            <div className="flex lg:hidden items-center justify-between w-full">
              <Link href="/" className="flex items-center">
                <img src="/logos/white-roundi-logo.svg" alt="Roundi Logo" className="h-10 sm:h-12 w-auto" />
              </Link>
              <button className="text-white p-2" aria-label="Menu">
                <Menu size={28} />
              </button>
            </div>

            {/* Desktop: logo + nav links + Talk to Us button */}
            <div className="hidden lg:flex items-center justify-between w-full">
              <Link href="/" className="flex items-center">
                <img src="/logos/white-roundi-logo.svg" alt="Roundi Logo" className="h-12 w-auto" />
              </Link>
              <div className="flex items-center gap-8">
                <Link href="/" className="text-white text-sm font-medium hover:text-white/80 transition">
                  Home
                </Link>
                <Link href="/#about-section" className="text-white text-sm font-medium hover:text-white/80 transition">
                  About
                </Link>
                <Link href="/blog" className="text-white text-sm font-medium hover:text-white/80 transition">
                  Blog
                </Link>
                <Link
                  href="/contact"
                  className="bg-[#CAFF68] text-[#162318] font-semibold px-6 py-2 rounded-full hover:bg-[#b8eb55] transition text-base"
                >
                  Talk to Us
                </Link>
              </div>
            </div>
          </nav>

          {/* Hero Text */}
          <div className="flex-1 flex flex-col justify-end pb-8 lg:pb-16 mt-8 md:mt-16 lg:mt-0">
            <h1 className="text-white text-[28px] md:text-[42px] lg:text-5xl xl:text-[56px] font-semibold leading-[1.1] tracking-[-1.5px] mb-8 lg:mb-12 max-w-[260px] md:max-w-[500px]">
              Logistics that scales businesses
            </h1>

            {/* Feature Grid */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-6 max-w-[540px]">
              <div>
                <h3 className="text-white font-semibold text-sm sm:text-base mb-1">Smart Route Planning</h3>
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                  AI-powered route optimization that reduces delivery time by up to 40%
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm sm:text-base mb-1">Real-time Tracking</h3>
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                  Live delivery tracking with customer notifications and updates
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm sm:text-base mb-1">Driver Management</h3>
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                  Comprehensive driver tracking, assignment, and performance monitoring
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm sm:text-base mb-1">Analytics & Insights</h3>
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                  Detailed reports on delivery performance, costs, and efficiency metrics
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right/Bottom Panel - Forms */}
      <div className="w-full lg:w-[50%] xl:w-[45%] flex items-start lg:items-center justify-start md:justify-center lg:justify-center px-5 py-8 md:px-10 md:py-12 lg:px-16 xl:px-20 bg-white">
        <div className="w-full max-w-none lg:max-w-[440px]">
          {isSignUp ? (
            <SignUpForm onSwitch={() => setIsSignUp(false)} />
          ) : (
            <SignInForm onSwitch={() => setIsSignUp(true)} />
          )}
        </div>
      </div>
    </div>
  )
}

/* ───────────── Sign In Form ───────────── */
function SignInForm({ onSwitch }: { onSwitch: () => void }) {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div>
      <h2 className="text-[#101828] text-3xl sm:text-[32px] md:text-[36px] lg:text-[32px] font-semibold tracking-[-0.5px] mb-2">
        Welcome back
      </h2>
      <p className="text-[#717182] text-sm md:text-base lg:text-sm mb-8">
        Login to your account to continue
      </p>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-5 md:space-y-6 lg:space-y-5">
        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-[#101828] mb-2">Email Address</label>
          <input
            type="email"
            placeholder="Enter Email Address"
            className={inputClass}
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-[#101828] mb-2">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter Password"
              className={inputWithEyeClass}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-[#717182] hover:text-[#101828] transition lg:right-4"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-gray-300 text-[#162318] focus:ring-[#162318] accent-[#162318]"
            />
            <span className="text-sm text-[#101828]">Remember Me</span>
          </label>
          <button type="button" className="text-sm text-[#162318] font-medium hover:underline">
            Forgot Password?
          </button>
        </div>

        {/* Sign In Button - left-aligned on tablet, full width on mobile/desktop */}
        <button
          type="submit"
          className="w-full md:w-auto md:px-12 lg:w-full lg:px-0 h-12 bg-[#162318] text-white font-semibold rounded-full hover:bg-[#1a2a1f] transition text-base mt-2"
        >
          Sign In
        </button>
      </form>

      {/* Switch to Sign Up */}
      <p className="text-center md:text-left lg:text-center text-sm text-[#717182] mt-6">
        Don&apos;t have an account?{' '}
        <button onClick={onSwitch} className="text-[#162318] font-semibold hover:underline">
          Sign up
        </button>
      </p>
    </div>
  )
}

/* ───────────── Sign Up Form ───────────── */
function SignUpForm({ onSwitch }: { onSwitch: () => void }) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  return (
    <div>
      <h2 className="text-[#101828] text-3xl sm:text-[32px] md:text-[36px] lg:text-[32px] font-semibold tracking-[-0.5px] mb-2">
        Get started today
      </h2>
      <p className="text-[#717182] text-sm md:text-base lg:text-sm mb-8">
        Create your account to start optimizing deliveries
      </p>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-5 md:space-y-6 lg:space-y-5">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-[#101828] mb-2">Full Name</label>
          <input
            type="text"
            placeholder="Enter Full Name"
            className={inputClass}
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-[#101828] mb-2">Email Address</label>
          <input
            type="email"
            placeholder="Enter Email"
            className={inputClass}
          />
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-sm font-medium text-[#101828] mb-2">Phone Number</label>
          <input
            type="tel"
            placeholder="+254 700 000 000"
            className={inputClass}
          />
          <p className="text-xs text-[#717182] leading-relaxed mt-2">
            We&apos;ll text a one-time passcode (OTP) to this number to verify your account.
            Msg &amp; data rates may apply.
          </p>
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-[#101828] mb-2">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter Password"
              className={inputWithEyeClass}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-[#717182] hover:text-[#101828] transition lg:right-4"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-sm font-medium text-[#101828] mb-2">Confirm Password</label>
          <div className="relative">
            <input
              type={showConfirm ? 'text' : 'password'}
              placeholder="Confirm Password"
              className={inputWithEyeClass}
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-[#717182] hover:text-[#101828] transition lg:right-4"
            >
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Terms */}
        <p className="text-xs text-[#717182] leading-relaxed">
          By continuing, you agree to our{' '}
          <a href="/terms" className="text-[#162318] font-medium hover:underline">Terms of Service</a>
          {' '}and{' '}
          <a href="/privacy" className="text-[#162318] font-medium hover:underline">Privacy Policy</a>
        </p>

        {/* Create Account Button + Login link — side by side on tablet */}
        <div className="flex flex-col md:flex-row md:items-center md:gap-6 lg:flex-col lg:gap-0">
          <button
            type="submit"
            className="w-full md:w-auto md:px-12 lg:w-full lg:px-0 h-12 bg-[#162318] text-white font-semibold rounded-full hover:bg-[#1a2a1f] transition text-base"
          >
            Create Account
          </button>

          {/* Switch to Sign In */}
          <p className="text-center md:text-left lg:text-center text-sm text-[#717182] mt-6 md:mt-0 lg:mt-8">
            Have an account?{' '}
            <button onClick={onSwitch} className="text-[#162318] font-semibold hover:underline">
              Login
            </button>
          </p>
        </div>
      </form>
    </div>
  )
}
