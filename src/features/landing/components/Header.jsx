import Actions from "./Actions";
import Logo from "./Logo";
import Navigation from "./Navigation";

const Header = () => {
  return (
    <header className="p-4 border-2 bg-[#EAEEED] shadow-lg">
      
        <div className="flex justify-evenly items-center gap-16">
          <Logo />
          <Navigation />
          <Actions />
        </div>
      
    </header>
  );
};

export default Header;
