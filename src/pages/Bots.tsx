import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bot, MoreVertical, Activity, MessageSquare, Calendar } from "lucide-react";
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
      status: "active",
      messages: 1247,
      users: 342,
      created: "15 дек 2024",
      lastActive: "2 мин назад",
    },
    {
      name: "Продажи Консультант",
      description: "Помощь клиентам в выборе товаров и оформлении заказов",
      status: "active",
      messages: 856,
      users: 198,
      created: "10 дек 2024",
      lastActive: "5 мин назад",
    },
    {
      name: "HR Ассистент",
      description: "Автоматизация процесса найма и онбординга сотрудников",
      status: "paused",
      messages: 423,
      users: 87,
      created: "5 дек 2024",
      lastActive: "2 часа назад",
    },
    {
      name: "FAQ Помощник",
      description: "Отвечает на частые вопросы на основе базы знаний",
      status: "active",
      messages: 2134,
      users: 567,
      created: "1 дек 2024",
      lastActive: "Только что",
    },
    {
      name: "Запись к специалистам",
      description: "Управление записями и бронирование времени",
      status: "active",
      messages: 645,
      users: 234,
      created: "28 ноя 2024",
      lastActive: "10 мин назад",
    },
    {
      name: "Анализ отзывов",
      description: "Сбор и анализ обратной связи от пользователей",
      status: "draft",
      messages: 0,
      users: 0,
      created: "Сегодня",
      lastActive: "Не запущен",
    },
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      active: { label: "Активен", className: "bg-green-500/10 text-green-700 dark:text-green-400" },
      paused: { label: "На паузе", className: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400" },
      draft: { label: "Черновик", className: "bg-gray-500/10 text-gray-700 dark:text-gray-400" },
    };
    const variant = variants[status as keyof typeof variants];
    return <Badge className={variant.className}>{variant.label}</Badge>;
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Мои чат-боты</h1>
            <p className="text-muted-foreground">
              Управляйте вашими ботами и отслеживайте их производительность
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
                    {getStatusBadge(bot.status)}
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Настройки</DropdownMenuItem>
                      <DropdownMenuItem>Статистика</DropdownMenuItem>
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
                      <MessageSquare className="w-3 h-3" />
                      <span className="text-xs">Сообщений</span>
                    </div>
                    <p className="text-lg font-semibold text-foreground">{bot.messages.toLocaleString()}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Activity className="w-3 h-3" />
                      <span className="text-xs">Пользователей</span>
                    </div>
                    <p className="text-lg font-semibold text-foreground">{bot.users.toLocaleString()}</p>
                  </div>
                </div>
                <div className="pt-4 border-t space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Создан:</span>
                    <span className="text-foreground">{bot.created}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Активность:</span>
                    <span className="text-foreground">{bot.lastActive}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-4 gap-2">
                <Button variant="outline" className="flex-1">Настроить</Button>
                <Button className="flex-1">Открыть</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Bots;
