function Paddle({ angle, color }) {
  return (
    <g transform={`rotate(${angle} 50 55)`}>
      <rect x="45" y="58" width="10" height="30" rx="5" fill="#e0a96d" />
      <circle cx="50" cy="40" r="23" fill={color} />
    </g>
  );
}

export default function Logo() {
  return (
    <svg viewBox="0 0 100 100" width="56" height="56">
      <rect width="100" height="100" rx="22" fill="#121a4d" />
      <Paddle angle={-35} color="#4cc9ff" />
      <Paddle angle={35} color="#fb5607" />
      <circle cx="50" cy="18" r="7" fill="#fff" />
    </svg>
  );
}
