import Link from "next/link"
import Image from "next/image"
import logo from "@/public/ondrejovicka_chaloupka.png";

export default function Navigace(){
  return(
    <nav className="flex flex-row items-center justify-center sm:px-5 sm:gap-5 lg:gap-15 bg-yellow-800 border-b-2 border-gray-300 text-white font-bold sm:text-lg md:text-2xl h-23 fixed w-full z-50">
      <Link href={"/"} className="relative w-33 h-22">
        <Image 
          src={logo}
          fill
          className=" object-cover object-center"
          alt="ondrejovicka_chaloupka.png"
        />
      </Link>

      {/* vycistit pak pomoci ts */}
      <div className="flex flex-row sm:gap-5 lg:gap-10">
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