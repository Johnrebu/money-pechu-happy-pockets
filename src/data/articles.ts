export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryTa: string;
  date: string;
  image: string;
  readTime: string;
}

export const articlesData: Article[] = [
  {
    id: "1",
    slug: "/domestic-news/increase-in-advertising-expenditure-in-the-fmcg-sector-due-to-an-improved-economic-environment",
    title: "பொருளாதார சூழல் மேம்பாட்டினால் FMCG துறையில் விளம்பர செலவுகள் அதிகரிப்பு",
    excerpt: "செப்டம்பர் மாதத்துடன் முடிவடைந்த காலாண்டில், முன்னணி FMCG நிறுவனங்கள் தங்கள் விளம்பரச் செலவுகளை அதிகரித்துள்ளன. மேக்ரோ பொருளாதாரச் சூழல் மேம்பட்டு, பண்டிகைக் கால விற்பனை சூடுபிடித்துள்ள நிலையில் நிறுவனங்களின் நிதி நிலை வலுவடைந்துள்ளது.",
    category: "Domestic Economy",
    categoryTa: "உள்நாட்டு சந்தை",
    date: "November 10, 2026",
    image: "/site-assets/dad2b653c52d6531.webp",
    readTime: "3 min read",
  },
  {
    id: "2",
    slug: "/international-news/us-dow-rises-by-1100-points-following-a-drop-in-crude-oil-prices",
    title: "கச்சா எண்ணெய் விலைச் சரிவினால் அமெரிக்க டவ் 1,100 புள்ளிகள் உயர்வு",
    excerpt: "சர்வதேச சந்தையில் கச்சா எண்ணெய் விலை சரிந்ததைத் தொடர்ந்து அமெரிக்க பங்குச் சந்தைக் குறியீடான டவ் ஜோன்ஸ் 1,100 புள்ளிகளுக்கு மேல் உயர்ந்து புதிய உச்சத்தை எட்டியுள்ளது.",
    category: "Global Markets",
    categoryTa: "சர்வதேச சந்தை",
    date: "November 10, 2026",
    image: "/site-assets/585836d5cbcc3596.webp",
    readTime: "4 min read",
  },
  {
    id: "3",
    slug: "/domestic-news/tata-group-what-did-n-chandrasekaran-and-mehli-mistry-discuss",
    title: "டாடா குழுமம்: என். சந்திரசேகரனும் மெஹ்லி மிஸ்திரியும் என்ன பேசினார்கள்?",
    excerpt: "டாடா சன்ஸ் தலைவர் என். சந்திரசேகரன் மற்றும் மெஹ்லி மிஸ்திரி இடையே நடைபெற்ற சமீபத்திய சந்திப்பு இந்திய வர்த்தக வட்டாரத்தில் பெரும் கவனத்தை ஈர்த்துள்ளது.",
    category: "Corporate",
    categoryTa: "நிறுவனச் செய்திகள்",
    date: "November 10, 2026",
    image: "/site-assets/e93aac98ff138df2.webp",
    readTime: "4 min read",
  },
  {
    id: "4",
    slug: "/international-news/pressure-on-gold-prices-likely-to-persist-due-to-the-iran-conflict-and-inflation-concerns",
    title: "ஈரான் போர், பணவீக்க கவலைகளால் தங்கம் விலை மீதான அழுத்தம் நீடிக்க வாய்ப்பு",
    excerpt: "மத்திய கிழக்கு பதற்றங்கள் மற்றும் உலகளாவிய பணவீக்க அச்சங்கள் காரணமாக முதலீட்டாளர்கள் தங்கத்தை பாதுகாப்பான முதலீடாக நாடுவதால் தங்கம் விலையில் கூடுதல் நகர்வுகள் ஏற்படுகின்றன.",
    category: "Gold & Commodities",
    categoryTa: "தங்கம் & கமாடிட்டி",
    date: "November 10, 2026",
    image: "/site-assets/4a1614f8ea559a40.webp",
    readTime: "5 min read",
  },
  {
    id: "5",
    slug: "/international-news/berkshire-executes-record-level-share-buybacks",
    title: "சாதனை அளவிலான பங்குகளைத் திரும்ப வாங்கிய பெர்க்ஷயர்",
    excerpt: "வாரன் பஃபெட்டின் பெர்க்ஷயர் ஹாத்வே நிறுவனம் நடப்புக் காலாண்டில் சாதனை அளவிலான பங்குகளைத் திரும்பப் பெற்றுள்ளது, நிறுவனத்தின் பண கையிருப்பு வரலாற்று உச்சத்தை எட்டியுள்ளது.",
    category: "Value Investing",
    categoryTa: "முதலீட்டு உலகம்",
    date: "November 10, 2026",
    image: "/site-assets/3f72159aa48d53d2.webp",
    readTime: "3 min read",
  },
  {
    id: "6",
    slug: "/domestic-news/stock-markets-ended-on-a-balanced-note-on-diwali",
    title: "தீபாவளியன்று சமநிலையில் முடிவடைந்த பங்கு சந்தைகள்",
    excerpt: "தீபாவளி சிறப்பு முஹுரத் வர்த்தகத்தில் இந்தியப் பங்குச் சந்தைகள் சமநிலையில் நிறைவடைந்தன. சில்லறை முதலீட்டாளர்களின் பங்களிப்பு குறிப்பிடத்தக்க அளவில் அதிகரித்துள்ளது.",
    category: "Stock Market",
    categoryTa: "பங்குச் சந்தை",
    date: "November 10, 2026",
    image: "/site-assets/875086d77366938a.webp",
    readTime: "3 min read",
  },
];

