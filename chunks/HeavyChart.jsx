const data = Array.from({ length: 8 }, (_, i) => i + 1);

export default function HeavyChart() {
  return (
    <ul>
      {data.map((n) => (
        <li key={n}>bar {n * 10}%</li>
      ))}
    </ul>
  );
}