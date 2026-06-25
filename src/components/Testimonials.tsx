import { motion } from "framer-motion";
import TestimonialsCard from "./subComponents/TestimonialsCard";


function Testimonials(){
    return(
        <motion.div 
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.3 }}
        className="flex w-full min-h-140 justify-center">
            <div className="flex flex-col w-full max-w-7xl lg:px-12 p-10">
                <div className="flex flex-col">
                    <span className="text-sm mt-12 py-5 font-bold text-[#800021]">
                        TESTIMONIALE
                    </span>
                    <h1 className="text-[clamp(1.5rem,4vw,3.1rem)] leading-[0.9] text-[#800021]">
                        Ce spun <em>cursantii?</em>
                    </h1>
                </div>
                <div className="flex flex-col py-15 lg:flex-row gap-5 justify-between">
                        <TestimonialsCard imageUrl="A" name="Ana M." username="ana.creates" testimonial="Am aplicat sistemul din curs și în 3 săptămâni am câștigat 200 de urmăritori noi. Conținut extrem de practic!"/>
                        <TestimonialsCard imageUrl="M" name="Maria P." username="maria.lifestyle" testimonial="În fine un curs care nu e teorie! Am înțeles exact ce să postez și când. Recomand cu căldură."/>
                        <TestimonialsCard imageUrl="I" name="Ioana T." username="ioana.digital" testimonial="Natalia explică totul simplu și clar. Am trecut de la 50 la 500 de urmăritori în două luni."/>
                    </div>
            </div>
        </motion.div>
    )
}

export default Testimonials;