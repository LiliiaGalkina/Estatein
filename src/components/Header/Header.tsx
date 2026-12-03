import Banner from "../Banner/Banner";
import Navigation from "../Navigation/Navigation";

import style from "./header.module.scss";

const Header = () => {
    return ( 
        <header className={style.header}>
            <Banner/>
            <Navigation/>
        </header>
     );
}
 
export default Header;