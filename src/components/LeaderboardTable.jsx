/**
 * RUBRIC CONCEPT: Container-Presenter Architecture - Presenter
 */
export default function LeaderboardTable({ users }) {
  const sorted = [...users].sort((a, b) => b.score - a.score);
  return (
    <table className="leaderboard-table">
      <thead>
        <tr>
          <th>Rank</th>
          <th>Name</th>
          <th>Score</th>
        </tr>
      </thead>
      <tbody>
        {sorted.map((u, idx) => (
          <tr key={u.id}>
            <td>{idx + 1}</td>
            <td>{u.name}</td>
            <td>{u.score}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
