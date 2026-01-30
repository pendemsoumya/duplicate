"use client"

import React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { 
  ArrowLeft, 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  Car, 
  Building2, 
  Shield,
  AlertCircle,
  CheckCircle2,
  Phone,
  KeyRound,
  Sparkles
} from "lucide-react"

type AuthView = "login" | "signup" | "forgot-password" | "reset-sent" | "reset-password"
type RoleType = "parking-user" | "parking-provider" | "admin"

interface AuthFormsProps {
  role: RoleType
  onBack: () => void
  onAuthSuccess: () => void
}

const roleConfig = {
  "parking-user": {
    title: "Parking User",
    color: "blue",
    bgColor: "bg-blue-600",
    hoverColor: "hover:bg-blue-700",
    lightBg: "bg-blue-50",
    textColor: "text-blue-600",
    borderColor: "border-blue-200",
    ringColor: "focus-visible:ring-blue-500",
    icon: Car,
    tagline: "Find and book parking spots with ease",
    benefits: ["Quick booking", "Save favorites", "Track history"]
  },
  "parking-provider": {
    title: "Parking Provider",
    color: "green",
    bgColor: "bg-emerald-600",
    hoverColor: "hover:bg-emerald-700",
    lightBg: "bg-emerald-50",
    textColor: "text-emerald-600",
    borderColor: "border-emerald-200",
    ringColor: "focus-visible:ring-emerald-500",
    icon: Building2,
    tagline: "Manage your parking spaces efficiently",
    benefits: ["List spaces", "Track earnings", "Manage bookings"]
  },
  "admin": {
    title: "Admin",
    color: "slate",
    bgColor: "bg-slate-800",
    hoverColor: "hover:bg-slate-900",
    lightBg: "bg-slate-100",
    textColor: "text-slate-700",
    borderColor: "border-slate-200",
    ringColor: "focus-visible:ring-slate-500",
    icon: Shield,
    tagline: "Full control over the platform",
    benefits: ["User management", "Analytics", "System settings"]
  },
}

export function AuthForms({ role, onBack, onAuthSuccess }: AuthFormsProps) {
  const [view, setView] = useState<AuthView>("login")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(false)
  
  // Form states
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [resetCode, setResetCode] = useState("")
  const [newPassword, setNewPassword] = useState("")

  const config = roleConfig[role]
  const Icon = config.icon

  const resetForm = () => {
    setEmail("")
    setPassword("")
    setConfirmPassword("")
    setFullName("")
    setPhone("")
    setResetCode("")
    setNewPassword("")
    setError("")
    setAgreeTerms(false)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    
    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address")
      return
    }

    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1200))
    setIsLoading(false)
    onAuthSuccess()
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!fullName || !email || !password || !confirmPassword) {
      setError("Please fill in all required fields")
      return
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters")
      return
    }

    if (!agreeTerms) {
      setError("Please agree to the terms and conditions")
      return
    }

    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1200))
    setIsLoading(false)
    onAuthSuccess()
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email) {
      setError("Please enter your email address")
      return
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address")
      return
    }

    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1200))
    setIsLoading(false)
    setView("reset-sent")
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!resetCode || !newPassword || !confirmPassword) {
      setError("Please fill in all fields")
      return
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters")
      return
    }

    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1200))
    setIsLoading(false)
    resetForm()
    setView("login")
  }

  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { strength: 0, label: "", color: "" }
    let strength = 0
    if (pwd.length >= 8) strength++
    if (/[A-Z]/.test(pwd)) strength++
    if (/[a-z]/.test(pwd)) strength++
    if (/[0-9]/.test(pwd)) strength++
    if (/[^A-Za-z0-9]/.test(pwd)) strength++
    
    if (strength <= 2) return { strength: 1, label: "Weak", color: "bg-red-500" }
    if (strength <= 3) return { strength: 2, label: "Fair", color: "bg-yellow-500" }
    if (strength <= 4) return { strength: 3, label: "Good", color: "bg-blue-500" }
    return { strength: 4, label: "Strong", color: "bg-green-500" }
  }

  const passwordStrength = getPasswordStrength(password)

  const renderLogin = () => (
    <form onSubmit={handleLogin} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`pl-10 h-11 ${config.ringColor}`}
            autoComplete="email"
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password" className="text-sm font-medium">Password</Label>
          <button
            type="button"
            onClick={() => { setView("forgot-password"); setError(""); }}
            className={`text-xs ${config.textColor} hover:underline font-medium`}
          >
            Forgot password?
          </button>
        </div>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`pl-10 pr-10 h-11 ${config.ringColor}`}
            autoComplete="current-password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox 
          id="remember" 
          checked={rememberMe}
          onCheckedChange={(checked) => setRememberMe(checked as boolean)}
        />
        <Label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
          Remember me for 30 days
        </Label>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <Button 
        type="submit" 
        className={`w-full h-11 ${config.bgColor} ${config.hoverColor} text-white font-medium transition-all duration-200`}
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Signing in...
          </span>
        ) : "Sign In"}
      </Button>

      <div className="relative my-6">
        <Separator />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-3 text-xs text-muted-foreground">
          or continue with
        </span>
      </div>

      <Button variant="outline" type="button" className="w-full h-11 bg-transparent">
          <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24">
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </Button>

      <p className="text-center text-sm text-muted-foreground pt-2">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          onClick={() => { setView("signup"); resetForm(); }}
          className={`${config.textColor} hover:underline font-semibold`}
        >
          Create account
        </button>
      </p>
    </form>
  )

  const renderSignup = () => (
    <form onSubmit={handleSignup} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="fullName" className="text-sm font-medium">Full Name</Label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="fullName"
            type="text"
            placeholder="John Doe"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={`pl-10 h-11 ${config.ringColor}`}
            autoComplete="name"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="signupEmail" className="text-sm font-medium">Email Address</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="signupEmail"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`pl-10 h-11 ${config.ringColor}`}
            autoComplete="email"
          />
        </div>
      </div>

      {role === "parking-provider" && (
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`pl-10 h-11 ${config.ringColor}`}
              autoComplete="tel"
            />
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="signupPassword" className="text-sm font-medium">Password</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="signupPassword"
            type={showPassword ? "text" : "password"}
            placeholder="Create a strong password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`pl-10 pr-10 h-11 ${config.ringColor}`}
            autoComplete="new-password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {password && (
          <div className="space-y-1.5">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((level) => (
                <div 
                  key={level} 
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    level <= passwordStrength.strength ? passwordStrength.color : "bg-muted"
                  }`} 
                />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Password strength: <span className="font-medium">{passwordStrength.label}</span>
            </p>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword" className="text-sm font-medium">Confirm Password</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={`pl-10 pr-10 h-11 ${config.ringColor}`}
            autoComplete="new-password"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {confirmPassword && password && (
          <p className={`text-xs ${confirmPassword === password ? "text-green-600" : "text-red-600"}`}>
            {confirmPassword === password ? "Passwords match" : "Passwords do not match"}
          </p>
        )}
      </div>

      <div className="flex items-start space-x-2 pt-1">
        <Checkbox 
          id="terms" 
          checked={agreeTerms}
          onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
          className="mt-0.5"
        />
        <Label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer leading-tight">
          I agree to the{" "}
          <button type="button" className={`${config.textColor} hover:underline font-medium`}>
            Terms of Service
          </button>{" "}
          and{" "}
          <button type="button" className={`${config.textColor} hover:underline font-medium`}>
            Privacy Policy
          </button>
        </Label>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <Button 
        type="submit" 
        className={`w-full h-11 ${config.bgColor} ${config.hoverColor} text-white font-medium transition-all duration-200`}
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Creating account...
          </span>
        ) : "Create Account"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <button
          type="button"
          onClick={() => { setView("login"); resetForm(); }}
          className={`${config.textColor} hover:underline font-semibold`}
        >
          Sign in
        </button>
      </p>
    </form>
  )

  const renderForgotPassword = () => (
    <form onSubmit={handleForgotPassword} className="space-y-5">
      <div className="text-center space-y-2">
        <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${config.lightBg} border ${config.borderColor}`}>
          <KeyRound className={`h-6 w-6 ${config.textColor}`} />
        </div>
        <p className="text-sm text-muted-foreground px-4">
          Enter your email address and we&apos;ll send you a verification code to reset your password.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="resetEmail" className="text-sm font-medium">Email Address</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="resetEmail"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`pl-10 h-11 ${config.ringColor}`}
            autoComplete="email"
          />
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <Button 
        type="submit" 
        className={`w-full h-11 ${config.bgColor} ${config.hoverColor} text-white font-medium`}
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending...
          </span>
        ) : "Send Reset Code"}
      </Button>

      <button
        type="button"
        onClick={() => { setView("login"); resetForm(); }}
        className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="inline h-4 w-4 mr-1" />
        Back to login
      </button>
    </form>
  )

  const renderResetSent = () => (
    <div className="text-center space-y-5">
      <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${config.lightBg} border-2 ${config.borderColor}`}>
        <CheckCircle2 className={`h-8 w-8 ${config.textColor}`} />
      </div>
      <div className="space-y-2">
        <h3 className="font-semibold text-lg">Check your inbox</h3>
        <p className="text-sm text-muted-foreground">
          We&apos;ve sent a 6-digit verification code to
        </p>
        <p className="font-medium text-sm">{email}</p>
      </div>

      <Button 
        onClick={() => setView("reset-password")}
        className={`w-full h-11 ${config.bgColor} ${config.hoverColor} text-white font-medium`}
      >
        Enter Verification Code
      </Button>
      
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          Didn&apos;t receive the email?
        </p>
        <button
          type="button"
          onClick={() => setView("forgot-password")}
          className={`text-sm ${config.textColor} hover:underline font-medium`}
        >
          Click to resend
        </button>
      </div>

      <Separator />
      
      <button
        type="button"
        onClick={() => { setView("login"); resetForm(); }}
        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="inline h-4 w-4 mr-1" />
        Back to login
      </button>
    </div>
  )

  const renderResetPassword = () => (
    <form onSubmit={handleResetPassword} className="space-y-5">
      <div className="text-center space-y-2">
        <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${config.lightBg} border ${config.borderColor}`}>
          <Lock className={`h-6 w-6 ${config.textColor}`} />
        </div>
        <p className="text-sm text-muted-foreground">
          Enter the verification code sent to your email and create a new password.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="resetCode" className="text-sm font-medium">Verification Code</Label>
        <Input
          id="resetCode"
          type="text"
          placeholder="Enter 6-digit code"
          value={resetCode}
          onChange={(e) => setResetCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
          className={`h-11 text-center text-lg tracking-widest font-mono ${config.ringColor}`}
          maxLength={6}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="newPassword" className="text-sm font-medium">New Password</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="newPassword"
            type={showNewPassword ? "text" : "password"}
            placeholder="Create a new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className={`pl-10 pr-10 h-11 ${config.ringColor}`}
            autoComplete="new-password"
          />
          <button
            type="button"
            onClick={() => setShowNewPassword(!showNewPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmNewPassword" className="text-sm font-medium">Confirm New Password</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="confirmNewPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm your new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={`pl-10 pr-10 h-11 ${config.ringColor}`}
            autoComplete="new-password"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <Button 
        type="submit" 
        className={`w-full h-11 ${config.bgColor} ${config.hoverColor} text-white font-medium`}
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Resetting...
          </span>
        ) : "Reset Password"}
      </Button>

      <button
        type="button"
        onClick={() => { setView("reset-sent"); setResetCode(""); setNewPassword(""); setConfirmPassword(""); }}
        className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="inline h-4 w-4 mr-1" />
        Back
      </button>
    </form>
  )

  const getTitle = () => {
    switch (view) {
      case "login": return `Welcome back`
      case "signup": return `Create your account`
      case "forgot-password": return "Forgot password?"
      case "reset-sent": return "Email sent"
      case "reset-password": return "Create new password"
    }
  }

  const getDescription = () => {
    switch (view) {
      case "login": return `Sign in to your ${config.title.toLowerCase()} account`
      case "signup": return `Get started as a ${config.title.toLowerCase()}`
      case "forgot-password": return ""
      case "reset-sent": return ""
      case "reset-password": return ""
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
      <Button 
        variant="ghost" 
        className="absolute top-4 left-4 gap-2 text-muted-foreground hover:text-foreground"
        onClick={onBack}
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      <div className="w-full max-w-md">
        <Card className="border-0 shadow-xl">
          <CardHeader className="text-center pb-2">
            <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${config.lightBg} border ${config.borderColor}`}>
              <Icon className={`h-8 w-8 ${config.textColor}`} />
            </div>
            <div className="space-y-1">
              <CardTitle className="text-2xl font-bold tracking-tight">{getTitle()}</CardTitle>
              {getDescription() && (
                <CardDescription className="text-base">{getDescription()}</CardDescription>
              )}
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            {view === "login" && renderLogin()}
            {view === "signup" && renderSignup()}
            {view === "forgot-password" && renderForgotPassword()}
            {view === "reset-sent" && renderResetSent()}
            {view === "reset-password" && renderResetPassword()}
          </CardContent>
        </Card>

        {(view === "login" || view === "signup") && (
          <div className="mt-6 text-center">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${config.lightBg} border ${config.borderColor}`}>
              <Sparkles className={`h-4 w-4 ${config.textColor}`} />
              <span className="text-sm text-muted-foreground">
                {config.benefits.join(" • ")}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
