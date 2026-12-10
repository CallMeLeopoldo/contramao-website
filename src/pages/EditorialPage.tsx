import { useParams, Link } from "react-router-dom";
import { editoriais } from "../data/editoriais";

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = editoriais.find((a) => a.slug === slug);

  if (!article) {
    return (
      <p>
        Artigo não encontrado. <Link to="/editorial">Voltar</Link>
      </p>
    );
  }

  return (
    <article>
      <h1 className="text-3xl font-bold">{article.title}</h1>
      <p className="text-sm text-gray-500">{article.date}</p>
      {article.image && <img src={article.image} alt="" className="my-4 w-full object-cover" />}
      <div className="mt-4">{article.content}</div>
      <Link to="/editorial" className="underline">← Voltar</Link>
    </article>
  );
}