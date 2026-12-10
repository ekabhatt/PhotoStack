import React from "react";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import PhotoProvider from "@/components/PhotoProvider";
import LoginStatus from "@/components/LoginStatus";

export default function RootLayout(
    { children }: Readonly<{ children: React.ReactNode }>
) {
  return (
      <html lang="en">
      <body>
      <PhotoProvider>
      <NavBar />
      <LoginStatus />
      {children}
      <Footer />
      </PhotoProvider>
      </body>
      </html>
  );
}
