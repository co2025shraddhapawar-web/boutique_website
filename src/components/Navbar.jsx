function Navbar() {
  return (
    <nav className="flex justify-between items-center px-12 py-6 bg-[#F9F6F2]">
      <h1 className="text-3xl font-bold tracking-wide">
        MAISON ÉLISE
      </h1>

      <ul className="hidden md:flex gap-10 text-sm uppercase">
        <li>Home</li>
        <li>Collections</li>
        <li>Shop</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <button className="border px-5 py-2 rounded-full">
        Explore
      </button>
    </nav>
  );
}

export default Navbar;