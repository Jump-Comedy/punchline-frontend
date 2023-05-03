"use client";
import { Providers } from "../store/providers";
import AdminLayout from "../components/layout/admin-layout";
import '../styles/globals.css'
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';


export default function RootLayout({ children }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
        <body>
        <Providers><AdminLayout>{children}</AdminLayout></Providers>
        </body>
        </html>
    );
}