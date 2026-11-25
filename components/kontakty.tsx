import Link from "next/link";
import Image from "next/image";
import location from "@/public/location.jpg";

export default function Kontakty(){
  return(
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
  );
}