
import React, { useState, useEffect } from 'react';
import { ViewState, User } from './types';
import { Welcome } from './components/Welcome';
import { AuthSelection, Login, Register, VerifyOtp } from './components/AuthFlow';
import { Dashboard } from './components/Dashboard';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.WELCOME);
  const [user, setUser] = useState<User | null>(null);
  const [pendingUser, setPendingUser] = useState<User | null>(null);
  const [generatedOtp, setGeneratedOtp] = useState<string>('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Apply dark mode class to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleLogin = () => {
    // Mock user for login
    setUser({
      firstName: 'Alex',
      lastName: 'Doe',
      email: 'alex@example.com',
      country: 'USA',
      city: 'New York',
      memberSince: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    });
    setCurrentView(ViewState.DASHBOARD);
  };

  const sendOtpEmail = async (toEmail: string, toName: string, otp: string) => {
    try {
      if (!toEmail) {
        throw new Error("Recipient email is missing");
      }

      console.log("Sending OTP:", otp, "to", toEmail); // Debug log

      const expiryTime = new Date(Date.now() + 3 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      // We provide an exhaustive list of common variable names to ensure the specific 
      // variable used in the EmailJS template (e.g. {{otp}} or {{message}}) is populated.
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: 'service_zoajzlo',
          template_id: 'template_u6bqu9t',
          user_id: 'MGWRs2nQ6I7c3EEj5',
          template_params: {
            // Recipient Email variants
            to_email: toEmail,
            email: toEmail,
            user_email: toEmail,
            recipient_email: toEmail,
            reply_to: toEmail,
            
            // Name variants
            to_name: toName,
            name: toName,
            user_name: toName,
            recipient_name: toName,
            
            // OTP/Code variants - covering all common naming conventions
            otp: otp,
            code: otp,
            otp_code: otp,
            verification_code: otp,
            verify_code: otp,
            confirmation_code: otp,
            pin: otp,
            token: otp,
            auth_code: otp,
            security_code: otp,
            passcode: otp,
            
            // Content/Message variants (some templates use {{message}} for the main body)
            message: otp,
            content: otp,
            body: otp,
            text: otp,
            my_code: otp,

            // Expiry variants
            expiry: "3 minutes",
            valid_until: expiryTime,
            expiration: "3 minutes",
            time_limit: "3 minutes"
          }
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Failed to send email:', errorText);
        throw new Error(`Failed to send verification email: ${errorText}`);
      }
      console.log("Email sent successfully");
    } catch (error) {
      console.error('Error sending email:', error);
      alert("Could not send verification email. Please check the email address.");
      throw error;
    }
  };

  const handleRegisterInitiated = async (newUser: User) => {
    // Generate 4 digit OTP
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(otp);
    setPendingUser(newUser);

    try {
      await sendOtpEmail(newUser.email, newUser.firstName, otp);
      setCurrentView(ViewState.VERIFY_OTP);
    } catch (e) {
      // If email fails, we stay on register page (alert handled in sendOtpEmail)
    }
  };

  const handleVerifyOtp = (code: string) => {
    if (code === generatedOtp) {
      setUser(pendingUser);
      setPendingUser(null);
      setGeneratedOtp('');
      setCurrentView(ViewState.DASHBOARD);
    } else {
      alert("Incorrect verification code. Please try again.");
    }
  };

  const handleResendOtp = async () => {
    if (pendingUser && generatedOtp) {
       try {
         await sendOtpEmail(pendingUser.email, pendingUser.firstName, generatedOtp);
         alert(`Code resent to ${pendingUser.email}`);
       } catch (e) {
         // Error handled in helper
       }
    }
  };

  const handleLogout = () => {
    setUser(null);
    setPendingUser(null);
    setCurrentView(ViewState.AUTH_SELECTION);
  };

  const renderView = () => {
    switch (currentView) {
      case ViewState.WELCOME:
        return <Welcome onNavigate={setCurrentView} />;
      case ViewState.AUTH_SELECTION:
        return <AuthSelection onNavigate={setCurrentView} />;
      case ViewState.LOGIN:
        return <Login onLogin={handleLogin} onBack={() => setCurrentView(ViewState.AUTH_SELECTION)} />;
      case ViewState.REGISTER:
        return <Register onRegister={handleRegisterInitiated} onBack={() => setCurrentView(ViewState.AUTH_SELECTION)} />;
      case ViewState.VERIFY_OTP:
        return (
          <VerifyOtp 
            email={pendingUser?.email || ''} 
            onVerify={handleVerifyOtp} 
            onBack={() => setCurrentView(ViewState.REGISTER)} 
            onResend={handleResendOtp}
          />
        );
      case ViewState.DASHBOARD:
        return (
          <Dashboard 
            user={user} 
            isDarkMode={isDarkMode} 
            toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
            onLogout={handleLogout} 
          />
        );
      default:
        return <Welcome onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="w-full h-screen bg-slate-50 dark:bg-slate-950 flex justify-center overflow-hidden transition-colors duration-300">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl overflow-hidden relative transition-colors duration-300">
        {renderView()}
      </div>
    </div>
  );
}
