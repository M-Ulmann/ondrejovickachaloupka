import forest1 from "@/public/galerie/forest3.jpg";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

export default function Galerie(){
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
          >
            <ChevronLeft 
              size={125}
            />
          </button>

          <div className=" relative h-60 w-11/12 xl:w-7/12 sm:h-120">
            <Image
              src={forest1}
              fill
              alt="nature.jpg"
            />
          </div>

          <button 
            className=" cursor-pointer hidden text-white hover:text-yellow-500 active:text-orange-500 transition lg:inline"
            type="button"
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
          >
            <ChevronLeft 
              size={50}
            />
          </button>

          <div className="flex flex-wrap justify-center gap-3">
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

          <button 
            className=" cursor-pointer inline text-white hover:text-yellow-500 active:text-orange-500 transition lg:hidden"
            type="button"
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