import type React from "react";
import style from "./button.module.scss";

type TPropsButtonText = {
  buttonText: string;
  classDop: string;
  type: "button" | "submit" | "reset";
};

const Button: React.FC<TPropsButtonText> = ({ buttonText, classDop, type }) => {
  return (
    <button type={type} className={`${style.button} ${classDop ? style[classDop] : ""}`}>
      {buttonText}
    </button>
  );
};
 
export default Button;