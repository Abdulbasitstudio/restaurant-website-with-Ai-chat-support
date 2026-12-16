import Shell from "@/components/Shell";
import { About, Faq } from "@/components/Sections";
import { Spread } from "@/components/Art";
import Menu from "./Menu";
import Bookings from "./Bookings";

export default function Restaurant() {
  return (
    <Shell site="restaurant" home>
      <header className="hero split"><div><h1>Charcoal, slow pots and fresh naan.</h1>
        <p>Pakistani cooking. Tuesday to Sunday, closed Mondays.</p></div><Spread /></header>
      <About site="restaurant" />
      <section id="menu"><h2 className="title">Menu</h2><Menu /></section>
      <div id="book"><Bookings /></div>
      <div className="visit" id="visit">
        <div><h2>Opening hours</h2><p>Tuesday to Friday, 17:00 to 22:30<br />Saturday and Sunday, 12:00 to 22:30<br />Closed on Monday</p></div>
        <div><h2>Good to know</h2><p>All meat is halal. No alcohol is served. Takeaway until 21:30.</p></div>
        <div><h2>Large groups</h2><p>9 to 20 guests: email table@anarkitchen.example at least 5 days ahead.</p></div>
      </div>
      <Faq site="restaurant" />
    </Shell>
  );
}
