import { motion } from "framer-motion";

function CTASection() {
    return (
        <div className="flex w-full min-h-130 justify-center items-center bg-[linear-gradient(90deg,_#553D72_0%,_#63376B_25%,_#7A0E4F_60%,_#9D1E66_80%,_#D4579A_100%)]">
            <div className="flex flex-col w-full max-w-7xl lg:px-12 p-10">

                <motion.div
                    initial={{ opacity: 0, y: 80 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex flex-col gap-5 justify-center items-center"
                >
                    <h1 className="text-[clamp(1.5rem,4vw,3.1rem)] leading-[0.9] text-white text-center">
                        Vrei să înveți cum să creezi conținut care <em>aduce rezultate?</em>
                    </h1>

                    <p className="flex text-lg text-gray-200 py-10 max-w-120 text-center">
                        Alătură-te comunității și începe să creezi conținut care contează.
                    </p>

                    <button
                    onClick={() => window.location.href = "#courses"}
                     className="flex px-8 py-3 text-[#800021] bg-white w-55 h-13 justify-center items-center rounded-full hover:shadow-lg hover:cursor-pointer hover:scale-98 transition-all">
                        Descoperă cursurile
                    </button>
                </motion.div>
            </div>
        </div>
    );
}

export default CTASection;