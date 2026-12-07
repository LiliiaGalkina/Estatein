import style from "./logo.module.scss";

const Logo = () => {
    return ( 
        <a href="#" className={style.logo}>
            <img src="./images/logo.svg" alt="logotip"  className={style.logoImg}/>
            <span className={style.logoText}>Estatein</span>
        </a>
     );
}
 
export default Logo;