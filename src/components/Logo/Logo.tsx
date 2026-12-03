import style from "./logo.module.scss";

const Logo = () => {
    return ( 
        <div className={style.logo}>
            <img src="./images/logo.svg" alt="logotip"  className={style.logoImg}/>
            <a href="#" className={style.logoText}>Estatein</a>
        </div>
     );
}
 
export default Logo;