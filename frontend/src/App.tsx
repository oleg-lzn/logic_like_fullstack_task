import { useState, useEffect, useMemo } from "react";
import Api from "./api/apiClass";
import "./App.css";
import { format } from "date-fns";
import { ru } from "date-fns/locale";

const api = new Api();

type Idea = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  votes: number;
};

function App() {
  const [ideas, setIdeas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  async function getIdeas() {
    try {
      setIsLoading(true);
      const data = await api.getIdeasWithVotes();
      if (!data) throw new Error("Error fetching ideas");
      setIdeas(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getIdeas();
  }, []);

  const sortedIdeas = useMemo(() => {
    return [...(ideas as Idea[])].sort((a, b) => b.votes - a.votes);
  }, [ideas]);

  const handleVote = async (id: string) => {
    try {
      await api.voteForIdea(id);
      getIdeas();
    } catch (err) {
      console.error(err);
      alert("Ошибка в Голосовании");
    }
  };

  if (isLoading) {
    return (
      <div className="overlay">
        <div className="spinner" />
        <p>Загрузка идей…</p>
      </div>
    );
  }

  return (
    <div className="app">
      <h1>Блестящие и умные идеи</h1>
      {ideas.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Название</th>
              <th>Содержание</th>
              <th>Создано в</th>
              <th>Голоса</th>
              <th>Голосовать!</th>
            </tr>
          </thead>
          <tbody>
            {sortedIdeas.map(({ id, title, content, createdAt, votes }) => (
              <tr key={id}>
                <td>{title}</td>
                <td>{content}</td>
                <td>
                  {format(new Date(createdAt), "dd MMMM yyyy, HH:mm", {
                    locale: ru,
                  })}
                </td>
                <td>{votes}</td>
                <td>
                  <button onClick={() => handleVote(id)}>Голосовать!</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>
          {" "}
          У вас совсем нет идей! Разверните бэкенд, базу данных и все как всегда
          наладится!{" "}
        </p>
      )}
    </div>
  );
}

export default App;
