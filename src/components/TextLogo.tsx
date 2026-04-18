function TextLogo() {
  return (
    <div className="flex items-center gap-2 group">
      {/* Simbol Huruf 'C' Orbit */}
      <div className="w-12 h-12 flex items-center justify-center relative">
        {/* Huruf C Besar */}
        <span className="text-6xl font-black text-[#04a51e] leading-none">
          C
        </span>
        {/* Lingkaran Kecil 'Orbit' */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-5 h-5 rounded-full border-4 border-[#04a51e]
                        bg-white dark:bg-[#1d1d1d]
                        transition-transform group-hover:scale-125">
        </div>
      </div>
      
      {/* Tulisan ircle */}
      <h1 className="text-4xl font-extrabold tracking-tighter font-circle
                     text-black dark:text-white mt-1">
        ircle
      </h1>
    </div>
  );
}

export default TextLogo;