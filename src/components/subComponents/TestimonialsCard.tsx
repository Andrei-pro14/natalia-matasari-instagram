
interface TestimonialsCardProps {
    testimonial: string;
    name: string;
    imageUrl: string;
    username: string;
}

function TestimonialsCard({ testimonial, name, imageUrl, username }: TestimonialsCardProps) {
    return(
        <div className="flex flex-col w-full h-60 bg-white hover:shadow-2xl hover:cursor-pointer transition-all duration-300 rounded-3xl p-6 gap-4">
            <h1 className="flex leading-[0.9] text-pink-400">
                ★★★★★
            </h1>
            <span className="flex text-gray-500 py-4">
                "{testimonial}"
            </span>
            <div className="flex gap-4 items-center">
                <div className="flex w-10 h-10 justify-center items-center rounded-full bg-[#F2E0EA]">
                    <h2 className="flex text-md font-bold text-[#800021]">
                        {imageUrl}
                    </h2>
                </div>
                <div>
                    <span className="flex text-md font-bold text-[#9F0021]">
                        {name}
                    </span>
                    <span className="flex text-sm text-gray-500">
                        @{username}
                    </span>
                </div>
            </div>
        </div>
    )
}

export default TestimonialsCard;