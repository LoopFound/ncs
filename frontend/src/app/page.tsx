"use client";

import { MotionConfig } from "framer-motion";
import HeroSection from "@/components/home/HeroSection";
import CollectionsSection from "@/components/home/CollectionsSection";
import BrandStorySection from "@/components/home/BrandStorySection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import NewsletterSection from "@/components/home/NewsletterSection";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <HeroSection />
      <CollectionsSection />
      <BrandStorySection />
      <FeaturedProducts />
      <TestimonialsSection />
      <NewsletterSection />
    </MotionConfig>
  );
}
