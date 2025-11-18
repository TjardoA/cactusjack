import { useState } from 'react';
import { User, Lock, ArrowRight } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string) => void;
  onRegister: () => void;
  onForgotPassword: () => void;
}

export function LoginPage({ onLogin, onRegister, onForgotPassword }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email);
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary flex items-center justify-center mx-auto mb-4">
              <span className="text-background text-2xl">CJ</span>
            </div>
            <h1 className="mb-2">Welcome Back</h1>
            <p className="text-muted-foreground">Sign in to your Cactus Jack account</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-card border border-border p-8 space-y-6">
            <div>
              <label className="block text-sm mb-2 uppercase tracking-wider">Email</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary pr-12"
                  placeholder="your@email.com"
                />
                <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2 uppercase tracking-wider">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary pr-12"
                  placeholder="••••••••"
                />
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>
            </div>

            <button
              type="button"
              onClick={onForgotPassword}
              className="text-primary text-sm hover:underline"
            >
              Forgot password?
            </button>

            <button
              type="submit"
              className="w-full bg-primary text-background py-4 uppercase tracking-wider hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              Sign In
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="pt-6 border-t border-border text-center">
              <p className="text-muted-foreground mb-4">Don't have an account?</p>
              <button
                type="button"
                onClick={onRegister}
                className="w-full border border-primary text-primary py-4 uppercase tracking-wider hover:bg-primary hover:text-background transition-colors"
              >
                Create Account
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
