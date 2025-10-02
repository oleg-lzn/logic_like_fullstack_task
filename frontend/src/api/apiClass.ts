export default class Api {
  private baseUrl: string;

  constructor() {
    this.baseUrl = import.meta.env.VITE_API_URL || "http://localhost:3006";
  }

  async getAllideas() {
    const response = await fetch(`${this.baseUrl}/allideas`);
    if (!response.ok) throw new Error("Failed to fetch ideas");
    return response.json();
  }

  async getIdeasWithVotes() {
    const response = await fetch(`${this.baseUrl}/ideas`);
    if (!response.ok) throw new Error("Failed to fetch ideas");
    return response.json();
  }

  async voteForIdea(id: string) {
    const response = await fetch(`${this.baseUrl}/ideas/${id}/vote`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) throw new Error("Failed to vote for an idea");
    return response.json();
  }
}
