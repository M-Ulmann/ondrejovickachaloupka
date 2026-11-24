import chaloupka from "@/public/ondrejovicka_chaloupka.png"
import hero from "@/public/hero.jpg"
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

export default function Home() {
  return (
    <>
      <nav className="flex flex-row items-center justify-center gap-15 bg-yellow-800 text-white font-bold text-2xl h-30 fixed w-full z-50">

        <Image 
          src={chaloupka}
          width={120}
          height={120}
          alt="ondrejovicka_chaloupka.png"
        />

        {/* vycistit pak pomoci ts */}
        <div className="flex flex-row gap-10">
          <Link href="">
            O nas
          </Link>

          <Link href="">
            Galerie
          </Link>

          <Link href="">
            Tipy
          </Link>

          <Link href="">
            Cenik
          </Link>

          <Link href="">
            Rezervace
          </Link>

          <Link href="">
            Kontakt
          </Link>
        </div>

      </nav>

      <main>

        <div className="flex flex-row relative items-center justify-center gap-50 w-full min-h-dvh text-white">

          <Image
            src={hero}
            fill
            alt="hero.jpg"
            className="object-cover object-center -z-10 brightness-50"
          />

          <Image
            src={chaloupka}
            width={400}
            height={400}
            alt="ondrejovicka_chaloupka.png"
          />

          <div className="flex flex-col gap-5 max-w-150">
            <h1 className="max-w-20 text-7xl font-bold leading-23">
              Ondrejovicka Chaloupka
            </h1>

            <p className="text-2xl tracking-wider">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quod veniam iure fugiat sint amet facere, molestias excepturi voluptate ad tempore voluptatibus illo nisi aliquam. Ipsam amet ex itaque cum quo.
            </p>
          </div>
        </div>

      </main>

    </>
  );
}
