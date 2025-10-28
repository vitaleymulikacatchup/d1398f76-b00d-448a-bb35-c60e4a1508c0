"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Clock, Globe, HelpCircle, MessageSquare, Star, TrendingUp, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="background-highlight"
      borderRadius="sharp"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "Services", id: "feature" },
            { name: "About", id: "about" },
            { name: "Testimonials", id: "testimonial" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="HQ Travel"
          button={{
            text: "Get Started",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Global Ground Transportation at Your Fingertips"
          description="Built for Enterprises | Powered by AI | Loved by People. Experience seamless ground transportation solutions designed for modern businesses worldwide."
          tag="Enterprise Solutions"
          tagIcon={Globe}
          buttons={[
            {
              text: "Start Your Journey",
              href: "contact"
            },
            {
              text: "Learn More",
              href: "about"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/29054615/pexels-photo-29054615.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Professional ground transportation services"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About HQ Travel"
          description={[
            "We revolutionize corporate ground transportation with AI-powered solutions that connect enterprises to reliable, professional transportation worldwide.",
            "Our platform combines cutting-edge technology with human-centered service to deliver exceptional travel experiences for businesses of all sizes."
          ]}
          buttons={[
            {
              text: "Our Story",
              href: "about"
            }
          ]}
          showBorder={true}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardThree
          title="AI-Powered Transportation Solutions"
          description="Advanced features designed for enterprise clients who demand reliability, efficiency, and global coverage."
          tag="Features"
          tagIcon={Zap}
          features={[
            {
              id: "01",
              title: "AI Route Optimization",
              description: "Smart algorithms analyze traffic patterns, weather conditions, and historical data to optimize every journey for maximum efficiency.",
              imageSrc: "https://images.pexels.com/photos/8566445/pexels-photo-8566445.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "02",
              title: "Global Network Access",
              description: "Connect to premium ground transportation services in over 500 cities worldwide with consistent quality and service standards.",
              imageSrc: "https://images.pexels.com/photos/7411982/pexels-photo-7411982.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "03",
              title: "Enterprise Integration",
              description: "Seamless integration with your existing business systems, expense management, and approval workflows.",
              imageSrc: "https://images.pexels.com/photos/8112172/pexels-photo-8112172.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            }
          ]}
        />
      </div>

      <div id="metric" data-section="metric">
        <MetricCardThree
          title="Trusted by Global Enterprises"
          description="Our numbers speak for themselves - delivering exceptional results for businesses worldwide."
          tag="Impact"
          tagIcon={TrendingUp}
          metrics={[
            {
              id: "1",
              icon: Globe,
              title: "Cities",
              value: "500+"
            },
            {
              id: "2",
              icon: Users,
              title: "Corporate Clients",
              value: "1,200+"
            },
            {
              id: "3",
              icon: Clock,
              title: "On-Time Rate",
              value: "98.5%"
            },
            {
              id: "4",
              icon: Star,
              title: "Satisfaction Score",
              value: "4.9/5"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardThree
          title="What Enterprise Clients Say"
          description="Real feedback from global companies who trust HQ Travel for their ground transportation needs."
          tag="Testimonials"
          tagIcon={MessageSquare}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              handle: "@sarahj_ceo",
              testimonial: "HQ Travel transformed our corporate travel program. The AI optimization saves us 30% on transportation costs while improving employee satisfaction.",
              imageSrc: "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "2",
              name: "Michael Chen",
              handle: "@mchen_ops",
              testimonial: "The global consistency and reliability is unmatched. Whether we're booking in Tokyo or London, the service quality remains exceptional.",
              imageSrc: "https://images.pexels.com/photos/5673488/pexels-photo-5673488.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              handle: "@emily_travel",
              testimonial: "Integration with our expense system was seamless. The reporting and analytics help us make better travel decisions.",
              imageSrc: "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "4",
              name: "David Kim",
              handle: "@davidk_cfo",
              testimonial: "ROI was evident within the first quarter. The combination of cost savings and improved employee experience is remarkable.",
              imageSrc: "https://images.pexels.com/photos/5673488/pexels-photo-5673488.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "5",
              name: "Lisa Thompson",
              handle: "@lisa_hr",
              testimonial: "Our employees love the ease of booking and the quality of service. It's elevated our entire corporate travel experience.",
              imageSrc: "https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Everything you need to know about HQ Travel's enterprise ground transportation solutions."
          tag="FAQ"
          tagIcon={HelpCircle}
          faqs={[
            {
              id: "1",
              title: "How does HQ Travel's AI optimization work?",
              content: "Our AI algorithms analyze real-time traffic data, weather conditions, historical patterns, and your specific preferences to optimize routes, predict delays, and recommend the best transportation options for each journey."
            },
            {
              id: "2",
              title: "What cities does HQ Travel serve?",
              content: "We provide ground transportation services in over 500 cities across 60 countries worldwide, with consistent service standards and quality assurance in each location."
            },
            {
              id: "3",
              title: "How do you ensure service quality globally?",
              content: "All our partner drivers and vehicles undergo rigorous vetting, regular quality assessments, and continuous training. We maintain consistent service standards through our global network management system."
            },
            {
              id: "4",
              title: "Can HQ Travel integrate with our existing systems?",
              content: "Yes, we offer comprehensive integration with popular expense management systems, HR platforms, and travel booking tools through our robust API and pre-built connectors."
            },
            {
              id: "5",
              title: "What support do you provide for enterprise clients?",
              content: "Enterprise clients receive dedicated account management, 24/7 global support, custom reporting, and priority assistance for any travel disruptions or special requirements."
            },
            {
              id: "6",
              title: "How do you handle data security and privacy?",
              content: "We maintain enterprise-grade security with SOC 2 Type II compliance, GDPR adherence, encrypted data transmission, and comprehensive privacy controls to protect your corporate travel data."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Ready to Transform Your Corporate Travel?"
          description="Get in touch with our team to discuss how HQ Travel can optimize your enterprise ground transportation needs."
          inputs={[
            {
              name: "company",
              type: "text",
              placeholder: "Company Name",
              required: true
            },
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Business Email",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number",
              required: false
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your transportation needs and requirements...",
            rows: 4,
            required: true
          }}
          buttonText="Get Started Today"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Services",
              items: [
                {
                  label: "Enterprise Solutions",
                  href: "feature"
                },
                {
                  label: "Global Network",
                  href: "feature"
                },
                {
                  label: "AI Optimization",
                  href: "feature"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Testimonials",
                  href: "testimonial"
                },
                {
                  label: "Contact",
                  href: "contact"
                }
              ]
            },
            {
              title: "Support",
              items: [
                {
                  label: "Help Center",
                  href: "faq"
                },
                {
                  label: "FAQ",
                  href: "faq"
                },
                {
                  label: "Enterprise Support",
                  href: "contact"
                }
              ]
            }
          ]}
          copyrightText="© 2025 HQ Travel. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}