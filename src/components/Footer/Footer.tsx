import FooterContacts from "../FooterContacts/FooterContacts";
import FooterInfo from "../FooterInfo/FooterInfo";
import FooterMenu from "../FooterMenu/FooterMenu";
import style from "./footer.module.scss";

const Footer = () => {

console.log({
  items: style.items,
  footerNavigation: style.footerNavigation,
});
  return (
    <footer className={style.footer}>
      <div className={style.footerTop}>
        <div className="container">
          <div className={style.items}>
            <FooterInfo />
            <div className={style.footerNavigation}>
              <FooterMenu />
              <FooterContacts />
            </div>
          </div>
        </div>
      </div>
      <div className={style.footerBottom}>
        <div className="container"></div>
      </div>
    </footer>
  );
};

export default Footer;

