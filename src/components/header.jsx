import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore"; // ← Added Firestore imports

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB3W3hZYGFL_SXJzTqWwefyzcUniSfATDg",
  authDomain: "cpsu-chathat-b997c.firebaseapp.com",
  projectId: "cpsu-chathat-b997c",
  storageBucket: "cpsu-chathat-b997c.appspot.com",
  messagingSenderId: "70925957864",
  appId: "1:70925957864:web:dd09bfebfbc13184e2e75d",
  measurementId: "G-TTV8RVCKEG"
};

const app = initializeApp(firebaseConfig);
getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app); // ← Initialize Firestore
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();

// ─────────────────────────────────────────────────────────────
// Modal (Login / Signup / Forgot Password)
// ─────────────────────────────────────────────────────────────
const Modal = ({ onClose, isLoginForm, setIsLoginForm }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const modalRef = useRef(null);
  const formContainerRef = useRef(null);
  const startY = useRef(null);

  const formKey = isForgotPassword ? "forgot" : isLoginForm ? "login" : "signup";

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  useEffect(() => {
    const container = formContainerRef.current;
    if (!container) return;

    container.style.maxHeight = "0px";
    container.style.opacity = "0";

    requestAnimationFrame(() => {
      container.style.transition =
        "max-height 1200ms cubic-bezier(0.4, 0, 0.2, 1), opacity 1200ms ease";
      container.style.maxHeight = "1600px";
      container.style.opacity = "1";
    });
  }, [formKey]);

  const handleTouchStart = (e) => { startY.current = e.touches[0].clientY; };
  const handleTouchMove = (e) => {
    if (!startY.current) return;
    const diff = e.touches[0].clientY - startY.current;
    if (diff > 0) {
      modalRef.current.style.transform = `translateY(${diff}px)`;
      modalRef.current.style.opacity = 1 - diff / 500;
    }
  };
  const handleTouchEnd = () => {
    if (!startY.current) return;
    const diff = modalRef.current.style.transform
      ? parseFloat(modalRef.current.style.transform.match(/translateY\((.*)px\)/)?.[1] || "0")
      : 0;
    if (diff > 150) onClose();
    else {
      modalRef.current.style.transform = "";
      modalRef.current.style.opacity = "";
    }
    startY.current = null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    try {
      if (isForgotPassword) {
        await sendPasswordResetEmail(auth, email);
        setError("Password reset link sent! Check your email.");
      } else if (isLoginForm) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        if (password !== confirmPassword) {
          setError("Passwords do not match");
          setIsLoading(false);
          return;
        }
        if (password.length < 8) {
          setError("Password must be at least 8 characters");
          setIsLoading(false);
          return;
        }

        // Create user in Firebase Auth
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Create or update user profile in Firestore with default role "Student"
        const userDocRef = doc(db, "users", user.uid);
        const userDocSnap = await getDoc(userDocRef);

        if (!userDocSnap.exists()) {
          await setDoc(userDocRef, {
            uid: user.uid,
            email: user.email,
            name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1), // Capitalize first letter
            role: "Student", // ← Default role for all new signups
            createdAt: new Date().toISOString(),
            status: "active",
          });
          console.log("New student user created in Firestore:", user.uid);
        }
      }
      onClose();
    } catch (err) {
      let message = err.message || "Something went wrong";
      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password") {
        message = "Invalid email or password";
      } else if (err.code === "auth/email-already-in-use") {
        message = "Email already in use";
      } else if (err.code === "auth/weak-password") {
        message = "Password should be at least 8 characters";
      }
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Create Firestore doc for Google users too (if new)
      const userDocRef = doc(db, "users", user.uid);
      const userDocSnap = await getDoc(userDocRef);

      if (!userDocSnap.exists()) {
        await setDoc(userDocRef, {
          uid: user.uid,
          email: user.email,
          name: user.displayName || email.split('@')[0],
          role: "Student",
          createdAt: new Date().toISOString(),
          status: "active",
        });
      }

      onClose();
    } catch (err) {
      setError("Google sign-in failed. Try again.");
      setIsLoading(false);
    }
  };

  const handleFacebookSignIn = async () => {
    try {
      setIsLoading(true);
      const result = await signInWithPopup(auth, facebookProvider);
      const user = result.user;

      // Same for Facebook users
      const userDocRef = doc(db, "users", user.uid);
      const userDocSnap = await getDoc(userDocRef);

      if (!userDocSnap.exists()) {
        await setDoc(userDocRef, {
          uid: user.uid,
          email: user.email,
          name: user.displayName || email.split('@')[0],
          role: "Student",
          createdAt: new Date().toISOString(),
          status: "active",
        });
      }

      onClose();
    } catch (err) {
      setError("Facebook sign-in failed. Try again.");
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fadeInSlow" />

      <div
        ref={modalRef}
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-slideUpSlow"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-[#3eb489] via-[#35a47f] to-[#2d8b6d] p-8 text-white relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-full" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-3xl font-bold">
                {isForgotPassword ? "Reset Password" : isLoginForm ? "Welcome Back" : "Join ChatHat"}
              </h2>
              <button
                onClick={onClose}
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors duration-300 backdrop-blur-sm"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-white/90 text-base">
              {isForgotPassword
                ? "We'll send you a reset link"
                : isLoginForm
                ? "Sign in to continue your conversation"
                : "Create your account to get started"}
            </p>
          </div>
        </div>

        <div key={formKey} ref={formContainerRef} className="overflow-hidden" style={{ maxHeight: "0px", opacity: 0 }}>
          <div className="p-8 space-y-6">
            {error && (
              <div
                className={`p-4 rounded-xl text-sm flex items-center animate-shake ${
                  error.includes("sent") ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-600 border border-red-100"
                }`}
              >
                <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <input
                    type="email"
                    placeholder="student@cpsu.edu.ph"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-3 focus:ring-[#3eb489]/20 focus:border-[#3eb489] transition-all duration-300 bg-gray-50/50"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              {!isForgotPassword && (
                <>
                  {/* Password */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Password</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-12 py-4 border border-gray-200 rounded-xl focus:ring-3 focus:ring-[#3eb489]/20 focus:border-[#3eb489] transition-all duration-300 bg-gray-50/50"
                        required
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      >
                        <svg className="w-5 h-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          {showPassword ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L6.59 6.59m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                          ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          )}
                        </svg>
                      </button>
                    </div>
                  </div>

                  {!isLoginForm && (
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">Confirm Password</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="w-full pl-10 pr-12 py-4 border border-gray-200 rounded-xl focus:ring-3 focus:ring-[#3eb489]/20 focus:border-[#3eb489] transition-all duration-300 bg-gray-50/50"
                          required
                          disabled={isLoading}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        >
                          <svg className="w-5 h-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {showConfirmPassword ? (
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L6.59 6.59m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                            ) : (
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            )}
                          </svg>
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}

              {isLoginForm && !isForgotPassword && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input type="checkbox" id="remember" className="w-4 h-4 text-[#3eb489] rounded focus:ring-[#3eb489]" />
                    <label htmlFor="remember" className="ml-2 text-sm text-gray-600">Remember me</label>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsForgotPassword(true)}
                    className="text-sm font-medium text-[#3eb489] hover:text-[#2d8b6d]"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#3eb489] via-[#35a47f] to-[#2d8b6d] text-white py-4 rounded-xl font-bold hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-70 flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <svg className="w-5 h-5 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    {isForgotPassword ? "Sending..." : isLoginForm ? "Signing In..." : "Creating Account..."}
                  </>
                ) : (
                  <>
                    {isForgotPassword ? "Send Reset Link" : isLoginForm ? "Sign In" : "Create Account"}
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </button>
            </form>

            {!isForgotPassword && (
              <>
                <div className="my-6 flex items-center">
                  <div className="flex-1 h-px bg-gray-200"></div>
                  <span className="px-4 text-sm text-gray-500">or continue with</span>
                  <div className="flex-1 h-px bg-gray-200"></div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Google */}
                  <button
                    onClick={handleGoogleSignIn}
                    disabled={isLoading}
                    className="group relative overflow-hidden p-4 border border-gray-200 rounded-xl hover:border-[#4285F4]/30 hover:bg-[#4285F4]/5 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center space-x-3 active:scale-[0.98]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#4285F4]/0 to-[#4285F4]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    <span className="font-medium text-gray-700 group-hover:text-[#4285F4] transition-colors">Google</span>
                  </button>

                  {/* Facebook */}
                  <button
                    onClick={handleFacebookSignIn}
                    disabled={isLoading}
                    className="group relative overflow-hidden p-4 border border-gray-200 rounded-xl hover:border-[#1877F2]/30 hover:bg-[#1877F2]/5 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center space-x-3 active:scale-[0.98]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#1877F2]/0 to-[#1877F2]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <svg className="w-6 h-6 flex-shrink-0" fill="#1877F2" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    <span className="font-medium text-gray-700 group-hover:text-[#1877F2] transition-colors">Facebook</span>
                  </button>
                </div>

                <div className="text-center mt-6">
                  <p className="text-gray-600">
                    {isLoginForm ? "Don't have an account? " : "Already have an account? "}
                    <button
                      type="button"
                      onClick={() => {
                        setIsLoginForm(!isLoginForm);
                        setError("");
                        setIsForgotPassword(false);
                      }}
                      className="font-bold text-[#3eb489] hover:text-[#2d8b6d]"
                    >
                      {isLoginForm ? "Sign up" : "Sign in"}
                    </button>
                  </p>
                </div>
              </>
            )}

            {isForgotPassword && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setIsForgotPassword(false);
                    setError("");
                  }}
                  className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-center mx-auto"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to login
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// User Dropdown Menu
// ─────────────────────────────────────────────────────────────
const UserDropdown = ({ user, onSignOut, isOpen, toggleDropdown, dropdownRef }) => {
  if (!isOpen) return null;

  return (
    <div
      ref={dropdownRef}
      className="absolute right-0 top-full mt-3 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-50 animate-fadeIn"
    >
      <div className="px-5 py-4 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <img
            src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || "User")}&background=3eb489&color=fff`}
            alt="Profile"
            className="w-12 h-12 rounded-full object-cover border-2 border-[#3eb489]/30"
            onError={e => e.target.src = "https://ui-avatars.com/api/?name=User&background=3eb489&color=fff"}
          />
          <div className="min-w-0">
            <p className="font-semibold text-gray-900 truncate">{user.displayName || "User"}</p>
            <p className="text-sm text-gray-500 truncate">{user.email}</p>
          </div>
        </div>
      </div>

      <div className="py-2">
        <Link to="/profile" className="flex items-center px-5 py-3 text-gray-700 hover:bg-gray-50 transition-colors" onClick={toggleDropdown}>
          <svg className="w-5 h-5 mr-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          Profile
        </Link>

        <Link to="/settings" className="flex items-center px-5 py-3 text-gray-700 hover:bg-gray-50 transition-colors" onClick={toggleDropdown}>
          <svg className="w-5 h-5 mr-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Settings
        </Link>

        <div className="border-t border-gray-100 my-2"></div>

        <button
          onClick={() => { toggleDropdown(); onSignOut(); }}
          className="w-full flex items-center px-5 py-3 text-red-600 hover:bg-red-50 transition-colors font-medium"
        >
          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Sign Out
        </button>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// Main Header
// ─────────────────────────────────────────────────────────────
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return unsubscribe;
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setIsDropdownOpen(false);
    } catch (err) {
      console.error("Sign out error:", err);
    }
  };

  const toggleDropdown = () => setIsDropdownOpen(prev => !prev);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/features", label: "Features" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-100/50" : "bg-white/80 backdrop-blur-lg"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-gray-200">
                <img
                  src="/img/cpsu.png"
                  alt="CPSU Logo"
                  onError={e => e.target.src = "/img/default-logo.png"}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1 className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] bg-clip-text text-transparent">
                  CPSU ChatHat
                </h1>
                <p className="text-xs text-gray-500 font-medium hidden sm:block">
                  AI-Powered Student Assistant
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 relative group ${
                    location.pathname === item.path ? "text-[#3eb489] bg-[#3eb489]/5" : "text-gray-700 hover:text-[#3eb489] hover:bg-gray-50"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-4/5 h-0.5 bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] transition-all duration-300 ${
                      location.pathname === item.path ? "w-4/5" : ""
                    }`}
                  />
                </Link>
              ))}

              <div className="ml-6 relative">
                {user ? (
                  <button onClick={toggleDropdown} className="focus:outline-none">
                    <img
                      src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || "User")}&background=3eb489&color=fff`}
                      alt="Profile"
                      className="w-10 h-10 rounded-full object-cover border-2 border-[#3eb489]/40 hover:border-[#3eb489] transition-all duration-300 shadow-sm"
                      onError={e => e.target.src = "https://ui-avatars.com/api/?name=User&background=3eb489&color=fff"}
                    />
                  </button>
                ) : (
                  <div className="flex flex-col items-end">
                    <button
                      onClick={() => {
                        setIsModalOpen(true);
                        setIsLoginForm(true);
                      }}
                      className="group relative flex items-center space-x-3 bg-gradient-to-r from-[#3eb489] via-[#35a47f] to-[#2d8b6d] text-white px-7 py-3.5 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
                    >
                      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:translate-x-full transition-transform duration-1000" />
                      <span className="font-bold relative text-base">Get Started</span>
                      <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </button>
                  </div>
                )}

                <UserDropdown
                  user={user}
                  onSignOut={handleSignOut}
                  isOpen={isDropdownOpen}
                  toggleDropdown={toggleDropdown}
                  dropdownRef={dropdownRef}
                />
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden w-12 h-12 rounded-xl hover:bg-gray-100 flex flex-col items-center justify-center space-y-1.5 group"
            >
              <span className={`w-6 h-0.5 bg-gray-700 transition-all ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`w-6 h-0.5 bg-gray-700 transition-all ${isMenuOpen ? "opacity-0" : ""}`} />
              <span className={`w-6 h-0.5 bg-gray-700 transition-all ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100">
            <nav className="px-4 py-5 space-y-2">
              {navItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-5 py-3 rounded-xl font-medium transition-colors ${
                    location.pathname === item.path ? "text-[#3eb489] bg-[#3eb489]/10" : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-5 border-t border-gray-100 px-1">
                {user ? (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 px-4">
                      <img
                        src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || "User")}&background=3eb489&color=fff`}
                        alt="Profile"
                        className="w-14 h-14 rounded-full object-cover border-2 border-[#3eb489]/30"
                        onError={e => e.target.src = "https://ui-avatars.com/api/?name=User&background=3eb489&color=fff"}
                      />
                      <div>
                        <p className="font-semibold">{user.displayName || "User"}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </div>

                    <Link
                      to="/profile"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-5 py-3 text-gray-700 hover:bg-gray-50 rounded-xl"
                    >
                      Profile
                    </Link>

                    <Link
                      to="/settings"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-5 py-3 text-gray-700 hover:bg-gray-50 rounded-xl"
                    >
                      Settings
                    </Link>

                    <button
                      onClick={() => {
                        handleSignOut();
                        setIsMenuOpen(false);
                      }}
                      className="w-full mt-3 bg-red-500 hover:bg-red-600 text-white py-3.5 rounded-xl font-medium transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        setIsModalOpen(true);
                        setIsLoginForm(true);
                        setIsMenuOpen(false);
                      }}
                      className="w-full bg-gradient-to-r from-[#3eb489] via-[#35a47f] to-[#2d8b6d] text-white py-4 rounded-xl font-bold hover:shadow-lg transform hover:scale-[1.02] transition-all duration-300"
                    >
                      Get Started
                    </button>
                    <p className="text-xs text-gray-500 text-center">
                      Sign in or create new account
                    </p>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>

      {isModalOpen && (
        <Modal
          onClose={() => setIsModalOpen(false)}
          isLoginForm={isLoginForm}
          setIsLoginForm={setIsLoginForm}
        />
      )}

      <style jsx>{`
        @keyframes fadeInSlow { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUpSlow { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeInSlow { animation: fadeInSlow 0.7s ease-out; }
        .animate-slideUpSlow { animation: slideUpSlow 0.7s cubic-bezier(0.22, 1, 0.36, 1); }
        .animate-fadeIn { animation: fadeIn 0.2s ease-out; }
      `}</style>
    </>
  );
};

export default Header;