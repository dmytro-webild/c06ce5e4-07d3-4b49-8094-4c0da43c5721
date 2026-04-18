"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeMediumTitles"
        background="fluid"
        cardStyle="glass-elevated"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Black Power Roofing"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "plain",
      }}
      logoText="Black Power Roofing"
      description="Power. Protection. Prestige Roofing. Premium roofing solutions built to last decades — not years."
      buttons={[
        {
          text: "Get a Free Quote",
          href: "#contact",
        },
        {
          text: "Call Now",
          href: "tel:+10000000000",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/rows-seats_1398-4403.jpg"
      imageAlt="Luxury roofing installation"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="trust" data-section="trust">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Fully Licensed & Insured",
        "10+ Years Experience",
        "Premium Materials Only",
        "5-Star Customer Satisfaction",
        "Advanced Waterproofing",
        "Elite Workmanship",
        "RDX Certified Solutions",
      ]}
      title="Why Trust Us"
      description="Backed by RDX Roofing Solutions, we guarantee top-tier service."
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Built Different. Built to Last."
      description={[
        "Black Power Roofing was created to redefine roofing standards. We don't do quick fixes — we deliver long-term protection with precision craftsmanship.",
        "Backed by RDX Roofing Solutions, our team combines experience, strength, and attention to detail to give your property a roof that performs and impresses.",
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "s1",
          title: "Roofing Installation",
          description: "Luxury-grade roofing systems for residential and commercial buildings.",
          tag: "New Install",
          imageSrc: "http://img.b2bpic.net/free-photo/light-wood-wall-design_53876-75115.jpg",
        },
        {
          id: "s2",
          title: "Roof Repairs",
          description: "Fast, reliable, no-compromise repairs that ensure lasting protection.",
          tag: "Repairs",
          imageSrc: "http://img.b2bpic.net/free-photo/worker-uniform-against-backdrop-agri-buildings_146671-19122.jpg",
        },
        {
          id: "s3",
          title: "Waterproofing",
          description: "Advanced sealing systems to protect against the harshest weather conditions.",
          tag: "Protection",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hyaluronic-acid-tratment_23-2149286719.jpg",
        },
      ]}
      title="Our Expert Services"
      description="Comprehensive roofing solutions designed for durability and aesthetic excellence."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "100%",
          description: "Elite Workmanship Standards",
        },
        {
          id: "m2",
          value: "50+",
          description: "Premium Material Options",
        },
        {
          id: "m3",
          value: "24/7",
          description: "Professional Crew Support",
        },
      ]}
      title="Why Clients Choose Us"
      description="We don't just install roofs — we secure your investment with absolute precision."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Installation",
          name: "Luxury Transformation",
          price: "Featured",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/3d-geometric-abstract-twist-background_1048-17253.jpg",
        },
        {
          id: "p2",
          brand: "Detailing",
          name: "Craftsmanship",
          price: "Featured",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/photo-wood-texture-pattern_58702-13126.jpg",
        },
        {
          id: "p3",
          brand: "Exterior",
          name: "Charcoal Modern",
          price: "Featured",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-shot-lamp-hanging-inside-building-with-glass-ceiling_181624-11469.jpg",
        },
        {
          id: "p4",
          brand: "Inspection",
          name: "Tech Assessment",
          price: "Featured",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/construction-worker-doing-his-job-with-belt_23-2149343658.jpg",
        },
        {
          id: "p5",
          brand: "Management",
          name: "Planning Phase",
          price: "Featured",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-people-wearing-helmets_23-2149343655.jpg",
        },
        {
          id: "p6",
          brand: "Aerial",
          name: "Completed View",
          price: "Featured",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/storage-house-with-cloudy-blue-sky-background_181624-16836.jpg",
        },
      ]}
      title="Our Work"
      description="See the precision and quality behind every Black Power Roofing installation."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="Professional, fast, and the quality is unmatched. My roof looks incredible."
      rating={5}
      author="Sarah J., Residential Client"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-female-dentist-dentistry-concept-dental-treatment_169016-67170.jpg",
          alt: "Client",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-fashionable-well-dressed-man-with-beard-posing-outdoors_1328-3267.jpg",
          alt: "Client",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe-with-laptop_273609-12858.jpg",
          alt: "Client",
        },
        {
          src: "http://img.b2bpic.net/free-photo/handsome-welldressed-arabian-man-smoke-cigar-with-glass-whiskey-balcony-pub_627829-5920.jpg",
          alt: "Client",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-looking-away-while-going-upstairs-with-coffee_171337-19937.jpg",
          alt: "Client",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do you offer warranties?",
          content: "Yes, we provide industry-leading warranties on all roofing installations.",
        },
        {
          id: "q2",
          title: "How long does a job take?",
          content: "Most residential projects are completed within 3-5 days depending on the size.",
        },
        {
          id: "q3",
          title: "Are you licensed?",
          content: "Fully licensed, insured, and certified by RDX Roofing Solutions.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-working-roof-with-drill_23-2148748770.jpg"
      title="Frequently Asked Questions"
      description="Have questions? We have answers. Explore our roofing expertise."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Get A Quote"
      title="Ready to Upgrade Your Roof?"
      description="Limited project slots available each month. Secure your property's future today."
      buttons={[
        {
          text: "Request Quote",
          href: "#",
        },
        {
          text: "Call Now",
          href: "tel:+10000000000",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Black Power Roofing"
      copyrightText="© 2025 Black Power Roofing | Backed by RDX"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
