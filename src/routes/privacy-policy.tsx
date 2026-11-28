import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Clock, Mail, Shield, ShieldAlert, ShieldCheck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Money Pechu" },
      {
        name: "description",
        content:
          "Privacy Policy for Money Pechu (moneypechu.com). Details on how we collect, store, and protect user and subscriber personal data.",
      },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content">
        {/* Header Hero */}
        <section className="border-b border-border bg-[#F4EFE4]/60 py-12 px-4">
          <div className="mx-auto max-w-4xl">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary mb-4 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> முகப்புப் பக்கத்திற்கு (Back to Home)
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              <Shield className="h-3.5 w-3.5" /> Legal & Transparency
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Privacy Policy / தனியுரிமைக் கொள்கை
            </h1>
            <p className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> Last updated: November 11, 2026 · Official Policy
            </p>
          </div>
        </section>

        {/* Legal Body */}
        <section className="mx-auto max-w-4xl px-4 py-12 font-sans">
          <div className="prose prose-slate dark:prose-invert max-w-none space-y-8 text-foreground/90">
            {/* Overview Card */}
            <div className="border border-primary/20 bg-primary/5 p-6 not-prose">
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-base font-bold text-foreground">
                    எங்கள் தனியுரிமை உறுதிமொழி (Our Privacy Commitment)
                  </h3>
                  <p className="mt-1 font-tamil text-xs text-muted-foreground leading-relaxed">
                    Money Pechu (moneypechu.com) வாசகர்களின் தனியுரிமையை நாங்கள் மிகவும் மதிக்கிறோம். உங்கள்
                    தனிப்பட்ட தரவுகளை ஒருபோதும் மூன்றாம் நபர்களுக்கோ அல்லது விளம்பர நிறுவனங்களுக்கோ விற்க மாட்டோம்.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-foreground border-b border-border pb-2">
                1. நாங்கள் சேகரிக்கும் தகவல்கள் (Information We Collect)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground font-tamil">
                நீங்கள் எங்கள் தளத்தைப் பார்வையிடும்போது, புத்தகங்களை வாங்கும் போது அல்லது பிரீமியம் சந்தாவில் இணையும்
                போது பின்வரும் அத்தியாவசிய தகவல்களை மட்டுமே நாங்கள் சேகரிக்கிறோம்:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-1.5 text-xs text-muted-foreground font-tamil">
                <li>
                  <strong className="text-foreground">தொடர்புத் தகவல்கள்:</strong> பெயர், மின்னஞ்சல் முகவரி (Email Address), மற்றும் தொலைபேசி எண் (Mobile Number).
                </li>
                <li>
                  <strong className="text-foreground">டெலிவரி முகவரி:</strong> அச்சுப் புத்தகங்களை (Hardcover/Paperback Books) கூரியர் மூலம் உங்களுக்கு அனுப்பத் தேவையான அஞ்சல் முகவரி.
                </li>
                <li>
                  <strong className="text-foreground">பரிவர்த்தனை விவரங்கள்:</strong> உங்கள் ஆர்டர் ஐடி, சந்தா காலம் மற்றும் கட்டண ரசீது தகவல்கள்.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-foreground border-b border-border pb-2">
                2. கட்டணப் பாதுகாப்பு (Payment Security & Processing)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                We strictly do <strong>NOT</strong> store or have direct access to your credit card, debit card numbers, CVV, or banking PINs on our servers.
              </p>
              <div className="mt-3 grid gap-4 sm:grid-cols-2 not-prose">
                <div className="border border-border bg-card p-4">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">Book Purchases</span>
                  <h4 className="font-bold text-sm mt-1">PayU Payment Gateway</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Processed securely via PCI-DSS compliant PayU gateway with 256-bit SSL encryption.
                  </p>
                </div>
                <div className="border border-border bg-card p-4">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">Subscriptions</span>
                  <h4 className="font-bold text-sm mt-1">Razorpay India</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Recurring and one-time membership subscriptions processed securely via Razorpay.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-foreground border-b border-border pb-2">
                3. தகவல்களைப் பயன்படுத்தும் விதம் (How We Use Your Data)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground font-tamil">
                சேகரிக்கப்படும் தகவல்கள் கீழ்க்கண்ட நோக்கங்களுக்காக மட்டுமே பயன்படுத்தப்படுகின்றன:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-1.5 text-xs text-muted-foreground font-tamil">
                <li>புத்தகங்களை உங்கள் முகவரிக்கு பத்திரமாக அனுப்பி வைப்பதற்கு.</li>
                <li>பிரீமியம் சந்தா கணக்கை செயல்படுத்துவதற்கும், தனிப்பட்ட லாகின் இணைப்புகளை அனுப்புவதற்கும்.</li>
                <li>முக்கிய சந்தை எச்சரிக்கைகள் மற்றும் வாராந்திர நிதி சுற்றறிக்கைகளை (Newsletter) மின்னஞ்சலில் அனுப்புவதற்கு.</li>
                <li>வாடிக்கையாளர் ஆதரவு சேவைகள் மற்றும் சந்தேகங்களுக்கு தீர்வு காண்பதற்கு.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-foreground border-b border-border pb-2">
                4. குக்கீகள் மற்றும் அனலிட்டிக்ஸ் (Cookies & Analytics)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                We use standard, non-invasive performance cookies solely to remember your logged-in state, optimize page loading speed, and monitor overall site traffic patterns to improve our journalism experience. You may choose to disable cookies in your browser settings at any time.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-foreground border-b border-border pb-2">
                5. சட்டரீதியான பொறுப்புத் துறப்பு (Financial Journalism Disclaimer)
              </h2>
              <div className="mt-3 border-l-4 border-amber-500 bg-amber-500/10 p-4 not-prose">
                <div className="flex items-start gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
                  <ShieldAlert className="h-4 w-4 shrink-0" /> முதலீட்டு எச்சரிக்கை (Statutory Notice)
                </div>
                <p className="mt-1 font-tamil text-xs text-foreground/90 leading-relaxed">
                  Money Pechu தளத்தில் வெளியிடப்படும் அனைத்து தகவல்களும் செய்திகள் மற்றும் நிதி அறிவு நோக்கத்திற்காக
                  மட்டுமே வழங்கப்படுகின்றன. முதலீடு தொடர்பான இறுதி முடிவுகளை எடுப்பதற்கு முன் செபி (SEBI) அங்கீகாரம்
                  பெற்ற தகுதிவாய்ந்த நிதி ஆலோசகரை அணுகவும்.
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-foreground border-b border-border pb-2">
                6. எங்களைத் தொடர்பு கொள்ள (Contact & Grievance Redressal)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                If you have questions regarding this Privacy Policy, wish to update your details, or request removal of your account:
              </p>
              <div className="mt-4 border border-border bg-card p-4 not-prose flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="font-bold text-sm">Money Pechu Grievance Officer</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Chennai, Tamil Nadu, India</p>
                </div>
                <a
                  href="mailto:support@moneypechu.com"
                  className="inline-flex items-center gap-1.5 bg-primary px-4 py-2 text-xs font-bold text-primary-foreground hover:bg-primary/90 w-fit"
                >
                  <Mail className="h-3.5 w-3.5" /> support@moneypechu.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
