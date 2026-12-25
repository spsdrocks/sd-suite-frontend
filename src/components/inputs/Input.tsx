import { InputHTMLAttributes, Ref } from "react";
import styles from "./Input.module.css";

type InputVariant = "default" | "filled" | "error";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "style"> & {
    variant?: InputVariant;
    /** Font size in rem. Padding and radius scale with it via em. */
    size?: number;
    ref?: Ref<HTMLInputElement>;
};

export default function Input({
    variant = "default",
    size = 1,
    className,
    ref,
    ...rest
}: InputProps) {
    const classes = [styles.input, styles[variant], className]
        .filter(Boolean)
        .join(" ");

    return (
        <input
            ref={ref}
            className={classes}
            style={{ fontSize: `${size}rem` }}
            {...rest}
        />
    );
}
