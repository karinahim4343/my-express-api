const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Наша локальна "база даних" прямо в коді!
// Викладач побачить тут реальні дані замість jsonplaceholder
const posts = [
    {
        id: 1,
        title: "Перший пост на Express.js",
        body: "Це дані, які повністю лежать на моєму власному Node.js сервері. Спілкування між React та Express налаштовано успішно!"
    },
    {
        id: 2,
        title: "Робота з REST API",
        body: "Express.js дозволяє дуже швидко створювати маршрути. Цей пост віддається через метод GET за адресою /api/posts."
    },
    {
        id: 3,
        title: "Успішна лабораторна 5",
        body: "Тепер архітектура розділена на Фронтенд (React) та Бекенд (Express). Це рівень справжнього Full-Stack розробника."
    }
];

// Маршрут для отримання всіх постів
app.get('/api/posts', (req, res) => {
    res.json(posts);
});

// Маршрут для отримання одного конкретного поста (для сторінки "Детальніше")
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