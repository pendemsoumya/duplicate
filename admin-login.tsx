"use client"

import React from "react"
import { useState } from "react"
import { useAdmin } from "./admin-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { 
  AlertCircle, 
  Lock, 
  Mail, 
  ArrowLeft, 
  Eye, 
  EyeOff, 
  Shield, 
  KeyRound,
  CheckCircle2,
  User,
  Fingerprint
} from "lucide-react"

type AuthView = "login" | "signup" | "forgot-password" | "reset-sent" | "reset-password"

export function AdminLogin({ onBack }: { onBack?: () => void }) {
  const { login, isLoading } = useAdmin()
  const [view, setView] = useState<AuthView>("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [fullName, setFullName] = useState("")
  const [adminCode, setAdminCode] = useState("")
  const [resetCode, setResetCode] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [localLoading, setLocalLoading] = useState(false)

  const resetForm = () => {
    setEmail("")
    setPassword("")
    setConfirmPassword("")
    setFullName("")
    setAdminCode("")
    setResetCode("")
    setNewPassword("")
    setError("")
    setAgreeTerms(false)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email || !password) {
      setError("Please enter both email and password")
      return
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address")
      return
    }

    await login(email, password)
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!fullName || !email || !password || !confirmPassword || !adminCode) {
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

    setLocalLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1200))
    setLocalLoading(false)
    await login(email, password)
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

    setLocalLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1200))
    setLocalLoading(false)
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

    setLocalLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1200))
    setLocalLoading(false)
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
  const loading = isLoading || localLoading

  const renderLogin = () => (
    <form onSubmit={handleLogin} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="email"
            type="email"
            placeholder="admin@parkease.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10 h-11 focus-visible:ring-blue-500"
            disabled={loading}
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
            className="text-xs text-blue-600 hover:underline font-medium"
          >
            Forgot password?
          </button>
        </div>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-10 pr-10 h-11 focus-visible:ring-blue-500"
            disabled={loading}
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
        <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600 border border-red-100">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <Button 
        type="submit" 
        className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-200" 
        disabled={loading}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Signing in...
          </span>
        ) : "Sign In to Admin Panel"}
      </Button>

      <p className="text-center text-sm text-muted-foreground pt-4">
        Need admin access?{" "}
        <button
          type="button"
          onClick={() => { setView("signup"); resetForm(); }}
          className="text-blue-600 hover:underline font-semibold"
        >
          Request account
        </button>
      </p>

      <p className="text-center text-xs text-muted-foreground">
        Demo: Use any email and password to sign in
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
            className="pl-10 h-11 focus-visible:ring-blue-500"
            autoComplete="name"
            disabled={loading}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="signupEmail" className="text-sm font-medium">Work Email</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="signupEmail"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10 h-11 focus-visible:ring-blue-500"
            autoComplete="email"
            disabled={loading}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="adminCode" className="text-sm font-medium">Admin Invitation Code</Label>
        <div className="relative">
          <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="adminCode"
            type="text"
            placeholder="Enter your invitation code"
            value={adminCode}
            onChange={(e) => setAdminCode(e.target.value)}
            className="pl-10 h-11 focus-visible:ring-blue-500"
            disabled={loading}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Contact your system administrator for an invitation code
        </p>
      </div>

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
            className="pl-10 pr-10 h-11 focus-visible:ring-blue-500"
            autoComplete="new-password"
            disabled={loading}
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
            className="pl-10 pr-10 h-11 focus-visible:ring-blue-500"
            autoComplete="new-password"
            disabled={loading}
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
          <button type="button" className="text-blue-600 hover:underline font-medium">
            Admin Terms of Service
          </button>{" "}
          and{" "}
          <button type="button" className="text-blue-600 hover:underline font-medium">
            Security Policy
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
        className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-200"
        disabled={loading}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Creating account...
          </span>
        ) : "Request Admin Access"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <button
          type="button"
          onClick={() => { setView("login"); resetForm(); }}
          className="text-blue-600 hover:underline font-semibold"
        >
          Sign in
        </button>
      </p>
    </form>
  )

  const renderForgotPassword = () => (
    <form onSubmit={handleForgotPassword} className="space-y-5">
      <div className="text-center space-y-2">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 border border-blue-200">
          <KeyRound className="h-6 w-6 text-blue-600" />
        </div>
        <p className="text-sm text-muted-foreground px-4">
          Enter your admin email address and we&apos;ll send you a secure verification code.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="resetEmail" className="text-sm font-medium">Admin Email</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="resetEmail"
            type="email"
            placeholder="admin@parkease.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10 h-11 focus-visible:ring-blue-500"
            autoComplete="email"
            disabled={loading}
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
        className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium"
        disabled={loading}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending...
          </span>
        ) : "Send Verification Code"}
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
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 border-2 border-blue-200">
        <CheckCircle2 className="h-8 w-8 text-blue-600" />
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
        className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium"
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
          className="text-sm text-blue-600 hover:underline font-medium"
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
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 border border-blue-200">
          <Lock className="h-6 w-6 text-blue-600" />
        </div>
        <p className="text-sm text-muted-foreground">
          Enter the verification code and create your new admin password.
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
          className="h-11 text-center text-lg tracking-widest font-mono focus-visible:ring-blue-500"
          maxLength={6}
          disabled={loading}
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
            className="pl-10 pr-10 h-11 focus-visible:ring-blue-500"
            autoComplete="new-password"
            disabled={loading}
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
            className="pl-10 pr-10 h-11 focus-visible:ring-blue-500"
            autoComplete="new-password"
            disabled={loading}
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
        className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium"
        disabled={loading}
      >
        {loading ? (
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
      case "login": return "Admin Portal"
      case "signup": return "Request Admin Access"
      case "forgot-password": return "Forgot password?"
      case "reset-sent": return "Email sent"
      case "reset-password": return "Create new password"
    }
  }

  const getDescription = () => {
    switch (view) {
      case "login": return "Sign in to access the admin dashboard"
      case "signup": return "Submit a request for admin privileges"
      case "forgot-password": return ""
      case "reset-sent": return ""
      case "reset-password": return ""
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
      {onBack && (
        <Button 
          variant="ghost" 
          className="absolute top-4 left-4 gap-2 text-muted-foreground hover:text-foreground"
          onClick={onBack}
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
      )}
      
      <div className="w-full max-w-md">
        <Card className="border-0 shadow-xl">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 border border-blue-200">
              <Shield className="h-8 w-8 text-blue-600" />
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

        {view === "login" && (
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 border border-blue-200">
              <Lock className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-muted-foreground">
                Secure admin access with 2FA support
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
