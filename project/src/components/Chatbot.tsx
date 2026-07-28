import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, MessageCircle } from 'lucide-react';
import { ChatMessage, Product, ChatbotProps } from '../types';

interface BotResponse {
  text: string;
  action?: {
    type: 'add-to-cart' | 'remove-from-cart';
    productId?: string;
  };
}

export const Chatbot: React.FC<ChatbotProps> = ({ onAddToCart, onRemoveFromCart, products }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState<string>('');
  const [isOpen, setIsOpen] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  const findProductByName = (name: string): Product | undefined => {
    return products.find(p => 
      p.name.toLowerCase().includes(name.toLowerCase())
    );
  };

  const getBotResponse = (message: string): BotResponse => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return {
        text: 'Hello! How can I help you with your shopping today?'
      };
    }

    if (lowerMessage.includes('add') || lowerMessage.includes('buy')) {
      const words = lowerMessage.split(' ');
      for (const word of words) {
        const product = findProductByName(word);
        if (product) {
          return {
            text: `I'll add ${product.name} to your cart. It costs ₹${product.price.toFixed(2)}.`,
            action: {
              type: 'add-to-cart',
              productId: product.id
            }
          };
        }
      }
      return {
        text: "I couldn't find that product. Could you please specify the exact product name?"
      };
    }

    if (lowerMessage.includes('remove') || lowerMessage.includes('delete')) {
      const words = lowerMessage.split(' ');
      for (const word of words) {
        const product = findProductByName(word);
        if (product) {
          return {
            text: `I'll remove ${product.name} from your cart.`,
            action: {
              type: 'remove-from-cart',
              productId: product.id
            }
          };
        }
      }
      return {
        text: "I couldn't find that product in your cart. Could you please specify the exact product name?"
      };
    }

    if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
      const words = lowerMessage.split(' ');
      for (const word of words) {
        const product = findProductByName(word);
        if (product) {
          return {
            text: `${product.name} costs ₹${product.price.toFixed(2)}.`
          };
        }
      }
    }

    if (lowerMessage.includes('help')) {
      return {
        text: 'I can help you with:\n1. Adding items to cart (e.g., "add apples")\n2. Removing items (e.g., "remove milk")\n3. Checking prices (e.g., "price of bread")\n4. Finding products in different categories'
      };
    }

    return {
      text: "I'm not sure what you mean. You can ask me about products, prices, or say 'help' for more options."
    };
  };

  const handleSend = (): void => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    setTimeout(() => {
      const response = getBotResponse(input);
      
      if (response.action) {
        const product = products.find(p => p.id === response.action?.productId);
        if (product) {
          if (response.action.type === 'add-to-cart') {
            onAddToCart(product);
          } else if (response.action.type === 'remove-from-cart') {
            onRemoveFromCart(product.id);
          }
        }
      }

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        sender: 'bot',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors"
      >
        <MessageCircle size={24} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 w-80 bg-white rounded-lg shadow-lg">
      <div className="bg-green-500 text-white p-4 rounded-t-lg flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot size={24} />
          <span className="font-semibold">Store Assistant</span>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-white hover:text-gray-200"
        >
          ×
        </button>
      </div>
      
      <div ref={chatRef} className="h-96 overflow-y-auto p-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`mb-4 ${
              message.sender === 'user' ? 'text-right' : 'text-left'
            }`}
          >
            <div
              className={`inline-block p-3 rounded-lg ${
                message.sender === 'user'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            onClick={handleSend}
            className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};