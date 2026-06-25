import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.3 }}
      className="flex w-full min-h-100 justify-center "
      id="about"
    >
      <div className="flex justify-center w-full mt-10 max-w-7xl lg:px-12">
        <div className="flex flex-col lg:flex-row gap-10 justify-center lg:justify-between p-10">
          <div className="flex flex-col">
            <h4 className="flex text-sm text-[#800021]">DESPRE MINE</h4>
            <h1 className=" text-[clamp(1.5rem,4vw,3.1rem)] leading-[0.9] text-[#800021] py-6">
              Cine este <br />{" "}
              <em className="text-[#881144]">Natalia Matasari?</em>
            </h1>
            <span className="flex flex-col gap-6 text-[clamp(1rem,1vw,0.1rem)] text-gray-800 py-8 lg:max-w-150">
              <p>
                Sunt{" "}
                <strong className="text-[#800021]">Natalia Matasari</strong>,
                content creator pe Instagram cu o pasiune autentică pentru
                crearea de conținut care conectează oameni și aduce rezultate
                reale.
              </p>

              <p>
                Am crescut o comunitate de peste{" "}
                <strong className="text-[#800021]">1.000 de urmăritori</strong>{" "}
                prin conținut consistent, autentic și strategic — fără trucuri,
                fără scurtături.
              </p>

              <p>
                Acum îți arăt și ție{" "}
                <strong className="text-[#800021]">
                  exact ce a funcționat
                </strong>{" "}
                pentru mine — pas cu pas, în cursuri practice pe care le poți
                aplica imediat.
              </p>
            </span>
          </div>
          <div className="flex flex-col gap-5 lg:mt-40 justify-center w-full lg:w-120 h-55 rounded-4xl p-4 bg-gradient-to-r from-[#5B3A6E] via-[#7A1B5D] to-[#A0003C]">
            <h2 className="flex text-2xl text-white">
              <em>
                „Nu ai nevoie de mii de urmăritori ca să începi să câștigi. Ai
                nevoie de sistemul potrivit."
              </em>
            </h2>

            <h4 className="flex text-[#AA8C9D]">
              - Natalia Matasari, Content Creator
            </h4>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
