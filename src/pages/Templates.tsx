import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Headphones, ShoppingCart, Briefcase, HelpCircle, Calendar, FileText } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Templates = () => {
  const navigate = useNavigate();

  const templates = [
    {
      id: "support_template",
      icon: Headphones,
      title: "Поддержка клиентов",
      description: "Автоматизированная поддержка 24/7 с интеграцией тикет-системы и базы знаний",
      features: ["Многоканальность", "Эскалация", "История обращений"],
      category: "Поддержка",
      color: "bg-blue-500",
      code: `import os
import telebot
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()
bot = telebot.TeleBot(os.getenv('TELEGRAM_BOT_TOKEN'))
openai = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))

SYSTEM_PROMPT = 'Ты специалист техподдержки. Решай проблемы пользователей шаг за шагом, будь вежливым. Поддерживай историю обращений, предлагай эскалацию на оператора если нужно (takeover).'

chat_histories = {}

@bot.message_handler(commands=['start'])
def start(message):
    bot.reply_to(message, 'Привет! Я бот техподдержки. Опиши проблему.')

@bot.message_handler(func=lambda message: True)
def handle_message(message):
    user_id = message.from_user.id
    text = message.text
    history = chat_histories.get(user_id, [])
    history.append({'role': 'user', 'content': text})
    try:
        response = openai.chat.completions.create(
            model='gpt-3.5-turbo',
            messages=[{'role': 'system', 'content': SYSTEM_PROMPT}] + history
        )
        reply = response.choices[0].message.content
        bot.reply_to(message, reply)
        history.append({'role': 'assistant', 'content': reply})
        chat_histories[user_id] = history[-10:]
    except Exception as e:
        bot.reply_to(message, 'Ошибка, попробуй позже.')

bot.polling()`
    },
    {
      id: "analysis_template",
      icon: FileText,
      title: "Анализ документов",
      description: "Обработка и анализ документов, извлечение данных и генерация отчетов",
      features: ["OCR", "Классификация", "Экспорт данных"],
      category: "Аналитика",
      color: "bg-cyan-500",
      code: `import os
import telebot
from openai import OpenAI
from dotenv import load_dotenv
import base64

load_dotenv()
bot = telebot.TeleBot(os.getenv('TELEGRAM_BOT_TOKEN'))
openai = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))

SYSTEM_PROMPT = 'Ты аналитик документов. Обработай документ: извлеки ключевые данные, классифицируй, проанализируй. Для изображений используй OCR. Выдай структурированный отчет.'

chat_histories = {}

@bot.message_handler(commands=['start'])
def start(message):
    bot.reply_to(message, 'Привет! Отправь документ или фото для анализа.')

@bot.message_handler(content_types=['document', 'photo'])
def handle_file(message):
    user_id = message.from_user.id
    if message.document:
        file_info = bot.get_file(message.document.file_id)
        downloaded_file = bot.download_file(file_info.file_path)
        text = downloaded_file.decode('utf-8', errors='ignore')
        analyze_document(user_id, text)
    elif message.photo:
        file_info = bot.get_file(message.photo[-1].file_id)
        downloaded_file = bot.download_file(file_info.file_path)
        base64_img = base64.b64encode(downloaded_file).decode()
        analyze_image(user_id, base64_img)

def analyze_document(user_id, content):
    history = chat_histories.get(user_id, [])
    history.append({'role': 'user', 'content': content})
    try:
        response = openai.chat.completions.create(
            model='gpt-3.5-turbo',
            messages=[{'role': 'system', 'content': SYSTEM_PROMPT}] + history
        )
        reply = response.choices[0].message.content
        bot.send_message(user_id, reply)
        history.append({'role': 'assistant', 'content': reply})
        chat_histories[user_id] = history[-10:]
    except Exception as e:
        bot.send_message(user_id, 'Ошибка анализа.')

def analyze_image(user_id, base64_img):
    history = chat_histories.get(user_id, [])
    content = [{'type': 'image_url', 'image_url': {'url': f'data:image/jpeg;base64,{base64_img}'}}]
    history.append({'role': 'user', 'content': content})
    try:
        response = openai.chat.completions.create(
            model='gpt-4-vision-preview',
            messages=[{'role': 'system', 'content': SYSTEM_PROMPT}] + history
        )
        reply = response.choices[0].message.content
        bot.send_message(user_id, reply)
        history.append({'role': 'assistant', 'content': reply})
        chat_histories[user_id] = history[-10:]
    except Exception as e:
        bot.send_message(user_id, 'Ошибка анализа изображения.')

bot.polling()`
    },
  ];

  const handleUseTemplate = (template: typeof templates[0]) => {
    // Получаем текущих ботов из памяти
    const existingBots = JSON.parse(localStorage.getItem("my_bots") || "[]");
    
    // Проверка: один шаблон = один бот
    const isAlreadyCreated = existingBots.some((b: any) => b.templateId === template.id);

    if (isAlreadyCreated) {
      toast.error("Этот шаблон уже использован", {
        description: "Вы уже создали бота на базе этого шаблона."
      });
      return;
    }

    // Добавляем нового бота
    const newBot = {
      ...template,
      instanceId: Date.now(),
      templateId: template.id,
      createdDate: new Date().toLocaleDateString('ru-RU')
    };

    localStorage.setItem("my_bots", JSON.stringify([...existingBots, newBot]));

    toast.success(`Шаблон "${template.title}" успешно применен!`, {
      description: "Перейдите в раздел 'Мои боты', чтобы скачать код.",
      action: {
        label: "К ботам",
        onClick: () => navigate("/bots"),
      },
    });
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Шаблоны чат-ботов</h1>
          <p className="text-muted-foreground">Выберите готовый шаблон и настройте под свои задачи</p>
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
                  <Button className="w-full" onClick={() => handleUseTemplate(template)}>
                    Использовать шаблон
                  </Button>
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