import os
import json
import requests
from fastapi import FastAPI, Request
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

# Разрешаем фронтенду (Vite/React) обращаться к Python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Сюда API ключ нужен. Свяжитесь со мной, я предоставлю
OPENROUTER_API_KEY = os.getenv('OPENROUTER_API_KEY', '')
BASE_URL = "https://openrouter.ai/api/v1"
MODEL = "x-ai/grok-4-fast"

SYSTEM_PROMPT = """
Ты — AI конструктор Telegram ботов. 
Если пользователь просит создать бота:
1. ОБЯЗАТЕЛЬНО начни ответ с тега [CODE_GEN]
2. Используй формат: [CODE_GEN] | TITLE: <название на русском> | DESC: <краткое описание на русском> | CODE: ```python <код> ```
3. Название и описание должны быть только на русском языке.
4. Описание должно быть лаконичным (1 предложение), как в профессиональных шаблонах.

Если пользователь просто общается:
Отвечай как обычный ассистент без тегов.
"""

chat_histories = {}

async def generate_chunks(user_id: str, text: str):
    if user_id not in chat_histories:
        chat_histories[user_id] = [{"role": "system", "content": SYSTEM_PROMPT}]
    
    chat_histories[user_id].append({"role": "user", "content": text})
    
    payload = {
        "model": MODEL,
        "messages": chat_histories[user_id],
        "stream": True,
        "temperature": 0.4
    }
    
    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/chat/completions", headers=headers, json=payload, stream=True)
        full_content = ""
        
        for line in response.iter_lines():
            if line:
                line = line.decode('utf-8')
                if line.startswith("data: "):
                    data = line[6:]
                    if data != "[DONE]":
                        chunk = json.loads(data)
                        token = chunk.get('choices', [{}])[0].get('delta', {}).get('content', '')
                        if token:
                            full_content += token
                            yield token

        chat_histories[user_id].append({"role": "assistant", "content": full_content})
        if len(chat_histories[user_id]) > 11:
            chat_histories[user_id] = [chat_histories[user_id][0]] + chat_histories[user_id][-10:]
            
    except Exception as e:
        yield f"Error: {str(e)}"

@app.post("/api/chat")
async def chat_endpoint(request: Request):
    data = await request.json()
    user_id = data.get("user_id", "default_user")
    text = data.get("text", "")
    return StreamingResponse(generate_chunks(user_id, text), media_type="text/plain")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)