import mechJez from "@/public/tipy/mechova_jezirka.jpg";
import muna from "@/public/tipy/muna.jpg";
import koberstejn from "@/public/tipy/koberstejn.jpg";
import kostel from "@/public/tipy/kostel.jpg";
import rozhledna from "@/public/tipy/rozhledna.webp";
import zlateHory from "@/public/tipy/zlate_hory.jpg";
import Image from "next/image";

export default function Tipy(){
  return(
    <section id="tipy" className="px-10 md:px-20 lg:px-35">
      <h2 className="text-5xl text-center font-bold mb-15">
        Naše Tipy
      </h2>

      <div className="mb-20">
        <h3 className="text-3xl font-bold mb-10">
          Výlety
        </h3>

        <div className="grid grid-cols-1 gap-5 mb-5 xl:grid-cols-3 md:grid-cols-2">

          <div className="flex flex-col gap-5 bg-gray-300 p-7 hover:-translate-y-2 transition rounded-tr-3xl rounded-bl-3xl shadow-[inset_0_2px_7px_rgba(0,0,0,0.35)]">

            <div className="relative h-65 max-[500px]:h-50 2xl:h-65 xl:h-50">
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

            <div className="relative h-65 max-[500px]:h-50 2xl:h-65 xl:h-50">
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

            <div className="relative h-65 max-[500px]:h-50 2xl:h-65 xl:h-50">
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

        <div className="grid grid-cols-1 gap-5 mb-5 xl:grid-cols-3 md:grid-cols-2">

          <div className="flex flex-col gap-5 bg-yellow-800 text-white p-7 hover:-translate-y-2 transition rounded-tl-3xl rounded-br-3xl shadow-[inset_0_2px_7px_rgba(0,0,0,0.35)]">

            <div className="relative h-65 max-[500px]:h-50 2xl:h-65 xl:h-50">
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

            <div className="relative h-65 max-[500px]:h-50 2xl:h-65 xl:h-50">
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

            <div className="relative h-65 max-[500px]:h-50 2xl:h-65 xl:h-50">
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
  );
}