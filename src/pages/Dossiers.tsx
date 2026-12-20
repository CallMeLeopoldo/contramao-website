import { Link } from "react-router-dom";
import { dossiers } from "../data/dossiers";
import { Container, Flex, Model } from "@Components/ui";
import bg from "/src/assets/background.png";

export default function Dossiers() {
  const sorted = [...dossiers].sort((a, b) => b.date.localeCompare(a.date));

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
          <Model.Footer className="m-auto text-[#520000] font-bold text-xl"> Dossiers </Model.Footer>
        </Flex>
        <ul className="space-y-4 w-full">
          {sorted.map((a) => (
            <Flex asElement="section" className="w-full p-5 m-1" BackgroundColor="red">
              <li key={a.slug}>
                <Link to={`/dossier/${a.slug}`} className="text-xl text-white font-bold hover:underline">
                  {a.title}
                </Link>
                <p className="text-sm text-white">{a.date}</p>
              </li>
            </Flex>
          ))}
        </ul>
        <Flex asElement="section" className="flex w-full p-5" BackgroundColor="none">
          <Link to="/" className="underline m-auto text-[#520000] font-bold text-xl">← Voltar</Link>
        </Flex>
      </Container>
    </div>
  );
}