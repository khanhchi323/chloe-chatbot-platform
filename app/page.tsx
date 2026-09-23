"use client"

import Link from "next/link";
import Image from "next/image";
import { Heart, Shield, TrendingUp, Users, Sparkles, Flower2, Calendar, Globe, Award, Target, Code } from "lucide-react";
import { SmoothScrollLink } from "@/components/smooth-scroll-link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { useLanguage } from "@/components/language-provider";

export default function Home() {
  const { t } = useLanguage()
  const birthDate = new Date("2003-02-03");
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear() - 
    (today.getMonth() < birthDate.getMonth() || 
     (today.getMonth() === birthDate.getMonth() && today.getDate() < birthDate.getDate()) ? 1 : 0);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[85vh] flex items-center">
        {/* Multi-layer Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-pink-50 via-40% to-rose-100" />
        <div className="absolute inset-0 bg-gradient-to-tr from-pink-100/50 via-transparent to-rose-50/50" />
        
        {/* Decorative Circles */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-rose-200/40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-100/50 rounded-full blur-3xl" />
        
        {/* Elegant Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(244,114,182,0.15)_1px,transparent_0)] bg-[length:40px_40px]" />
        
        {/* Floating Decorative Elements */}
        <div className="absolute top-1/4 left-10 opacity-20 animate-bounce" style={{ animationDuration: '3s' }}>
          <Flower2 className="w-16 h-16 text-pink-400" />
        </div>
        <div className="absolute top-1/3 right-16 opacity-20 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}>
          <Flower2 className="w-12 h-12 text-rose-400" />
        </div>
        <div className="absolute bottom-1/4 left-1/4 opacity-20 animate-bounce" style={{ animationDelay: '2s', animationDuration: '3.5s' }}>
          <Sparkles className="w-10 h-10 text-pink-500" />
        </div>
        <div className="absolute bottom-1/3 right-1/3 opacity-20 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '4.5s' }}>
          <Sparkles className="w-14 h-14 text-rose-500" />
        </div>
        
        {/* Wave Decorations */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto" fill="none">
            <path d="M0 60C240 100 480 20 720 60C960 100 1200 20 1440 60V120H0V60Z" fill="white" fillOpacity="0.8"/>
            <path d="M0 80C240 120 480 40 720 80C960 120 1200 40 1440 80V120H0V80Z" fill="white" fillOpacity="0.9"/>
          </svg>
        </div>
        
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-pink-600 px-6 py-3 rounded-full text-sm font-medium mb-8 shadow-lg shadow-pink-200/50 border border-pink-200">
              <Heart className="w-4 h-4 fill-pink-500" />
              Transparent & Secure Donations
              <Sparkles className="w-4 h-4" />
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 bg-gradient-to-br from-pink-600 via-rose-500 to-pink-400 bg-clip-text text-transparent drop-shadow-sm">
              Raise Chloe
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              {t('heroDescription')}
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-10 py-5 rounded-full font-semibold text-lg transition-all hover:scale-105 shadow-xl shadow-pink-300/50 hover:shadow-2xl hover:shadow-pink-400/50"
              >
                <Heart className="w-5 h-5 fill-current" />
                {t('donateNow')}
              </Link>
              <SmoothScrollLink
                href="#about"
                className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm text-pink-600 hover:bg-pink-50 px-10 py-5 rounded-full font-semibold text-lg transition-all hover:scale-105 shadow-lg shadow-pink-200/50 border-2 border-pink-200 hover:border-pink-300"
              >
                <Heart className="w-5 h-5 fill-pink-500" />
                About Chloe
              </SmoothScrollLink>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-white via-rose-50/50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-10 rounded-3xl bg-gradient-to-br from-white via-pink-50 to-rose-50 border-2 border-pink-100 shadow-xl shadow-pink-100/50 hover:shadow-2xl hover:shadow-pink-200/50 transition-all hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl flex items-center justify-center shadow-lg">
                <Heart className="w-10 h-10 text-pink-600 fill-pink-400" />
              </div>
              <div className="text-5xl font-bold mb-3 bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent">$12,450</div>
              <div className="text-gray-600 font-medium">Total Donated</div>
            </div>
            <div className="text-center p-10 rounded-3xl bg-gradient-to-br from-white via-rose-50 to-pink-50 border-2 border-rose-100 shadow-xl shadow-rose-100/50 hover:shadow-2xl hover:shadow-rose-200/50 transition-all hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl flex items-center justify-center shadow-lg">
                <Users className="w-10 h-10 text-rose-600" />
              </div>
              <div className="text-5xl font-bold mb-3 bg-gradient-to-r from-rose-600 to-pink-500 bg-clip-text text-transparent">342</div>
              <div className="text-gray-600 font-medium">Donors</div>
            </div>
            <div className="text-center p-10 rounded-3xl bg-gradient-to-br from-white via-pink-50 to-rose-50 border-2 border-pink-100 shadow-xl shadow-pink-100/50 hover:shadow-2xl hover:shadow-pink-200/50 transition-all hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl flex items-center justify-center shadow-lg">
                <TrendingUp className="w-10 h-10 text-pink-600" />
              </div>
              <div className="text-5xl font-bold mb-3 bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent">100%</div>
              <div className="text-gray-600 font-medium">Transparent</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-br from-white via-pink-50/50 to-rose-50/50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-pink-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-rose-100/30 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Why <span className="bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent">Raise Chloe</span>?
          </h2>
          <p className="text-center text-gray-600 text-lg mb-16 max-w-2xl mx-auto">
            Experience a donation platform built on trust, transparency, and elegance
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="p-8 rounded-2xl bg-white shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 border border-pink-100/50 backdrop-blur-sm">
              <div className="w-14 h-14 bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <Shield className="w-7 h-7 text-pink-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">100% Transparent</h3>
              <p className="text-gray-600 leading-relaxed">
                Every donation is publicly tracked. See exactly where your money goes and how it's being used.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-white shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 border border-rose-100/50 backdrop-blur-sm">
              <div className="w-14 h-14 bg-gradient-to-br from-rose-100 to-pink-100 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <Heart className="w-7 h-7 text-rose-600 fill-rose-400" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Easy to Give</h3>
              <p className="text-gray-600 leading-relaxed">
                Multiple payment options, one-click donations, and flexible contribution amounts make giving simple.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-white shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 border border-pink-100/50 backdrop-blur-sm">
              <div className="w-14 h-14 bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <TrendingUp className="w-7 h-7 text-pink-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Real Impact</h3>
              <p className="text-gray-600 leading-relaxed">
                Your contributions directly support Chloe's journey to become a Software Engineer KOL, with regular updates and progress tracking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Chloe Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-white via-rose-50/50 to-white relative overflow-hidden scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <ScrollReveal delay={0}>
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-pink-600 px-6 py-3 rounded-full text-sm font-medium mb-8 shadow-lg shadow-pink-200/50 border border-pink-200">
                  <Heart className="w-4 h-4 fill-pink-500" />
                  {t('aboutChloe')}
                  <Sparkles className="w-4 h-4" />
                </div>
                {/* Profile Picture */}
                <div className="mb-8 flex justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-rose-400 to-pink-500 rounded-full blur-2xl opacity-50 animate-pulse" />
                    <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white shadow-2xl ring-4 ring-pink-200/50">
                      <Image
                        src="/chi.jpg"
                        alt="Chloe - Nguyen Pham Khanh Chi"
                        width={224}
                        height={224}
                        className="w-full h-full object-cover"
                        priority
                      />
                    </div>
                  </div>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-br from-pink-600 via-rose-500 to-pink-400 bg-clip-text text-transparent drop-shadow-sm">
                  {t('herInformation')}
                </h2>
                <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed font-light">
                  Nguyen Pham Khanh Chi • Vietnamese • {age} years old
                </p>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Personal Info Card */}
              <ScrollReveal delay={100}>
                <div className="p-8 rounded-3xl bg-gradient-to-br from-white via-pink-50 to-rose-50 border-2 border-pink-100 shadow-xl shadow-pink-100/50 hover:shadow-2xl hover:shadow-pink-200/50 transition-all">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl flex items-center justify-center shadow-lg">
                  <Heart className="w-8 h-8 text-pink-600 fill-pink-400" />
                </div>
                <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent">
                  {t('personalInformation')}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-pink-600 font-semibold">C</span>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 font-medium">Display Name</div>
                      <div className="text-lg font-semibold text-gray-800">Chloe</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-rose-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-rose-600 font-semibold">N</span>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 font-medium">Full Name</div>
                      <div className="text-lg font-semibold text-gray-800">Nguyen Pham Khanh Chi</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe className="w-10 h-10 text-pink-600 flex-shrink-0" />
                    <div>
                      <div className="text-sm text-gray-500 font-medium">Nationality</div>
                      <div className="text-lg font-semibold text-gray-800">Vietnamese</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="w-10 h-10 text-rose-600 flex-shrink-0" />
                    <div>
                      <div className="text-sm text-gray-500 font-medium">Birthday</div>
                      <div className="text-lg font-semibold text-gray-800">February 3rd, 2003</div>
                    </div>
                  </div>
                </div>
                </div>
              </ScrollReveal>

              {/* Achievements Card */}
              <ScrollReveal delay={200}>
                <div className="p-8 rounded-3xl bg-gradient-to-br from-white via-rose-50 to-pink-50 border-2 border-rose-100 shadow-xl shadow-rose-100/50 hover:shadow-2xl hover:shadow-rose-200/50 transition-all">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl flex items-center justify-center shadow-lg">
                  <Award className="w-8 h-8 text-rose-600" />
                </div>
                <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-rose-600 to-pink-500 bg-clip-text text-transparent">
                  {t('achievements')}
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-white/80 rounded-xl border border-pink-100 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-rose-100 rounded-lg flex items-center justify-center">
                        <Award className="w-6 h-6 text-pink-600" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-500 font-medium">Japanese Language</div>
                        <div className="text-lg font-semibold text-gray-800">N3 Certificate</div>
                        <div className="text-xs text-gray-400 mt-1">Japanese Language Proficiency Test</div>
                      </div>
                    </div>
                  </div>
                </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Goal Section */}
            <ScrollReveal delay={300}>
              <div className="p-10 rounded-3xl bg-gradient-to-br from-pink-500 via-rose-500 to-pink-600 relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[size:40px_40px]" />
              <div className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-10 left-10 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
              
              <div className="relative z-10 text-center">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Target className="w-4 h-4" />
                  Her Dream
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white drop-shadow-lg">
                  Becoming a Tech - SWE KOL
                </h2>
                <p className="text-xl md:text-2xl mb-8 text-pink-100 max-w-2xl mx-auto leading-relaxed">
                  Chloe aspires to become a Software Engineer Key Opinion Leader (KOL), sharing knowledge and inspiring others in the tech community.
                </p>
                <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                  <div className="p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                    <Code className="w-10 h-10 text-white mb-4 mx-auto" />
                    <h3 className="text-xl font-semibold text-white mb-2">Software Engineering</h3>
                    <p className="text-pink-100 text-sm">
                      Building technical expertise in software development
                    </p>
                  </div>
                  <div className="p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                    <Users className="w-10 h-10 text-white mb-4 mx-auto" />
                    <h3 className="text-xl font-semibold text-white mb-2">Key Opinion Leader</h3>
                    <p className="text-pink-100 text-sm">
                      Inspiring and educating the tech community
                    </p>
                  </div>
                </div>
                <div className="mt-10">
                    <Link
                    href="/donate"
                    className="inline-flex items-center gap-3 bg-white text-pink-600 hover:bg-pink-50 px-10 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-2xl hover:shadow-3xl border-2 border-white/20"
                  >
                    <Heart className="w-5 h-5 fill-pink-500" />
                    {t('supportShort')}
                  </Link>
                </div>
              </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 bg-gradient-to-br from-pink-500 via-rose-500 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[size:40px_40px]" />
        <div className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            {t('joinMovement')}
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white drop-shadow-lg">
            {t('readyTitle')}
          </h2>
          <p className="text-xl md:text-2xl mb-12 text-pink-100 max-w-2xl mx-auto leading-relaxed">
            Join hundreds of donors supporting Chloe's journey today. Your generosity creates real impact.
          </p>
          <Link
            href="/donate"
            className="inline-flex items-center gap-3 bg-white text-pink-600 hover:bg-pink-50 px-12 py-5 rounded-full font-bold text-xl transition-all hover:scale-105 shadow-2xl hover:shadow-3xl border-2 border-white/20"
          >
            <Heart className="w-6 h-6 fill-pink-500" />
            {t('startDonating')}
          </Link>
          <p className="mt-8 text-pink-200 text-sm">
            No hidden fees. 100% transparent. Real impact.
          </p>
        </div>
      </section>
    </div>
  );
}