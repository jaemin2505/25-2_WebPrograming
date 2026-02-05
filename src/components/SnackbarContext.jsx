import React, { createContext, useContext, useState, useCallback } from 'react';

const SnackbarContext = createContext();

export function useSnackbar() {
  return useContext(SnackbarContext);
}

export function SnackbarProvider({ children }) {
  const [message, setMessage] = useState('');
  const [visible, setVisible] = useState(false);

  const show = useCallback((msg, duration = 3000) => {
    setMessage(msg);
    setVisible(true);
    setTimeout(() => setVisible(false), duration);
  }, []);

  return (
    <SnackbarContext.Provider value={show}>
      {children}
      {visible && (
        <div className="fixed bottom-6 right-[100px] bg-amber-400 text-white px-4 py-2 rounded-xl shadow-lg">
          {message}
        </div>
      )}
    </SnackbarContext.Provider>
  );
}
