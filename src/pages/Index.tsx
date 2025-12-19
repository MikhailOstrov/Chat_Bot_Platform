import { useState, useEffect, useRef } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Sparkles, Eraser, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const Index = () => {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Загружаем историю чата из localStorage при старте, чтобы она не пропадала
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "assistant"; content: React.ReactNode }>>(() => {
    const savedChat = localStorage.getItem("chat_history");
    return savedChat ? JSON.parse(savedChat) : [
      { role: "assistant", content: "Привет! Опишите бота, и я создам его для вас." }
    ];
  });

  // Сохраняем чат в localStorage при каждом изменении
  useEffect(() => {
    localStorage.setItem("chat_history", JSON.stringify(chatMessages));
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [chatMessages]);

  const handleSend = async () => {
    if (!message.trim() || isLoading) return;

    const userText = message;
    setMessage("");
    setChatMessages(prev => [...prev, { role: "user", content: userText }, { role: "assistant", content: "..." }]);
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: userText, user_id: "dev_user" }),
      });

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader!.read();
        if (done) break;
        const chunk = decoder.decode(value);
        accumulated += chunk;

        if (accumulated.includes("[CODE_GEN]")) {
          setChatMessages(prev => {
            const updated = [...prev];
            updated[updated.length - 1].content = "Бот генерируется...";
            return updated;
          });
        } else {
          setChatMessages(prev => {
            const updated = [...prev];
            updated[updated.length - 1].content = accumulated;
            return updated;
          });
        }
      }

      if (accumulated.includes("[CODE_GEN]")) {
        parseAndSaveBot(accumulated);
        setChatMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1].content = "✅ Ваш код успешно сгенерирован и добавлен во вкладку 'Мои боты'.";
          return updated;
        });
      }

    } catch (e) {
      toast.error("Ошибка связи");
    } finally {
      setIsLoading(false);
    }
  };

  const parseAndSaveBot = (rawText: string) => {
    const existing = JSON.parse(localStorage.getItem("my_bots") || "[]");
    
    const title = rawText.match(/TITLE:\s*(.*?)\s*\|/)?.[1] || "Новый бот";
    const desc = rawText.match(/DESC:\s*(.*?)\s*\|/)?.[1] || "Описание создается...";
    const codeMatch = rawText.match(/```python([\s\S]*?)```/);
    const code = codeMatch ? codeMatch[1].trim() : "";

    // Формат даты 19.12.2025
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const formattedDate = `${day}.${month}.${year}`;

    const newBot = {
      instanceId: Date.now(),
      title: title.trim(),
      description: desc.trim(),
      code: code,
      language: "Python",
      createdDate: formattedDate,
    };

    localStorage.setItem("my_bots", JSON.stringify([...existing, newBot]));
    toast.success(`Бот "${title}" готов!`);
  };

  return (
    <Layout>
      <div className="flex flex-col h-[calc(100vh-140px)] max-w-5xl mx-auto">
        <Card className="flex-1 flex flex-col overflow-hidden border-primary/20 shadow-xl">
          <CardHeader className="border-b flex flex-row items-center justify-between py-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="text-primary w-5 h-5" /> Конструктор
              </CardTitle>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => {
                  const resetChat: Array<{ role: "user" | "assistant"; content: React.ReactNode }> = [
                    { role: "assistant", content: "Чат очищен." }
                  ];
                  setChatMessages(resetChat);
                  localStorage.setItem("chat_history", JSON.stringify(resetChat));
                }}
              >
                <Eraser size={14} className="mr-2"/> Очистить историю
              </Button>
          </CardHeader>
          <CardContent ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`p-3 rounded-xl max-w-[85%] text-sm ${
                  msg.role === "user" ? "bg-primary text-white" : "bg-muted border"
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
          </CardContent>
          <div className="p-4 border-t">
            <div className="flex gap-2 relative">
              <Textarea 
                value={message} 
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Напишите запрос на создание бота..."
                className="resize-none min-h-[60px]"
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
              />
              <Button onClick={handleSend} disabled={isLoading} className="absolute right-2 bottom-2 h-10 w-10">
                <Send size={18} />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Index;