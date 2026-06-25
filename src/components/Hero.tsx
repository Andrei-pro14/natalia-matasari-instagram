import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.2 }}
      className="flex w-full overflow-hidden min-h-screen justify-center"
      id="hero"
    >
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-300 rounded-full blur-3xl opacity-40"></div>

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-300 rounded-full blur-3xl opacity-40"></div>

      <div className="relative flex flex-col justify-center z-10 mt-20 w-full max-w-7xl lg:px-12">
        <div className="flex flex-row gap-20 justify-center lg:justify-between p-10">
          <div className="flex flex-col">
            <div className="flex max-w-full w-60 h-7 justify-center gap-2 items-center bg-[#E6CAD7] border border-[#D2A3B9] mb-8 rounded-2xl">
              <div className="w-2 h-2 rounded-full bg-[#FF69B4]" />
              <span className="flex text-sm font-semibold text-[#80004A]">
                Content Creator - Instagram
              </span>
            </div>
            <h1 className="text-[clamp(2.5rem,6vw,4.4rem)] leading-[0.9] text-[#800021] max-w-[700px]">
              Creează conținut care <br />
              <em> aduce rezultate</em>
            </h1>
            <p className="flex text-lg text-gray-500 py-10 max-w-120">
              Învață să construiești o prezență autentică pe Instagram — de la
              zero până la primii urmăritori fideli și primii bani.
            </p>

            <div className="flex flex-col lg:flex-row md:flex-row gap-5">
              <button
              onClick={() => window.location.href = "#courses"}
               className="flex px-8 py-3 text-white bg-[#800021]  w-55 h-13 justify-center items-center rounded-full hover:cursor-pointer hover:scale-98 transition-all hover:shadow-lg">
                Descoperă cursurile
              </button>
              <button
              onClick={() => window.location.href = "#about"}
               className="flex border border-t-0 border-l-0 border-r-0 border-[#881144] justify-center items-center w-40 h-13 text-[#881144] hover:cursor-pointer hover:scale-98 transition-all">
                Despre Natalia
              </button>
            </div>
            <div className="flex w-full h-[1px] bg-gray-300 mt-13" />

            <div className="flex max-w-180 h-30 justify-between gap-2 items-center">
              <span className="flex flex-col">
                <h1 className="text-[#800021] text-4xl">1K+</h1>
                <p className="text-gray-500 py-2 text-sm">
                  urmăritori Instagram
                </p>
              </span>
              <span className="flex flex-col">
                <h1 className="text-[#800021] text-4xl">1+</h1>
                <p className="text-gray-500 py-2 text-sm">
                  cursuri disponibile
                </p>
              </span>
              <span className="flex flex-col">
                <h1 className="text-[#800021] text-4xl">100%</h1>
                <p className="text-gray-500 py-2 text-sm">conținut practic</p>
              </span>
            </div>
          </div>

          <div className="hidden lg:flex justify-center">
            <div
              className="flex w-full max-w-md max-h-150
                            aspect-[3/4] bg-gradient-to-br from-pink-100 to-purple-100 shadow-xl rounded-2xl transition-all hover:-translate-y-1/95"
            ></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;
