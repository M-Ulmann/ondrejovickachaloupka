import Image from "next/image";
import hero from "@/public/hero.jpg";
import logo from "@/public/ondrejovicka_chaloupka.png";

export default function Header(){
  return(
    <header className="flex flex-col relative px-10 gap-20 items-center justify-center w-full min-h-dvh text-white xl:gap-50 lg:gap-35 md:gap-10 md:flex-row">

      <Image
        src={hero}
        fill
        alt="hero.jpg"
        className="object-cover object-center z-0 brightness-65"
      />

      <div className="relative min-h-65 min-w-65 xl:h-100 xl:w-100 lg:min-w-75 lg:min-h-75 md:min-w-65 md:min-h-65">
        <Image
          src={logo}
          fill
          alt="ondrejovicka_chaloupka.png"
          className="z-10"
        />
      </div>

      <div className="flex flex-col gap-5 max-w-150 z-10">
        <h1 className="font-bold text-4xl text-center capitalize xl:leading-23 xl:text-7xl lg:text-5xl lg:leading-18 md:leading-14 md:text-4xl md:text-start md:self-start md:max-w-20">
          Ondřejovická chaloupka
        </h1>

        <p className="text-center tracking-wider xl:text-2xl md:text-xl md:text-start">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quod veniam iure fugiat sint amet facere, molestias excepturi voluptate ad tempore voluptatibus illo nisi aliquam. Ipsam amet ex itaque cum quo.
        </p>
      </div>
    </header>
  );
}