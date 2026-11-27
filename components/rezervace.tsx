import {Wrench } from "lucide-react";

export default function Rezervace(){
  return(
    <section id="rezervace" className="flex flex-col items-center px-5 lg:px-25">
      <h2 className="text-5xl font-bold mb-15">
        Rezervace
      </h2>

      <div className="flex flex-col relative items-center gap-7 justify-center w-full h-150 bg-gray-300 text-gray-500 text-center rounded-tl-3xl rounded-br-3xl">
        <Wrench className="absolute text-white w-50 h-50 sm:w-75 sm:h-75"
        />
        <h3 className="text-3xl z-10">
          Online rezervace zatím nejsou v provozu
        </h3>
        <span className="text-2xl z-10">
          Pro rezervaci kontaktujte nás na číslo:
        </span>
        <span className="text-2xl font-bold text-black z-10">
          +420 123 456 789
        </span>
      </div>
    </section>
  );
}