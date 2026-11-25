import { BrushCleaning, Laugh, Leaf, MapPin, Sofa, Stars } from "lucide-react";
import Image from "next/image";
import cabin from "@/public/cabin.jpg";

export default function ONas(){
  return(
    <section id="o-nas" className="px-5 mb-20 text-xl md:px-25">
      <h2 className="text-5xl font-bold text-center lg:">
        O nás
      </h2>

      <div className="flex flex-col mt-20 gap-10 xl:flex-row ">

        <div className="flex-1 flex flex-col bg-gray-300 p-10 rounded-br-3xl rounded-tl-3xl">
          <p className=" border-b-4 border-dashed border-b-yellow-800 pb-5">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Non qui, dicta minima odio excepturi aliquid atque? Nobis totam in error. Quaerat pariatur odit consequuntur consequatur dignissimos eos ullam porro accusantium. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consectetur, voluptate mollitia at eos qui quia autem ducimus non culpa quo. Soluta ipsum sit recusandae voluptate perspiciatis obcaecati id tempore earum!
          </p>
          
          <span className="text-2xl font-semibold py-5">
            Lorem ipsum dolor:
          </span>

          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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

        <div className="h-80 p-5 relative xl:flex-1 xl:h-auto lg:h-125 md:h-100">
          <Image 
            src={cabin}
            alt="cabin.jpg"
            fill
            className=" object-cover object-center border-yellow-800 border-8 rounded-bl-3xl rounded-tr-3xl"
          />
        </div>

      </div>
    </section>
  );
}