import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Crown, HelpCircle, ShieldCheck, Sparkles, Star, Users, Zap } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TiltCard3D } from "@/components/brand/TiltCard3D";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing & Membership Plans | Money Pechu" },
      {
        name: "description",
        content:
          "Subscribe to Money Pechu Premium for exclusive stock research, Anand Srinivasan's masterclasses, and private investor community.",
      },
    ],
  }),
  component: PricingPage,
});

interface Plan {
  id: string;
  name: string;
  nameTa: string;
  badge?: string;
  price: string;
  period: string;
  savings?: string;
  description: string;
  features: string[];
  ctaText: string;
  popular?: boolean;
  vip?: boolean;
}

const plans: Plan[] = [
  {
    id: "free",
    name: "Free Reader",
    nameTa: "இலவச வாசகர்",
    price: "₹0",
    period: "forever",
    description: "அடிப்படை நிதிச் செய்திகள் மற்றும் தினசரி சந்தை சுருக்கங்கள்.",
    features: [
      "Access to standard national & world news",
      "Daily market ticker updates",
      "Public YouTube video analyses",
      "Weekly free market wrap email",
    ],
    ctaText: "தொடங்குங்கள் (Free)",
  },
  {
    id: "monthly",
    name: "Monthly Pro",
    nameTa: "மாதாந்திர திட்டம்",
    price: "₹499",
    period: "per month",
    description: "முழுமையான பிரீமியம் கட்டுரைகள் மற்றும் பங்கு ஆய்வு அறிக்கைகள்.",
    features: [
      "All standard & breaking news coverage",
      "Full access to Tamil & English Premium articles",
      "Ad-free clean reading experience",
      "Bi-weekly stock valuation deep-dives",
      "Email alerts for key market events",
    ],
    ctaText: "மாதாந்திர சந்தா பெறுக",
  },
  {
    id: "annual",
    name: "Annual Elite",
    nameTa: "ஆண்டுத் திட்டம் (சிறந்தது)",
    badge: "MOST POPULAR",
    price: "₹3,999",
    period: "per year",
    savings: "சேமிப்பு 33% (Save ₹1,989)",
    description: "ஆனந்த் சீனிவாசன் அவர்களின் வழிகாட்டுதல் மற்றும் முழு சந்தை அறிவுத்தளம்.",
    popular: true,
    features: [
      "Everything in Monthly Pro included",
      "Exclusive Anand Srinivasan recorded masterclasses",
      "Private Telegram community for serious investors",
      "Early 24-hr access to stock recommendation notes",
      "Downloadable valuation frameworks & balance sheet checklists",
      "Priority answers in monthly Live Q&A sessions",
    ],
    ctaText: "ஆண்டு சந்தா பெறுக",
  },
  {
    id: "lifetime",
    name: "Lifetime VIP",
    nameTa: "வாழ்நாள் வி.ஐ.பி",
    badge: "FOUNDING MEMBER",
    price: "₹14,999",
    period: "one-time payment",
    savings: "வாழ்நாள் அணுகல்",
    description: "Money Pechu-வின் முதன்மை முதலீட்டாளர் வட்டத்திற்கான வாழ்நாள் உறுப்பினர்ரிமை.",
    vip: true,
    features: [
      "Lifetime access to ALL current and future premium content",
      "All future books released as complimentary digital copies",
      "Direct invitations to annual in-person investor conferences",
      "Exclusive 1-on-1 community networking channel",
      "Founding Patron digital badge & priority support",
    ],
    ctaText: "வி.ஐ.பி உறுப்பினராகுக",
  },
];

const perks = [
  {
    icon: Sparkles,
    title: "Anand Srinivasan Masterclasses",
    titleTa: "ஆனந்த் சீனிவாசன் மாஸ்டர்கிளாஸ்",
    desc: "ஆழமான முதலீட்டு நுணுக்கங்கள், ரியல் எஸ்டேட் மற்றும் தங்க முதலீட்டு உத்திகள் குறித்த நேரடி வகுப்புகள்.",
  },
  {
    icon: Zap,
    title: "Early Market Research",
    titleTa: "முன்னோடி ஆய்வு அறிக்கைகள்",
    desc: "சந்தையில் மாற்றங்கள் நிகழும் முன் நிறுவனங்களின் நிதி நிலை குறித்த விரிவான அறிக்கைகள் உங்கள் வசம்.",
  },
  {
    icon: Users,
    title: "Private Investor Telegram",
    titleTa: "பிரத்யேக டெலிகிராம் சமூகம்",
    desc: "ஆயிரக்கணக்கான தீவிர முதலீட்டாளர்களுடன் கருத்துப் பரிமாற்றம் மற்றும் சந்தேகங்களுக்கான தெளிவு.",
  },
  {
    icon: ShieldCheck,
    title: "Ad-Free & Unbiased",
    titleTa: "விளம்பரமற்ற பாரபட்சமற்ற தகவல்",
    desc: "எந்த ஒரு தரகு நிறுவனம் அல்லது ஸ்பான்சர் அழுத்தமுமின்றி நடுநிலையான நிதி அறிவு.",
  },
];

const faqs = [
  {
    q: "சந்தா செலுத்திய பிறகு கட்டுரைகளை எப்படி அணுகுவது? (How do I access premium content?)",
    a: "சந்தா செலுத்தியவுடன் உங்கள் மின்னஞ்சல் முகவரிக்கு உறுதிப்படுத்தல் மற்றும் உடனடி லாகின் இணைப்பு அனுப்பப்படும். தளத்தில் லாகின் செய்ததும் அனைத்து பிரீமியம் கட்டுரைகளும் உடனுக்குடன் திறக்கப்படும்.",
  },
  {
    q: "ஆனந்த் சீனிவாசன் மாஸ்டர்கிளாஸ் மற்றும் டெலிகிராம் குழுவில் எவ்வாறு இணைவது?",
    a: "ஆண்டு (Annual) மற்றும் வாழ்நாள் (VIP) சந்தாதாரர்களுக்கு தனித்துவமான பிரைவேட் டெலிகிராம் அழைப்பு இணைப்பு மற்றும் மாஸ்டர்கிளாஸ் வீடியோ ஆவணக் கூடம் தானாகவே மின்னஞ்சலில் பகிரப்படும்.",
  },
  {
    q: "கட்டண முறைகள் யாவை? (What payment methods are supported?)",
    a: "Razorpay வாயிலாக UPI (Google Pay, PhonePe, Paytm), Credit Card, Debit Card, Net Banking மற்றும் EMI வசதிகள் ஆதரிக்கப்படுகின்றன.",
  },
  {
    q: "சந்தாவை எப்போது வேண்டுமானாலும் ரத்து செய்ய முடியுமா? (Can I cancel anytime?)",
    a: "ஆம், மாதாந்திர சந்தாக்களை எப்போது வேண்டுமானாலும் உங்கள் கணக்கு அமைப்புகள் வழியாக ரத்து செய்யலாம். உங்கள் நடப்பு காலத்தின் இறுதி வரை அணுகல் தொடரும்.",
  },
  {
    q: "நிறுவனங்கள் அல்லது குடும்பத்தினருக்கான குழு சந்தா உள்ளதா? (Group/Corporate plans?)",
    a: "ஆம், 5 நபர்களுக்கு மேற்பட்ட குழு சந்தாக்களுக்கு எங்களின் வாடிக்கையாளர் ஆதரவுப் பிரிவை contact@moneypechu.com மூலம் அணுகலாம்.",
  },
];

function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content">
        {/* Hero Section */}
        <section className="border-b border-border bg-linear-to-b from-card to-background px-4 py-16 text-center">
          <div className="mx-auto max-w-4xl">
            <span className="inline-flex items-center gap-1.5 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <Star className="h-3.5 w-3.5 fill-primary" /> Premium Membership
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              சரியான முதலீட்டு முடிவுகளுக்கு <br className="hidden sm:inline" />
              <span className="text-primary font-tamil">நம்பகமான ஆய்வு வழிகாட்டல்</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl font-tamil text-base text-muted-foreground md:text-lg">
              ஆனந்த் சீனிவாசன் மற்றும் Money Pechu குழுவின் பிரத்யேக பங்குச் சந்தை, தங்கம், மற்றும் ரியல் எஸ்டேட்
              பகுப்பாய்வுகளை உடனுக்குடன் பெறுங்கள்.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section id="plans" className="mx-auto max-w-7xl px-4 py-16">
          {selectedPlan && (
            <div
              role="status"
              className="mb-10 rounded-xl border border-[#13865C]/40 bg-emerald-50/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#13865C]">
                  Selected Plan · {selectedPlan.name} ({selectedPlan.price} / {selectedPlan.period})
                </p>
                <p className="mt-1 font-tamil text-sm text-foreground">
                  {selectedPlan.id === "free"
                    ? "இலவச வாசகர் கணக்கு தயார் — இப்போதே செய்திகளை வாசிக்கலாம்."
                    : `${selectedPlan.nameTa} திட்டத்தைத் தேர்வு செய்துள்ளீர்கள். பணம் செலுத்தி உடனடியாக செயல்படுத்தவும்.`}
                </p>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                {selectedPlan.id === "free" ? (
                  <Link
                    to="/national-news"
                    className="rounded-lg bg-[#13865C] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F6F4C] transition-colors"
                  >
                    செய்திகளைப் படிக்க &rarr;
                  </Link>
                ) : (
                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`Hi Money Pechu team, I would like to subscribe to ${selectedPlan.name} (${selectedPlan.price} ${selectedPlan.period}).`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-[#13865C] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F6F4C] transition-colors"
                  >
                    Activate via Support &rarr;
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedPlan(null)}
                  className="rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => {
              const isPopular = plan.popular;
              const isVip = plan.vip;
              return (
                <TiltCard3D
                  key={plan.id}
                  maxTilt={8}
                  scaleOnHover={1.02}
                  glowColor={isPopular ? "rgba(5, 150, 105, 0.25)" : isVip ? "rgba(217, 119, 6, 0.25)" : undefined}
                  className={`relative flex flex-col justify-between border bg-card p-6 rounded-lg transition-all duration-200 ${
                    isPopular
                      ? "border-primary shadow-xl ring-2 ring-primary/20 scale-[1.02] z-10"
                      : isVip
                      ? "border-amber-500/50 bg-linear-to-b from-amber-500/5 to-card"
                      : "border-border hover:border-foreground/20"
                  }`}
                >
                  {plan.badge && (
                    <div
                      className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 text-[11px] font-bold tracking-wider uppercase text-white shadow rounded-xs z-30 ${
                        isPopular ? "bg-primary" : "bg-amber-600"
                      }`}
                    >
                      {plan.badge}
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                      {isVip && <Crown className="h-5 w-5 text-amber-500" />}
                    </div>
                    <p className="mt-1 font-tamil text-xs font-semibold text-primary">{plan.nameTa}</p>
                    <p className="mt-3 font-tamil text-xs text-muted-foreground min-h-8">
                      {plan.description}
                    </p>

                    <div className="mt-6 border-y border-border py-4">
                      <div className="flex items-baseline gap-1">
                        <span className="font-display text-4xl font-extrabold text-foreground">
                          {plan.price}
                        </span>
                        <span className="text-xs text-muted-foreground">/{plan.period}</span>
                      </div>
                      {plan.savings && (
                        <p className="mt-1 font-tamil text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          {plan.savings}
                        </p>
                      )}
                    </div>

                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-muted-foreground">
                          <Check className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedPlan(plan)}
                      className={`w-full py-3 text-sm font-semibold transition-all rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        isPopular
                          ? "bg-primary text-primary-foreground shadow hover:bg-primary/90"
                          : isVip
                          ? "bg-amber-600 text-white hover:bg-amber-700"
                          : "border border-foreground/30 bg-transparent text-foreground hover:bg-primary hover:text-white hover:border-primary"
                      }`}
                    >
                      {plan.ctaText}
                    </button>
                    <p className="mt-2 text-center text-[10px] text-muted-foreground">
                      பாதுகாப்பான பரிவர்த்தனை · 100% Secure Checkout
                    </p>
                  </div>
                </TiltCard3D>
              );
            })}
          </div>
        </section>

        {/* Member Perks Section */}
        <section className="border-y border-[#E5E5DF] bg-[#F9F9F9] text-[#1E293B] py-16">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-[#39B54A]">Exclusive Member Perks</p>
              <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl text-[#1E293B]">
                உறுப்பினர்களுக்கான தனித்துவ பலன்கள்
              </h2>
              <p className="mt-3 font-tamil text-sm text-gray-600 max-w-2xl mx-auto">
                சாதாரண நிதிச் செய்திகளுக்கு அப்பாற்பட்டு, மூலதனத்தைப் பாதுகாத்து பெருக்கும் வழிகள்.
              </p>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {perks.map((p, idx) => {
                const Icon = p.icon;
                return (
                  <div
                    key={idx}
                    className="border border-[#E5E5DF] bg-white p-6 shadow-xs rounded-2xl transition-transform hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="inline-flex p-3 bg-emerald-50 text-[#39B54A] rounded-xl border border-emerald-100">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#1E293B]">{p.title}</h3>
                    <p className="mt-1 font-tamil text-xs font-semibold text-[#39B54A]">{p.titleTa}</p>
                    <p className="mt-3 font-tamil text-xs text-gray-600 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mx-auto max-w-4xl px-4 py-16">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary">
              <HelpCircle className="h-4 w-4" /> Got Questions?
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold">அடிக்கடி கேட்கப்படும் கேள்விகள்</h2>
            <p className="mt-2 font-tamil text-sm text-muted-foreground">
              சந்தா மற்றும் சேவைகள் குறித்த சந்தேகங்களுக்கான விளக்கங்கள்.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full divide-y divide-border border border-border bg-card px-6">
            {faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border-none py-2">
                <AccordionTrigger className="font-tamil text-base font-semibold hover:text-primary">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="font-tamil text-sm text-muted-foreground leading-relaxed pt-2">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Bottom CTA Banner */}
        <section className="bg-linear-to-r from-emerald-50 via-white to-emerald-50 text-[#1E293B] py-16 text-center px-4 border-t-2 border-[#39B54A]">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-bold md:text-4xl text-[#1E293B]">
              இன்றே உங்கள் நிதி சுதந்திரப் பயணத்தைத் தொடங்குங்கள்
            </h2>
            <p className="mt-4 font-tamil text-sm text-gray-600">
              சிறிய முதலீட்டாளர்களும் பெரிய செல்வந்தர்களும் நம்பிக்கையுடன் பின்பற்றும் Money Pechu பிரீமியம்
              குடும்பத்தில் இணையுங்கள்.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="#plans"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 400, behavior: "smooth" });
                }}
                className="bg-[#39B54A] px-8 py-3 text-sm font-bold text-white shadow-lg hover:bg-[#2e943c] transition-all rounded-xl"
              >
                சந்தா திட்டங்களைத் தேர்வு செய்க
              </a>
              <Link
                to="/books"
                className="border border-border bg-white px-6 py-3 rounded-xl text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-all"
              >
                புத்தகங்களைப் பார்வையிட
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
