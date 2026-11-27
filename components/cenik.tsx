export default function Cenik(){
  return (
    <section id="cenik" className="flex flex-col items-center">
      <h2 className="text-5xl text-center font-bold mb-15">
        Ceník
      </h2>
      
      <div className="flex flex-col items-center w-11/12 shadow-lg shadow-gray-400 rounded-bl-3xl lg:w-9/12">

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
            <span className="flex-3 flex-nowrap">
              1 noc
            </span>

            <span className="flex-5">
              Dospělý
            </span>

            <span className="flex-1 whitespace-nowrap">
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

            <span className="flex-1 whitespace-nowrap">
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

            <span className="flex-1 whitespace-nowrap">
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
  );
}