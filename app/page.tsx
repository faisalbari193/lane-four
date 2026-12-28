import { BookingProvider } from "@/components/booking";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Lanes } from "@/components/lanes";
import { Lesson } from "@/components/lesson";
import { Logo } from "@/components/logo";
import { Prices } from "@/components/prices";
import { Timetable } from "@/components/timetable";
import { TrialForm } from "@/components/trial-form";

export default function Home() {
  return (
    <BookingProvider>
      <Header />
      <main>
        <Hero />
        <Lanes />
        <Lesson />
        <Timetable />
        <Prices />
        <TrialForm />
      </main>
      <footer className="gutter flex flex-col gap-6 bg-deep py-10 text-white lg:flex-row lg:items-center lg:justify-between lg:py-14">
        <Logo />
        <p className="max-w-160">Personal demo project by Faisal. Lane Four is a fictional school, and the classes and prices are examples.</p>
      </footer>
    </BookingProvider>
  );
}
