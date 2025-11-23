import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bot, MoreVertical, Code, Calendar, Download } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Bots = () => {
  const bots = [
    {
      name: "Служба поддержки Pro",
      description: "Бот для обработки обращений клиентов с интеграцией CRM",
      framework: "aiogram",
      language: "Python",
      created: "15 дек 2024",
      version: "1.2.0",
    },
    {
      name: "Продажи Консультант",
      description: "Помощь клиентам в выборе товаров и оформлении заказов",
      framework: "python-telegram-bot",
      language: "Python",
      created: "10 дек 2024",
      version: "1.0.5",
    },
    {
      name: "HR Ассистент",
      description: "Автоматизация процесса найма и онбординга сотрудников",
      framework: "aiogram",
      language: "Python",
      created: "5 дек 2024",
      version: "2.1.0",
    },
    {
      name: "FAQ Помощник",
      description: "Отвечает на частые вопросы на основе базы знаний",
      framework: "python-telegram-bot",
      language: "Python",
      created: "1 дек 2024",
      version: "1.5.2",
    },
    {
      name: "Запись к специалистам",
      description: "Управление записями и бронирование времени",
      framework: "aiogram",
      language: "Python",
      created: "28 ноя 2024",
      version: "1.0.0",
    },
    {
      name: "Анализ отзывов",
      description: "Сбор и анализ обратной связи от пользователей",
      framework: "python-telegram-bot",
      language: "Python",
      created: "Сегодня",
      version: "0.1.0",
    },
  ];


  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Мои Telegram-боты</h1>
            <p className="text-muted-foreground">
              Сгенерированный код ваших Telegram-ботов
            </p>
          </div>
          <Button size="lg">
            <Bot className="w-4 h-4 mr-2" />
            Создать бота
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bots.map((bot, index) => (
            <Card key={index} className="flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Bot className="w-5 h-5 text-primary" />
                    </div>
                    <Badge variant="outline">{bot.framework}</Badge>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Посмотреть код</DropdownMenuItem>
                      <DropdownMenuItem>Скачать архив</DropdownMenuItem>
                      <DropdownMenuItem>Дублировать</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Удалить</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <CardTitle className="text-lg">{bot.name}</CardTitle>
                <CardDescription className="min-h-[40px]">{bot.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Code className="w-3 h-3" />
                      <span className="text-xs">Язык</span>
                    </div>
                    <p className="text-lg font-semibold text-foreground">{bot.language}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span className="text-xs">Версия</span>
                    </div>
                    <p className="text-lg font-semibold text-foreground">{bot.version}</p>
                  </div>
                </div>
                <div className="pt-4 border-t space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Создан:</span>
                    <span className="text-foreground">{bot.created}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Фреймворк:</span>
                    <span className="text-foreground">{bot.framework}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-4 gap-2">
                <Button variant="outline" className="flex-1">
                  <Code className="w-4 h-4 mr-2" />
                  Посмотреть
                </Button>
                <Button className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Скачать
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Bots;
