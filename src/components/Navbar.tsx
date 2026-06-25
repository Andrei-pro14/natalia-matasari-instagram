const Navbar = () => {
  return (
    <div className="flex flex-1 fixed w-full z-80 h-18 border border-t-0 border-l-0 border-r-0 bg-[rgba(249,240,245,0.94)] backdrop-blur-lg border-[#EDD9E2] p-5 px-7 justify-between items-center">
      <h2 className="flex text-lg text-[#90213E]">Natalia Matasari</h2>
      <button
      onClick={() => window.location.href = "#courses"}
       className="button px-5 py-3 text-md cursor-pointer transition-all hover:shadow-[#881144] hover:-translate-y-1/20 hover:shadow-md bg-[#881144] text-white  rounded-full">
        Vezi cursurile
      </button>
    </div>
  );
};

export default Navbar;
