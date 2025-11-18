import { useState } from 'react';
import { Mail, ArrowLeft, Check } from 'lucide-react';

interface ForgotPasswordPageProps {
  onBack: () => void;
}

export function ForgotPasswordPage({ onBack }: ForgotPasswordPageProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-24 pb-12">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 animate-in zoom-in duration-300 delay-200">
              <Check className="w-10 h-10 text-background" />
            </div>

            <h1 className="mb-4">Check Your Email</h1>
            <p className="text-muted-foreground mb-8">
              We've sent password reset instructions to <strong>{email}</strong>
            </p>

            <div className="bg-card border border-border p-6 mb-8 text-left">
              <p className="text-sm text-muted-foreground">
                Didn't receive the email? Check your spam folder or try again in a few minutes.
              </p>
            </div>

            <button
              onClick={onBack}
              className="w-full border border-border py-4 uppercase tracking-wider hover:bg-muted transition-colors flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Login
          </button>

          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary flex items-center justify-center mx-auto mb-4">
              <span className="text-background text-2xl">CJ</span>
            </div>
            <h1 className="mb-2">Reset Password</h1>
            <p className="text-muted-foreground">
              Enter your email and we'll send you instructions to reset your password
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-card border border-border p-8 space-y-6">
            <div>
              <label className="block text-sm mb-2 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary pr-12"
                  placeholder="your@email.com"
                />
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-background py-4 uppercase tracking-wider hover:bg-primary/90 transition-colors"
            >
              Send Reset Instructions
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
