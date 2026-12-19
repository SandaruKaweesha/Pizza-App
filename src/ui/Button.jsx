import { Link } from "react-router-dom";

function Button({ children, disabled, to, type, onClick }) {
  const base =
    "focus:outline:none  text-sm inline-block rounded-full bg-yellow-500 px-4 py-3 font-semibold tracking-wide text-stone-800 uppercase transition-colors duration-300 hover:bg-amber-300 focus:bg-yellow-300 focus:ring focus:ring-yellow-300 focus:ring-offset-2 active:bg-amber-700 disabled:cursor-not-allowed ";

  const style = {
    primary: base + "px-4 py-3 md:py-4 md:px-6",
    small: base + "px-4 py-2 md:py-2.5 md:px-5 text-xs",
    secondary:
      "focus:outline:none text-sm  inline-block rounded-full border-2 border-stone-300 px-4 py-3 font-semibold tracking-wide text-stone-400 uppercase transition-colors duration-300 hover:bg-stone-300 focus:bg-stone-800 hover:text-stone-800  focus:ring focus:ring-stone-200 focus:ring-offset-2 active:bg-amber-700 disabled:cursor-not-allowed px-4 py-2.5 md:py-3.5 md:px-6",
  };

  if (to) {
    return (
      <Link className={style[type]} to={to}>
        {children}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button onClick={onClick} disabled={disabled} className={style[type]}>
        {children}
      </button>
    );
  }

  return (
    <button disabled={disabled} className={style[type]}>
      {children}
    </button>
  );
}

export default Button;
