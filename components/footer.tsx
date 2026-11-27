import logo from "@/public/ondrejovicka_chaloupka.png";
import facebook from "@/public/ikony/facebook.png";
import instagram from "@/public/ikony/instagram.png";
import tiktok from "@/public/ikony/tiktok.png";
import youtube from "@/public/ikony/youtube.png";
import Image from "next/image";
import Link from "next/link";

export default function Footer(){
  return(
    <footer className="flex flex-col p-5 pt-0 lg:p-15 lg:pt-0 lg:flex-row">
      <div className="relative self-center w-80 h-80 sm:w-100 sm:h-100 mt-5 order-2 lg:flex-7 xl:flex-4 lg:order-1 lg:mt-0">
        <Image
          src={logo}
          fill
          alt="ondrejovicka_chaloupka.png"
        />
      </div>

      <div className="flex flex-wrap flex-10 gap-10 justify-between order-1 bg-gray-300 p-5 border-4 border-yellow-800 rounded-tr-3xl rounded-bl-3xl shadow-lg shadow-gray-400 lg:order-2 sm:p-15">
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
  );
}