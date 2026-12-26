import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  MessageCircle,
  Send,
  Loader2,
  Bot,
  User,
  Sprout,
  Trash2,
  Copy,
  Check,
  Database,
} from "lucide-react";
import { toast } from "sonner";
import { generateAgriChatReply } from "@/lib/agri-chat-engine";
import { fetchPredictionHistory } from "@/lib/dashboard-data";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content:
    "Hello! I'm your **AgriAdvisor AI Assistant**. I can analyze your saved soil predictions, recommend crops, diagnose nutrient deficiencies, suggest organic pest control, and help with irrigation and planting schedules.\n\nWhat would you like to work on today?",
};

const QUICK_QUESTIONS = [
  "Summarize my recent soil data",
  "What crops grow best in high rainfall areas?",
  "How can I improve my soil pH naturally?",
  "What are signs of nitrogen deficiency in crops?",
  "When is the best time to plant wheat?",
  "How do I control aphids organically?",
];

const renderFormattedText = (text: string) => {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    return <span key={idx}>{part}</span>;
  });
};

export default function AgriChat() {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [savedCount, setSavedCount] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchPredictionHistory().then((items) => setSavedCount(items.length)).catch(() => {});
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = async (rawMessage: string) => {
    const userMessage = rawMessage.trim();
    if (!userMessage || isLoading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const reply = await generateAgriChatReply(userMessage);
      // Short subtle delay for a responsive conversational feel
      await new Promise((resolve) => setTimeout(resolve, 260));
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (error) {
      console.error("Chat error:", error);
      toast.error("Unable to generate a response right now.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendMessage(input);
  };

  const handleClear = () => {
    setMessages([INITIAL_MESSAGE]);
    toast.success("Conversation cleared");
  };

  const handleCopy = async (content: string, index: number) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    } catch {
      toast.error("Could not copy text");
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-6xl">
      <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
            <MessageCircle className="h-7 w-7 text-primary" />
            AI Farming Assistant
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Instant agronomy guidance powered by your local soil history and built-in crop knowledge
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1.5 py-1 px-2.5">
            <Database className="h-3.5 w-3.5 text-primary" />
            {savedCount} {savedCount === 1 ? "prediction" : "predictions"} linked
          </Badge>
          <Button variant="outline" size="sm" onClick={handleClear} className="gap-1.5">
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        <div className="lg:col-span-3">
          <Card className="flex flex-col h-[calc(100vh-14rem)] min-h-[500px] shadow-soft">
            <CardHeader className="py-3 px-4 border-b flex flex-row items-center justify-between space-y-0">
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <CardTitle className="text-sm font-semibold">Agronomy Chat</CardTitle>
              </div>
              <span className="text-xs text-muted-foreground">Ready · Offline-capable</span>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
              <ScrollArea className="flex-1 px-4 py-4">
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex gap-3 ${
                        message.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      {message.role === "assistant" && (
                        <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                          <Sprout className="h-4 w-4 text-primary" />
                        </div>
                      )}
                      <div className="group max-w-[85%] sm:max-w-[78%] flex flex-col gap-1">
                        <div
                          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                            message.role === "user"
                              ? "bg-primary text-primary-foreground rounded-br-sm"
                              : "bg-muted/80 text-foreground border border-border/60 rounded-bl-sm"
                          }`}
                        >
                          {renderFormattedText(message.content)}
                        </div>
                        {message.role === "assistant" && (
                          <button
                            type="button"
                            onClick={() => handleCopy(message.content, index)}
                            className="self-start inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity px-1"
                          >
                            {copiedIndex === index ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-500" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                Copy
                              </>
                            )}
                          </button>
                        )}
                      </div>
                      {message.role === "user" && (
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 mt-0.5">
                          <User className="h-4 w-4 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex gap-3 justify-start">
                      <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                        <Bot className="h-4 w-4 text-primary" />
                      </div>
                      <div className="rounded-2xl rounded-bl-sm px-4 py-3 bg-muted/80 border border-border/60 flex items-center gap-2 text-sm text-muted-foreground">
                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                        Analyzing...
                      </div>
                    </div>
                  )}
                  <div ref={bottomRef} />
                </div>
              </ScrollArea>

              <div className="p-3 sm:p-4 border-t bg-card">
                <form onSubmit={handleSubmit} className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about crops, soil pH, NPK, pests, irrigation, or your saved data..."
                    disabled={isLoading}
                    className="flex-1"
                  />
                  <Button type="submit" disabled={isLoading || !input.trim()} className="gap-1.5 px-4">
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span className="hidden sm:inline">Send</span>
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="shadow-soft">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold">Quick Questions</CardTitle>
              <CardDescription className="text-xs">
                Click any prompt to ask immediately
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {QUICK_QUESTIONS.map((question) => (
                <Button
                  key={question}
                  variant="outline"
                  size="sm"
                  className="w-full text-left justify-start h-auto py-2.5 px-3 text-xs font-normal whitespace-normal leading-snug hover:bg-primary/5 hover:border-primary/40"
                  onClick={() => sendMessage(question)}
                  disabled={isLoading}
                >
                  {question}
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20 shadow-soft">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">What I Can Help With</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-2 leading-relaxed">
              <p>• Reviewing your saved soil NPK &amp; yield forecasts</p>
              <p>• Soil pH correction and nutrient deficiency fixes</p>
              <p>• Crop guides (rice, wheat, maize, cotton, pulses, millets)</p>
              <p>• Organic pest control &amp; smart irrigation planning</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
