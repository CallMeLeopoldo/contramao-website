import { useEffect, useState } from "react";
import { useTheme } from "@Components/hooks";

import {
  Container,
  Button,
  Flex,
} from "@Components/ui";

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);

    setMatches(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

const App = () => (
  <div
    className="h-svh w-full bg-[#520000] no-scroll">
  <Container
    asElement="main"
    ScreenType="container"
    fullHeight
    border
    className="h-full p-20 flex items-center flex-col bg-[url(/src/assets/background.png)] bg-cover bg-center bg-fixed overflow-hidden"
  >
    <Flex asElement="section" className="w-full m-2 flex-1 min-h-0" BackgroundColor="none">
      <img
        src="/src/assets/contramaotextocorrido.png"
        alt="" className="w-full h-full object-contain" />
    </Flex>
    <Flex asElement="div" className="flex-wrap w-full items-stretch shrink-0 m-2" BackgroundColor="red">
      <Flex asElement="section" className="w-1/5 items-center" BackgroundColor="red">
        <img
          src="/src/assets/logo.png"
          alt="" className="w-full object-contain h-20" />
      </Flex>
      <Flex asElement="section" className="flex-1 p-5 items-center" BackgroundColor="red">
        <Button className="flex-1 p-5 hover:underline bg-[#520000] hover:bg-[#520000] items-center" BackgroundColor="red"><a href="/editoriais"> Edições </a></Button>
      </Flex>
      <Flex asElement="section" className="flex-1 p-5 items-center" BackgroundColor="red">
        <Button className="flex-1 p-5 hover:underline bg-[#520000] hover:bg-[#520000]" BackgroundColor="red"><a href="/dossiers"> Dossiers </a></Button>
      </Flex>
    </Flex>
  </Container>
</div>
);


export default App;
