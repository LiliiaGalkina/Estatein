import { useState } from "react";
import { menu } from "../../data";

import style from "./menu.module.scss";

const Menu = () => {
      const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
      <nav className={style.menu}>
        <div
          className={isMenuOpen ? style.burgeractive : style.burger}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span>
        </div>
        <ul
          className={isMenuOpen ? style.listactive : style.list}
          onClick={() => setIsMenuOpen(false)}
        >
          {menu.map((item) => (
            <li className={style.menuItem} key={item.id}>
              <a href="#" className={style.menuLink}>{item.name}</a>
            </li>
          ))}
        </ul>
      </nav>
    );
}
 
export default Menu;