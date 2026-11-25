import logo from "@/public/ondrejovicka_chaloupka.png";
import hero from "@/public/hero.jpg";
import cabin from "@/public/cabin.jpg";
import forest1 from "@/public/galerie/forest1.jpg";
import mechJez from "@/public/tipy/mechova_jezirka.jpg";
import muna from "@/public/tipy/muna.jpg";
import koberstejn from "@/public/tipy/koberstejn.jpg";
import kostel from "@/public/tipy/kostel.jpg";
import rozhledna from "@/public/tipy/rozhledna.webp";
import zlateHory from "@/public/tipy/zlate_hory.jpg";
import location from "@/public/location.jpg";
import facebook from "@/public/ikony/facebook.png";
import instagram from "@/public/ikony/instagram.png";
import tiktok from "@/public/ikony/tiktok.png";
import youtube from "@/public/ikony/youtube.png";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import {BrushCleaning, ChevronLeft, ChevronRight, Laugh, Leaf, MapPin, Sofa, Stars, Wrench } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* navigace */}
      <nav className="flex flex-row items-center justify-center gap-15 bg-yellow-800 border-b-2 border-gray-300 text-white font-bold text-2xl h-23 fixed w-full z-50">
        <Link href={"/"} className="relative w-33 h-22">
          <Image 
            src={logo}
            fill
            className=" object-cover object-center"
            alt="ondrejovicka_chaloupka.png"
          />
        </Link>

        {/* vycistit pak pomoci ts */}
        <div className="flex flex-row gap-10">
          <Link href="#o-nas" className="hover:text-yellow-500 transition">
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

      <main className="flex flex-col gap-15">

        {/* logo a nazev stranky */}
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

        {/* o nas */}
        <section id="o-nas" className="px-25 mb-20 text-xl">
          <h2 className="text-5xl font-bold text-center">
            O nás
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
                  Vybavení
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
                  Příroda
                </li>

                <li className="flex gap-3">
                  <BrushCleaning />
                  Čistota
                </li>

                <li className="flex gap-3">
                  <Laugh />
                  Zábava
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
                className=" cursor-pointer text-white hover:text-yellow-500 active:text-orange-500 transition"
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
                className=" cursor-pointer text-white hover:text-yellow-500 active:text-orange-500 transition"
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
        <section id="tipy" className="px-35">
          <h2 className="text-5xl text-center font-bold mb-15">
            Naše Tipy
          </h2>

          <div className="mb-20">
            <h3 className="text-3xl font-bold mb-10">
              Výlety
            </h3>

            <div className="grid grid-cols-3 gap-5 mb-5">

              <div className="flex flex-col gap-5 bg-gray-300 p-7 hover:-translate-y-2 transition rounded-tr-3xl rounded-bl-3xl shadow-[inset_0_2px_7px_rgba(0,0,0,0.35)]">

                <div className="relative h-65">
                  <Image
                    src={mechJez}
                    fill
                    alt="mechova_jezirka.jpg"
                    className="rounded-tr-2xl rounded-bl-2xl"
                  />
                </div>

                <h4 className="text-xl font-bold">
                  Mechová jezírka na Rejvízu
                </h4>

                <p>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto ipsam rem quo quas aperiam, placeat, quasi temporibus expedita fuga et ducimus dolore error. Quo, veniam atque odio eligendi corrupti hic.
                  Alias odio commodi delectus totam dolorem harum tenetur autem unde rerum! Inventore pariatur asperiores quis eum consequuntur, ratione perspiciatis molestiae unde reiciendis ipsa architecto? Nesciunt nulla deleniti porro repellendus dolores?
                </p>

                <div className="flex justify-between text-xl mt-auto">
                  Vzdálenost: <span className="font-bold tracking-wider">5.6 km</span>
                </div>

              </div>

              <div className="flex flex-col gap-5 bg-gray-300 p-7 hover:-translate-y-2 transition rounded-tr-3xl rounded-bl-3xl shadow-[inset_0_2px_7px_rgba(0,0,0,0.35)]">

                <div className="relative h-65">
                  <Image
                    src={muna}
                    fill
                    alt="mechova_jezirka.jpg"
                    className="rounded-tr-2xl rounded-bl-2xl"
                  />
                </div>

                <h4 className="text-xl font-bold">
                  MUNA bývalý vojenský areál
                </h4>

                <p>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Assumenda incidunt ex, ratione aut nihil ut molestias veritatis numquam quia itaque obcaecati iure magni blanditiis dignissimos quas fuga. Sed, odio aperiam!
                  Officia alias possimus doloremque laboriosam. Labore ducimus tempora maxime ea cumque, inventore omnis perspiciatis quis, dolores impedit minima asperiores veritatis praesentium obcaecati voluptas corrupti accusantium! Ducimus similique amet quos natus!
                </p>

                <div className="flex justify-between text-xl mt-auto">
                  Vzdálenost: <span className="font-bold tracking-wider">683 m</span>
                </div>

              </div>

              <div className="flex flex-col gap-5 bg-gray-300 p-7 hover:-translate-y-2 transition rounded-tr-3xl rounded-bl-3xl shadow-[inset_0_2px_7px_rgba(0,0,0,0.35)]">

                <div className="relative h-65">
                  <Image
                    src={koberstejn}
                    fill
                    alt="mechova_jezirka.jpg"
                    className="rounded-tr-2xl rounded-bl-2xl"
                  />
                </div>

                <h4 className="text-xl font-bold">
                  Zřícenina hradu Koberštejn
                </h4>

                <p>
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim veritatis quos tenetur quas beatae maiores sed harum expedita itaque aperiam perferendis nobis, id laboriosam architecto labore ad aspernatur illo modi.
                  Excepturi, hic. Similique eum provident nemo, voluptate itaque quas tempore voluptates nihil. Laboriosam ex praesentium nemo quo dicta doloribus expedita officia sit sint aliquam totam inventore illum, a quam vel!
                </p>

                <div className="flex justify-between text-xl mt-auto">
                  Vzdálenost: <span className="font-bold tracking-wider">3.3 km</span>
                </div>

              </div>

            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-10">
              Restaurace
            </h3>

            <div className="grid grid-cols-3 gap-5 mb-5">

              <div className="flex flex-col gap-5 bg-yellow-800 text-white p-7 hover:-translate-y-2 transition rounded-tl-3xl rounded-br-3xl shadow-[inset_0_2px_7px_rgba(0,0,0,0.35)]">

                <div className="relative h-65">
                  <Image
                    src={rozhledna}
                    fill
                    alt="mechova_jezirka.jpg"
                    className="rounded-tl-2xl rounded-br-2xl"
                  />
                </div>

                <h4 className="text-xl font-bold">
                  Rozhledna na Biskupské kupě
                </h4>

                <p>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto ipsam rem quo quas aperiam, placeat, quasi temporibus expedita fuga et ducimus dolore error. Quo, veniam atque odio eligendi corrupti hic.
                  Alias odio commodi delectus totam dolorem harum tenetur autem unde rerum! Inventore pariatur asperiores quis eum consequuntur, ratione perspiciatis molestiae unde reiciendis ipsa architecto? Nesciunt nulla deleniti porro repellendus dolores?
                </p>

                <div className="flex justify-between text-xl mt-auto">
                  Vzdálenost: <span className="font-bold tracking-wider">5.6 km</span>
                </div>

              </div>

              <div className="flex flex-col gap-5 bg-yellow-800 text-white p-7 hover:-translate-y-2 transition rounded-tl-3xl rounded-br-3xl shadow-[inset_0_2px_7px_rgba(0,0,0,0.35)]">

                <div className="relative h-65">
                  <Image
                    src={zlateHory}
                    fill
                    alt="mechova_jezirka.jpg"
                    className="rounded-tl-2xl rounded-br-2xl"
                  />
                </div>

                <h4 className="text-xl font-bold">
                  Zlaté hory
                </h4>

                <p>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Necessitatibus alias facere quidem dolor architecto ab accusantium odit esse aliquid, ullam totam nulla hic quae, a ex commodi voluptatem, expedita laudantium.
                  Explicabo, fugiat quisquam quaerat, fuga enim tempora nesciunt dignissimos quo necessitatibus at obcaecati, ducimus autem veniam officia laudantium aliquid ipsum error modi omnis excepturi tenetur blanditiis! Earum beatae corrupti quisquam.
                </p>

                <div className="flex justify-between text-xl mt-auto">
                  Vzdálenost: <span className="font-bold tracking-wider">5.6 km</span>
                </div>

              </div>

              <div className="flex flex-col gap-5 bg-yellow-800 text-white p-7 hover:-translate-y-2 transition rounded-tl-3xl rounded-br-3xl shadow-[inset_0_2px_7px_rgba(0,0,0,0.35)]">

                <div className="relative h-65">
                  <Image
                    src={kostel}
                    fill
                    alt="mechova_jezirka.jpg"
                    className="rounded-tl-2xl rounded-br-2xl"
                  />
                </div>

                <h4 className="text-xl font-bold">
                  Farni kostel sv Jerzego (polsko podlesie)
                </h4>

                <p>
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eveniet, autem. Repellendus aliquam vero harum consequatur? Assumenda accusamus ratione a? Esse debitis unde dolore sit error assumenda molestiae, ducimus fuga? Tempore?
                  Hic delectus quod harum dignissimos saepe consequuntur vel ratione repudiandae nostrum esse. Omnis libero ea distinctio. Odio, autem nisi. Voluptate, quisquam. Animi sit saepe provident, culpa expedita error dolorem nemo!
                </p>

                <div className="flex justify-between text-xl mt-auto">
                  Vzdálenost: <span className="font-bold tracking-wider">3.3 km</span>
                </div>

              </div>

            </div>
          </div>


        </section>

        {/* cenik */}
        <section id="cenik" className="flex flex-col items-center">
          <h2 className="text-5xl text-center font-bold mb-15">
            Ceník
          </h2>
          
          <div className="flex flex-col items-center w-9/12 shadow-lg shadow-gray-400 rounded-bl-3xl">

            <div className="flex items-center bg-yellow-800 text-3xl w-full text-white p-5 rounded-tr-3xl font-bold">
              <span className="flex-3">
                Noci
              </span>

              <span className="flex-5">
                Osoba
              </span>

              <span className="flex-1">
                Cena
              </span>
            </div>

            <div className="flex flex-col gap-10 bg-gray-300 w-full p-5 text-xl rounded-bl-3xl">
              <div className="flex items-center border-b-2 border-b-yellow-800 border-dotted pb-2">
                <span className="flex-3">
                  1 noc
                </span>

                <span className="flex-5">
                  Dospělý
                </span>

                <span className="flex-1">
                  1 000 Kč
                </span>

              </div>

              <div className="flex items-center border-b-2 border-b-yellow-800 border-dotted pb-2">
                <span className="flex-3">
                  2 noci
                </span>

                <span className="flex-5">
                  Dospělý
                </span>

                <span className="flex-1">
                 1 950 Kč
                </span>
              </div>

              <div className="flex items-center border-b-2 border-b-yellow-800 border-dotted pb-2">
                <span className="flex-3">
                  3 noci
                </span>

                <span className="flex-5">
                  Dospělý
                </span>

                <span className="flex-1">
                  2 850 Kč
                </span>
              </div>

              <div className="flex items-center border-b-2 border-b-yellow-800 border-dotted pb-2">
                <span className="flex-3">
                  1 noc
                </span>

                <span className="flex-5">
                  Dítě
                </span>

                <span className="flex-1">
                  Zdarma
                </span>
              </div>
            </div>

          </div>
        </section>

        {/* Rezervace */}
        <section id="rezervace" className="flex flex-col items-center px-25">
          <h2 className="text-5xl font-bold mb-15">
            Rezervace
          </h2>

          <div className="flex flex-col relative items-center justify-center w-full h-150 bg-gray-300 text-gray-500 rounded-tl-3xl rounded-br-3xl">
            <Wrench className="absolute text-white"
              size={200}
            />
            <h3 className="text-3xl z-10">
              Online rezervace zatím nejsou v provozu
            </h3>
            <span className="text-2xl z-10">
              Pro rezervaci kontaktujte nás na číslo: <span className="font-bold text-black">+420 123 456 789</span>
            </span>
          </div>
        </section>
        
        {/* Kontakty */}
        <section id="kontakty" className="flex flex-row gap-10 bg-yellow-800 text-white mt-15 p-10">
          <div className="flex-1 relative">
            <Image
              src={location}
              fill
              alt="location.jpg"
            />
          </div>

          <div className="flex flex-col flex-1 gap-7">
            <h2 className="text-5xl self-center font-bold tracking-widest">
              Kontakt
            </h2>

            <h3 className="text-3xl font-bold">
              Kde najdete chaloupku?
            </h3>

            <p className="max-w-7/12 text-xl">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe doloremque nulla soluta sapiente ut libero corporis dolores nesciunt! Accusamus culpa obcaecati iusto dolor ab
            </p>

            <p className="max-w-7/12 text-xl">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Labore, sapiente facilis dolores eum tempore soluta perferendis provident asperiores praesentium quasi quibusdam id ea ullam quaerat 
            </p>

            <ul className="flex flex-col gap-4 font-bold text-xl list-disc list-inside">
              <li>lorem ipsum dsakdm erire</li>
              <li>Ondřejovice 17</li>
              <li>+420 123 456 789</li>
              <li>example.mail@gmail.com</li>
            </ul>
            
            <Link href="#rezervace" className="bg-white text-yellow-800 text-2xl font-bold self-start px-7 py-2 rounded-full hover:bg-yellow-800 hover:text-white hover:outline-4 hover:outline-white transition">
              Rezervovat
            </Link>
          </div>
        </section>

        {/* footer */}
        <footer className="flex p-15 pt-0">
          <div className="flex-5 relative">
            <Image
              src={logo}
              fill
              alt="ondrejovicka_chaloupka.png"
            />
          </div>

          <div className="flex flex-10 gap-5 justify-between bg-gray-300 p-15 border-4 border-yellow-800 rounded-tr-3xl rounded-bl-3xl shadow-lg shadow-gray-400">
            <div className="flex flex-col gap-5 flex-2">
              <h3 className="text-3xl font-bold">
                Menu
              </h3>

              <div className="flex flex-col gap-3 text-xl">
                <Link href="/" className="self-start hover:text-yellow-800">Home</Link>
                <Link href="#o-nas" className="self-start hover:text-yellow-800">O nas</Link>
                <Link href="#galerie" className="self-start hover:text-yellow-800">Galerie</Link>
                <Link href="#tipy" className="self-start hover:text-yellow-800">Tipy</Link>
                <Link href="#cenik" className="self-start hover:text-yellow-800">Cenik</Link>
                <Link href="#rezervace" className="self-start hover:text-yellow-800">Rezervace</Link>
                <Link href="#kontakty" className="self-start hover:text-yellow-800">Kontakty</Link>
              </div>
            </div>

            <div className="flex flex-col gap-5 flex-2 ">
              <h3 className="text-3xl font-bold">
                Kontakt
              </h3>

              <ul className="flex flex-col gap-3 text-xl">
                <li>+420 123 456 789</li>
                <li>+1 486 123 782</li>
                <li>example.mail@gmail.com</li>
              </ul>
            </div>

            <div className="flex flex-col gap-5 flex-1 text-xl">
              <span>
                Sledujte nas na socialnich sitich!
              </span>

              <div className="flex flex-col flex-wrap gap-y-5">
                <div className="flex flex-row gap-5">
                  <a href="https://www.youtube.com/" target="_blank" aria-label="YouTube">
                    <Image
                      src={youtube}
                      width={50}
                      height={50}
                      alt="youtube.png"
                      className="hover:opacity-50"
                    />
                  </a>

                  <a href="https://www.facebook.com/" target="_blank" aria-label="Facebook">
                    <Image
                      src={facebook}
                      width={50}
                      height={50}
                      alt="facebook.png"
                      className="hover:opacity-50 transition"
                    />
                  </a>
                </div>

                <div className="flex flex-row gap-5">
                  <a href="https://www.instagram.com/" target="_blank" aria-label="Instagram">
                    <Image
                      src={instagram}
                      width={50}
                      height={50}
                      alt="instagram.png"
                      className="hover:opacity-50 transition"
                    />
                  </a>
                  <a href="https://www.tiktok.com/" target="_blank" aria-label="TikTok">
                    <Image
                      src={tiktok}
                      width={50}
                      height={50}
                      alt="tiktok.png"
                      className="hover:opacity-50 transition"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </main>

    </>
  );
}
