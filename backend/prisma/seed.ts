import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function seedDeepThoughts() {
  await prisma.vote.deleteMany();
  await prisma.idea.deleteMany();

  await prisma.idea.createMany({
    data: [
      {
        title: "Dark Mode для SQL-запросов",
        content: "Теперь SELECT * FROM users; возвращает только тёмные данные",
      },
      {
        title: "AI для коммитов",
        content:
          "Пусть ИИ пишет коммиты за детей и всегда называет их 'fix bug'",
      },
      {
        title: "Награда +1 логика",
        content: "Выдаётся, если ребёнок нашёл баг в коде учителя",
      },
      {
        title: "Deploy через пазл",
        content: "Чтобы выкатить фичу в прод, сначала собери головоломку",
      },
      {
        title: "Игровой сервер падает",
        content:
          "Каждые 15 минут падает сервер — тренируем терпение и навык pm2 restart",
      },
      {
        title: "Питомец Сегфолт",
        content: "Появляется у игрока при неправильном решении задач",
      },
      {
        title: "Зачем тебе документация?",
        content: "Все подсказки удаляются, остаётся только Stack Overflow",
      },
      {
        title: "Git merge с боссом",
        content:
          "Неправильное решение вызывает конфликт и надо выбирать версии кода",
      },
      {
        title: "Docker-контейнер с конфетами",
        content: "Откроется только если правильно смонтировать volume",
      },
      {
        title: "Логика на проде",
        content: "Все задачи можно решать только ночью в пятницу",
      },
      {
        title: "Тестировщик-босс",
        content: "Каждый баг возвращает задачу в To Do",
      },
      {
        title: "CI/CD рулетка",
        content: "Деплой может сработать, а может и нет",
      },
      {
        title: "Интервью с капчей",
        content: "Перед вопросом надо разгадать пазл",
      },
      {
        title: "Бесконечный npm install",
        content: "Игра длится, пока ставятся зависимости",
      },
      {
        title: "Квест: Найди ;",
        content: "Убежал в коде, надо его вернуть",
      },
      {
        title: "Debugger surprise",
        content: "Каждый шаг отладчика случайный",
      },
      {
        title: "Pull request драка",
        content: "Надо победить, чтобы смержить код",
      },
      {
        title: "Refactor mode",
        content: "Игра заставляет переписывать чужой код",
      },
      {
        title: "API boss fight",
        content: "Запросы возвращают случайные ошибки",
      },
      {
        title: "Git rebasing quest",
        content: "Если сделаешь ошибку — потеряешь прогресс",
      },
    ],
  });

  console.log("Seed done");
}

seedDeepThoughts()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
