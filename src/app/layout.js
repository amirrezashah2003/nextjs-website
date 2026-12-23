import MainLayout from "@/components/MainLayout";
import { ThemeProvider as NextThemeProvider } from "next-themes";
import QueryProvider from "./QueryProvider";
import { Toaster } from "react-hot-toast";
import "./globals.css";


export const metadata = {
  title: "Amir Website",
  description: "An online store for smartphones, laptops, tablets, and other electronic devices.",
  icons: {
    icon: "/logo/amir-logo.png"
  }
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fa-IR"
      dir="rtl"
      className={`h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col justify-between">
        <QueryProvider>
          <NextThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
            <Toaster
              position="top-center"
              reverseOrder={false}
              gutter={10}
              toastOptions={{
                duration: 3500,
                style: {
                  background: "var(--toast-bg)",
                  color: "var(--toast-text)",
                  border: "1px solid var(--toast-border)",
                  borderRadius: "16px",
                  direction: "rtl",
                  fontFamily: "Vazirmatn, sans-serif",
                  boxShadow: "0 14px 40px rgba(20, 12, 40, 0.18)",
                },
              }}
            />
            <MainLayout>
             {children}
            </MainLayout>     
          </NextThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
