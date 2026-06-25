function Footer() {
    return (
        <div className="flex w-full min-h-25 justify-center items-center bg-[#4C3F6D]">
            <div className="flex flex-row w-full max-w-7xl lg:px-12 p-10 justify-center items-center">
                <span className="flex md:text-sm lg:text-sm text-[10px] text-gray-400">
                    © 2024 Natalia Matasari.
                </span>
                <span className="flex md:text-sm lg:text-sm text-[12px] text-gray-300 px-1 transition-all duration-300 hover:text-white">
                    <a href="#hero" className="hover:underline">
                        Termeni și condiții.
                    </a>
                </span>
                <span className="flex md:text-sm lg:text-sm text-[12px] text-gray-300 px-1 transition-all duration-300 hover:text-white">
                    <a href="#hero" className="hover:underline">
                        Confidențialitate
                    </a>
                </span>
                <span className="flex md:text-sm lg:text-sm text-[12px] text-gray-300 px-1 transition-all duration-300 hover:text-white">
                    <a href="#hero" className="hover:underline">
                        Contact.
                    </a>
                </span>
            </div>
        </div>
    )
}

export default Footer;