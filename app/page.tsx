import clsx from "clsx";
import Navigace from "@/components/navigace";
import Header from "@/components/header";
import ONas from "@/components/o-nas";
import Galerie from "@/components/galerie";
import Tipy from "@/components/tipy";
import Cenik from "@/components/cenik";
import Rezervace from "@/components/rezervace";
import Kontakty from "@/components/kontakty";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      {/* navigace */}
      <Navigace/>

      <main className="flex flex-col gap-15">

        {/* logo a nazev stranky */}
        <Header/>

        {/* o nas */}
        <ONas/>

        {/* galerie */}
        <Galerie/>

        {/* tipy */}
        <Tipy/>

        {/* cenik */}
        <Cenik/>

        {/* Rezervace */}
        <Rezervace/>
        
        {/* Kontakty */}
        <Kontakty/>

        {/* footer */}
        <Footer/>

      </main>

    </>
  );
}
