"use client";

import { createContext, CSSProperties, HTMLAttributes, Ref, useContext } from "react";
import styles from "./FlexibleContainer.module.css";

type FlexibleContainerVariant = "primary" | "secondary" | "tertiary";
type FlexibleContainerSize = "sm" | "md" | "lg";
type FlexibleContainerDirection = "column" | "row";
type FlexibleContainerElevation = "none" | "sm" | "md" | "lg";

type FlexibleContainerProps = Omit<HTMLAttributes<HTMLDivElement>, "style"> & {
    variant?: FlexibleContainerVariant;
    size?: FlexibleContainerSize;
    direction?: FlexibleContainerDirection;
    elevation?: FlexibleContainerElevation;
    ref?: Ref<HTMLDivElement>;
};

type NestingContext = {
    /** CSS expression for the parent's border radius. */
    radius: string;
    /** CSS expression for the parent's padding. */
    padding: string;
};

const NestingContext = createContext<NestingContext | null>(null);

const PADDING: Record<FlexibleContainerSize, string> = {
    sm: "var(--spacing-sm)",
    md: "var(--spacing-md)",
    lg: "var(--spacing-lg)",
};

// Outer radius minus outer padding keeps nested corners concentric.
// Never drops below the smallest radius token, so deep nesting stays rounded.
const SHADOW: Record<FlexibleContainerElevation, string> = {
    none: "none",
    sm: "var(--shadow-sm)",
    md: "var(--shadow-md)",
    lg: "var(--shadow-lg)",
};

const innerRadius = (parent: NestingContext) =>
    `max(var(--border-radius-sm), calc(${parent.radius} - ${parent.padding}))`;

export default function FlexibleContainer({
    variant = "secondary",
    size = "md",
    direction = "column",
    elevation = "sm",
    className,
    ref,
    children,
    ...rest
}: FlexibleContainerProps) {
    const parent = useContext(NestingContext);

    const padding = PADDING[size];
    const radius = parent ? innerRadius(parent) : "var(--border-radius-lg)";

    const classes = [styles.container, styles[variant], styles[direction], className]
        .filter(Boolean)
        .join(" ");

    const ownStyle = {
        "--container-padding": padding,
        "--container-radius": radius,
        "--container-shadow": SHADOW[elevation],
    } as CSSProperties;

    return (
        <NestingContext.Provider value={{ radius, padding }}>
            <div
                ref={ref}
                className={classes}
                style={ownStyle}
                {...rest}
            >
                {children}
            </div>
        </NestingContext.Provider>
    );
}
