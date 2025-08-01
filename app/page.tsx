//import Image from "next/image";
import {Button} from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
   <div>
    <Header/>
    <Hero/>
    <Features/>
    <HowItWorks/>
    <CTA/>
    <Footer/>
   </div>
  );
}
