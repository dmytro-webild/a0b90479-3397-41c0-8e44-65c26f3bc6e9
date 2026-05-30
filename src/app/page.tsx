"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="mediumLarge"
      sizing="mediumLargeSizeMediumTitles"
      background="grid"
      cardStyle="inset"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav" className="mx-auto px-4 md:px-6">
        <NavbarStyleFullscreen
          brandName="RIWAJ"
          logoSrc="http://img.b2bpic.net/free-vector/fashion-store-lab-logo-template_23-2148631158.jpg"
          logoAlt="minimalist fashion brand logo luxury"
          navItems={[
            { name: "Home", id: "#home" },
            { name: "About", id: "#about" },
            { name: "Collection", id: "#products" },
            { name: "Quality", id: "#features" },
            { name: "Testimonials", id: "#testimonials" },
            { name: "FAQ", id: "#faq" },
            { name: "Contact", id: "#contact" }
          ]}
          bottomLeftText="Luxury Menswear"
          bottomRightText="info@riwaj.com"
        />
      </div>

      <div id="home" data-section="home" className="mx-auto px-4 md:px-6">
        <HeroBillboard
          title="Elevate Your Everyday. Timeless Men's Fashion."
          description="Premium apparel and leather accessories crafted for the discerning man. From essential basics to statement pieces, RIWAJ delivers quality without compromise."
          background={{ variant: "radial-gradient" }}
          buttons={[{ text: "Explore the Collection", href: "#products" }]
          }
          imageSrc="http://img.b2bpic.net/free-photo/portrait-handsome-confident-stylish-hipster-lambersexual-model-sexy-modern-man-dressed-elegant-black-suit-fashion-male-posing-studio-near-blue-wall-isolated_158538-24065.jpg"
          imageAlt="man in stylish modern suit fashion"
          mediaAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about" className="mx-auto px-4 md:px-6">
        <MetricSplitMediaAbout
          title="Crafted for the Discerning Man"
          description="RIWAJ is built on a foundation of exceptional quality, meticulous craftsmanship, and timeless design. We curate premium apparel and luxury leather accessories that transcend fleeting trends, offering pieces that are both durable and distinctly stylish. Our commitment is to provide a wardrobe that speaks volumes about your taste and values."
          metrics={[
            { value: "10+", title: "Years of Excellence" },
            { value: "20+", title: "Artisan Partners" },
            { value: "100%", title: "Premium Materials" }
          ]}
          useInvertedBackground={true}
          imageSrc="http://img.b2bpic.net/free-photo/close-up-engraving-art-tools_23-2149186737.jpg"
          imageAlt="tailor working on luxury suit detail"
          mediaAnimation="slide-up"
          metricsAnimation="blur-reveal"
        />
      </div>

      <div id="features" data-section="features" className="mx-auto px-4 md:px-6">
        <FeatureCardNine
          showStepNumbers={true}
          title="The RIWAJ Standard: Uncompromising Quality & Style"
          description="We believe true luxury lies in the details. Each RIWAJ piece is a testament to superior craftsmanship, premium materials, and thoughtful design."
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              title: "Exceptional Fabrics",              description: "Sourced globally, our fabrics offer unparalleled comfort and durability, ensuring your garments look and feel exquisite season after season.",              phoneOne: {
                imageSrc: "http://img.b2bpic.net/free-photo/close-up-wool-texture-details_23-2149620490.jpg",                imageAlt: "man wearing elegant formal shirt"
              },
              phoneTwo: {
                imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-fashion-stylish-hipster-businessman-model-dressed-elegant-brown-suit-sitting-near-dark-studio_158538-11304.jpg",                imageAlt: "man wearing stylish leather shoes"
              }
            },
            {
              title: "Precision Tailoring",              description: "Every stitch reflects our dedication to perfection. Our apparel is expertly cut and tailored to provide an impeccable fit that complements your physique.",              phoneOne: {
                imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-pretty-teenage-girl-listening-music_171337-8879.jpg",                imageAlt: "man wearing stylish blue jeans"
              },
              phoneTwo: {
                imageSrc: "http://img.b2bpic.net/free-photo/cropped-portrait-young-african-woman-model-wearing-casual-clothes-showing-her-empty-t-shirt-with-index-finger_273609-2004.jpg",                imageAlt: "man wearing premium t-shirt"
              }
            },
            {
              title: "Timeless Design",              description: "RIWAJ pieces are designed to be staples in your wardrobe, blending contemporary aesthetics with classic appeal to ensure lasting style versatility.",              phoneOne: {
                imageSrc: "http://img.b2bpic.net/free-photo/woman-s-leg-shoe-near-disco-ball-boots_23-2147972055.jpg",                imageAlt: "man wearing stylish leather shoes"
              },
              phoneTwo: {
                imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-fashion-stylish-hipster-businessman-model-dressed-elegant-brown-suit-glasses-near-dark-wall_158538-11234.jpg",                imageAlt: "man wearing elegant formal shirt"
              }
            }
          ]}
        />
      </div>

      <div id="products" data-section="products" className="mx-auto px-4 md:px-6">
        <ProductCardTwo
          gridVariant="two-columns-alternating-heights"
          animationType="slide-up"
          title="The RIWAJ Collection"
          description="Discover our curated selection of premium apparel and handcrafted leather accessories, designed to elevate your personal style."
          textboxLayout="default"
          useInvertedBackground={true}
          products={[
            { id: "product-1", brand: "RIWAJ", name: "Classic White Dress Shirt", price: "$120", rating: 5, reviewCount: "89 Reviews", imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-smiling-stylish-hipster-lambersexual-modelmodern-man-dressed-white-shirt-fashion-male-posing-street-background-sunglasses-outdoors-sunset_158538-20628.jpg", imageAlt: "premium men's dress shirt white" },
            { id: "product-2", brand: "RIWAJ", name: "Slim Fit Denim Jeans", price: "$140", rating: 4, reviewCount: "65 Reviews", imageSrc: "http://img.b2bpic.net/free-photo/young-stylish-pretty-happy-woman-smiling-holding-phone-dressed-denim-shirt-jeans_285396-1254.jpg", imageAlt: "stylish men's slim fit jeans" },
            { id: "product-3", brand: "RIWAJ Leather", name: "Premium Leather Bifold Wallet", price: "$180", rating: 5, reviewCount: "112 Reviews", imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-fashion-stylish-hipster-businessman-model-dressed-elegant-brown-suit-sunglasses_158538-11335.jpg", imageAlt: "luxury leather minimalist wallet" },
            { id: "product-4", brand: "RIWAJ", name: "Black Leather Oxford Shoes", price: "$290", rating: 5, reviewCount: "78 Reviews", imageSrc: "http://img.b2bpic.net/free-photo/new-background-classic-man-black_1203-6540.jpg", imageAlt: "classic black leather oxford shoes" },
            { id: "product-5", brand: "RIWAJ", name: "Signature Grey T-Shirt", price: "$60", rating: 4, reviewCount: "92 Reviews", imageSrc: "http://img.b2bpic.net/free-photo/handsome-guy-with-tattoo_1157-16390.jpg", imageAlt: "men's classic crew neck t-shirt grey" },
            { id: "product-6", brand: "RIWAJ", name: "Tailored Navy Trousers", price: "$160", rating: 5, reviewCount: "55 Reviews", imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-business-man-outside-business-center_1303-13941.jpg", imageAlt: "tailored men's formal trousers navy" }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof" className="mx-auto px-4 md:px-6">
        <SocialProofOne
          names={["Vogue", "GQ Magazine", "Luxury Daily", "Fashionisto", "Highsnobiety", "Gentleman's Journal", "Men's Style"]}
          title="As Seen In & Featured By"
          description="Our commitment to timeless style and exceptional quality has earned us recognition from leading voices in men's fashion and luxury lifestyle."
          textboxLayout="default"
          useInvertedBackground={false}
          speed={35}
        />
      </div>

      <div id="testimonials" data-section="testimonials" className="mx-auto px-4 md:px-6">
        <TestimonialCardFifteen
          testimonial="\"RIWAJ consistently delivers on quality and style. Their pieces are a cornerstone of my wardrobe, always receiving compliments. The leather accessories are truly a cut above.\""
          rating={5}
          author="Marcus Thorne, Fashion Critic"
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/smiling-handsome-bearded-african-american-businessman-brown-classic-jacket-isolated-dark-background_613910-6626.jpg", alt: "professional man portrait smiling" },
            { src: "http://img.b2bpic.net/free-photo/attractive-blond-male-with-tattoos-arms-dressed-red-christmas-pants-using-tablet-pc-room-with-loft-interior_613910-14658.jpg", alt: "young entrepreneur portrait" },
            { src: "http://img.b2bpic.net/free-photo/fashion-woman-casual-hipster-summer-clothes_158538-7825.jpg", alt: "stylish man urban background" },
            { src: "http://img.b2bpic.net/free-photo/senior-businessman-talking-phone-office_1303-19002.jpg", alt: "elegant gentleman portrait" },
            { src: "http://img.b2bpic.net/free-photo/handsome-young-male-walking-street_158595-4694.jpg", alt: "tech executive portrait casual" }
          ]}
          ratingAnimation="slide-up"
          avatarsAnimation="blur-reveal"
          useInvertedBackground={true}
        />
      </div>

      <div id="faq" data-section="faq" className="mx-auto px-4 md:px-6">
        <FaqSplitMedia
          faqs={[
            { id: "faq-1", title: "What materials do you use for your apparel?", content: "RIWAJ is committed to using only the finest natural and blended fabrics, including premium Egyptian cotton, merino wool, high-grade denim, and luxurious silk. Our leather accessories are crafted from full-grain Italian leather." },
            { id: "faq-2", title: "How do I find my size?", content: "We provide detailed sizing charts on each product page, complete with measurements and guidance on how to measure yourself for the perfect fit. You can also contact our customer service for personalized assistance." },
            { id: "faq-3", title: "What is your return policy?", content: "We offer a 30-day return policy for all unworn and unwashed items with original tags attached. Returns are free within 14 days of purchase. Please visit our 'Returns & Exchanges' page for full details." }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/mall-employee-assisting-customer-choose-from-new-collection-clothes_482257-112821.jpg"
          imageAlt="customer service representative fashion"
          mediaAnimation="slide-up"
          mediaPosition="right"
          title="Frequently Asked Questions"
          description="Find quick answers to your most common inquiries about RIWAJ products, ordering, and customer service."
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact" className="mx-auto px-4 md:px-6">
        <ContactSplitForm
          title="Connect With RIWAJ"
          description="Have a question about our collection, an order, or bespoke inquiries? Our dedicated team is here to assist you."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email", required: true }
          ]}
          textarea={{
            name: "message",            placeholder: "Your Message",            rows: 4,
            required: true
          }}
          useInvertedBackground={true}
          imageSrc="http://img.b2bpic.net/free-photo/portrait-woman-talking-phone_23-2148660681.jpg"
          imageAlt="elegant man typing on laptop coffee shop"
          mediaAnimation="opacity"
          mediaPosition="left"
          buttonText="Send Message"
        />
      </div>

      <div id="footer" data-section="footer" className="mx-auto px-4 md:px-6">
        <FooterCard
          logoSrc="http://img.b2bpic.net/free-vector/fashion-store-lab-logo-template_23-2148631158.jpg"
          logoAlt="minimalist fashion brand logo luxury"
          logoText="RIWAJ"
          copyrightText="© 2024 RIWAJ. All rights reserved."
          socialLinks={[
            { icon: Instagram, href: "https://instagram.com/riwajfashion", ariaLabel: "Instagram" },
            { icon: Facebook, href: "https://facebook.com/riwajfashion", ariaLabel: "Facebook" },
            { icon: Twitter, href: "https://twitter.com/riwajfashion", ariaLabel: "Twitter" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
