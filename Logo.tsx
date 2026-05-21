import logo from "@/assets/logo.png";

export function Logo() {
  return (
    <a
      href="#top"
      className="group fixed left-6 top-6 z-50 block transition-transform duration-500 hover:scale-110 md:left-10 md:top-8"
    >
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-[oklch(0.78_0.2_245/0.5)] blur-2xl opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
        <img src={logo} alt="META" className="relative h-14 w-auto md:h-16 drop-shadow-[0_0_20px_oklch(0.78_0.2_245/0.6)]" />
      </div>
    </a>
  );
}
