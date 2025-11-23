import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Headphones, ShoppingCart, Briefcase, HelpCircle, Calendar, FileText } from "lucide-react";

const Templates = () => {
  const templates = [
    {
      icon: Headphones,
      title: "Поддержка клиентов",
      description: "Автоматизированная поддержка 24/7 с интеграцией тикет-системы и базы знаний",
      features: ["Многоканальность", "Эскалация", "История обращений"],
      category: "Поддержка",
      color: "bg-blue-500",
    },
    {
      icon: ShoppingCart,
      title: "Продажи и консультации",
      description: "Помощь в выборе товаров, оформление заказов и консультации по продуктам",
      features: ["Каталог товаров", "Корзина", "Оплата"],
      category: "E-commerce",
      color: "bg-green-500",
    },
    {
      icon: Briefcase,
      title: "HR и рекрутинг",
      description: "Автоматизация подбора персонала, анкетирование и планирование собеседований",
      features: ["Скрининг резюме", "Интервью", "Онбординг"],
      category: "HR",
      color: "bg-purple-500",
    },
    {
      icon: HelpCircle,
      title: "FAQ-ассистент",
      description: "Быстрые ответы на частые вопросы с использованием базы знаний",
      features: ["RAG", "Поиск по документам", "Обучение"],
      category: "Информация",
      color: "bg-orange-500",
    },
    {
      icon: Calendar,
      title: "Бронирование и запись",
      description: "Управление записями, бронирование времени и отправка напоминаний",
      features: ["Календарь", "Уведомления", "Синхронизация"],
      category: "Сервис",
      color: "bg-pink-500",
    },
    {
      icon: FileText,
      title: "Анализ документов",
      description: "Обработка и анализ документов, извлечение данных и генерация отчетов",
      features: ["OCR", "Классификация", "Экспорт данных"],
      category: "Аналитика",
      color: "bg-cyan-500",
    },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Шаблоны чат-ботов</h1>
          <p className="text-muted-foreground">
            Выберите готовый шаблон и настройте под свои задачи
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template, index) => {
            const Icon = template.icon;
            return (
              <Card key={index} className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className={`p-3 rounded-lg ${template.color} bg-opacity-10`}>
                      <Icon className={`w-6 h-6 ${template.color.replace('bg-', 'text-')}`} />
                    </div>
                    <Badge variant="secondary">{template.category}</Badge>
                  </div>
                  <CardTitle className="text-xl">{template.title}</CardTitle>
                  <CardDescription className="min-h-[60px]">
                    {template.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">Возможности:</p>
                    <div className="flex flex-wrap gap-2">
                      {template.features.map((feature, fIndex) => (
                        <Badge key={fIndex} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="pt-4">
                  <Button className="w-full">Использовать шаблон</Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

export default Templates;
