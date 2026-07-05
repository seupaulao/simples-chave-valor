import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { isFirstTime as checkFirstTime, setPassword as savePassword, verifyPassword } from '../services/auth';

export type AuthScreen = 'loading' | 'firstTime' | 'login' | 'app';

interface AuthContextValue {
  screen: AuthScreen;
  login: (password: string) => Promise<boolean>;
  setFirstPassword: (password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<AuthScreen>('loading');

  useEffect(() => {
    (async () => {
      const first = await checkFirstTime();
      if (first) {
        setScreen('firstTime');
        return;
      }

      try {
        const { BiometricAuth } = await import('@aparajita/capacitor-biometric-auth');
        const { isAvailable } = await BiometricAuth.checkBiometry();
        if (isAvailable) {
          try {
            await BiometricAuth.authenticate({
              reason: 'Acessar o app',
              cancelTitle: 'Cancelar',
            });
            setScreen('app');
            return;
          } catch {
            setScreen('login');
            return;
          }
        }
      } catch {
        // biometric not available on this device
      }

      setScreen('login');
    })();
  }, []);

  const login = useCallback(async (password: string): Promise<boolean> => {
    const ok = await verifyPassword(password);
    if (ok) setScreen('app');
    return ok;
  }, []);

  const setFirstPassword = useCallback(async (password: string) => {
    await savePassword(password);
    setScreen('app');
  }, []);

  const logout = useCallback(() => {
    setScreen('login');
  }, []);

  return (
    <AuthContext.Provider value={{ screen, login, setFirstPassword, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
