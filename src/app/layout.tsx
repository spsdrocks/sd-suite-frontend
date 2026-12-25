import type { Metadata } from "next";
import "../styles/variables.globals.css";
import "../styles/globals.css";
import "../styles/button.globals.css";

export const metadata: Metadata = {
    title: "",
    description: "",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
