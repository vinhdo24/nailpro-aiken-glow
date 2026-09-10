import { Phone, Calendar } from "lucide-react";
import { SPA, openBooking } from "@/components/sections/data";
import { Button } from "@/components/ui/button";

export const StickyBookingBar = () => (
  <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-background/95 backdrop-blur border-t border-gold/30 p-3 flex gap-2">
    <a href={`tel:${SPA.phoneTel}`} className="flex-1">
      <Button variant="outline" className="w-full h-11 border-primary/30 text-primary">
        <Phone className="w-4 h-4" /> Call
      </Button>
    </a>
    <Button
      onClick={() => openBooking("sticky_bar")}
      className="flex-1 h-11 bg-primary text-primary-foreground hover:bg-jade shadow-gold-soft"
    >
      <Calendar className="w-4 h-4" /> Book Now
    </Button>
  </div>
);
