import { Link } from "react-router-dom";

// Replace these with the same import lines your App / Appv3 uses
import { Container, Flex, Button } from "@Components/ui";

/* ------------------------------------------------------------------ */
/* Phone layout                                                        */
/*  - page pinned to the screen, never scrolls                         */
/*  - banner shrinks to fit the space left                             */
/*  - logo on its own line, two links side by side underneath          */
/* ------------------------------------------------------------------ */

const buttonClass =
  "w-full py-3 px-2 text-sm bg-[#520000] hover:bg-[#520000] hover:underline";

const AppMobile = () => (
  <div className="fixed inset-0 overflow-hidden bg-[#520000]">
    <Container
      asElement="main"
      ScreenType="container"
      border
      className="h-full w-full p-4 flex flex-col items-center gap-3 overflow-hidden
                 bg-[url(/src/assets/background.png)] bg-cover bg-center"
    >
      <Flex
        asElement="section"
        className="w-full flex-1 min-h-0"
        BackgroundColor="none"
      >
        <img
          src="/src/assets/logo.png"
          alt="Contramão"
          className="w-full h-full object-contain"
        />
      </Flex>

      <Flex
        asElement="section"
        className="w-full flex-1 h-1/2"
        BackgroundColor="none"
      >
        <img
          src="/src/assets/contramaotextocorrido.png"
          alt=""
          className="w-full h-1/2 object-contain"
        />
      </Flex>

      {/* Navigation */}
      <Flex
        asElement="div"
        className="w-full shrink-0 flex-col gap-2 mb-2"
        BackgroundColor="none"
      >

          <Flex asElement="section" className="flex-1 min-w-0 border-solid border-black border-20 mb-2 w-full" BackgroundColor="default">
            <Link
              to="/editoriais"
              className="flex w-full items-center justify-center rounded-md py-3 px-2 text-sm text-white
                 bg-[#520000] hover:underline"
            >
              Edições
            </Link>
          </Flex>

          <Flex asElement="section" className="flex-1 min-w-0 border-solid border-black border-20 mb-2 w-full" BackgroundColor="default">
            <Link
              to="/dossiers"
              className="flex w-full items-center justify-center rounded-md py-3 px-2 text-sm text-white
                 bg-[#520000] hover:underline"
            >
              Dossiers
            </Link>
          </Flex>
      </Flex>
    </Container>
  </div>
);

export default AppMobile;
