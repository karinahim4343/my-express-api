const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const posts = [
    {
        id: 1,
        title: "Express.js",
        body: "Express.js — це швидкий, гнучкий та мінімалістичний серверний вебфреймворк для Node.js. Він значно спрощує процес створення вебдодатків, API, та мікросервісів, надаючи зручний набір інструментів для обробки HTTP-запитів і маршрутизації. "
    },
    {
        id: 2,
        title: "REST API",
        body: "REST API — це набір правил (архітектурний стиль), за яким різні програми та системи можуть безпечно спілкуватися між собою через інтернет. Найчастіше він використовується для того, щоб вебсайт або мобільний додаток міг отримати дані з сервера чи відправити їх туди. "
    },
    {
        id: 3,
        title: "Full-stack developer",
        body: "це універсальний ІТ-фахівець, який володіє навичками створення як клієнтської (front-end), так і серверної (back-end) частин програмного забезпечення. Він може самостійно розробити веб-продукт від початкового дизайну інтерфейсу до налаштування бази даних та сервера. Тепер архітектура розділена на Фронтенд (React) та Бекенд (Express). Це рівень справжнього Full-Stack розробника."
    }
];

app.get('/api/posts', (req, res) => {
    res.json(posts);
});

app.get('/api/posts/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);
    
    if (!post) {
        return res.status(404).json({ message: "Пост не знайдено" });
    }
    res.json(post);
});

app.listen(PORT, () => {
    console.log(`🚀 Бекенд-сервер успішно запущено на http://localhost:${PORT}`);
    console.log(`📡 Маршрут з постами доступний тут: http://localhost:${PORT}/api/posts`);
});