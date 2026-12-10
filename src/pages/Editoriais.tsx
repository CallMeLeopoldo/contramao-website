import { Link } from "react-router-dom";
import { editoriais } from "../data/editoriais";

export default function Editorial() {
  const sorted = [...editoriais].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <ul className="space-y-4">
      {sorted.map((a) => (
        <li key={a.slug}>
          <Link to={`/editorial/${a.slug}`} className="text-xl font-bold hover:underline">
            {a.title}
          </Link>
          <p className="text-sm text-gray-500">{a.date}</p>
          <p>{a.excerpt}</p>
        </li>
      ))}
    </ul>
  );
}