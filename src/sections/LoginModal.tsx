import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';

export function LoginModal() {
  const { isAuthenticated, login } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);

  if (isAuthenticated) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(password);
    if (success) {
      setIsOpen(false);
      setPassword('');
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 hover:bg-[#40E0D0]/20 hover:border-[#40E0D0]/50 transition-all duration-300 group"
      >
        <Lock className="w-5 h-5 text-gray-400 group-hover:text-[#40E0D0] transition-colors" />
      </button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-md bg-[#1a1a2e] border-white/10 text-white">
          <DialogHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-[#40E0D0]/20 rounded-full flex items-center justify-center mb-4">
              <Lock className="w-8 h-8 text-[#40E0D0]" />
            </div>
            <DialogTitle className="text-2xl font-bold text-white">
              Acceso Administrador
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Ingresa tu contraseña para gestionar el portafolio
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 mt-6">
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                placeholder="Contraseña"
                className={`bg-white/5 border-white/10 text-white pr-10 ${
                  error ? 'border-red-500' : ''
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4" />
                Contraseña incorrecta
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-[#40E0D0] text-black hover:bg-[#40E0D0]/90"
            >
              Ingresar
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
