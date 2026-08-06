function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-6 bg-black text-white">
      <h1 className="text-3xl font-bold text-orange-500">
        🏛 HeritageVerse AI
      </h1>

      <ul className="flex gap-8 text-lg">
        <li className="cursor-pointer hover:text-orange-500">Explore</li>
        <li className="cursor-pointer hover:text-orange-500">About</li>
        <li className="cursor-pointer hover:text-orange-500">Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;
