import { motion } from "framer-motion";

const Courses = () => {
    return (
        <div id="courses" className="flex w-full min-h-screen bg-[radial-gradient(circle_at_top_center,rgba(255,0,128,0.15),transparent_35%),linear-gradient(to_bottom,#5b3a6d_0%,#4a275d_45%,#2b1035_100%)] justify-center mt-10 border">
            <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true, amount: 0.2 }}
                className="flex w-full max-w-7xl lg:px-12 flex-col gap-10 leading-[0.95]">
                <div className=" flex-col gap-16 items-center justify-center p-10 py-45" >
                    
                    <h1 className="flex text-[clamp(2.5rem,6vw,4.4rem)] leading-[0.9] flex-col text-white">
                        Învață să crești pe Instagram <em>și să transformi urmăritorii în clienți</em>
                    </h1>
                    <div  className="flex flex-col w-full max-w-[480px] md:max-w-full lg:max-w-full mt-20 rounded-3xl bg-gradient-to-br from-[#881144] to-[#FF69B4] p-8 text-white shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:from-[#800021] hover:to-[#e0409a]">
                        <span className="flex inline-block rounded-full bg-white/20 max-w-full px-2 w-40 py-1 text-xs uppercase">
                            ⭐ Curs complet
                        </span>

                        <h3 className="mt-6 text-3xl font-serif">
                            Instagram de la Zero
                        </h3>

                        <p className="mt-4 text-white/85 leading-7">
                            Tot ce ai nevoie ca să pornești un cont profesional și să obții
                            primii 100 de urmăritori reali.
                        </p>

                        <div className="mt-8 flex items-end gap-2">
                            <span className="text-5xl font-serif font-bold">29€</span>
                            <span className="text-white/70 mb-1">acces permanent</span>
                        </div>

                        <ul className="mt-8 space-y-4" >
                            <li className="flex items-center gap-3 border-b border-white/10 pb-3">
                                <span>✓</span>
                                <span>8 lecții video (10–15 minute)</span>
                            </li>
                            <li className="flex items-center gap-3 border-b border-white/10 pb-3">
                                <span>✓</span>
                                <span>Ghid PDF inclus</span>
                            </li>
                            <li className="flex items-center gap-3 border-b border-white/10 pb-3">
                                <span>✓</span>
                                <span>Strategie pas cu pas</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span>✓</span>
                                <span>Acces pe viață</span>
                            </li>
                        </ul>

                        <button className="flex justify-center items-center hover:cursor-pointer hover:scale-98 hover:shadow-lg mt-8 w-full rounded-full bg-white py-4 font-medium text-[#881144] transition hover:bg-[#F9F0F5]">
                            Cumpără acum
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Courses;
