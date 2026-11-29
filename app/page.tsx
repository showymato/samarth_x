import Hero from '@/components/Hero';
import { Short, Receipts } from '@/components/Short';
import Work from '@/components/Work';
import { Start, Pricing, Faq } from '@/components/Pricing';
import { Play, Journey } from '@/components/PlayJourney';
import About from '@/components/About';
import Footer from '@/components/Footer';
import Behaviors from '@/components/Behaviors';
import Loader from '@/components/Loader';
import Experience from '@/components/Experience';
import Mentors from '@/components/Mentors';
import Coaching from '@/components/Coaching';
import Programs from '@/components/Programs';
import Match from '@/components/Match';
import Week from '@/components/Week';
import Difference from '@/components/Difference';
import Parents from '@/components/Parents';
import Trust from '@/components/Trust';
import Finale from '@/components/Finale';
import Consult from '@/components/Consult';
import Nav from '@/components/Nav';
import { jsonLd } from '@/lib/seo';

// The page reads as one story: who we are → what mentorship is → who mentors are → how coaching
// and mentoring connect → free tools → programs → your plan → a week → a year → the difference →
// the app + parents → trust → price → questions → the creative extras → one conversation.
export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Loader />
      <Nav />
      <a className="skip" href="#mentorship">
        skip to mentorship
      </a>
      <div className="sheet">
        {/* 01 hero + core positioning */}
        <Hero />
        <Short />
        <Receipts />
        {/* 02–04 mentorship, mentors, the academic ecosystem */}
        <Experience />
        <Mentors />
        <Coaching />
        {/* 05 free diagnostic · scholarship · predictor */}
        <Start />
        {/* 06–08 programs, matching, a week */}
        <Programs />
        <Match />
        <Week />
        {/* 09–10 the year, the difference */}
        <Journey />
        <Difference />
        {/* 11 product demonstrations + parents */}
        <Work />
        <Parents />
        {/* 12–14 trust, pricing + add-ons, FAQ */}
        <Trust />
        <Pricing />
        <Faq />
        {/* 16 the creative extras: the wall + arcade, the desk */}
        <Play />
        <About />
        {/* 15 the final conversation */}
        <Finale />
      </div>
      <Footer />
      <Consult />
      <Behaviors />
    </>
  );
}
