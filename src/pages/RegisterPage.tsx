import { useState } from 'react';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';

interface RegisterPageProps {
  onRegister: (email: string, name: string) => void;
  onLogin: () => void;
}

export function RegisterPage({ onRegister, onLogin }: RegisterPageProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    onRegister(formData.email, `${formData.firstName} ${formData.lastName}`);
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary flex items-center justify-center mx-auto mb-4">
              <span className="text-background text-2xl">CJ</span>
            </div>
            <h1 className="mb-2">Create Account</h1>
            <p className="text-muted-foreground">Join the Cactus Jack community</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-card border border-border p-8 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2 uppercase tracking-wider">First Name</label>
                <input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm mb-2 uppercase tracking-wider">Last Name</label>
                <input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2 uppercase tracking-wider">Email</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary pr-12"
                  placeholder="your@email.com"
                />
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2 uppercase tracking-wider">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary pr-12"
                  placeholder="••••••••"
                />
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2 uppercase tracking-wider">Confirm Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary pr-12"
                  placeholder="••••••••"
                />
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>
            </div>

            <div className="text-sm text-muted-foreground">
              By creating an account, you agree to our Terms of Service and Privacy Policy
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-background py-4 uppercase tracking-wider hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              Create Account
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="pt-6 border-t border-border text-center">
              <p className="text-muted-foreground mb-4">Already have an account?</p>
              <button
                type="button"
                onClick={onLogin}
                className="w-full border border-border py-4 uppercase tracking-wider hover:bg-muted transition-colors"
              >
                Sign In
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
