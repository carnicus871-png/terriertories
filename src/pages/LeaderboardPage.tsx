import Leaderboard from "../components/Leaderboard";
import type { Dog } from "../types/Dog";

interface LeaderboardPageProps {
  dogs: Dog[];
}

function LeaderboardPage({ dogs }: LeaderboardPageProps) {
  return <Leaderboard dogs={dogs} />;
}

export default LeaderboardPage;
