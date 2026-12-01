import forest1 from "@/public/galerie/forest1.jpg";
import forest2 from "@/public/galerie/forest2.jpg";
import forest3 from "@/public/galerie/forest3.jpg";
import forest4 from "@/public/galerie/forest4.jpg";
import forest5 from "@/public/galerie/forest5.jpg";
import forest6 from "@/public/galerie/forest6.jpg";
import clsx from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Galerie(){

  const [galery, setGalery] = useState<number>(0);

  const galeryList = [forest1, forest2, forest3, forest4, forest5, forest6];

  return(
    <section id="galerie" className="px-5 md:px-25">
      <h2 className="text-5xl font-bold text-center">
        Galerie
      </h2>

      <div className="flex flex-col gap-4 bg-yellow-800 my-10 rounded-bl-3xl rounded-tr-3xl py-7 shadow-lg shadow-gray-400">
        <div className="flex flex-row items-center justify-center">
          <button 
            className=" cursor-pointer hidden text-white hover:text-yellow-500 active:text-orange-500 transition lg:inline"
            type="button"
            onClick={() => {
              if(galery > 0){
                setGalery(galery - 1);
              }
            }}  
          >
            <ChevronLeft 
              size={125}
            />
          </button>

          <div className=" relative h-60 w-11/12 xl:w-7/12 sm:h-120">
            <Image
              src={galeryList[galery]}
              fill
              alt="nature.jpg"
            />
          </div>

          <button 
            className=" cursor-pointer hidden text-white hover:text-yellow-500 active:text-orange-500 transition lg:inline"
            type="button"
            onClick={() => {
              if(galery < galeryList.length - 1){
                setGalery(galery + 1);
              }
            }}  
          >
            <ChevronRight 
              size={125}
            />
          </button>
        </div>

        <div className="flex gap-2 items-center justify-center">

          <button 
            className=" cursor-pointer inline text-white hover:text-yellow-500 active:text-orange-500 transition lg:hidden"
            type="button"
            onClick={() => {
              if(galery > 0){
                setGalery(galery - 1);
              }
            }}  
          >
            <ChevronLeft 
              size={50}
            />
          </button>

          <div className="flex flex-wrap justify-center gap-3">
            {
              galeryList.map((_, index) => {
                return(
                  <button 
                    className={clsx(" w-5 h-5 cursor-pointer rounded-full ",
                      galery === index ? "bg-yellow-500" : "bg-amber-50"
                    )}
                    type="button"
                    key={index}
                    onClick={() => {
                      setGalery(index);
                    }}  
                  >
                  </button>
                );
              })
            }
          </div>

          <button 
            className=" cursor-pointer inline text-white hover:text-yellow-500 active:text-orange-500 transition lg:hidden"
            type="button"
            onClick={() => {
              if(galery < galeryList.length - 1){
                setGalery(galery + 1);
              }
            }}  
          >
            <ChevronRight 
              size={50}
            />
          </button>

        </div>
      </div>
    </section>
  );
}