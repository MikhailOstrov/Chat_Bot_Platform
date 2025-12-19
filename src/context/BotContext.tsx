import React, { createContext, useState, useContext } from 'react';

// Описываем структуру бота
interface Bot {
  id: string;
  name: string;
  templateId: string;
  code: string;
}

interface BotContextType {
  createdBots: Bot[];
  addBot: (templateId: string, name: string) => void;
}

const BotContext = createContext<BotContextType | undefined>(undefined);

export const BotProvider = ({ children }: { children: React.ReactNode }) => {
  const [createdBots, setCreatedBots] = useState<Bot[]>([]);

  const addBot = (templateId: string, name: string) => {
    // Проверка: 1 шаблон = 1 бот
    setCreatedBots((prev) => {
      if (prev.find(b => b.templateId === templateId)) return prev;
      
      const newBot: Bot = {
        id: Math.random().toString(36).substr(2, 9),
        templateId,
        name,
        code: `print("Бот для ${name} запущен!")` // Тут может быть твой генератор кода
      };
      return [...prev, newBot];
    });
  };

  return (
    <BotContext.Provider value={{ createdBots, addBot }}>
      {children}
    </BotContext.Provider>
  );
};

export const useBots = () => {
  const context = useContext(BotContext);
  if (!context) throw new Error("useBots must be used within BotProvider");
  return context;
};