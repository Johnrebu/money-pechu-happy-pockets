import { createServerFn } from "@tanstack/react-start";
import { booksData, type Book } from "@/data/books";

export interface QuizAnswers {
  goal: string;
  language: string;
  experience: string;
}

export interface RecommendationResult {
  success: boolean;
  book: Book;
  reasonTa: string;
  reasonEn: string;
  source: "ai-gateway" | "curated-description-match";
}

/**
 * Fallback deterministic matching based strictly on the official book descriptions.
 * Guarantees that the quiz never breaks even when offline or when LOVABLE_API_KEY is not configured.
 */
function getCuratedBookRecommendation(answers: QuizAnswers): { book: Book; reasonTa: string; reasonEn: string } {
  const { goal, language } = answers;
  const isTamil = language === "tamil" || language === "either" || !language;

  // 1. Stock Market & Long-Term Wealth
  if (goal === "stocks") {
    if (isTamil) {
      const book = booksData.find((b) => b.id === "1") || booksData[0];
      return {
        book,
        reasonTa: "பங்குச் சந்தையில் முதலீடு செய்து நீண்டகாலத்தில் மிகப்பெரிய செல்வத்தை ஈட்டுவதற்கான அடிப்படை மற்றும் நடைமுறை உத்திகளை இந்த நூல் எளிய தமிழில் விளக்குகிறது.",
        reasonEn: "Focuses on foundational and practical strategies for investing in the stock market to compound extraordinary long-term wealth.",
      };
    } else {
      const book = booksData.find((b) => b.id === "2") || booksData[1];
      return {
        book,
        reasonTa: "மதிப்பு முதலீடு (value investing), சந்தை சுழற்சிகள் மற்றும் மல்டிபேக்கர் பங்குகளை ஒழுங்குடன் கண்டறியும் முழுமையான ஆங்கில வழிகாட்டி.",
        reasonEn: "The definitive English guide to value investing, understanding market cycles, and identifying multibagger stocks with disciplined allocation.",
      };
    }
  }

  // 2. Mutual Funds & Systematic SIP
  if (goal === "mutual_funds") {
    if (isTamil) {
      const book = booksData.find((b) => b.id === "9") || booksData[8];
      return {
        book,
        reasonTa: "மியூச்சுவல் ஃபண்ட் என்றால் என்ன, SIP முதலீடு செய்வது எப்படி மற்றும் முதலீட்டு அபாயங்களை எவ்வாறு குறைப்பது என்பதற்கான விரிவான தமிழ் நூல்.",
        reasonEn: "Covers what mutual funds are, how to start systematic SIP investments, and proven methods to reduce market risk.",
      };
    } else {
      const book = booksData.find((b) => b.id === "10") || booksData[9];
      return {
        book,
        reasonTa: "டெட் ஃபண்டுகள், ஈக்விட்டி ஃபண்டுகள், இன்டெக்ஸ் முதலீடு மற்றும் வரி சேமிக்கும் போர்ட்ஃபோலியோ உருவாக்கம் பற்றிய விரிவான கையேடு.",
        reasonEn: "The complete investor handbook covering debt funds, equity funds, index investing, and tax-efficient portfolio building.",
      };
    }
  }

  // 3. Savings, Debt Freedom & Financial Habits
  if (goal === "savings_debt") {
    if (isTamil) {
      const book = booksData.find((b) => b.id === "3") || booksData[2];
      return {
        book,
        reasonTa: "சேமிப்பு, கடன் மேலாண்மை மற்றும் பணத்தைப் பெருக்கும் முதலீட்டுக் கலை குறித்த எளிய நடைமுறை விளக்கங்களை இந்நூல் வழங்குகிறது.",
        reasonEn: "Provides clear, accessible explanations on disciplined savings, debt management, and the practical art of multiplying money.",
      };
    } else {
      const book = booksData.find((b) => b.id === "4") || booksData[3];
      return {
        book,
        reasonTa: "பணவியல் மனநிலை, கூட்டு வட்டி (compounding), பணவீக்க பாதுகாப்பு மற்றும் நிலையான செல்வ உருவாக்கம் பற்றிய மாற்றுக் கண்ணோட்டம்.",
        reasonEn: "Transforms your mindset on money, compounding interest, inflation hedging, and sustainable wealth generation.",
      };
    }
  }

  // 4. Financial Independence & Passive Income
  if (goal === "financial_independence") {
    const book = booksData.find((b) => b.id === "6") || booksData[5];
    return {
      book,
      reasonTa: "நிதி சுதந்திரம், செயலற்ற வருமான வழிகள் (passive income) மற்றும் தினசரி வேலைச் சுழற்சியிலிருந்து விடுதலை பெறுவதற்கான உத்திகளை விளக்குகிறது.",
      reasonEn: "Directly addresses achieving financial independence, building passive income streams, and escaping the perpetual rat race.",
    };
  }

  // 5. Children & Family Financial Literacy
  if (goal === "kids") {
    const book = booksData.find((b) => b.id === "7") || booksData[6];
    return {
      book,
      reasonTa: "குழந்தைகளுக்கு சிறுவயதிலேயே சேமிப்பு, பணத்தின் மதிப்பு மற்றும் நிதிப் பொறுப்புணர்வை வளர்க்கும் வண்ணமயமான வழிகாட்டி.",
      reasonEn: "A colorful, engaging guide to cultivate healthy saving habits, the true value of money, and financial responsibility in children early.",
    };
  }

  // 6. Leadership, History & Life Lessons
  if (goal === "leadership_biography") {
    if (isTamil) {
      const book = booksData.find((b) => b.id === "12") || booksData[11];
      return {
        book,
        reasonTa: "இந்திய பொருளாதார சீர்திருத்தங்களின் சிற்பி டாக்டர். மன்மோகன்சிங் அவர்களின் வரலாற்று சாதனைகள் மற்றும் பொருளாதார கொள்கைகளை விளக்கும் நூல்.",
        reasonEn: "Details the economic reforms, visionary policies, and historic achievements of Dr. Manmohan Singh.",
      };
    } else {
      const book = booksData.find((b) => b.id === "5") || booksData[4];
      return {
        book,
        reasonTa: "30 தொலைநோக்குப் பார்வை கொண்ட தலைவர்கள் மற்றும் சிந்தனையாளர்களிடமிருந்து தனிநபர் மற்றும் அறிவுசார் வளர்ச்சிக்கான படிப்பினைகளை வழங்குகிறது.",
        reasonEn: "Features profound insights and lessons drawn from 30 visionary leaders and thinkers that inspire personal and intellectual growth.",
      };
    }
  }

  // Default fallback
  const defaultBook = isTamil ? booksData[0] : booksData[1];
  return {
    book: defaultBook,
    reasonTa: defaultBook.description,
    reasonEn: "Recommended based on your investment goals and our curated financial catalog.",
  };
}

/**
 * Server Function: Recommends best-fit Money Pechu book using Lovable AI Gateway
 * Keep LOVABLE_API_KEY secure on the server side per AGENTS.md Lovable rules.
 */
export const recommendBookFn = createServerFn({ method: "POST" })
  .validator((data: { answers: QuizAnswers }) => data)
  .handler(async ({ data }): Promise<RecommendationResult> => {
    const { answers } = data;
    const apiKey = process.env.LOVABLE_API_KEY || process.env.OPENAI_API_KEY;

    if (apiKey) {
      try {
        const booksPrompt = booksData
          .map(
            (b) =>
              `ID: ${b.id}\nTitle: ${b.title}\nLanguage: ${b.titleTa ? "Tamil" : "English"}\nCategory: ${b.category}\nOfficial Description: ${b.description}`
          )
          .join("\n\n");

        const payload = {
          model: "google/gemini-2.5-flash",
          messages: [
            {
              role: "system",
              content: `You are an expert financial book advisor for Money Pechu by economist Anand Srinivasan.
You must recommend the SINGLE best-fit book from this exact list based ONLY on the reader's money goals and the official book descriptions.
Do NOT invent or extrapolate facts not present in the book descriptions.

Official Book Catalog:
${booksPrompt}

Your response must be valid JSON matching this schema:
{
  "bookId": "string (the exact ID of the recommended book)",
  "reasonTa": "string (1-2 sentences in Tamil explaining why this matches their answers based strictly on the description)",
  "reasonEn": "string (1-2 sentences in English explaining why this matches their answers based strictly on the description)"
}`,
            },
            {
              role: "user",
              content: `The reader answered the money goal quiz:
1. Primary Money Goal: ${answers.goal}
2. Preferred Language: ${answers.language}
3. Experience Level: ${answers.experience}

Recommend the single best-fit book and explain why using ONLY its official description. Return JSON only.`,
            },
          ],
          response_format: { type: "json_object" },
          temperature: 0.2,
        };

        const gatewayUrls = [
          "https://gateway.lovable.dev/v1/chat/completions",
          "https://ai.lovable.dev/v1/chat/completions",
        ];

        let response: Response | null = null;
        for (const url of gatewayUrls) {
          try {
            response = await fetch(url, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify(payload),
            });
            if (response.ok) break;
          } catch {
            // Try next URL
          }
        }

        if (response && response.ok) {
          const result = await response.json();
          const content = result.choices?.[0]?.message?.content;
          if (content) {
            const parsed = typeof content === "string" ? JSON.parse(content) : content;
            const matchedBook = booksData.find((b) => b.id === String(parsed.bookId));
            if (matchedBook) {
              return {
                success: true,
                book: matchedBook,
                reasonTa: parsed.reasonTa || matchedBook.description,
                reasonEn: parsed.reasonEn || "Recommended by Money Pechu AI based strictly on the book's official description.",
                source: "ai-gateway",
              };
            }
          }
        }
      } catch (err) {
        console.warn("[AI Gateway] Falling back to description match:", err);
      }
    }

    // Graceful fallback to deterministic description matching
    const curated = getCuratedBookRecommendation(answers);
    return {
      success: true,
      book: curated.book,
      reasonTa: curated.reasonTa,
      reasonEn: curated.reasonEn,
      source: "curated-description-match",
    };
  });
