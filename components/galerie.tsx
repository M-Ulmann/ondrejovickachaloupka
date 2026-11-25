import forest1 from "@/public/galerie/forest1.jpg";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

export default function Galerie(){
  return(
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
  );
}