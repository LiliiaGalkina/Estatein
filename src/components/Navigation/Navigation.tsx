import Logo from "../Logo/Logo";
import Menu from "../Menu/Menu";
import Button from "../Button/Button";
import style from "./navigation.module.scss";

const Navigation = () => {
  return (
    <div className={style.navigation}>
      <div className="container">
        <div className={style.navigationItems}>
          <Logo />
          <Menu />
          <Button type="button" buttonText="Contact Us" classDop="headerButton"/>
        </div>
      </div>
    </div>
  );
};

export default Navigation;
