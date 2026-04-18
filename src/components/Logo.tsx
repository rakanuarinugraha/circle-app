function Logo() {
    return (
      <div className="relative flex h-10 w-10 items-center justify-center">
        {/* Huruf C Besar */}
        <span className="text-5xl font-black leading-none text-[#04a51e]">
          C
        </span>
        {/* Lingkaran Kecil 'Orbit' */}
        <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#04a51e] bg-white transition-transform duration-300 group-hover/sidebar:scale-110 dark:bg-[#1d1d1d]">
        </div>
      </div>
    )
}

export default Logo;
