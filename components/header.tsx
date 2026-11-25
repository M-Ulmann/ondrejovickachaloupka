import Image from "next/image";
import hero from "@/public/hero.jpg";
import logo from "@/public/ondrejovicka_chaloupka.png";

export default function Header(){
  return(
    <header className="flex flex-row relative items-center justify-center gap-50 w-full min-h-dvh text-white">

      <Image
        src={hero}
        fill
        alt="hero.jpg"
        className="object-cover object-center z-0 brightness-50"
      />

      <Image
        src={logo}
        width={400}
        height={400}
        alt="ondrejovicka_chaloupka.png"
        className="z-10"
      />

      <div className="flex flex-col gap-5 max-w-150 z-10">
        <h1 className="max-w-20 text-7xl font-bold leading-23 capitalize">
          Ondřejovická chaloupka
        </h1>

        <p className="text-2xl tracking-wider">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quod veniam iure fugiat sint amet facere, molestias excepturi voluptate ad tempore voluptatibus illo nisi aliquam. Ipsam amet ex itaque cum quo.
        </p>
      </div>
    </header>
  );
}