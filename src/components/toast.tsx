import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { Snackbar } from 'react-native-paper';

type Toast = { message: string; action?: { label: string; onPress: () => void } };
const Ctx = createContext<(t: Toast | string) => void>(() => {});

/** Global snackbar. Usage: `const toast = useToast(); toast('Guardado')`. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);
  const show = useCallback((t: Toast | string) => setToast(typeof t === 'string' ? { message: t } : t), []);

  return (
    <Ctx.Provider value={show}>
      {children}
      <Snackbar visible={!!toast} onDismiss={() => setToast(null)} duration={3000} action={toast?.action}>
        {toast?.message}
      </Snackbar>
    </Ctx.Provider>
  );
}

export const useToast = () => useContext(Ctx);
