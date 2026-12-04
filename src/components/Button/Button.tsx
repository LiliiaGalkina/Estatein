import type React from "react";
import style from "./button.module.scss";

type TPropsButtonText = {
    buttonText: string;
    classDop: string;
}

const Button: React.FC<TPropsButtonText> = ({ buttonText, classDop }) => {
  return (
    <button className={`${style.button} ${classDop ? style[classDop] : ""}`}>
      {buttonText}
    </button>
  );
};
 
export default Button;