import { useState, useCallback, useRef } from 'react';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

interface UseChatReturn {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  sendMessage: (content: string) => Promise<void>;
  clearChat: () => void;
  isDemoMode: boolean;
  toggleDemoMode: () => void;
}

const API_ENDPOINT = 'https://brief-thousands-sunset-9fcb1c78-485f-4967-ac04-2759a8fa1462.mastra.cloud/api/agents/weatherAgent/stream';

// Demo responses for static mode
const demoResponses: Record<string, string> = {
  "what's the weather today?": "Based on your location, today's weather is **partly cloudy** with a temperature of **22°C (72°F)**. \n\n☀️ **Conditions:**\n- Humidity: 65%\n- Wind: 12 km/h from the west\n- UV Index: 5 (Moderate)\n\nIt's a pleasant day! Perfect for outdoor activities. No rain expected until the evening.",
  "will it rain this week?": "Here's your **7-day rain forecast**:\n\n🌧️ **Rain Expected:**\n- **Wednesday**: Light showers (60% chance)\n- **Saturday**: Thunderstorms possible (75% chance)\n\n☀️ **Dry Days:**\n- Monday, Tuesday, Thursday, Friday, Sunday\n\nI'd recommend keeping an umbrella handy for mid-week!",
  "current temperature": "The **current temperature** in your area is:\n\n🌡️ **24°C (75°F)**\n\n**Feels like:** 26°C due to humidity\n\n**Today's Range:**\n- High: 28°C\n- Low: 18°C\n\nThe temperature will peak around 2 PM.",
  "weekend forecast": "Here's your **weekend weather forecast**:\n\n📅 **Saturday:**\n- ☀️ Sunny with some clouds\n- High: 26°C | Low: 17°C\n- Perfect for outdoor plans!\n\n📅 **Sunday:**\n- ⛅ Partly cloudy\n- High: 24°C | Low: 16°C\n- Slight chance of evening showers\n\nOverall, a great weekend ahead! 🎉",
  "is it windy outside?": "Current **wind conditions**:\n\n💨 **Wind Speed:** 18 km/h (11 mph)\n**Direction:** Northwest\n**Gusts:** Up to 25 km/h\n\n**Rating:** Moderately breezy\n\nIt's windy enough to fly a kite but not too strong for outdoor dining. Secure any loose items if you're outside!",
  "weather in tokyo": "**Tokyo, Japan** current weather:\n\n🌸 **Temperature:** 19°C (66°F)\n**Condition:** Mostly cloudy\n**Humidity:** 72%\n**Wind:** 8 km/h\n\n**5-Day Outlook:**\n- Mon: 20°C ☀️\n- Tue: 18°C 🌧️\n- Wed: 17°C ⛅\n- Thu: 21°C ☀️\n- Fri: 22°C ☀️\n\nSpring season in Tokyo - beautiful cherry blossom weather!",
  "default": "I'd be happy to help with weather information! Here's what I can tell you:\n\n🌡️ **Current conditions** for your area:\n- Temperature: 23°C (73°F)\n- Feels like: 24°C\n- Humidity: 58%\n- Conditions: Fair\n\nFeel free to ask me about:\n- Specific city weather\n- Weekly forecasts\n- Rain predictions\n- Temperature trends\n- Wind conditions"
};

function getClosestResponse(input: string): string {
  const normalizedInput = input.toLowerCase().trim();
  
  for (const [key, value] of Object.entries(demoResponses)) {
    if (key !== 'default' && normalizedInput.includes(key.replace('?', '').toLowerCase())) {
      return value;
    }
  }
  
  // Check for keywords
  if (normalizedInput.includes('rain')) return demoResponses["will it rain this week?"];
  if (normalizedInput.includes('temperature') || normalizedInput.includes('temp')) return demoResponses["current temperature"];
  if (normalizedInput.includes('wind')) return demoResponses["is it windy outside?"];
  if (normalizedInput.includes('weekend')) return demoResponses["weekend forecast"];
  if (normalizedInput.includes('tokyo') || normalizedInput.includes('japan')) return demoResponses["weather in tokyo"];
  if (normalizedInput.includes('today') || normalizedInput.includes('weather')) return demoResponses["what's the weather today?"];
  
  return demoResponses["default"];
}

async function simulateStreaming(
  text: string,
  onChunk: (chunk: string) => void,
  signal?: AbortSignal
): Promise<void> {
  const words = text.split(' ');
  for (let i = 0; i < words.length; i++) {
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    await new Promise(resolve => setTimeout(resolve, 30 + Math.random() * 40));
    onChunk(words[i] + (i < words.length - 1 ? ' ' : ''));
  }
}

export function useChat(threadId: string = 'demo-user-001'): UseChatReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(true); // Default to demo mode
  const abortControllerRef = useRef<AbortController | null>(null);

  const toggleDemoMode = useCallback(() => {
    setIsDemoMode(prev => !prev);
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    const assistantMessageId = `assistant-${Date.now()}`;
    const assistantMessage: Message = {
      id: assistantMessageId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isStreaming: true,
    };

    setMessages(prev => [...prev, assistantMessage]);

    try {
      abortControllerRef.current = new AbortController();

      if (isDemoMode) {
        // Demo mode: use static responses with simulated streaming
        const response = getClosestResponse(content);
        let accumulatedContent = '';
        
        await simulateStreaming(
          response,
          (chunk) => {
            accumulatedContent += chunk;
            setMessages(prev =>
              prev.map(m =>
                m.id === assistantMessageId
                  ? { ...m, content: accumulatedContent }
                  : m
              )
            );
          },
          abortControllerRef.current.signal
        );
      } else {
        // Real API mode
        const response = await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: {
            'Accept': '*/*',
            'Accept-Language': 'en-GB,en-US;q=0.9,en;q=0.8,fr;q=0.7',
            'Connection': 'keep-alive',
            'Content-Type': 'application/json',
            'x-mastra-dev-playground': 'true',
          },
          body: JSON.stringify({
            messages: [...messages, userMessage].map(m => ({
              role: m.role,
              content: m.content,
            })),
            runId: 'weatherAgent',
            maxRetries: 2,
            maxSteps: 5,
            temperature: 0.5,
            topP: 1,
            runtimeContext: {},
            threadId,
            resourceId: 'weatherAgent',
          }),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) {
          throw new Error('No response body');
        }

        const decoder = new TextDecoder();
        let accumulatedContent = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (line.startsWith('0:')) {
              try {
                const textContent = line.slice(2).trim();
                if (textContent.startsWith('"') && textContent.endsWith('"')) {
                  const parsed = JSON.parse(textContent);
                  accumulatedContent += parsed;
                  setMessages(prev =>
                    prev.map(m =>
                      m.id === assistantMessageId
                        ? { ...m, content: accumulatedContent }
                        : m
                    )
                  );
                }
              } catch {
                // Skip malformed JSON
              }
            }
          }
        }
      }

      setMessages(prev =>
        prev.map(m =>
          m.id === assistantMessageId
            ? { ...m, isStreaming: false }
            : m
        )
      );
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return;
      }
      const errorMessage = err instanceof Error ? err.message : 'Failed to send message';
      setError(errorMessage);
      setMessages(prev => prev.filter(m => m.id !== assistantMessageId));
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  }, [messages, isLoading, threadId, isDemoMode]);

  const clearChat = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setMessages([]);
    setError(null);
    setIsLoading(false);
  }, []);

  return { messages, isLoading, error, sendMessage, clearChat, isDemoMode, toggleDemoMode };
}
