import { useParams, Link } from "react-router-dom";
import { dossiers } from "../data/dossiers";
import { Container } from "@Components/ui";
import bg from "/src/assets/background.png";

export default function DossierPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = dossiers.find((a) => a.slug === slug);

  if (!article) {
    return (
      <p>
        Artigo não encontrado. <Link to="/editorial">Voltar</Link>
      </p>
    );
  }

  return (
    <div
      className="min-h-svh w-full bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${bg})` }}>
      <Container
        asElement="main"
        ScreenType="container"
        fullHeight
        border
        className="p-20 flex items-center flex-col"
      >
        <article>
          <h1 className="text-3xl font-bold">{article.title}</h1>
          <p className="text-sm text-gray-500">{article.date}</p>
          {article.image && <img src={article.image} alt="" className="my-4 w-full object-cover" />}
          <div className="mt-4">{article.content}</div>
          <Link to="/dossiers" className="underline">← Voltar</Link>
        </article>
      </Container>
    </div>
  );
}