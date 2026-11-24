import chaloupka from "@/public/ondrejovicka_chaloupka.png"
import hero from "@/public/hero.jpg"
import cabin from "@/public/cabin.jpg"
import forest1 from "@/public/galerie/forest1.jpg"
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import {BrushCleaning, ChevronLeft, ChevronRight, Laugh, Leaf, MapPin, Sofa, Stars } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* navigace */}
      <nav className="flex flex-row items-center justify-center gap-15 bg-yellow-800 text-white font-bold text-2xl h-30 fixed w-full z-50">
        <Link href={"/"}>
          <Image 
            src={chaloupka}
            width={120}
            height={120}
            alt="ondrejovicka_chaloupka.png"
          />
        </Link>

        {/* vycistit pak pomoci ts */}
        <div className="flex flex-row gap-10">
          <Link href="#o-nas">
            O nas
          </Link>

          <Link href="#galerie">
            Galerie
          </Link>

          <Link href="#tipy">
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

      <main className="flex flex-col gap-15">

        {/* logo a nazev stranky */}
        <section className="flex flex-row relative items-center justify-center gap-50 w-full min-h-dvh text-white">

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
        </section>

        {/* o nas */}
        <section id="o-nas" className="px-25 mb-20 text-xl">
          <h2 className="text-5xl font-bold text-center">
            O nas
          </h2>

          <div className="flex flex-row mt-20 gap-10">

            <div className="flex-1 flex flex-col bg-gray-300 p-10 rounded-br-3xl rounded-tl-3xl">
              <p className=" border-b-4 border-dashed border-b-yellow-800 pb-5">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Non qui, dicta minima odio excepturi aliquid atque? Nobis totam in error. Quaerat pariatur odit consequuntur consequatur dignissimos eos ullam porro accusantium. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consectetur, voluptate mollitia at eos qui quia autem ducimus non culpa quo. Soluta ipsum sit recusandae voluptate perspiciatis obcaecati id tempore earum!
              </p>
              
              <span className="text-2xl font-semibold py-5">
                Lorem ipsum dolor:
              </span>

              <ul className=" grid grid-cols-2 gap-5">
                <li className="flex gap-3">
                  <Sofa />
                  Vybaveni
                </li>

                <li className="flex gap-3">
                 <Stars />
                  Komfort
                </li>

                <li className="flex gap-3">
                  <MapPin />
                  Poloha
                </li>

                <li className="flex gap-3">
                  <Leaf />
                  Priroda
                </li>

                <li className="flex gap-3">
                  <BrushCleaning />
                  Cistota
                </li>

                <li className="flex gap-3">
                  <Laugh />
                  Zabava
                </li>
              </ul>
            </div>

            <div className="flex-1 p-5 relative">
              <Image 
                src={cabin}
                alt="cabin.jpg"
                fill
                className=" object-cover object-center border-yellow-800 border-8 rounded-bl-3xl rounded-tr-3xl"
              />
            </div>

          </div>
        </section>

        {/* galerie */}
        <section id="galerie" className="px-25">
          <h2 className="text-5xl font-bold text-center">
            Galerie
          </h2>

          <div className="flex flex-col gap-7 h-150 bg-yellow-800 my-10 rounded-bl-3xl rounded-tr-3xl p-10 shadow-lg shadow-gray-400">
            <div className="flex flex-row items-center justify-center">
              <button 
                className=" cursor-pointer text-white"
                type="button"
              >
                <ChevronLeft 
                  size={125}
                />
              </button>

              <div className=" relative h-120 w-7/12">
                <Image
                  src={forest1}
                  fill
                  alt="nature.jpg"
                />
              </div>

              <button 
                className=" cursor-pointer text-white"
                type="button"
              >
                <ChevronRight 
                  size={125}
                />
              </button>
            </div>

            <div className=" flex gap-3 self-center">

              <button 
                className=" w-5 h-5 bg-amber-50 cursor-pointer rounded-full "
                type="button"
              >
              </button>

              <button 
                className=" w-5 h-5 bg-amber-50 cursor-pointer rounded-full "
                type="button"
              >
              </button>

              <button 
                className=" w-5 h-5 bg-amber-50 cursor-pointer rounded-full "
                type="button"
              >
              </button>

              <button 
                className=" w-5 h-5 bg-amber-50 cursor-pointer rounded-full "
                type="button"
              >
              </button>

              <button 
                className=" w-5 h-5 bg-amber-50 cursor-pointer rounded-full "
                type="button"
              >
              </button>

            </div>
          </div>
        </section>

        {/* tipy */}
        <section id="tipy">

        </section>

      </main>

    </>
  );
}
