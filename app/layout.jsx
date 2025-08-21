import { Josefin_Sans } from "next/font/google";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Provider from "./components/Provider";
import { TodoMenuProvider } from "./context/TodoMenuContext";
import { CategoriesProvider } from "../lib/context/categoriesContext";

import { Toaster } from "sonner";

import "./globals.css";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    template: "%s / Traq todo's",
    default: "Welcome / Traq",
  },
  description:
    "Traq - The todo list app that helps you keep track of your daily activities",
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <Provider>
        <body
          className={`${josefin.className}  min-h-screen flex flex-col bg-slate-900 text-brand-50`}
        >
          <TodoMenuProvider>
            <CategoriesProvider>
              <Header />

              <div className=" px-8 py-12 flex-1">
                <main className=" mx-auto w-full  ">{children}</main>
              </div>

              <Footer />
              <Toaster
                richColors
                position="top-center"
                duration={3000} // default auto-dismiss duration
                expand={true}
              />
            </CategoriesProvider>
          </TodoMenuProvider>
        </body>
      </Provider>
    </html>
  );
}
