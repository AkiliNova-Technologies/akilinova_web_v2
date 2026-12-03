"use client";

import { useState } from "react";
import {
  ArrowRight,
  Calendar,
  Sparkles,
  Zap,
  CheckCircle,
  Globe,
  Shield,
} from "lucide-react";

export default function CTASection() {
  const [isHovered, setIsHovered] = useState(false);
  const [activeButton, setActiveButton] = useState<
    "project" | "consultation" | null
  >(null);

  const handleMouseEnter = (button: "project" | "consultation") => {
    setIsHovered(true);
    setActiveButton(button);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setActiveButton(null);
  };

  const handleClick = (action: "project" | "consultation") => {
    if (action === "project") {
      window.location.href = "/contact?type=project";
    } else {
      window.location.href = "/contact?type=consultation";
    }
  };

  return (
    <section className="relative py-12 sm:py-16 lg:py-16 xl:py-18 overflow-hidden bg-gradient-to-br from-gray-900 via-gray-900 to-gray-950">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute -top-10 sm:-top-20 -right-10 sm:-right-20 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 bg-gradient-to-r from-orange-500/20 to-transparent rounded-full blur-2xl sm:blur-3xl" />
        <div className="absolute -bottom-10 sm:-bottom-20 -left-10 sm:-left-20 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 bg-blue-500/10 rounded-full blur-2xl sm:blur-3xl" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(to right, white 1px, transparent 1px),
                             linear-gradient(to bottom, white 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-orange-500/10 to-orange-500/5 border border-orange-500/20 mb-6 sm:mb-8">
            <span className="text-xs sm:text-sm font-semibold bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent">
              Ready to Transform
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-snug sm:leading-tight">
            Let&apos;s Build{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent">
                Africa&apos;s Digital Future
              </span>
            </span>{" "}
            Together
          </h2>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl sm:max-w-3xl mx-auto mb-8 sm:mb-12 px-2 sm:px-0">
            Partner with us to create innovative technology solutions tailored
            for African markets. From initial concept to scalable deployment,
            we&apos;re here to turn your vision into reality.
          </p>

        </div>
      </div>

      {/* CSS Animations */}
      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float.delay-500 {
          animation-delay: 0.5s;
        }
        .animate-float.delay-1000 {
          animation-delay: 1s;
        }
        .animate-float.delay-1500 {
          animation-delay: 1.5s;
        }
      `}</style>
    </section>
  );
}