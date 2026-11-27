import Link from "next/link"
import Image from "next/image"
import logo from "@/public/ondrejovicka_chaloupka.png";
import clsx from "clsx";

export default function Navigace({isOpen} : {
  isOpen: boolean
}){
  return(
    <nav className={clsx(" w-6/12 h-full gap-20 py-3 text-2xl flex-col items-center sm:flex-row sm:items-center sm:justify-center sm:flex sm:py-0 sm:px-5 lg:gap-15 bg-yellow-800 sm:border-b-2 sm:border-gray-300 text-white font-bold sm:text-lg md:text-2xl sm:h-23 fixed sm:w-full z-20",
      isOpen ? "flex opacity-95" : "hidden"
    )}>
      <Link href={"/"} className="relative w-11/12 h-50 sm:w-33 sm:h-22">
        <Image 
          src={logo}
          fill
          className=" object-cover object-center"
          alt="ondrejovicka_chaloupka.png"
        />
      </Link>

      {/* vycistit pak pomoci ts */}
      <div className="flex flex-col gap-10 sm:flex-row sm:gap-5 lg:gap-10">
        <Link href="#o-nas" className="hover:text-yellow-500 whitespace-nowrap transition">
          O nás
        </Link>

        <Link href="#galerie" className="hover:text-yellow-500 transition">
          Galerie
        </Link>

        <Link href="#tipy" className="hover:text-yellow-500 transition">
          Tipy
        </Link>

        <Link href="#cenik" className="hover:text-yellow-500 transition">
          Ceník
        </Link>

        <Link href="#rezervace" className="hover:text-yellow-500 transition">
          Rezervace
        </Link>

        <Link href="#kontakty" className="hover:text-yellow-500 transition">
          Kontakty
        </Link>
      </div>

    </nav>
  );
}