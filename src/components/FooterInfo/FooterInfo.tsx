import FooterForm from "../FooterForm/FooterForm";
import Logo from "../Logo/Logo";
import style from "./footerinfo.module.scss";

const FooterInfo = () => {
    return ( 
        <div className={style.info}>
            <Logo/>
            <FooterForm/>
        </div>
     );
}
 
export default FooterInfo;