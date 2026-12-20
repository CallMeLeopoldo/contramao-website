import { useParams, Link } from "react-router-dom";
import { editoriais } from "../data/editoriais";
import { Container, Flex, Button } from "@Components/ui";
import { openPdf } from "../components/ui/Button/button";
import bg from "/src/assets/background.png";

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = editoriais.find((a) => a.slug === slug);

  if (!article) {
    return (
      <p>
        Artigo não encontrado. <Link to="/editoriais">Voltar</Link>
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
      <Flex asElement="section" className="w-full p-5" BackgroundColor="red">
        <article className="w-full">
          <Flex asElement="section" BackgroundColor="red">
            <h1 className="text-3xl font-bold text-white w-1/2">{article.title}</h1>
            <Flex asElement="div" className="w-1/2 justify-end" BackgroundColor="red" >
              <Button className="bg-[#e10000] hover:text-[#520000] hover:bg-[#f0e9d7]" onClick={() => openPdf("/public/docs/contramao-", slug)}>Transferir</Button>
            </Flex>
          </Flex>
          <p className="text-sm text-white">{article.date}</p>
          {article.image && <img src={article.image} alt="" className="my-4 w-full object-cover" />}
          <div className="mt-4 text-white text-justify">{article.content}</div>
        </article>
      </Flex>
      <Flex asElement="div" className="flex w-full p-5" BackgroundColor="none">
        <Link to="/editoriais" className="underline m-auto text-[#520000] font-bold text-xl">← Voltar</Link>
      </Flex>
    </Container>
  </div>
  );
}