export default function Avatar({ name, i }) {
  return <span className={`av c${i}`}>{[...name][0]}</span>;
}
