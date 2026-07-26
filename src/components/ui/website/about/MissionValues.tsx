"use client";

import { motion } from "framer-motion";
import { Diamond, Briefcase, ThumbsUp, ShieldCheck, Sparkles, Award } from "lucide-react";
import Container from "@/components/ui/Container";
import Typography from "@/components/ui/Typography";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We deliver top-tier service and maintain the highest standards in our vehicles and customer experience.",
  },
  {
    icon: Diamond,
    title: "Luxury & Comfort",
    description: "We are committed to providing a refined, stylish, and comfortable journey for every client.",
  },
  {
    icon: Briefcase,
    title: "Professionalism",
    description: "We uphold respect, punctuality, and discretion in every interaction.",
  },
  {
    icon: ThumbsUp,
    title: "Customer Satisfaction",
    description: "We go above and beyond to meet and exceed client expectations.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability",
    description: "Our clients can depend on us for consistent, high-quality service at all times.",
  },
  {
    icon: Sparkles,
    title: "Attention to Detail",
    description: "From vehicle condition to customer service, we ensure every detail reflects our commitment to quality.",
  },
];

const MissionValues = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <Container>
        {/* Intro Section */}
        <div className="max-w-4xl mx-auto text-center mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h2"
              className="italic font-bold text-3xl md:text-5xl lg:text-6xl text-foreground mb-8"
            >
              Where Every Journey Feels First Class
            </Typography>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed px-4">
              <p>
                Orienco Luxury Car Rental is a premium mobility service designed for clients who value comfort, elegance, and exceptional experiences. As part of the Orienco Inc. family, the company offers a curated fleet of high-end vehicles tailored to meet the needs of both personal and corporate clients.
              </p>
              <p>
                From business travel to special occasions, Orienco Luxury Car Rental provides more than just transportation—it delivers a statement of style and class. Each vehicle is maintained to the highest standards, ensuring safety, performance, and luxury at every turn.
              </p>
              <p>
                Our commitment to excellence is reflected in our personalized customer service, flexible rental options, and attention to detail. Whether for short-term hire or long-term arrangements, we strive to exceed expectations and redefine the luxury car rental experience.
              </p>
              <p className="font-semibold text-foreground pt-4 text-xl">
                At Orienco Luxury Car Rental, we don&apos;t just drive you—we elevate your journey.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="p-10 rounded-3xl bg-muted/30 border border-gray-100"
          >
            <Typography variant="h4" className="italic font-bold text-2xl mb-4">
              Our Mission
            </Typography>
            <Typography variant="p" className="text-muted-foreground leading-relaxed text-lg">
              To provide premium, reliable, and comfortable transportation services that deliver an exceptional luxury experience, tailored to meet the needs of every client and occasion.
            </Typography>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="p-10 rounded-3xl bg-muted/30 border border-gray-100"
          >
            <Typography variant="h4" className="italic font-bold text-2xl mb-4">
              Our Vision
            </Typography>
            <Typography variant="p" className="text-muted-foreground leading-relaxed text-lg">
              To be a leading luxury mobility brand recognized for elegance, professionalism, and outstanding customer service, setting the benchmark for high-end car hire experiences across regions.
            </Typography>
          </motion.div>
        </div>

        {/* Values Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h2"
              className="italic font-bold text-4xl md:text-5xl text-foreground mb-8"
            >
              Our Values
            </Typography>
          </motion.div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-muted/30 border border-transparent hover:border-border transition-all duration-300 group"
            >
              <div className="space-y-6">
                <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110">
                  <value.icon className="w-6 h-6" />
                </div>
                <div className="space-y-3">
                  <Typography
                    variant="h6"
                    className="italic font-bold text-xl text-foreground"
                  >
                    {value.title}
                  </Typography>
                  <Typography
                    variant="p"
                    className="text-muted-foreground leading-relaxed text-sm"
                  >
                    {value.description}
                  </Typography>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default MissionValues;
