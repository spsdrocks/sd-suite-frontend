import { ButtonHTMLAttributes } from "react";
import Spinner from "../icons/Spinner";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary" | "tertiary";

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style"> & {
    variant?: ButtonVariant;
    size?: number;
    loading?: boolean;
    error?: string | null;
};

export default function Button({
    variant = "primary",
    size = 1,
    loading = false,
    error,
    disabled,
    className,
    children,
    ...rest
}: ButtonProps) {
    const classes = [styles.button, styles[variant], loading && styles.loading, className]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={styles.wrapper} style={{ fontSize: `${size}rem` }}>
            <button
                className={classes}
                disabled={disabled || loading}
                aria-busy={loading}
                {...rest}
            >
                {loading && <Spinner />}
                {children}
            </button>
            {error && (
                <p className={styles.error} role="alert">
                    {error}
                </p>
            )}
        </div>
    );
}
