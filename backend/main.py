from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests
import os
from dotenv import load_dotenv

# Загружаем переменные окружения
load_dotenv()

app = FastAPI(title="Tech Store AI Assistant")

# Разрешаем запросы от фронтенда
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QuestionRequest(BaseModel):
    question: str

# Тестовый endpoint
@app.get("/")
def read_root():
    return {"message": "✅ Бэкенд работает! Tech Store API готов к работе!"}

# Эндпоинт для вопросов (пока без YandexGPT)
@app.post("/ask")
def ask_question(request: QuestionRequest):
    # Временный ответ, пока не настроим YandexGPT
    return {
        "answer": f"🤖 Вопрос получен: '{request.question}'. YandexGPT будет подключен позже!"
    }

# Эндпоинт для получения списка товаров
@app.get("/products")
def get_products():
    products = [
        {
            "id": 1,
            "name": "iPhone 15 Pro",
            "price": 99990,
            "category": "Смартфоны",
            "image": "https://via.placeholder.com/200x200/007ACC/FFFFFF?text=iPhone+15",
            "description": "Флагманский смартфон от Apple с процессором A17 Pro",
            "specs": ["6.1\" OLED", "128GB", "48MP камера"]
        },
        {
            "id": 2,
            "name": "Samsung Galaxy S24",
            "price": 79990,
            "category": "Смартфоны",
            "image": "https://via.placeholder.com/200x200/34A853/FFFFFF?text=Galaxy+S24",
            "description": "Мощный Android-смартфон с ИИ-функциями",
            "specs": ["6.2\" AMOLED", "256GB", "50MP камера"]
        }
    ]
    return products