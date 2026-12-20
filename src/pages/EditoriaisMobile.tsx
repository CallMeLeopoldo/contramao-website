import { Link } from "react-router-dom";
import { editoriais } from "../data/editoriais";
import { Container, Flex, Model, Button } from "@Components/ui";
import { openPdf } from "../components/ui/Button/button";
import bg from "/src/assets/background.png";

export default function Editorial() {
  const sorted = [...editoriais].sort((a, b) => b.date.localeCompare(a.date));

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
        <Flex asElement="section" className="flex w-full p-5" BackgroundColor="none">
          <Model.Footer className="m-auto text-[#520000] font-bold text-xl"> Editoriais </Model.Footer>
        </Flex>
        <ul className="space-y-4 w-full">
          {sorted.map((a) => (
            <Flex asElement="section" className="w-full p-5 rounded-md" BackgroundColor="red">
              <Flex className="w-full flex-col" BackgroundColor="red">
                <button
                  type="button"
                  onClick={() => openPdf("/public/docs/contramao-", a.slug)}
                  className="flex w-full underline text-sm text-white
             bg-[#520000] hover:underline text-left"                >
                  {a.title}
                </button>
                <p className="text-sm text-white">{a.date}</p>
              </Flex>
            </Flex>
          ))}
        </ul>
        <Flex asElement="div" className="flex w-full p-5" BackgroundColor="none">
          <Link to="/" className="underline m-auto text-[#520000] font-bold text-xl">← Voltar</Link>
        </Flex>
      </Container>
    </div>
  );
}