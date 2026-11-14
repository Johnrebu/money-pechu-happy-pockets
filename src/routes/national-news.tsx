import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/national-news.css?raw";

export const Route = createFileRoute("/national-news")({
  head: () => ({ meta: [{ title: "National News: Latest India Headlines \u0026 Breaking Updates" }] }),
  staticData: { importedDocument: { html: { "lang": "en-US" }, body: { "className": "page page-id-39836 cm-right-sidebar cm-normal-container wide cm-started-content", "data-site-import-responsive-incomplete": "scroll" } } },
  component: Index,
});

function Index() {
  useImportedLayout();
  return (
    <>
      <style>{`@layer imported-inline {\n${capturedCSS}\n}`}</style>
      <div className="site [max-width:100%] [@media_screen_and_(max-width:1190px)]:[width:100%]" id="page">
        <a className={"screen-reader-text wrap-normal! [overflow:hidden] [&:focus]:top-[5px]"} href="#main">Skip to content</a>
        <Header />
        <div className="cm-content" id="cm-content">
          <div className="cm-container">
            <div className="cm-row gap-y-[60px]">
              <div className="cm-primary" id="cm-primary">
                <div className="cm-posts clearfix gap-[20px]">
                  <ImportedArticle />
                </div>
              </div>
              <div className="cm-secondary" id="cm-secondary">
                <aside className="widget_text widget" id="custom_html-4">
                  <div>
                    <div className="hero items-center justify-center">
                      <a className="donate-btn" href="https://savithrigorakshnasamithi.in/" target="+blank">{"\n  "}<span className="icon-circle items-center justify-center w-[43px]">{"\n    "}<i className="fas fa-hand-holding-heart" />{"\n  "}</span>
        DONATE NOW
      </a>
                    </div>
                  </div>
                </aside>
                <ImportedAside />
                <ImportedAside2 />
              </div>
            </div>
          </div>
        </div>
        <Footer />
        <a style={{ display: "none" }} href="#cm-masthead" id="scroll-up">
          <i className="fa fa-chevron-up items-center justify-center w-[48px]" />
        </a>
      </div>
      <div className={"screen-reader-text wrap-normal! [overflow:hidden] [&:focus]:top-[5px]"} role="status" />
    </>
  );
}

function ImportedHeader() {
  return (
    <header className="cm-header-builder cm-layout-1-style-1 cm-full-width" id="cm-masthead">
      <div className="cm-row cm-desktop-row cm-main-header">
        <div className="cm-header-top-row">
          <div className="cm-container">
            <div className="cm-top-row items-center justify-between">
              <div className="cm-header-left-col items-center gap-[16px]">
                <div>
                  <div style={{ fontFamily: "monospace", textAlign: "left" }} id="time">Wed Nov 11 2026 04:17:47</div>
                </div>
              </div>
              <div className="cm-header-center-col items-center gap-[16px]" />
              <div className="cm-header-right-col items-center gap-[16px]">
                <div className="social-icons header-social-icons social-separator-pipe items-center gap-[14px]"><a href="https://www.facebook.com/MoneyPechu/" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-facebook" />{"\n\t\t\t\t"}</a><a href="https://x.com/PechuMoney" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-x-twitter" />{"\n\t\t\t\t"}</a><a href="https://www.instagram.com/moneypechu/" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-square-instagram" />{"\n\t\t\t\t"}</a><a href="/youtube-channels" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-youtube" />{"\n\t\t\t\t"}</a></div>
              </div>
            </div>
          </div>
        </div>
        <div className="cm-header-main-row">
          <div className="cm-container">
            <div className="cm-main-row items-center justify-between">
              <div className="cm-header-left-col items-center basis-[30%] gap-[16px]">
                <div className="cm-site-branding">
                  <a href="/" rel="home">
                    <img width="957" height="222" src="/site-assets/311a9e9da1ba3adb.png" alt="Money Pechu" decoding="async" fetchPriority="high" srcSet="/site-assets/311a9e9da1ba3adb.png 957w, /site-assets/642fc880f1317438.png 800w, /site-assets/4ce8828020dfe359.png 600w, /site-assets/0092a896bb0855ce.png 300w, /site-assets/bd719b6c1c926f02.png 768w" sizes="(max-width: 957px) 100vw, 957px" />
                  </a>
                </div>
              </div>
              <div className="cm-header-center-col items-center">
                <section className="widget widget-header-sidebar-2 widget_text" id="text-6">
                  <div>
                    <div className="mp-marquee-bar">
                      <div className="mp-marquee-inner">
                        <span className="mp-marquee-label">Latest:</span>
                        <div className="mp-marquee-outer">
                          <div className="mp-marquee-track" style={{ animationDuration: "52s" } as CSSProperties}>
                            <span className="mp-item">
                              <a href="/premium-ta/beyond-wooden-clogs-the-next-stage-in-crocs-evolution">மரக்காலணிகளுக்கு அப்பால்: க்ராக்ஸின் அடுத்த கட்ட வளர்ச்சி</a>
                            </span>
                            <span className="mp-item">
                              <a href="/premium-en/beyond-clogs-crocs-builds-its-next-growth-story">Beyond Clogs: Crocs Builds Its Next Growth Story </a>
                            </span>
                            <span className="mp-item">
                              <a href="/domestic-news/increase-in-advertising-expenditure-in-the-fmcg-sector-due-to-an-improved-economic-environment">பொருளாதார சூழல் மேம்பாட்டினால் FMCG துறையில் விளம்பர செலவுகள் அதிகரிப்பு</a>
                            </span>
                            <span className="mp-item">
                              <a href="/international-news/us-dow-rises-by-1100-points-following-a-drop-in-crude-oil-prices">கச்சா எண்ணெய் விலைச் சரிவினால் அமெரிக்க டவ் 1,100 புள்ளிகள் உயர்வு</a>
                            </span>
                            <span className="mp-item">
                              <a href="/domestic-news/tata-group-what-did-n-chandrasekaran-and-mehli-mistry-discuss">டாடா குழுமம்: என். சந்திரசேகரனும் மெஹ்லி மிஸ்திரியும் என்ன பேசினார்கள்?</a>
                            </span>
                            <span className="mp-item">
                              <a href="/domestic-news/indias-grand-diwali-shopping-experiences">இந்தியாவின் பிரம்மாண்டமான தீபாவளி ஷாப்பிங் அனுபவங்கள்</a>
                            </span>
                            <span className="mp-item">
                              <a href="/international-news/pressure-on-gold-prices-likely-to-persist-due-to-the-iran-conflict-and-inflation-concerns">ஈரான் போர், பணவீக்க கவலைகளால் தங்கம் விலை மீதான அழுத்தம் நீடிக்க வாய்ப்பு</a>
                            </span>
                            <span className="mp-item">
                              <a href="/international-news/berkshire-executes-record-level-share-buybacks">சாதனை அளவிலான பங்குகளைத் திரும்ப வாங்கிய பெர்க்ஷயர்</a>
                            </span>
                            <span className="mp-item">
                              <a href="/domestic-news/titan-expects-record-breaking-sales-during-the-festive-season">பண்டிகைக் காலத்தில் சாதனை அளவிலான விற்பனையை எதிர்பார்க்கும் டைட்டன்</a>
                            </span>
                            <span className="mp-item">
                              <a href="/domestic-news/stock-markets-ended-on-a-balanced-note-on-diwali">தீபாவளியன்று சமநிலையில் முடிவடைந்த பங்கு சந்தைகள்</a>
                            </span>
                            <span className="mp-item">
                              <a href="/premium-ta/beyond-wooden-clogs-the-next-stage-in-crocs-evolution">மரக்காலணிகளுக்கு அப்பால்: க்ராக்ஸின் அடுத்த கட்ட வளர்ச்சி</a>
                            </span>
                            <span className="mp-item">
                              <a href="/premium-en/beyond-clogs-crocs-builds-its-next-growth-story">Beyond Clogs: Crocs Builds Its Next Growth Story </a>
                            </span>
                            <span className="mp-item">
                              <a href="/domestic-news/increase-in-advertising-expenditure-in-the-fmcg-sector-due-to-an-improved-economic-environment">பொருளாதார சூழல் மேம்பாட்டினால் FMCG துறையில் விளம்பர செலவுகள் அதிகரிப்பு</a>
                            </span>
                            <span className="mp-item">
                              <a href="/international-news/us-dow-rises-by-1100-points-following-a-drop-in-crude-oil-prices">கச்சா எண்ணெய் விலைச் சரிவினால் அமெரிக்க டவ் 1,100 புள்ளிகள் உயர்வு</a>
                            </span>
                            <span className="mp-item">
                              <a href="/domestic-news/tata-group-what-did-n-chandrasekaran-and-mehli-mistry-discuss">டாடா குழுமம்: என். சந்திரசேகரனும் மெஹ்லி மிஸ்திரியும் என்ன பேசினார்கள்?</a>
                            </span>
                            <span className="mp-item">
                              <a href="/domestic-news/indias-grand-diwali-shopping-experiences">இந்தியாவின் பிரம்மாண்டமான தீபாவளி ஷாப்பிங் அனுபவங்கள்</a>
                            </span>
                            <span className="mp-item">
                              <a href="/international-news/pressure-on-gold-prices-likely-to-persist-due-to-the-iran-conflict-and-inflation-concerns">ஈரான் போர், பணவீக்க கவலைகளால் தங்கம் விலை மீதான அழுத்தம் நீடிக்க வாய்ப்பு</a>
                            </span>
                            <span className="mp-item">
                              <a href="/international-news/berkshire-executes-record-level-share-buybacks">சாதனை அளவிலான பங்குகளைத் திரும்ப வாங்கிய பெர்க்ஷயர்</a>
                            </span>
                            <span className="mp-item">
                              <a href="/domestic-news/titan-expects-record-breaking-sales-during-the-festive-season">பண்டிகைக் காலத்தில் சாதனை அளவிலான விற்பனையை எதிர்பார்க்கும் டைட்டன்</a>
                            </span>
                            <span className="mp-item">
                              <a href="/domestic-news/stock-markets-ended-on-a-balanced-note-on-diwali">தீபாவளியன்று சமநிலையில் முடிவடைந்த பங்கு சந்தைகள்</a>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
              <div className="cm-header-right-col items-center gap-[16px]">
                <nav className="cm-secondary-nav menu" id="cm-secondary-nav">
                  <ul className="flex-wrap" id="cm-secondary-menu">
                    <li className="mesecondry menu-item justify-between" id="menu-item-37637">
                      <a href="/account">Login</a>
                    </li>
                    <li className="mesecondry menu-item justify-between" id="menu-item-37645">
                      <a href="/pricing">Subscribe Now</a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
        <div className="sticky-wrapper" style={{ height: "49px" }} id="sticky-wrapper" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"is-sticky\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"is-sticky\"],\"removed\":[],\"threshold\":633}}"} data-site-import-responsive="85">
          <div className="cm-header-bottom-row">
            <div className="cm-container">
              <div className="cm-bottom-row">
                <div className="cm-header-left-col">
                  <nav className="cm-primary-nav" id="cm-primary-nav">
                    <ul className="menu-scrollbar" id="cm-primary-menu" data-site-import-responsive="91">
                      <li className="menu-item current-menu-item" id="menu-item-677">
                        <a aria-current="page" href="#">உள்நாட்டு செய்திகள்</a>
                      </li>
                      <li className="menu-item" id="menu-item-39897">
                        <a href="/international-news">சர்வதேச செய்திகள்</a>
                      </li>
                      <li className="menu-item" id="menu-item-679">
                        <a href="/premium">பிரீமியம்</a>
                      </li>
                      <li className="menu-item" id="menu-item-35310">
                        <a href="/books">புத்தகங்கள் (Books)</a>
                      </li>
                      <li className="menu-item" id="menu-item-35405">
                        <a href="/archives">Archives</a>
                      </li>
                      <li className="menu-item" id="menu-item-35833">
                        <a href="/cart"><img className="book-cart" src="/site-assets/46fc2bb46517c2cb.png" /> Cart <span /></a>
                      </li>
                    </ul>
                  </nav>
                </div>
                <div className="cm-header-center-col" />
                <div className="cm-header-right-col">
                  <div className="cm-top-search">
                    <i className="fa fa-search search-top" />
                    <div className="search-form-top">
                      <form className="search-form clearfix mp-autosuggest-form" method="get" role="search">
                        <div className="search-wrap"><input className="s" type="search" name="s" defaultValue="" placeholder="Search" autoComplete="off" aria-autocomplete="list" /><button className="search-icon" type="submit" /></div>
                        <div className="mp-title-suggestions" role="listbox" hidden />
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="cm-row cm-mobile-row">
        <div className="cm-header-main-row">
          <div className="cm-container">
            <div className="cm-main-row items-center justify-between">
              <div className="cm-header-left-col items-center basis-[30%] gap-[16px]">
                <div className="cm-site-branding">
                  <a href="/" rel="home">
                    <img width="957" height="222" src="/site-assets/311a9e9da1ba3adb.png" alt="Money Pechu" decoding="async" srcSet="/site-assets/311a9e9da1ba3adb.png 957w, /site-assets/642fc880f1317438.png 800w, /site-assets/4ce8828020dfe359.png 600w, /site-assets/0092a896bb0855ce.png 300w, /site-assets/bd719b6c1c926f02.png 768w" sizes="(max-width: 957px) 100vw, 957px" />
                  </a>
                </div>
              </div>
              <div className="cm-header-center-col items-center">
                <aside className="widget clearfix" id="nav_menu-3">
                  <div>
                    <ul className="menu" id="menu-user-login">
                      <li className="mesecondry menu-item">
                        <a href="/account">Login</a>
                      </li>
                      <li className="mesecondry menu-item">
                        <a href="/pricing">Subscribe Now</a>
                      </li>
                    </ul>
                  </div>
                </aside>
              </div>
              <div className="cm-header-right-col items-center gap-[16px]">
                <div>
                  <button className="cm-menu-toggle" type="button" aria-expanded="false" aria-label="Menu">{"\n\t\t"}<svg className="cm-icon cm-icon--bars [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21 19H3a1 1 0 0 1 0-2h18a1 1 0 0 1 0 2Zm0-6H3a1 1 0 0 1 0-2h18a1 1 0 0 1 0 2Zm0-6H3a1 1 0 0 1 0-2h18a1 1 0 0 1 0 2Z" /></svg>{"\t\t"}<svg className="cm-icon cm-icon--x-mark [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="m13.4 12 8.3-8.3c.4-.4.4-1 0-1.4s-1-.4-1.4 0L12 10.6 3.7 2.3c-.4-.4-1-.4-1.4 0s-.4 1 0 1.4l8.3 8.3-8.3 8.3c-.4.4-.4 1 0 1.4.2.2.4.3.7.3s.5-.1.7-.3l8.3-8.3 8.3 8.3c.2.2.5.3.7.3s.5-.1.7-.3c.4-.4.4-1 0-1.4L13.4 12z" /></svg>{"\t"}</button>
                  <nav className="cm-mobile-nav cm-mobile-open-container [@media(max-width:768px)]:[filter:drop-shadow(rgba(153,153,153,0.1)_0px_4px_18px)] [@media(max-width:768px)]:[left:0px] [@media(max-width:768px)]:[right:0px] [@media(max-width:768px)]:[top:100%] [@media(max-width:768px)]:[width:100%]" id="cm-mobile-nav">
                    <div className="cm-mobile-header-row" id="cm-mobile-header-row">
                      <ul className="cm-mobile-menu" id="cm-mobile-menu">
                        <li className="menu-item current-menu-item flex-wrap">
                          <a aria-current="page" href="#">உள்நாட்டு செய்திகள்</a>
                        </li>
                        <li className="menu-item flex-wrap">
                          <a href="/international-news">சர்வதேச செய்திகள்</a>
                        </li>
                        <li className="menu-item flex-wrap">
                          <a href="/premium">பிரீமியம்</a>
                        </li>
                        <li className="menu-item flex-wrap">
                          <a href="/books">புத்தகங்கள் (Books)</a>
                        </li>
                        <li className="menu-item flex-wrap">
                          <a href="/archives">Archives</a>
                        </li>
                        <li className="menu-item flex-wrap">
                          <a href="/cart"><img className="book-cart" src="/site-assets/46fc2bb46517c2cb.png" /> Cart <span /></a>
                        </li>
                      </ul>
                    </div>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="sticky-wrapper" style={{ height: "0px" }} id="sticky-wrapper" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"is-sticky\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"is-sticky\"],\"removed\":[],\"threshold\":633}}"} data-site-import-responsive="715">
          <div className="cm-header-bottom-row">
            <div className="cm-container">
              <div className="cm-bottom-row">
                <div className="cm-header-left-col">
                  <section className="widget widget-header-sidebar-2 widget_text" id="text-6">
                    <div>
                      <div className="mp-marquee-bar">
                        <div className="mp-marquee-inner">
                          <span className="mp-marquee-label">Latest:</span>
                          <div className="mp-marquee-outer">
                            <div className="mp-marquee-track" style={{ animationDuration: "52s" } as CSSProperties}>
                              <span className="mp-item">
                                <a href="/premium-ta/beyond-wooden-clogs-the-next-stage-in-crocs-evolution">மரக்காலணிகளுக்கு அப்பால்: க்ராக்ஸின் அடுத்த கட்ட வளர்ச்சி</a>
                              </span>
                              <span className="mp-item">
                                <a href="/premium-en/beyond-clogs-crocs-builds-its-next-growth-story">Beyond Clogs: Crocs Builds Its Next Growth Story </a>
                              </span>
                              <span className="mp-item">
                                <a href="/domestic-news/increase-in-advertising-expenditure-in-the-fmcg-sector-due-to-an-improved-economic-environment">பொருளாதார சூழல் மேம்பாட்டினால் FMCG துறையில் விளம்பர செலவுகள் அதிகரிப்பு</a>
                              </span>
                              <span className="mp-item">
                                <a href="/international-news/us-dow-rises-by-1100-points-following-a-drop-in-crude-oil-prices">கச்சா எண்ணெய் விலைச் சரிவினால் அமெரிக்க டவ் 1,100 புள்ளிகள் உயர்வு</a>
                              </span>
                              <span className="mp-item">
                                <a href="/domestic-news/tata-group-what-did-n-chandrasekaran-and-mehli-mistry-discuss">டாடா குழுமம்: என். சந்திரசேகரனும் மெஹ்லி மிஸ்திரியும் என்ன பேசினார்கள்?</a>
                              </span>
                              <span className="mp-item">
                                <a href="/domestic-news/indias-grand-diwali-shopping-experiences">இந்தியாவின் பிரம்மாண்டமான தீபாவளி ஷாப்பிங் அனுபவங்கள்</a>
                              </span>
                              <span className="mp-item">
                                <a href="/international-news/pressure-on-gold-prices-likely-to-persist-due-to-the-iran-conflict-and-inflation-concerns">ஈரான் போர், பணவீக்க கவலைகளால் தங்கம் விலை மீதான அழுத்தம் நீடிக்க வாய்ப்பு</a>
                              </span>
                              <span className="mp-item">
                                <a href="/international-news/berkshire-executes-record-level-share-buybacks">சாதனை அளவிலான பங்குகளைத் திரும்ப வாங்கிய பெர்க்ஷயர்</a>
                              </span>
                              <span className="mp-item">
                                <a href="/domestic-news/titan-expects-record-breaking-sales-during-the-festive-season">பண்டிகைக் காலத்தில் சாதனை அளவிலான விற்பனையை எதிர்பார்க்கும் டைட்டன்</a>
                              </span>
                              <span className="mp-item">
                                <a href="/domestic-news/stock-markets-ended-on-a-balanced-note-on-diwali">தீபாவளியன்று சமநிலையில் முடிவடைந்த பங்கு சந்தைகள்</a>
                              </span>
                              <span className="mp-item">
                                <a href="/premium-ta/beyond-wooden-clogs-the-next-stage-in-crocs-evolution">மரக்காலணிகளுக்கு அப்பால்: க்ராக்ஸின் அடுத்த கட்ட வளர்ச்சி</a>
                              </span>
                              <span className="mp-item">
                                <a href="/premium-en/beyond-clogs-crocs-builds-its-next-growth-story">Beyond Clogs: Crocs Builds Its Next Growth Story </a>
                              </span>
                              <span className="mp-item">
                                <a href="/domestic-news/increase-in-advertising-expenditure-in-the-fmcg-sector-due-to-an-improved-economic-environment">பொருளாதார சூழல் மேம்பாட்டினால் FMCG துறையில் விளம்பர செலவுகள் அதிகரிப்பு</a>
                              </span>
                              <span className="mp-item">
                                <a href="/international-news/us-dow-rises-by-1100-points-following-a-drop-in-crude-oil-prices">கச்சா எண்ணெய் விலைச் சரிவினால் அமெரிக்க டவ் 1,100 புள்ளிகள் உயர்வு</a>
                              </span>
                              <span className="mp-item">
                                <a href="/domestic-news/tata-group-what-did-n-chandrasekaran-and-mehli-mistry-discuss">டாடா குழுமம்: என். சந்திரசேகரனும் மெஹ்லி மிஸ்திரியும் என்ன பேசினார்கள்?</a>
                              </span>
                              <span className="mp-item">
                                <a href="/domestic-news/indias-grand-diwali-shopping-experiences">இந்தியாவின் பிரம்மாண்டமான தீபாவளி ஷாப்பிங் அனுபவங்கள்</a>
                              </span>
                              <span className="mp-item">
                                <a href="/international-news/pressure-on-gold-prices-likely-to-persist-due-to-the-iran-conflict-and-inflation-concerns">ஈரான் போர், பணவீக்க கவலைகளால் தங்கம் விலை மீதான அழுத்தம் நீடிக்க வாய்ப்பு</a>
                              </span>
                              <span className="mp-item">
                                <a href="/international-news/berkshire-executes-record-level-share-buybacks">சாதனை அளவிலான பங்குகளைத் திரும்ப வாங்கிய பெர்க்ஷயர்</a>
                              </span>
                              <span className="mp-item">
                                <a href="/domestic-news/titan-expects-record-breaking-sales-during-the-festive-season">பண்டிகைக் காலத்தில் சாதனை அளவிலான விற்பனையை எதிர்பார்க்கும் டைட்டன்</a>
                              </span>
                              <span className="mp-item">
                                <a href="/domestic-news/stock-markets-ended-on-a-balanced-note-on-diwali">தீபாவளியன்று சமநிலையில் முடிவடைந்த பங்கு சந்தைகள்</a>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <div className="cm-header-center-col" />
                <div className="cm-header-right-col" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function ImportedArticle() {
  return (
    <article className="page status-publish" id="post-39836">
      <div className="cm-entry-summary">
        <div className="mzb-section mzb-section-48be9840 [transition:200ms]">
          <div className="mzb-container max-w-[1200px]">
            <div className="mzb-section-inner gap-y-[8px] [@media(max-width:62em)]:flex-wrap">
              <div className="mzb-column mzb-column-c646c2ef">
                <div className="mzb-column-inner [transition:200ms]">
                  <div className="mzb-section mzb-section-920b7adb [transition:200ms]">
                    <div className="mzb-container max-w-[1170px]">
                      <div className="mzb-section-inner gap-y-[8px] [@media(max-width:62em)]:flex-wrap">
                        <div className="mzb-column mzb-column-610f0a88">
                          <div className="mzb-column-inner [transition:200ms]">
                            <div className="mzb-featured-posts mzb-featured-posts-e715a413">
                              <div className="mzb-post-heading mzb-heading-layout-1-style-1" />
                              <div className="mzb-posts mzb-post-col--1 mzb-layout-1 mzb-layout-1-style-1 mzb-boxed mzb-post-col--full gap-[20px]">
                                <div className="mzb-post mzb-first-post--highlight [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px]">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/increase-in-advertising-expenditure-in-the-fmcg-sector-due-to-an-improved-economic-environment" title="பொருளாதார சூழல் மேம்பாட்டினால் FMCG துறையில் விளம்பர செலவுகள் அதிகரிப்பு">
                                      <img decoding="async" src="/site-assets/dad2b653c52d6531.webp" alt="பொருளாதார சூழல் மேம்பாட்டினால் FMCG துறையில் விளம்பர செலவுகள் அதிகரிப்பு" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom flex-1">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/increase-in-advertising-expenditure-in-the-fmcg-sector-due-to-an-improved-economic-environment">பொருளாதார சூழல் மேம்பாட்டினால் FMCG துறையில் விளம்பர செலவுகள் அதிகரிப்பு</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta items-center flex-wrap gap-[8px]">
                                      <span className="mzb-post-author">
                                        <img decoding="async" src="/site-assets/f6a91fdc21ba5a7a.jpg" alt="Moneypechu Editorial" />
                                        <a href="/author/bloguser">Moneypechu Editorial</a>
                                      </span>
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/increase-in-advertising-expenditure-in-the-fmcg-sector-due-to-an-improved-economic-environment">November 10, 2026 3:40 PM</a>
                                      </span>
                                    </div>
                                    <div className="mzb-entry-content">
                                      <div className="mzb-entry-summary">
                                        <p>செப்டம்பர் மாதத்துடன் முடிவடைந்த காலாண்டில், முன்னணி FMCG நிறுவனங்கள் தங்கள் விளம்பரச் செலவுகளை அதிகரித்துள்ளன. மேக்ரோ பொருளாதாரச் சூழல் மேம்பட்டு, பண்டிகைக் கால விற்பனை சூடுபிடித்துள்ள நிலையில்,</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="mzb-column mzb-column-2db1b31b" id="">
                          <div className="mzb-column-inner [transition:200ms]">
                            <div className="mzb-post-list mzb-post-list-441ff110 [container-type:inline-size]" id="fipostsec">
                              <div className="mzb-post-heading mzb-heading-layout-1-style-1" />
                              <div className="mzb-posts mzb-post-col--4 mzb-layout-1 mzb-layout-1-style-1 gap-[24px]">
                                <div className="mzb-post magazine-post--pos-left [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px]">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/tata-group-what-did-n-chandrasekaran-and-mehli-mistry-discuss" title="டாடா குழுமம்: என். சந்திரசேகரனும் மெஹ்லி மிஸ்திரியும் என்ன பேசினார்கள்?">
                                      <img decoding="async" src="/site-assets/e93aac98ff138df2.webp" alt="டாடா குழுமம்: என். சந்திரசேகரனும் மெஹ்லி மிஸ்திரியும் என்ன பேசினார்கள்?" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/tata-group-what-did-n-chandrasekaran-and-mehli-mistry-discuss">டாடா குழுமம்: என். சந்திரசேகரனும் மெஹ்லி மிஸ்திரியும் என்ன பேசினார்கள்?</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/tata-group-what-did-n-chandrasekaran-and-mehli-mistry-discuss">November 10, 2026 3:05 PM</a>
                                      </span>
                                    </div>
                                    <div className="mzb-entry-content" />
                                  </div>
                                </div>
                                <div className="mzb-post magazine-post--pos-left [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px]">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/indias-grand-diwali-shopping-experiences" title="இந்தியாவின் பிரம்மாண்டமான தீபாவளி ஷாப்பிங் அனுபவங்கள்">
                                      <img decoding="async" src="/site-assets/95221dbfdb92689a.webp" alt="இந்தியாவின் பிரம்மாண்டமான தீபாவளி ஷாப்பிங் அனுபவங்கள்" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/indias-grand-diwali-shopping-experiences">இந்தியாவின் பிரம்மாண்டமான தீபாவளி ஷாப்பிங் அனுபவங்கள்</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/indias-grand-diwali-shopping-experiences">November 10, 2026 2:56 PM</a>
                                      </span>
                                    </div>
                                    <div className="mzb-entry-content" />
                                  </div>
                                </div>
                                <div className="mzb-post magazine-post--pos-left [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px]">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/titan-expects-record-breaking-sales-during-the-festive-season" title="பண்டிகைக் காலத்தில் சாதனை அளவிலான விற்பனையை எதிர்பார்க்கும் டைட்டன்">
                                      <img decoding="async" src="/site-assets/f17a45325b0c0830.webp" alt="பண்டிகைக் காலத்தில் சாதனை அளவிலான விற்பனையை எதிர்பார்க்கும் டைட்டன்" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/titan-expects-record-breaking-sales-during-the-festive-season">பண்டிகைக் காலத்தில் சாதனை அளவிலான விற்பனையை எதிர்பார்க்கும் டைட்டன்</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/titan-expects-record-breaking-sales-during-the-festive-season">November 9, 2026 3:51 PM</a>
                                      </span>
                                    </div>
                                    <div className="mzb-entry-content" />
                                  </div>
                                </div>
                                <div className="mzb-post magazine-post--pos-left [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px]">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/stock-markets-ended-on-a-balanced-note-on-diwali" title="தீபாவளியன்று சமநிலையில் முடிவடைந்த பங்கு சந்தைகள்">
                                      <img decoding="async" src="/site-assets/c5af17f8cc445006.webp" alt="தீபாவளியன்று சமநிலையில் முடிவடைந்த பங்கு சந்தைகள்" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/stock-markets-ended-on-a-balanced-note-on-diwali">தீபாவளியன்று சமநிலையில் முடிவடைந்த பங்கு சந்தைகள்</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/stock-markets-ended-on-a-balanced-note-on-diwali">November 9, 2026 3:33 PM</a>
                                      </span>
                                    </div>
                                    <div className="mzb-entry-content" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: "16px" }} />
                  <div className="mzb-grid-module mzb-grid-module-b5838af0 mzb-layout-2 mzb-layout-2-style-1">
                    <div className="mzb-posts mzb-layout-2 mzb-layout-2-style-1 mzb-post-col--4 mzb-number-list__with-text">
                      <div className="mzb-post">
                        <div className="mzb-featured-image none [overflow:hidden]">
                          <a href="/domestic-news/noel-tata-to-retire-from-the-position-of-vice-chairman-of-titan" title="டைட்டன் துணைத் தலைவர் பதவியிலிருந்து ஓய்வு பெறும் நோயல் டாடா">
                            <img decoding="async" src="/site-assets/f17a45325b0c0830.webp" alt="டைட்டன் துணைத் தலைவர் பதவியிலிருந்து ஓய்வு பெறும் நோயல் டாடா" />
                            <div className="mzb-overlay pointer-events-none [inset:0px]" />
                          </a>
                        </div>
                        <div className="mzb-post-content gap-[12px] [@media(min-width:1200px)]:gap-[12px] [@media(min-width:768px)]:gap-[12px]">
                          <h6 className="mzb-post-title">
                            <a href="/domestic-news/noel-tata-to-retire-from-the-position-of-vice-chairman-of-titan">டைட்டன் துணைத் தலைவர் பதவியிலிருந்து ஓய்வு பெறும் நோயல் டாடா</a>
                          </h6>
                          <div className="mzb-post-entry-meta items-center flex-wrap gap-[8px]">
                            <span className="mzb-post-author">
                              <img decoding="async" src="/site-assets/f6a91fdc21ba5a7a.jpg" alt="Moneypechu Editorial" />
                              <a href="/author/bloguser">Moneypechu Editorial</a>
                            </span>
                            <span className="mzb-post-date items-center">
                              <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                              </svg>
                              <a href="/domestic-news/noel-tata-to-retire-from-the-position-of-vice-chairman-of-titan">November 7, 2026 3:12 PM</a>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="mzb-post">
                        <div className="mzb-featured-image none [overflow:hidden]">
                          <a href="/domestic-news/prices-of-eggs-and-chicken-meat-likely-to-rise-by-30-due-to-an-increase-in-the-cost-of-animal-feed" title="தீவனங்கள் விலை உயர்வால் முட்டை, கோழி இறைச்சி விலை 30% உயர வாய்ப்பு">
                            <img decoding="async" src="/site-assets/e535e2d75954e61b.webp" alt="தீவனங்கள் விலை உயர்வால் முட்டை, கோழி இறைச்சி விலை 30% உயர வாய்ப்பு" />
                            <div className="mzb-overlay pointer-events-none [inset:0px]" />
                          </a>
                        </div>
                        <div className="mzb-post-content gap-[12px] [@media(min-width:1200px)]:gap-[12px] [@media(min-width:768px)]:gap-[12px]">
                          <h6 className="mzb-post-title">
                            <a href="/domestic-news/prices-of-eggs-and-chicken-meat-likely-to-rise-by-30-due-to-an-increase-in-the-cost-of-animal-feed">தீவனங்கள் விலை உயர்வால் முட்டை, கோழி இறைச்சி விலை 30% உயர வாய்ப்பு</a>
                          </h6>
                          <div className="mzb-post-entry-meta items-center flex-wrap gap-[8px]">
                            <span className="mzb-post-author">
                              <img decoding="async" src="/site-assets/f6a91fdc21ba5a7a.jpg" alt="Moneypechu Editorial" />
                              <a href="/author/bloguser">Moneypechu Editorial</a>
                            </span>
                            <span className="mzb-post-date items-center">
                              <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                              </svg>
                              <a href="/domestic-news/prices-of-eggs-and-chicken-meat-likely-to-rise-by-30-due-to-an-increase-in-the-cost-of-animal-feed">November 6, 2026 3:44 PM</a>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="mzb-post">
                        <div className="mzb-featured-image none [overflow:hidden]">
                          <a href="/domestic-news/shares-of-tata-motors-and-ashok-leyland-rise-by-up-to-12" title="டாடா மோட்டார்ஸ் மற்றும் அசோக் லேலண்ட் பங்குகள் 12% வரை உயர்வு;">
                            <img decoding="async" src="/site-assets/da584885d3bb331b.webp" alt="டாடா மோட்டார்ஸ் மற்றும் அசோக் லேலண்ட் பங்குகள் 12% வரை உயர்வு;" />
                            <div className="mzb-overlay pointer-events-none [inset:0px]" />
                          </a>
                        </div>
                        <div className="mzb-post-content gap-[12px] [@media(min-width:1200px)]:gap-[12px] [@media(min-width:768px)]:gap-[12px]">
                          <h6 className="mzb-post-title">
                            <a href="/domestic-news/shares-of-tata-motors-and-ashok-leyland-rise-by-up-to-12">டாடா மோட்டார்ஸ் மற்றும் அசோக் லேலண்ட் பங்குகள் 12% வரை உயர்வு;</a>
                          </h6>
                          <div className="mzb-post-entry-meta items-center flex-wrap gap-[8px]">
                            <span className="mzb-post-author">
                              <img decoding="async" src="/site-assets/f6a91fdc21ba5a7a.jpg" alt="Moneypechu Editorial" />
                              <a href="/author/bloguser">Moneypechu Editorial</a>
                            </span>
                            <span className="mzb-post-date items-center">
                              <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                              </svg>
                              <a href="/domestic-news/shares-of-tata-motors-and-ashok-leyland-rise-by-up-to-12">November 6, 2026 3:31 PM</a>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="mzb-post">
                        <div className="mzb-featured-image none [overflow:hidden]">
                          <a href="/domestic-news/britannias-quarterly-profit-rises-by-10-8-to-726-crore" title="பிரிட்டானியா: லாபம் 10.8% அதிகரிப்பு">
                            <img decoding="async" src="/site-assets/8ad04bc6e9406e2a.jpg" alt="பிரிட்டானியா: லாபம் 10.8% அதிகரிப்பு" />
                            <div className="mzb-overlay pointer-events-none [inset:0px]" />
                          </a>
                        </div>
                        <div className="mzb-post-content gap-[12px] [@media(min-width:1200px)]:gap-[12px] [@media(min-width:768px)]:gap-[12px]">
                          <h6 className="mzb-post-title">
                            <a href="/domestic-news/britannias-quarterly-profit-rises-by-10-8-to-726-crore">பிரிட்டானியா: லாபம் 10.8% அதிகரிப்பு</a>
                          </h6>
                          <div className="mzb-post-entry-meta items-center flex-wrap gap-[8px]">
                            <span className="mzb-post-author">
                              <img decoding="async" src="/site-assets/f6a91fdc21ba5a7a.jpg" alt="Moneypechu Editorial" />
                              <a href="/author/bloguser">Moneypechu Editorial</a>
                            </span>
                            <span className="mzb-post-date items-center">
                              <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                              </svg>
                              <a href="/domestic-news/britannias-quarterly-profit-rises-by-10-8-to-726-crore">November 6, 2026 3:15 PM</a>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: "16px" }} />
                  <p style={{ fontSize: "16px" }} />
                  <p style={{ fontSize: "16px" }} />
                  <p style={{ fontSize: "16px" }} />
                  <p style={{ fontSize: "16px" }} />
                  <div className="mzb-section mzb-section-f9940b6f [transition:200ms]">
                    <div className="mzb-container max-w-[1170px]">
                      <div className="mzb-section-inner gap-y-[8px] [@media(max-width:62em)]:flex-wrap">
                        <div className="mzb-column mzb-column-08ef2df6">
                          <div className="mzb-column-inner [transition:200ms]">
                            <div className="mzb-featured-posts mzb-featured-posts-0ff79897">
                              <div className="mzb-post-heading mzb-heading-layout-1-style-1">
                                <h2 className="mzb-heading-text" />
                              </div>
                              <div className="mzb-posts mzb-post-col--1 mzb-layout-1 mzb-layout-1-style-1 mzb-boxed gap-[20px]">
                                <div className="mzb-post mzb-first-post--highlight">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/two-wheeler-sales-decline-by-28-4-in-october" title="அக்டோபரில் இரு சக்கர வாகன விற்பனை 28.4% சரிவு">
                                      <img decoding="async" src="/site-assets/c4f695adc27e7979.webp" alt="அக்டோபரில் இரு சக்கர வாகன விற்பனை 28.4% சரிவு" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom flex-1">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/two-wheeler-sales-decline-by-28-4-in-october">அக்டோபரில் இரு சக்கர வாகன விற்பனை 28.4% சரிவு</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta items-center flex-wrap gap-[8px]">
                                      <span className="mzb-post-author">
                                        <img decoding="async" src="/site-assets/f6a91fdc21ba5a7a.jpg" alt="Moneypechu Editorial" />
                                        <a href="/author/bloguser">Moneypechu Editorial</a>
                                      </span>
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/two-wheeler-sales-decline-by-28-4-in-october">November 5, 2026 4:10 PM</a>
                                      </span>
                                    </div>
                                  </div>
                                </div>
                                <div className="mzb-post">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/merger-of-happiest-minds-and-itc-infotech-in-november-2027" title="2027 நவம்பரில் ஹாப்பியஸ்ட் மைண்ட்ஸ் – ITC இன்ஃபோடெக் இணைப்பு">
                                      <img decoding="async" src="/site-assets/6ffbb940885a8f4f.webp" alt="2027 நவம்பரில் ஹாப்பியஸ்ட் மைண்ட்ஸ் – ITC இன்ஃபோடெக் இணைப்பு" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom flex-1">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/merger-of-happiest-minds-and-itc-infotech-in-november-2027">2027 நவம்பரில் ஹாப்பியஸ்ட் மைண்ட்ஸ் – ITC இன்ஃபோடெக் இணைப்பு</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta items-center flex-wrap gap-[8px]">
                                      <span className="mzb-post-author">
                                        <img decoding="async" src="/site-assets/f6a91fdc21ba5a7a.jpg" alt="Moneypechu Editorial" />
                                        <a href="/author/bloguser">Moneypechu Editorial</a>
                                      </span>
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/merger-of-happiest-minds-and-itc-infotech-in-november-2027">November 4, 2026 2:45 PM</a>
                                      </span>
                                    </div>
                                  </div>
                                </div>
                                <div className="mzb-post">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/central-banks-have-been-purchasing-gold-at-a-faster-rate-than-at-any-time-since-2024" title="2024க்குப் பிறகு மிக வேகமான விகிதத்தில் தங்கத்தை வாங்கியுள்ளன மத்திய வங்கிகள்">
                                      <img decoding="async" src="/site-assets/2479dd08c30e1e01.webp" alt="2024க்குப் பிறகு மிக வேகமான விகிதத்தில் தங்கத்தை வாங்கியுள்ளன மத்திய வங்கிகள்" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom flex-1">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/central-banks-have-been-purchasing-gold-at-a-faster-rate-than-at-any-time-since-2024">2024க்குப் பிறகு மிக வேகமான விகிதத்தில் தங்கத்தை வாங்கியுள்ளன மத்திய வங்கிகள்</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta items-center flex-wrap gap-[8px]">
                                      <span className="mzb-post-author">
                                        <img decoding="async" src="/site-assets/f6a91fdc21ba5a7a.jpg" alt="Moneypechu Editorial" />
                                        <a href="/author/bloguser">Moneypechu Editorial</a>
                                      </span>
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/central-banks-have-been-purchasing-gold-at-a-faster-rate-than-at-any-time-since-2024">November 4, 2026 2:34 PM</a>
                                      </span>
                                    </div>
                                  </div>
                                </div>
                                <div className="mzb-post">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/tata-motors-plans-to-manufacture-iveco-products-in-india" title="இவெகோ தயாரிப்புகளை இந்தியாவில் உற்பத்தி செய்ய டாடா மோட்டார்ஸ் திட்டம்">
                                      <img decoding="async" src="/site-assets/a17a450d07133f90.webp" alt="இவெகோ தயாரிப்புகளை இந்தியாவில் உற்பத்தி செய்ய டாடா மோட்டார்ஸ் திட்டம்" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom flex-1">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/tata-motors-plans-to-manufacture-iveco-products-in-india">இவெகோ தயாரிப்புகளை இந்தியாவில் உற்பத்தி செய்ய டாடா மோட்டார்ஸ் திட்டம்</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta items-center flex-wrap gap-[8px]">
                                      <span className="mzb-post-author">
                                        <img decoding="async" src="/site-assets/f6a91fdc21ba5a7a.jpg" alt="Moneypechu Editorial" />
                                        <a href="/author/bloguser">Moneypechu Editorial</a>
                                      </span>
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/tata-motors-plans-to-manufacture-iveco-products-in-india">November 4, 2026 2:32 PM</a>
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="mzb-column mzb-column-d6da0f53">
                          <div className="mzb-column-inner [transition:200ms]">
                            <div className="mzb-post-list mzb-post-list-7e14ac6c tatubmnai [container-type:inline-size]" id="">
                              <div className="mzb-post-heading mzb-heading-layout-1-style-1" />
                              <div className="mzb-posts mzb-post-col--4 mzb-layout-1 mzb-layout-1-style-1 gap-[24px]">
                                <div className="mzb-post magazine-post--pos-left [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px]">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/merger-of-happiest-minds-and-itc-infotech-in-november-2027" title="2027 நவம்பரில் ஹாப்பியஸ்ட் மைண்ட்ஸ் – ITC இன்ஃபோடெக் இணைப்பு">
                                      <img decoding="async" src="/site-assets/6ffbb940885a8f4f.webp" alt="2027 நவம்பரில் ஹாப்பியஸ்ட் மைண்ட்ஸ் – ITC இன்ஃபோடெக் இணைப்பு" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/merger-of-happiest-minds-and-itc-infotech-in-november-2027">2027 நவம்பரில் ஹாப்பியஸ்ட் மைண்ட்ஸ் – ITC இன்ஃபோடெக் இணைப்பு</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/merger-of-happiest-minds-and-itc-infotech-in-november-2027">November 4, 2026 2:45 PM</a>
                                      </span>
                                    </div>
                                    <div className="mzb-entry-content" />
                                  </div>
                                </div>
                                <div className="mzb-post magazine-post--pos-left [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px]">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/central-banks-have-been-purchasing-gold-at-a-faster-rate-than-at-any-time-since-2024" title="2024க்குப் பிறகு மிக வேகமான விகிதத்தில் தங்கத்தை வாங்கியுள்ளன மத்திய வங்கிகள்">
                                      <img decoding="async" src="/site-assets/2479dd08c30e1e01.webp" alt="2024க்குப் பிறகு மிக வேகமான விகிதத்தில் தங்கத்தை வாங்கியுள்ளன மத்திய வங்கிகள்" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/central-banks-have-been-purchasing-gold-at-a-faster-rate-than-at-any-time-since-2024">2024க்குப் பிறகு மிக வேகமான விகிதத்தில் தங்கத்தை வாங்கியுள்ளன மத்திய வங்கிகள்</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/central-banks-have-been-purchasing-gold-at-a-faster-rate-than-at-any-time-since-2024">November 4, 2026 2:34 PM</a>
                                      </span>
                                    </div>
                                    <div className="mzb-entry-content" />
                                  </div>
                                </div>
                                <div className="mzb-post magazine-post--pos-left [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px]">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/tata-motors-plans-to-manufacture-iveco-products-in-india" title="இவெகோ தயாரிப்புகளை இந்தியாவில் உற்பத்தி செய்ய டாடா மோட்டார்ஸ் திட்டம்">
                                      <img decoding="async" src="/site-assets/a17a450d07133f90.webp" alt="இவெகோ தயாரிப்புகளை இந்தியாவில் உற்பத்தி செய்ய டாடா மோட்டார்ஸ் திட்டம்" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/tata-motors-plans-to-manufacture-iveco-products-in-india">இவெகோ தயாரிப்புகளை இந்தியாவில் உற்பத்தி செய்ய டாடா மோட்டார்ஸ் திட்டம்</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/tata-motors-plans-to-manufacture-iveco-products-in-india">November 4, 2026 2:32 PM</a>
                                      </span>
                                    </div>
                                    <div className="mzb-entry-content" />
                                  </div>
                                </div>
                                <div className="mzb-post magazine-post--pos-left [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px]">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/sun-pharmas-semaglutide-tablet-receives-approval-in-india" title="இந்தியாவில் சன் பார்மாவின் செமாக்ளுடைடு மாத்திரைக்கு அனுமதி">
                                      <img decoding="async" src="/site-assets/ad1da6af8eda49e0.webp" alt="இந்தியாவில் சன் பார்மாவின் செமாக்ளுடைடு மாத்திரைக்கு அனுமதி" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/sun-pharmas-semaglutide-tablet-receives-approval-in-india">இந்தியாவில் சன் பார்மாவின் செமாக்ளுடைடு மாத்திரைக்கு அனுமதி</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/sun-pharmas-semaglutide-tablet-receives-approval-in-india">November 3, 2026 3:33 PM</a>
                                      </span>
                                    </div>
                                    <div className="mzb-entry-content" />
                                  </div>
                                </div>
                                <div className="mzb-post magazine-post--pos-left [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px]">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/sudarshan-venu-buys-tsf-group-shares-by-pledging-tvs-shares" title="TVS பங்குகளை அடமானம் வைத்து TSF குழுமத்தின் பங்குகளை வாங்கும் சுதர்ஷன் வேணு">
                                      <img decoding="async" src="/site-assets/f64f5e0d3c4517fa.webp" alt="TVS பங்குகளை அடமானம் வைத்து TSF குழுமத்தின் பங்குகளை வாங்கும் சுதர்ஷன் வேணு" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/sudarshan-venu-buys-tsf-group-shares-by-pledging-tvs-shares">TVS பங்குகளை அடமானம் வைத்து TSF குழுமத்தின் பங்குகளை வாங்கும் சுதர்ஷன் வேணு</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/sudarshan-venu-buys-tsf-group-shares-by-pledging-tvs-shares">November 3, 2026 3:20 PM</a>
                                      </span>
                                    </div>
                                    <div className="mzb-entry-content" />
                                  </div>
                                </div>
                                <div className="mzb-post magazine-post--pos-left [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px]">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/muthoot-finance-states-that-the-rise-in-bad-loans-is-temporary" title="வாராக் கடன்கள் அதிகரிப்பு தற்காலிகமானது எனக் கூறும் முத்தூட் ஃபைனான்ஸ்">
                                      <img decoding="async" src="/site-assets/19f92eed562786af.webp" alt="வாராக் கடன்கள் அதிகரிப்பு தற்காலிகமானது எனக் கூறும் முத்தூட் ஃபைனான்ஸ்" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/muthoot-finance-states-that-the-rise-in-bad-loans-is-temporary">வாராக் கடன்கள் அதிகரிப்பு தற்காலிகமானது எனக் கூறும் முத்தூட் ஃபைனான்ஸ்</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/muthoot-finance-states-that-the-rise-in-bad-loans-is-temporary">November 3, 2026 3:10 PM</a>
                                      </span>
                                    </div>
                                    <div className="mzb-entry-content" />
                                  </div>
                                </div>
                                <div className="mzb-post magazine-post--pos-left [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px]">
                                  <div className="mzb-featured-image none">
                                    <a href="/domestic-news/itcs-quarterly-profit-drops-by-20" title="ITC நிறுவனத்தின் காலாண்டு லாபம் 20% சரிவு">
                                      <img decoding="async" src="/site-assets/42e60b4274a7581f.webp" alt="ITC நிறுவனத்தின் காலாண்டு லாபம் 20% சரிவு" />
                                    </a>
                                  </div>
                                  <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                                    <h3 className="mzb-post-title">
                                      <a href="/domestic-news/itcs-quarterly-profit-drops-by-20">ITC நிறுவனத்தின் காலாண்டு லாபம் 20% சரிவு</a>
                                    </h3>
                                    <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                                      <span className="mzb-post-date items-center gap-[5px]">
                                        <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                          <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                                        </svg>
                                        <a href="/domestic-news/itcs-quarterly-profit-drops-by-20">November 3, 2026 3:01 PM</a>
                                      </span>
                                    </div>
                                    <div className="mzb-entry-content" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: "16px" }} />
                  <div className="mzb-section mzb-section-1c8fb1b1 [transition:200ms]">
                    <div className="mzb-container max-w-[1170px]">
                      <div className="mzb-section-inner gap-y-[8px] [@media(max-width:62em)]:flex-wrap">
                        <div className="mzb-column mzb-column-ca659ce6">
                          <div className="mzb-column-inner [transition:200ms]" />
                        </div>
                        <div className="mzb-column mzb-column-2862a23d">
                          <div className="mzb-column-inner [transition:200ms]" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: "16px" }} />
                  <p style={{ fontSize: "16px" }} />
                  <div className="mzb-post-list mzb-post-list-1fdcd6c0 [container-type:inline-size]" id="">
                    <div className="mzb-post-heading mzb-heading-layout-1-style-1">
                      <h2 className="mzb-heading-text" />
                    </div>
                    <div className="mzb-posts mzb-post-col--4 mzb-layout-1 mzb-layout-1-style-1 gap-y-[10px]">
                      <div className="mzb-post magazine-post--pos-left">
                        <div className="mzb-featured-image none">
                          <a href="/technology/nothing-phones-to-start-dominating" title="146% உயர்வு..என்னவா இருக்கும்??nothing தான்..">
                            <img decoding="async" src="/site-assets/e9834d17c3e457b5.webp" alt="146% உயர்வு..என்னவா இருக்கும்??nothing தான்.." />
                          </a>
                        </div>
                        <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                          <h3 className="mzb-post-title">
                            <a href="/technology/nothing-phones-to-start-dominating">146% உயர்வு..என்னவா இருக்கும்??nothing தான்..</a>
                          </h3>
                          <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                            <span className="mzb-post-date items-center gap-[5px]">
                              <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                              </svg>
                              <a href="/technology/nothing-phones-to-start-dominating">October 17, 2025 6:00 PM</a>
                            </span>
                          </div>
                          <div className="mzb-entry-content">
                            <div className="mzb-entry-summary">
                              <p>நத்திங் கடந்த ஆறு காலாண்டுகளாக இந்தியாவில் வேகமாக வளர்ந்து வரும் ஸ்மார்ட்போன் பிராண்டாக உருவெடுத்துள்ளது. நத்திங் விற்பனை 2025 இன் இரண்டாம் காலாண்டில், ஆண்டுக்கு ஆண்டு அளவில்</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mzb-post magazine-post--pos-left">
                        <div className="mzb-featured-image none">
                          <a href="/news/sebi-same-day-settlement-t0-beta-trail-version" title="வணிகத்தின் அன்றே பணம்,, பீட்டா வெர்ஷன் அறிமுகம்..">
                            <img decoding="async" src="/site-assets/fa5b4b0f0093744a.jpg" alt="வணிகத்தின் அன்றே பணம்,, பீட்டா வெர்ஷன் அறிமுகம்.." />
                          </a>
                        </div>
                        <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                          <h3 className="mzb-post-title">
                            <a href="/news/sebi-same-day-settlement-t0-beta-trail-version">வணிகத்தின் அன்றே பணம்,, பீட்டா வெர்ஷன் அறிமுகம்..</a>
                          </h3>
                          <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                            <span className="mzb-post-date items-center gap-[5px]">
                              <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                              </svg>
                              <a href="/news/sebi-same-day-settlement-t0-beta-trail-version">March 29, 2024 3:35 PM</a>
                            </span>
                          </div>
                          <div className="mzb-entry-content">
                            <div className="mzb-entry-summary">
                              <p>இந்தியாவில் பங்குச்சந்தைகளில் பணம் முதலீடு செய்து அதில் இருந்து பணம் எடுக்கும் நுட்பத்துக்கு தற்போதுள்ள அவகாசம் குறையும் வகையில் டி பிளஸ் 0 என்ற புதிய முறை</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mzb-post magazine-post--pos-left">
                        <div className="mzb-featured-image none">
                          <a href="/news/indias-policies-benefit-china" title="இந்தியாவின் கொள்கைகளால் சீனாவுக்கு லாபம்..">
                            <img decoding="async" src="/site-assets/f2ae068cc8f9fd18.png" alt="இந்தியாவின் கொள்கைகளால் சீனாவுக்கு லாபம்.." />
                          </a>
                        </div>
                        <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                          <h3 className="mzb-post-title">
                            <a href="/news/indias-policies-benefit-china">இந்தியாவின் கொள்கைகளால் சீனாவுக்கு லாபம்..</a>
                          </h3>
                          <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                            <span className="mzb-post-date items-center gap-[5px]">
                              <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                              </svg>
                              <a href="/news/indias-policies-benefit-china">March 26, 2024 1:36 PM</a>
                            </span>
                          </div>
                          <div className="mzb-entry-content">
                            <div className="mzb-entry-summary">
                              <p>இந்தியாவில் அதிகரித்து வரும் மின்சார வாகனங்கள் காரணமாக சீனாவின் ஆதிக்கம் மேலோங்கும் என்று உலக வர்த்தக அமைப்பு எச்சரித்துள்ளது. இந்தியாவில் மின்சார வாகனங்கள் உள்ளிட்டவற்றை இறக்குமதி செய்யாமல்</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mzb-post magazine-post--pos-left">
                        <div className="mzb-featured-image none">
                          <a href="/news/bajaj-to-launch-cng-bike-in-june" title="ஜுன் மாதத்தில் பஜாஜில் வரும்  சிஎன்ஜிபைக்..,">
                            <img decoding="async" src="/site-assets/2de94aaa2f8e53d2.jpg" alt="ஜுன் மாதத்தில் பஜாஜில் வரும்  சிஎன்ஜிபைக்..," />
                          </a>
                        </div>
                        <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                          <h3 className="mzb-post-title">
                            <a href="/news/bajaj-to-launch-cng-bike-in-june">ஜுன் மாதத்தில் பஜாஜில் வரும்  சிஎன்ஜிபைக்..,</a>
                          </h3>
                          <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                            <span className="mzb-post-date items-center gap-[5px]">
                              <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                              </svg>
                              <a href="/news/bajaj-to-launch-cng-bike-in-june">March 23, 2024 6:00 PM</a>
                            </span>
                          </div>
                          <div className="mzb-entry-content">
                            <div className="mzb-entry-summary">
                              <p>இந்தியாவில் இருசக்கர வாகனங்களில் பிரபல நிறுவனமாக திகழ்வது பஜாஜ் இருசக்கர வாகனங்கள். இந்த நிலையில் பெட்ரோலுக்கு மாற்றாக சிஎன்ஜி எனப்படும் அழுத்தப்பட்ட இயற்கை எரிவாயுவில் இயங்கும் புதிய</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mzb-post magazine-post--pos-left">
                        <div className="mzb-featured-image none">
                          <a href="/news/did-america-cheat-india" title="இந்தியாவை ஏமாற்றியதா அமெரிக்கா?">
                            <img decoding="async" src="/site-assets/9f40649c2690aca4.png" alt="இந்தியாவை ஏமாற்றியதா அமெரிக்கா?" />
                          </a>
                        </div>
                        <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                          <h3 className="mzb-post-title">
                            <a href="/news/did-america-cheat-india">இந்தியாவை ஏமாற்றியதா அமெரிக்கா?</a>
                          </h3>
                          <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                            <span className="mzb-post-date items-center gap-[5px]">
                              <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                              </svg>
                              <a href="/news/did-america-cheat-india">March 22, 2024 11:00 AM</a>
                            </span>
                          </div>
                          <div className="mzb-entry-content">
                            <div className="mzb-entry-summary">
                              <p>இந்தியாவில் மின்சாதன பொருட்கள் உற்பத்தியை அதிகரிக்க இந்தியா அண்மையில் வெளிநாட்டு லேப்டாப்களை இறக்குமதி செய்ய தடைவிதித்து இருந்தது. இந்த நிலையில் இந்தியாவை ஏமாற்றும் வகையில் அமெரிக்கா செயல்பட்டது</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mzb-post magazine-post--pos-left">
                        <div className="mzb-featured-image none">
                          <a href="/news/jsws-alternative-plan" title="ஜேஎஸ்டபிள்யூவின் மாற்றுத்திட்டம்…">
                            <img decoding="async" src="/site-assets/800c3c5c722f0070.webp" alt="ஜேஎஸ்டபிள்யூவின் மாற்றுத்திட்டம்…" />
                          </a>
                        </div>
                        <div className="mzb-post-content mzb-meta-position--bottom grow [flex-basis:0px]">
                          <h3 className="mzb-post-title">
                            <a href="/news/jsws-alternative-plan">ஜேஎஸ்டபிள்யூவின் மாற்றுத்திட்டம்…</a>
                          </h3>
                          <div className="mzb-post-entry-meta flex-wrap gap-[8px]">
                            <span className="mzb-post-date items-center gap-[5px]">
                              <svg className="mzb-icon w-[14px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
                                <path d="M1.892 12.929h10.214V5.5H1.892v7.429zm2.786-8.822v-2.09a.226.226 0 00-.066-.166.226.226 0 00-.166-.065H3.98a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.022.122.065.166.044.044.1.065.167.065h.465a.226.226 0 00.166-.065.226.226 0 00.066-.167zm5.571 0v-2.09a.226.226 0 00-.065-.166.226.226 0 00-.167-.065h-.464a.226.226 0 00-.167.065.226.226 0 00-.065.167v2.09c0 .067.021.122.065.166.043.044.099.065.167.065h.464a.226.226 0 00.167-.065.226.226 0 00.065-.167zm2.786-.464v9.286c0 .251-.092.469-.276.652a.892.892 0 01-.653.276H1.892a.892.892 0 01-.653-.275.892.892 0 01-.276-.653V3.643c0-.252.092-.47.276-.653a.892.892 0 01.653-.276h.929v-.696c0-.32.113-.593.34-.82.228-.227.501-.34.82-.34h.465c.319 0 .592.113.82.34.227.227.34.5.34.82v.696h2.786v-.696c0-.32.114-.593.34-.82.228-.227.501-.34.82-.34h.465c.32 0 .592.113.82.34.227.227.34.5.34.82v.696h.93c.25 0 .468.092.652.276a.892.892 0 01.276.653z" />
                              </svg>
                              <a href="/news/jsws-alternative-plan">March 21, 2024 7:00 PM</a>
                            </span>
                          </div>
                          <div className="mzb-entry-content">
                            <div className="mzb-entry-summary">
                              <p>சஜ்ஜன் ஜிண்டால் தலைமையிலான ஜேஎஸ் டபிள்யூ நிறுவனம் மின்சார வாகன சந்தையில் புதிய மாற்றங்களை செய்ய இருக்கிறது,. பெட்ரோல் இன்ஜின்களின் விலையிலேயே மின்சார கார்களை விற்கவும் அந்நிறுவனம்</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="wp-block-columns is-layout-flex wp-container-core-columns-is-layout-7387b849 [align-items:normal]!">
                    <div className="wp-block-column is-layout-flow wrap-break-word [min-width:0px] [word-break:break-word]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p />
      </div>
      <div className="cm-entry-footer" />
    </article>
  );
}

function ImportedAside() {
  return (
    <aside className="widget cm-featured-posts cm-featured-posts--style-1 flex-wrap [@media_screen_and_(min-width:48em)]:gap-[20px]" id="colormag_featured_posts_widget-5">
      <h3 className="cm-widget-title [flex-basis:100%]">
        <span>Premium</span>
      </h3>
      <div className="cm-first-post">
        <div className="cm-post items-start gap-[12px] [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px] [overflow:hidden]">
          <a href="/premium-ta/beyond-wooden-clogs-the-next-stage-in-crocs-evolution" title="மரக்காலணிகளுக்கு அப்பால்: க்ராக்ஸின் அடுத்த கட்ட வளர்ச்சி">
            <img width="390" height="205" src="/site-assets/3ee9433af3380e18.webp" alt="மரக்காலணிகளுக்கு அப்பால்: க்ராக்ஸின் அடுத்த கட்ட வளர்ச்சி" title="மரக்காலணிகளுக்கு அப்பால்: க்ராக்ஸின் அடுத்த கட்ட வளர்ச்சி" decoding="async" loading="lazy" />
          </a>
          <div className="cm-post-content self-center max-w-[70%]">
            <div className="cm-entry-header-meta">
              <div className="cm-post-categories items-center flex-wrap gap-[10px]">
                <a href="/category/premium-ta" rel="category tag">பிரீமியம் - தமிழ்</a>
              </div>
            </div>
            <h3 className="cm-entry-title">
              <a href="/premium-ta/beyond-wooden-clogs-the-next-stage-in-crocs-evolution" title="மரக்காலணிகளுக்கு அப்பால்: க்ராக்ஸின் அடுத்த கட்ட வளர்ச்சி">
    				மரக்காலணிகளுக்கு அப்பால்: க்ராக்ஸின் அடுத்த கட்ட வளர்ச்சி			</a>
            </h3>
            <div className="cm-below-entry-meta items-center flex-wrap gap-[8px]"><span className="cm-post-date"><a href="/premium-ta/beyond-wooden-clogs-the-next-stage-in-crocs-evolution" rel="bookmark" title="12:54 pm"><svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>{" "}<time className="entry-date items-center align-middle whitespace-nowrap" dateTime="2026-11-11T12:54:17+05:30">November 11, 2026 12:54 PM</time></a></span><span className="cm-author cm-vcard">{"\n\t\t\t"}<svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M7 7c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5-5-2.2-5-5zm9 7H8c-2.8 0-5 2.2-5 5v2c0 .6.4 1 1 1h16c.6 0 1-.4 1-1v-2c0-2.8-2.2-5-5-5z" /></svg>{"\t\t\t"}<a className="url fn n" href="/author/bloguser" title="Moneypechu Editorial">
    				Moneypechu Editorial			</a>{"\n\t\t"}</span></div>
            <div className="cm-entry-summary">
              <p>செப்டம்பர் காலாண்டில் க்ராக்ஸ் ஒரு வலுவான செயல்திறனை வெளிப்படுத்தியுள்ளது. மேம்பட்டு வரும் சர்வதேசத் தேவை, அதன் முக்கிய காலணி வகைகளின் தொடர்ச்சியான பிரபலம் மற்றும் அதன் ஹேடியூட்</p>
            </div>
          </div>
        </div>
      </div>
      <div className="cm-posts flex-col gap-[12px] [width:100%] [@media_screen_and_(min-width:48em)]:[flex-basis:100%]">
        <div className="cm-post items-start gap-[12px] [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px] [overflow:hidden]">
          <a href="/premium-ta/the-story-of-ai-development-is-microsoft-spending-too-much" title="AI வளர்ச்சிக் கதை: மைக்ரோசாப்ட் அதிகமாகச் செலவு செய்கிறதா?">
            <img width="130" height="90" src="/site-assets/bb9d902cdcd9345c.webp" alt="AI வளர்ச்சிக் கதை: மைக்ரோசாப்ட் அதிகமாகச் செலவு செய்கிறதா?" title="AI வளர்ச்சிக் கதை: மைக்ரோசாப்ட் அதிகமாகச் செலவு செய்கிறதா?" decoding="async" loading="lazy" srcSet="/site-assets/bb9d902cdcd9345c.webp 130w, /site-assets/0ab9507a38f1262d.webp 392w" sizes="auto, (max-width: 130px) 100vw, 130px" />
          </a>
          <div className="cm-post-content self-center max-w-[70%]">
            <div className="cm-entry-header-meta">
              <div className="cm-post-categories items-center flex-wrap gap-[10px]">
                <a href="/category/premium-ta" rel="category tag">பிரீமியம் - தமிழ்</a>
              </div>
            </div>
            <h3 className="cm-entry-title">
              <a href="/premium-ta/the-story-of-ai-development-is-microsoft-spending-too-much" title="AI வளர்ச்சிக் கதை: மைக்ரோசாப்ட் அதிகமாகச் செலவு செய்கிறதா?">
    				AI வளர்ச்சிக் கதை: மைக்ரோசாப்ட் அதிகமாகச் செலவு செய்கிறதா?			</a>
            </h3>
            <div className="cm-below-entry-meta items-center flex-wrap gap-[8px]"><span className="cm-post-date"><a href="/premium-ta/the-story-of-ai-development-is-microsoft-spending-too-much" rel="bookmark" title="11:53 am"><svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>{" "}<time className="entry-date items-center align-middle whitespace-nowrap" dateTime="2026-11-09T11:53:54+05:30">November 9, 2026 11:53 AM</time></a></span><span className="cm-author cm-vcard">{"\n\t\t\t"}<svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M7 7c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5-5-2.2-5-5zm9 7H8c-2.8 0-5 2.2-5 5v2c0 .6.4 1 1 1h16c.6 0 1-.4 1-1v-2c0-2.8-2.2-5-5-5z" /></svg>{"\t\t\t"}<a className="url fn n" href="/author/bloguser" title="Moneypechu Editorial">
    				Moneypechu Editorial			</a>{"\n\t\t"}</span></div>
          </div>
        </div>
        <div className="cm-post items-start gap-[12px] [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px] [overflow:hidden]">
          <a href="/premium-ta/a-major-turning-point-for-tmb-in-the-banking-sector-whats-next" title="TMB-யின் மாபெரும் வங்கித்துறை திருப்புமுனை – அடுத்து என்ன?">
            <img width="130" height="90" src="/site-assets/c164b8bfb0497fa4.png" alt="TMB-யின் மாபெரும் வங்கித்துறை திருப்புமுனை – அடுத்து என்ன?" title="TMB-யின் மாபெரும் வங்கித்துறை திருப்புமுனை – அடுத்து என்ன?" decoding="async" loading="lazy" srcSet="/site-assets/c164b8bfb0497fa4.png 130w, /site-assets/dc96b2f3695e4cad.png 392w" sizes="auto, (max-width: 130px) 100vw, 130px" />
          </a>
          <div className="cm-post-content self-center max-w-[70%]">
            <div className="cm-entry-header-meta">
              <div className="cm-post-categories items-center flex-wrap gap-[10px]">
                <a href="/category/premium-ta" rel="category tag">பிரீமியம் - தமிழ்</a>
              </div>
            </div>
            <h3 className="cm-entry-title">
              <a href="/premium-ta/a-major-turning-point-for-tmb-in-the-banking-sector-whats-next" title="TMB-யின் மாபெரும் வங்கித்துறை திருப்புமுனை – அடுத்து என்ன?">
    				TMB-யின் மாபெரும் வங்கித்துறை திருப்புமுனை – அடுத்து என்ன?			</a>
            </h3>
            <div className="cm-below-entry-meta items-center flex-wrap gap-[8px]"><span className="cm-post-date"><a href="/premium-ta/a-major-turning-point-for-tmb-in-the-banking-sector-whats-next" rel="bookmark" title="9:00 am"><svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>{" "}<time className="entry-date items-center align-middle whitespace-nowrap" dateTime="2026-11-07T09:00:00+05:30">November 7, 2026 9:00 AM</time></a></span><span className="cm-author cm-vcard">{"\n\t\t\t"}<svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M7 7c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5-5-2.2-5-5zm9 7H8c-2.8 0-5 2.2-5 5v2c0 .6.4 1 1 1h16c.6 0 1-.4 1-1v-2c0-2.8-2.2-5-5-5z" /></svg>{"\t\t\t"}<a className="url fn n" href="/author/bloguser" title="Moneypechu Editorial">
    				Moneypechu Editorial			</a>{"\n\t\t"}</span></div>
          </div>
        </div>
        <div className="cm-post items-start gap-[12px] [box-shadow:rgba(0,0,0,0.24)_0px_0px_2px_0px] [overflow:hidden]">
          <a href="/premium-ta/the-fmcg-business-serves-as-the-driving-force-behind-itcs-robust-growth" title="ஐடிசியின் வலுவான வளர்ச்சிக்கு உந்துசக்தியாக விளங்கும் எஃப்எம்சிஜி வணிகம்">
            <img width="130" height="90" src="/site-assets/6c75cbfb22559cff.webp" alt="ஐடிசியின் வலுவான வளர்ச்சிக்கு உந்துசக்தியாக விளங்கும் எஃப்எம்சிஜி வணிகம்" title="ஐடிசியின் வலுவான வளர்ச்சிக்கு உந்துசக்தியாக விளங்கும் எஃப்எம்சிஜி வணிகம்" decoding="async" loading="lazy" srcSet="/site-assets/6c75cbfb22559cff.webp 130w, /site-assets/5593a6ea7242a1ee.webp 392w" sizes="auto, (max-width: 130px) 100vw, 130px" />
          </a>
          <div className="cm-post-content self-center max-w-[70%]">
            <div className="cm-entry-header-meta">
              <div className="cm-post-categories items-center flex-wrap gap-[10px]">
                <a href="/category/premium-ta" rel="category tag">பிரீமியம் - தமிழ்</a>
              </div>
            </div>
            <h3 className="cm-entry-title">
              <a href="/premium-ta/the-fmcg-business-serves-as-the-driving-force-behind-itcs-robust-growth" title="ஐடிசியின் வலுவான வளர்ச்சிக்கு உந்துசக்தியாக விளங்கும் எஃப்எம்சிஜி வணிகம்">
    				ஐடிசியின் வலுவான வளர்ச்சிக்கு உந்துசக்தியாக விளங்கும் எஃப்எம்சிஜி வணிகம்			</a>
            </h3>
            <div className="cm-below-entry-meta items-center flex-wrap gap-[8px]"><span className="cm-post-date"><a href="/premium-ta/the-fmcg-business-serves-as-the-driving-force-behind-itcs-robust-growth" rel="bookmark" title="9:00 am"><svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>{" "}<time className="entry-date items-center align-middle whitespace-nowrap" dateTime="2026-11-05T09:00:00+05:30">November 5, 2026 9:00 AM</time></a></span><span className="cm-author cm-vcard">{"\n\t\t\t"}<svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M7 7c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5-5-2.2-5-5zm9 7H8c-2.8 0-5 2.2-5 5v2c0 .6.4 1 1 1h16c.6 0 1-.4 1-1v-2c0-2.8-2.2-5-5-5z" /></svg>{"\t\t\t"}<a className="url fn n" href="/author/bloguser" title="Moneypechu Editorial">
    				Moneypechu Editorial			</a>{"\n\t\t"}</span></div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function ImportedAside2() {
  return (
    <aside className="widget woocommerce" id="woocommerce_products-2">
      <h3 className="cm-widget-title">
        <span>Books</span>
      </h3>
      <ul className="product_list_widget">
        <li><a href="/book/inspired-by-thirty-extraordinary-lives">{"\n\t\t"}<img width="2560" height="1877" src="/site-assets/7da479c167cf31b1.png" alt="Inspired by Thirty Extraordinary Lives - How Great thinkers Shaped My Life" decoding="async" loading="lazy" srcSet="/site-assets/7da479c167cf31b1.png 2560w, /site-assets/eb889b276105bec5.png 300w, /site-assets/4bbac024e3b3ed08.png 1024w, /site-assets/1ddce5f091ad90cb.png 768w, /site-assets/f48046e99acb00ad.png 2048w, /site-assets/3f1ac5fca65494ed.png 800w" sizes="auto, (max-width: 2560px) 100vw, 2560px" />{"\t\t"}<span>Inspired by Thirty Extraordinary Lives - How Great thinkers Shaped My Life</span>{"\n\t"}</a><del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>600</bdi></span></del> <span className={"screen-reader-text wrap-normal! [overflow:hidden] [&:focus]:top-[5px]"}>Original price was: ₹600.</span><ins aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>500</bdi></span></ins><span className={"screen-reader-text wrap-normal! [overflow:hidden] [&:focus]:top-[5px]"}>Current price is: ₹500.</span></li>
        <li><a href="/book/free-money">{"\n\t\t"}<img width="844" height="633" src="/site-assets/31afdac8e8234565.png" alt="Free Money" decoding="async" loading="lazy" srcSet="/site-assets/31afdac8e8234565.png 844w, /site-assets/b51d1c840fda7af2.png 300w, /site-assets/4617bf44b12a3cd4.png 768w, /site-assets/4ff879ce968b662c.png 800w" sizes="auto, (max-width: 844px) 100vw, 844px" />{"\t\t"}<span>Free Money</span>{"\n\t"}</a><del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>600</bdi></span></del> <span className={"screen-reader-text wrap-normal! [overflow:hidden] [&:focus]:top-[5px]"}>Original price was: ₹600.</span><ins aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>500</bdi></span></ins><span className={"screen-reader-text wrap-normal! [overflow:hidden] [&:focus]:top-[5px]"}>Current price is: ₹500.</span></li>
        <li><a href="/book/financial-literacy-for-kids-series-2">{"\n\t\t"}<img width="768" height="586" src="/site-assets/5d7953b9e613700b.png" alt="Financial Literacy for Kids – Series 2" decoding="async" loading="lazy" srcSet="/site-assets/5d7953b9e613700b.png 768w, /site-assets/49eb01ee1aeaa643.png 300w" sizes="auto, (max-width: 768px) 100vw, 768px" />{"\t\t"}<span>Financial Literacy for Kids – Series 2</span>{"\n\t"}</a><del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>500</bdi></span></del> <span className={"screen-reader-text wrap-normal! [overflow:hidden] [&:focus]:top-[5px]"}>Original price was: ₹500.</span><ins aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>450</bdi></span></ins><span className={"screen-reader-text wrap-normal! [overflow:hidden] [&:focus]:top-[5px]"}>Current price is: ₹450.</span></li>
        <li><a href="/book/financial-literacy-for-kids-series-1">{"\n\t\t"}<img width="768" height="586" src="/site-assets/584d3a4180212a65.png" alt="Financial Literacy for Kids – Series 1" decoding="async" loading="lazy" srcSet="/site-assets/584d3a4180212a65.png 768w, /site-assets/41bd74775f36844a.png 300w" sizes="auto, (max-width: 768px) 100vw, 768px" />{"\t\t"}<span>Financial Literacy for Kids – Series 1</span>{"\n\t"}</a><del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>400</bdi></span></del> <span className={"screen-reader-text wrap-normal! [overflow:hidden] [&:focus]:top-[5px]"}>Original price was: ₹400.</span><ins aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>350</bdi></span></ins><span className={"screen-reader-text wrap-normal! [overflow:hidden] [&:focus]:top-[5px]"}>Current price is: ₹350.</span></li>
      </ul>
    </aside>
  );
}

function ImportedFooter() {
  return (
    <footer className="cm-footer cm-footer-builder" id="cm-footer">
      <div className="cm-row">
        <div className="cm-footer-main-row">
          <div className="cm-container">
            <div className="cm-main-row">
              <div className="cm-footer-col flex-col flex-wrap gap-[8px]">
                <aside className="widget widget_text" id="text-4">
                  <h3 className="cm-widget-title">
                    <span>எங்களை பற்றி</span>
                  </h3>
                  <div>
                    <p>நாங்கள் ஆழமான பகுப்பாய்வுகள் மற்றும் முதலீட்டு குறிப்புகளை வழங்குகிறோம். இதனால் ஒவ்வொரு வாசகரும் நிதி முடிவுகளை எளிதாக புரிந்துகொள்ள முடியும். எளிமையான மொழி, நிபுணர்களின் கருத்துரைகள் மூலம் பொருளாதாரம், காப்பீடு, நிதித்துறை மற்றும் உலக சந்தைகளை எளிமை படுத்துகிறோம். இதில் இருக்கும் செய்திகள் அனைத்தும் தகவல் மற்றும் கல்வி நோக்கத்திற்காக மட்டுமே. முதலீடு தொடர்பான முடிவுகளை எடுப்பதற்கு முன் அங்கீகாரம் பெற்ற தகுதிவாய்ந்த நிதி ஆலோசகரை அணுகவும்…</p>
                  </div>
                </aside>
                <aside className="widget_text widget" id="custom_html-8">
                  <div>
                    <div className="social-icons footer-social-icons gap-[14px]"><a href="https://www.facebook.com/MoneyPechu/" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-facebook" />{"\n\t\t\t\t"}</a><a href="https://x.com/PechuMoney" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-x-twitter" />{"\n\t\t\t\t"}</a><a href="https://www.instagram.com/moneypechu/" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-square-instagram" />{"\n\t\t\t\t"}</a><a href="/youtube-channels" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-youtube" />{"\n\t\t\t\t"}</a></div>
                  </div>
                </aside>
              </div>
              <div className="cm-footer-col flex-col flex-wrap gap-[8px]">
                <aside className="widget" id="nav_menu-2">
                  <h3 className="cm-widget-title">
                    <span>பயனுள்ள இணைப்புகள்</span>
                  </h3>
                  <div>
                    <ul className="menu" id="menu-footer-menu">
                      <li className="menu-item current-menu-item" id="menu-item-35242">
                        <a aria-current="page" href="#">உள்நாட்டு செய்திகள்</a>
                      </li>
                      <li className="menu-item" id="menu-item-35243">
                        <a href="/international-news">சர்வதேச செய்திகள்</a>
                      </li>
                      <li className="menu-item" id="menu-item-35244">
                        <a href="/premium">பிரீமியம்</a>
                      </li>
                      <li className="menu-item" id="menu-item-35400">
                        <a href="/books">புத்தகங்கள்</a>
                      </li>
                      <li className="menu-item" id="menu-item-41652">
                        <a href="/pricing">Pricing</a>
                      </li>
                      <li className="menu-item" id="menu-item-35309">
                        <a href="/archives">Archives</a>
                      </li>
                      <li className="menu-item" id="menu-item-36431">
                        <a href="/privacy-policy">Privacy Policy</a>
                      </li>
                      <li className="menu-item" id="menu-item-36430">
                        <a href="/terms-conditions">Terms &amp; Conditions</a>
                      </li>
                      <li className="menu-item" id="menu-item-36428">
                        <a href="/shipping-policy">Shipping Policy</a>
                      </li>
                      <li className="menu-item" id="menu-item-36429">
                        <a href="/refund-cancellation-policy">Refund &amp; Cancellation Policy</a>
                      </li>
                      <li className="menu-item" id="menu-item-36688">
                        <a href="/contact-us">Contact Us</a>
                      </li>
                    </ul>
                  </div>
                </aside>
              </div>
              <div className="cm-footer-col flex-col flex-wrap gap-[8px]">
                <aside className="widget" id="recent-posts-3">
                  <h3 className="cm-widget-title">
                    <span>சமீபத்திய பதிவுகள்</span>
                  </h3>
                  <ul>
                    <li>
                      <a href="/premium-ta/beyond-wooden-clogs-the-next-stage-in-crocs-evolution">மரக்காலணிகளுக்கு அப்பால்: க்ராக்ஸின் அடுத்த கட்ட வளர்ச்சி</a>
                    </li>
                    <li>
                      <a href="/premium-en/beyond-clogs-crocs-builds-its-next-growth-story">Beyond Clogs: Crocs Builds Its Next Growth Story </a>
                    </li>
                    <li>
                      <a href="/domestic-news/increase-in-advertising-expenditure-in-the-fmcg-sector-due-to-an-improved-economic-environment">பொருளாதார சூழல் மேம்பாட்டினால் FMCG துறையில் விளம்பர செலவுகள் அதிகரிப்பு</a>
                    </li>
                    <li>
                      <a href="/international-news/us-dow-rises-by-1100-points-following-a-drop-in-crude-oil-prices">கச்சா எண்ணெய் விலைச் சரிவினால் அமெரிக்க டவ் 1,100 புள்ளிகள் உயர்வு</a>
                    </li>
                    <li>
                      <a href="/domestic-news/tata-group-what-did-n-chandrasekaran-and-mehli-mistry-discuss">டாடா குழுமம்: என். சந்திரசேகரனும் மெஹ்லி மிஸ்திரியும் என்ன பேசினார்கள்?</a>
                    </li>
                  </ul>
                </aside>
                <aside className="widget_text widget" id="custom_html-6">
                  <div />
                </aside>
              </div>
            </div>
          </div>
        </div>
        <div className="cm-footer-bottom-row">
          <div className="cm-container">
            <div className="cm-bottom-row">
              <div className="cm-footer-col flex-col flex-wrap gap-[8px]">
                <div className="cm-copyright copyright">
                  <p>Copyright © 2026 Corona Creative Solutions Private Limited.</p>
                </div>
              </div>
              <div className="cm-footer-col cm-footer-bottom-2-col flex-col flex-wrap gap-[8px]">
                <div>
                  <p>
                    <img style={{ height: "auto" }} src="/site-assets/6b7cb42b0bf48f4a-fdd397dd60c99c5d8276fc6e3bd4d902.png" alt="Payment Logos" width="250" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


function useImportedLayout() {
  useEffect(() => {
    const scrollingAreas = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-root]"));
    const scrollTop = () =>
      scrollingAreas.find(
        (node) =>
          node.clientHeight > 0 &&
          node.scrollHeight > node.clientHeight &&
          /^(auto|scroll)$/.test(getComputedStyle(node).overflowY),
      )?.scrollTop ?? window.scrollY;
    const scrollHeaders = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-header]"))
      .slice(0, 128)
      .flatMap((node) => {
        try {
          const states = JSON.parse(node.dataset["siteImportScrollHeader"] || "{}");
          if (!states || typeof states !== "object") return [];
          for (const key of ["desktop", "mobile"]) {
            const state = states[key];
            if (
              !state ||
              !Array.isArray(state.added) ||
              !Array.isArray(state.removed) ||
              state.added.length + state.removed.length > 32
            )
              delete states[key];
          }
          return [
            {
              node,
              states,
              original: new Set(node.classList),
              originalFill: node.getAttribute("fill"),
              transform: node.style.getPropertyValue("transform"),
              priority: node.style.getPropertyPriority("transform"),
            },
          ];
        } catch {
          return [];
        }
      });
    function syncScrollHeaders(reset = false) {
      for (const { node, states, original, originalFill, transform, priority } of scrollHeaders) {
        if (!reset && node.getAttribute("data-import-menu-open") === "true") continue;
        const state = states[innerWidth < 768 ? "mobile" : "desktop"];
        if ([states.desktop, states.mobile].some((entry) => entry && Object.hasOwn(entry, "fill"))) {
          if (originalFill === null) node.removeAttribute("fill");
          else node.setAttribute("fill", originalFill);
        }
        if (states.desktop?.transform || states.mobile?.transform) {
          if (transform) node.style.setProperty("transform", transform, priority);
          else node.style.removeProperty("transform");
        }
        for (const value of [states.desktop, states.mobile].filter(Boolean) as {
          added: string[];
          removed: string[];
        }[]) {
          for (const token of [...(value.added || []), ...(value.removed || [])]) {
            if (typeof token !== "string" || !token || /\s/.test(token)) continue;
            node.classList.toggle(token, original.has(token));
          }
        }
        if (reset || !state || !Number.isFinite(state.threshold) || scrollTop() < state.threshold) continue;
        let until = state.until;
        if (
          typeof state.untilAnchor === "string" &&
          /^\d$/.test(state.untilAnchor) &&
          Number.isFinite(state.untilProgress) &&
          Math.abs(state.untilProgress) <= 2
        ) {
          const anchor = document.querySelector<HTMLElement>(
            '[data-site-import-header-end="' + state.untilAnchor + '"]',
          );
          if (anchor) until = anchor.getBoundingClientRect().top + scrollTop() + innerHeight * state.untilProgress;
        }
        if (Number.isFinite(until) && scrollTop() >= until) continue;
        if (state.fill === null) node.removeAttribute("fill");
        else if (typeof state.fill === "string" && state.fill.length <= 256 && !/url\(/i.test(state.fill))
          node.setAttribute("fill", state.fill);
        if (
          typeof state.transform === "string" &&
          state.transform.length <= 128 &&
          CSS.supports("transform", state.transform)
        )
          node.style.setProperty("transform", state.transform, "important");
        for (const token of state.added || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.add(token);
        for (const token of state.removed || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.remove(token);
      }
    }
    const handleScroll = () => {
      syncScrollHeaders();
    };
    function resizeSummaries() {
      syncScrollHeaders();
    }
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}
