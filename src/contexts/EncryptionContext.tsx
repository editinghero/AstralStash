import React, { createContext, useContext, useState } from 'react';

type EncryptionContextType = {
  isEncryptedUnlocked: boolean;
  encryptionKey: string | null;
  unlockEncrypted: (key: string) => void;
  lockEncrypted: () => void;
};

const EncryptionContext = createContext<EncryptionContextType | undefined>(undefined);

export const EncryptionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isEncryptedUnlocked, setIsEncryptedUnlocked] = useState(false);
  const [encryptionKey, setEncryptionKey] = useState<string | null>(null);

  const unlockEncrypted = (key: string) => {
    setEncryptionKey(key);
    setIsEncryptedUnlocked(true);
  };

  const lockEncrypted = () => {
    setEncryptionKey(null);
    setIsEncryptedUnlocked(false);
  };

  return (
    <EncryptionContext.Provider value={{ isEncryptedUnlocked, encryptionKey, unlockEncrypted, lockEncrypted }}>
      {children}
    </EncryptionContext.Provider>
  );
};

export const useEncryption = () => {
  const context = useContext(EncryptionContext);
  if (context === undefined) {
    throw new Error('useEncryption must be used within an EncryptionProvider');
  }
  return context;
};
