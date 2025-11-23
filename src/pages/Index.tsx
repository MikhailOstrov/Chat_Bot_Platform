import { useState } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Bot, TrendingUp, Users, Zap, Send } from "lucide-react";

const Index = () => {
  const [message, setMessage] = useState("");
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([
    {
      role: "assistant",
      content: "Привет! Опишите, какой чат-бот вы хотите создать. Укажите его назначение, функции и целевую аудиторию.",
    },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;

    setChatMessages([
      ...chatMessages,
      { role: "user", content: message },
      {
        role: "assistant",
        content: "Отличная идея! Я понял ваши требования. Создаю чат-бот с нужным функционалом...",
      },
    ]);
    setMessage("");
  };

  const stats = [
    { icon: Bot, label: "Активных ботов", value: "12", trend: "+3" },
    { icon: Users, label: "Пользователей", value: "2,547", trend: "+127" },
    { icon: Zap, label: "Запросов сегодня", value: "8,943", trend: "+1,234" },
  ];

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stats Section */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </CardTitle>
                  <Icon className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3 text-green-500" />
                    <span className="text-green-500">{stat.trend}</span>
                    <span>за неделю</span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Chat Section */}
        <div className="lg:col-span-2">
          <Card className="h-[600px] flex flex-col">
            <CardHeader>
              <CardTitle>Создать нового чат-бота</CardTitle>
              <CardDescription>
                Опишите функционал и назначение вашего бота
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-4">
              <div className="flex-1 overflow-y-auto space-y-4 p-4 bg-muted/30 rounded-lg">
                {chatMessages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-card text-card-foreground border"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Например: 'Создай бот для поддержки клиентов с интеграцией CRM...'"
                  className="min-h-[80px]"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                />
                <Button onClick={handleSend} size="icon" className="h-[80px] w-[80px]">
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Быстрые действия</CardTitle>
              <CardDescription>Популярные шаблоны</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { title: "Поддержка клиентов", desc: "24/7 помощь пользователям" },
                { title: "Продажи", desc: "Увеличение конверсии" },
                { title: "HR-помощник", desc: "Автоматизация найма" },
                { title: "FAQ-бот", desc: "Ответы на вопросы" },
              ].map((template, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-start h-auto p-4"
                >
                  <div className="text-left">
                    <div className="font-semibold">{template.title}</div>
                    <div className="text-xs text-muted-foreground">{template.desc}</div>
                  </div>
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Index;
