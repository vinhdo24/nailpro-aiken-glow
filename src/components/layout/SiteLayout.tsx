import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SocialDock } from "./SocialDock";
import { MessengerButton } from "./MessengerButton";
import { StickyBookingBar } from "./StickyBookingBar";
import { ScrollToTop } from "./ScrollToTop";
import { setRouterNavigate } from "@/components/sections/data";

export const SiteLayout = () => {
  const navigate = useNavigate();
  const isBook = useLocation().pathname === "/book";

  useEffect(() => {
    setRouterNavigate((to) => navigate(to));
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Header />
      <main className={`flex-1 pt-16 ${isBook ? "" : "pb-20 md:pb-0"}`}>
        <Outlet />
      </main>
      <Footer />
      {!isBook && (
        <>
          <SocialDock />
          <MessengerButton />
          <StickyBookingBar />
        </>
      )}
    </div>
  );
};
