import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bot, Code, Calendar, Download, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";

const Bots = () => {
  const [bots, setBots] = useState<any[]>([]);
  const [selectedCode, setSelectedCode] = useState<string | null>(null);

  useEffect(() => {
    const savedBots = JSON.parse(localStorage.getItem("my_bots") || "[]");
    setBots(savedBots);
  }, []);

  const handleDownload = (botName: string, code: string) => {
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${botName}.py`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const deleteBot = (id: number) => {
    const updated = bots.filter(b => b.instanceId !== id);
    setBots(updated);
    localStorage.setItem("my_bots", JSON.stringify(updated));
    toast.error("Бот удален");
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Мои боты</h1>
          <p className="text-muted-foreground">Управляйте вашими созданными чат-ботами</p>
        </div>

        {bots.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed rounded-xl bg-muted/10">
            <Bot className="w-12 h-12 mx-auto text-muted-foreground mb-4 opacity-20" />
            <h3 className="text-lg font-medium">Ботов пока нет</h3>
            <p className="text-muted-foreground">Создайте бота в Конструкторе</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bots.map((bot) => (
              <Card key={bot.instanceId} className="flex flex-col border-slate-200 shadow-sm relative overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-none px-3">
                      {bot.language || "Python"}
                    </Badge>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-slate-400 hover:text-destructive h-8 w-8"
                      onClick={() => deleteBot(bot.instanceId)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <CardTitle className="text-2xl mt-3 font-bold">{bot.title}</CardTitle>
                  <CardDescription className="text-slate-500 line-clamp-2 h-10">{bot.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="flex-1">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-100/80 rounded-xl border border-slate-200/50">
                      <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">
                        <Calendar className="w-3 h-3" />
                        <span>Создан</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-700">{bot.createdDate}</p>
                    </div>
                    <div className="p-3 bg-slate-100/80 rounded-xl border border-slate-200/50">
                      <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">
                        <Bot className="w-3 h-3" />
                        <span>Статус</span>
                      </div>
                      <p className="text-sm font-semibold text-green-600 flex items-center gap-1">
                         <span className="w-1.5 h-1.5 bg-green-500 rounded-full" /> Готов
                      </p>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="pt-4 gap-3 border-t bg-slate-50/30">
                  <Button variant="outline" className="flex-1 bg-white" onClick={() => setSelectedCode(bot.code)}>
                    <Code className="w-4 h-4 mr-2 text-primary" /> Просмотр
                  </Button>
                  <Button className="flex-1" onClick={() => handleDownload(bot.title, bot.code)}>
                    <Download className="w-4 h-4 mr-2" /> Скачать
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Dialog open={!!selectedCode} onOpenChange={() => setSelectedCode(null)}>
        <DialogContent className="max-w-4xl bg-[#0d1117] text-slate-100 border-slate-800 p-0 overflow-hidden flex flex-col shadow-2xl">
          <DialogHeader className="p-4 border-b border-white/5 bg-[#161b22]">
            <DialogTitle className="font-mono flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5 mr-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs text-slate-400">main.py</span>
              </div>
            </DialogTitle>
          </DialogHeader>
          <div className="bg-[#0d1117] max-h-[60vh] overflow-auto custom-scrollbar">
            <pre className="p-6 text-sm font-mono leading-relaxed">
              <code className="text-blue-100/90 whitespace-pre">{selectedCode}</code>
            </pre>
          </div>
          <div className="p-4 border-t border-white/5 flex justify-end gap-3 bg-[#161b22]">
            <Button variant="ghost" onClick={() => setSelectedCode(null)} className="text-slate-400 hover:text-white">
              Закрыть
            </Button>
            <Button onClick={() => handleDownload("bot_script", selectedCode || "")} className="bg-blue-600 hover:bg-blue-500">
              <Download className="w-4 h-4 mr-2" /> Скачать .py
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Bots;