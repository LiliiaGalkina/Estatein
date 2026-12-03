import style from "./banner.module.scss";

const Banner = () => {
    return (
      <div className={style.banner}>
        <span className={style.bannerText}>
          ✨Discover Your Dream Property with Estatein
        </span>
        <a href="#" className={style.bannerLink}>
          Learn More
        </a>
      </div>
    );
}
 
export default Banner;