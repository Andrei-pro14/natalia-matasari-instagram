import { motion } from "framer-motion";
import { useState } from "react";

function Questions() {
    const [isOpen, setIsOpen] = useState<number | null>(null);

    const questions = [
        {
            question: "Cât durează accesul la curs?",
            answer: "Accesul este permanent — îl cumperi o dată și îl ai pe viață, inclusiv toate actualizările viitoare ale cursului."
        },
        {
            question: "Am nevoie de experiență anterioară?",
            answer: "Nu, cursurile sunt construite pentru toate nivelurile — de la zero. Dacă știi să folosești Instagram ca utilizator normal, e suficient."
        },
        {
            question: "Cum primesc accesul după cumpărare?",
            answer: "Imediat după plată vei primi un email cu linkul de acces la curs. Procesul durează mai puțin de 2 minute."
        },
        {
            question: "Există garanție de rambursare?",
            answer: "Da — dacă în primele 7 zile consideri că cursul nu este pentru tine, îți returnăm banii integral, fără întrebări."
        }
    ]

    return (

        <div className="flex w-full min-h-170 justify-center bg-[#F2E0EA]">
            <div className="flex flex-col w-full max-w-7xl lg:px-12 p-10">
                <motion.div
                    initial={{ opacity: 0, y: 80 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex flex-col gap-5">
                    <span className="text-sm mt-12 py-5 font-bold text-[#800021] uppercase">
                        Întrebări frecvente
                    </span>
                    <h1 className="text-[clamp(1.5rem,4vw,3.1rem)] leading-[0.9] text-[#800021]">
                        Ai <em>întrebări?</em>
                    </h1>
                    <div className="flex flex-col justify-center gap-4 mt-8">
                        {questions.map((item, index) => {
                            return (
                                <div
                                    onClick={() => setIsOpen(isOpen === index ? null : index)}
                                    className="flex w-full max-w-2xl flex-col gap-2 p-4 hover:cursor-pointer transition-all duration-300 border border-t-0 border-l-0 border-r-0 border-[#DFCDD5]" key={index}>
                                    <div className="flex w-full justify-between items-center">
                                        <span className="flex text-md font-bold text-[#800021]">
                                            {item.question}
                                        </span>

                                        <span className={`text-[#800021] text-lg font-bold px-5 transition-transform duration-300 ${isOpen === index ? 'rotate-45' : 'rotate-0'}`}>
                                            +
                                        </span>
                                    </div>
                                    {isOpen === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <span className="text-gray-600 text-sm font-bold">
                                                {item.answer}
                                            </span>
                                        </motion.div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </motion.div>
            </div>
        </div>

    )
}

export default Questions;