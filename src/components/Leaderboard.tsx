import type { Dog } from "../types/Dog";

interface LeaderboardProps {
  dogs: Dog[];
}

function Leaderboard({ dogs }: LeaderboardProps) {
  const sortedDogs = [...dogs].sort((a, b) => b.score - a.score);

  return (
    <div className="leaderboard">
      <h2>Leaderboard</h2>

      <ul>
        {sortedDogs.map((dog, index) => (
          <li key={dog.id}>
            <span>
              <strong>{index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"}</strong>{" "}
              {dog.name}
            </span>

            <strong>{dog.score} pts</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Leaderboard;
