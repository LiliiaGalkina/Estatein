import type React from "react";
import style from "./button.module.scss";

type TPropsButtonText = {
    buttonText: string;
}

const Button: React.FC<TPropsButtonText> = ({ buttonText }) => {
  return <button className={style.button}>{buttonText}</button>;
};
 
export default Button;