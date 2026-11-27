"use client"

import Navigace from "@/components/navigace";
import Header from "@/components/header";
import ONas from "@/components/o-nas";
import Galerie from "@/components/galerie";
import Tipy from "@/components/tipy";
import Cenik from "@/components/cenik";
import Rezervace from "@/components/rezervace";
import Kontakty from "@/components/kontakty";
import Footer from "@/components/footer";
import { Menu } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

export default function Home() {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* navigace */}
      <Navigace
        isOpen={isOpen}
      />

      {/* tlacitko pro otevreni navigace */}
      <button className={clsx("cursor-pointer fixed inline p-1.5 bg-white z-30 sm:hidden right-5 top-5 rounded-2xl outline-3 outline-black",
        isOpen ? "rotate-90" : "rotate-0"
      )}
        type="button"
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        <Menu size={50} />
      </button>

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
