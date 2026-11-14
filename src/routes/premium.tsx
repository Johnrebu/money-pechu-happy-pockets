import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/premium.css?raw";

export const Route = createFileRoute("/premium")({
  head: () => ({ meta: [{ title: "Money Pechu Premium – Exclusive Stock Insights" }] }),
  staticData: { importedDocument: { html: { "lang": "en-US" }, body: { "className": "page cm-normal-container cm-no-sidebar wide cm-started-content", "data-site-import-responsive-incomplete": "scroll" } } },
  component: Index,
});

function Index() {
  useImportedLayout();
  return (
    <>
      <style>{`@layer imported-inline {\n${capturedCSS}\n}`}</style>
      <div className="site [max-width:100%] [@media_screen_and_(max-width:1190px)]:[width:100%]" id="page">
        <a className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} href="#main">Skip to content</a>
        <Header />
        <div className="cm-content" id="cm-content">
          <div className="cm-container">
            <div className="cm-row gap-y-[60px]">
              <div className="cm-primary" id="cm-primary">
                <div className="cm-posts clearfix gap-[20px] relative">
                  <ImportedArticle />
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
        <a style={{ display: "none" }} href="#cm-masthead" id="scroll-up">
          <i className="fa fa-chevron-up items-center justify-center w-[48px]" />
        </a>
      </div>
      <div className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} role="status" />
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
              <div className="cm-header-left-col items-center flex gap-[16px]">
                <div>
                  <div style={{ fontFamily: "monospace", textAlign: "left" }} id="time">Wed Nov 11 2026 04:20:03</div>
                </div>
              </div>
              <div className="cm-header-center-col items-center flex gap-[16px]" />
              <div className="cm-header-right-col items-center flex gap-[16px]">
                <div className="social-icons header-social-icons social-separator-pipe items-center flex gap-[14px]"><a href="https://www.facebook.com/MoneyPechu/" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-facebook" />{"\n\t\t\t\t"}</a><a href="https://x.com/PechuMoney" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-x-twitter" />{"\n\t\t\t\t"}</a><a href="https://www.instagram.com/moneypechu/" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-square-instagram" />{"\n\t\t\t\t"}</a><a href="/youtube-channels" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-youtube" />{"\n\t\t\t\t"}</a></div>
              </div>
            </div>
          </div>
        </div>
        <div className="cm-header-main-row">
          <div className="cm-container">
            <div className="cm-main-row items-center flex justify-between">
              <div className="cm-header-left-col items-center flex basis-[30%] gap-[16px]">
                <div className="cm-site-branding">
                  <a href="/" rel="home">
                    <img width="957" height="222" src="/site-assets/311a9e9da1ba3adb.png" alt="Money Pechu" decoding="async" fetchPriority="high" srcSet="/site-assets/311a9e9da1ba3adb.png 957w, /site-assets/642fc880f1317438.png 800w, /site-assets/4ce8828020dfe359.png 600w, /site-assets/0092a896bb0855ce.png 300w, /site-assets/bd719b6c1c926f02.png 768w" sizes="(max-width: 957px) 100vw, 957px" />
                  </a>
                </div>
              </div>
              <div className="cm-header-center-col items-center flex">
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
              <div className="cm-header-right-col items-center flex gap-[16px]">
                <nav className="cm-secondary-nav menu" id="cm-secondary-nav">
                  <ul className="flex flex-wrap" id="cm-secondary-menu">
                    <li className="mesecondry menu-item justify-between relative" id="menu-item-37637">
                      <a href="/account">Login</a>
                    </li>
                    <li className="mesecondry menu-item justify-between relative" id="menu-item-37645">
                      <a href="/pricing">Subscribe Now</a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
        <div className="sticky-wrapper" style={{ height: "51px" }} id="sticky-wrapper" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"is-sticky\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"is-sticky\"],\"removed\":[],\"threshold\":692}}"}>
          <div className="cm-header-bottom-row">
            <div className="cm-container">
              <div className="cm-bottom-row">
                <div className="cm-header-left-col">
                  <nav className="cm-primary-nav" id="cm-primary-nav">
                    <ul className="cm-primary-menu menu-scrollbar" id="cm-primary-menu" data-site-import-responsive="91" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"menu-scrollbar\"],\"removed\":[],\"threshold\":692}}"}>
                      <li className="menu-item" id="menu-item-677">
                        <a href="/national-news">உள்நாட்டு செய்திகள்</a>
                      </li>
                      <li className="menu-item" id="menu-item-39897">
                        <a href="/international-news">சர்வதேச செய்திகள்</a>
                      </li>
                      <li className="menu-item current-menu-item" id="menu-item-679">
                        <a aria-current="page" href="#">பிரீமியம்</a>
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
            <div className="cm-main-row items-center flex justify-between">
              <div className="cm-header-left-col items-center flex basis-[30%] gap-[16px]">
                <div className="cm-site-branding">
                  <a href="/" rel="home">
                    <img width="957" height="222" src="/site-assets/311a9e9da1ba3adb.png" alt="Money Pechu" decoding="async" srcSet="/site-assets/311a9e9da1ba3adb.png 957w, /site-assets/642fc880f1317438.png 800w, /site-assets/4ce8828020dfe359.png 600w, /site-assets/0092a896bb0855ce.png 300w, /site-assets/bd719b6c1c926f02.png 768w" sizes="(max-width: 957px) 100vw, 957px" />
                  </a>
                </div>
              </div>
              <div className="cm-header-center-col items-center flex">
                <aside className="widget clearfix" id="nav_menu-3">
                  <div>
                    <ul className="menu [@media(max-width:480px)]:flex [@media(max-width:768px)]:flex" id="menu-user-login">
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
              <div className="cm-header-right-col items-center flex gap-[16px]">
                <div>
                  <button className="cm-menu-toggle" type="button" aria-expanded="false" aria-label="Menu">{"\n\t\t"}<svg className="cm-icon cm-icon--bars [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21 19H3a1 1 0 0 1 0-2h18a1 1 0 0 1 0 2Zm0-6H3a1 1 0 0 1 0-2h18a1 1 0 0 1 0 2Zm0-6H3a1 1 0 0 1 0-2h18a1 1 0 0 1 0 2Z" /></svg>{"\t\t"}<svg className="cm-icon cm-icon--x-mark [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="m13.4 12 8.3-8.3c.4-.4.4-1 0-1.4s-1-.4-1.4 0L12 10.6 3.7 2.3c-.4-.4-1-.4-1.4 0s-.4 1 0 1.4l8.3 8.3-8.3 8.3c-.4.4-.4 1 0 1.4.2.2.4.3.7.3s.5-.1.7-.3l8.3-8.3 8.3 8.3c.2.2.5.3.7.3s.5-.1.7-.3c.4-.4.4-1 0-1.4L13.4 12z" /></svg>{"\t"}</button>
                  <nav className="cm-mobile-nav cm-mobile-open-container [@media(max-width:768px)]:absolute [@media(max-width:768px)]:[filter:drop-shadow(rgba(153,153,153,0.1)_0px_4px_18px)] [@media(max-width:768px)]:[left:0px] [@media(max-width:768px)]:[right:0px] [@media(max-width:768px)]:[top:100%] [@media(max-width:768px)]:[width:100%] [@media(max-width:768px)]:[z-index:9]" id="cm-mobile-nav">
                    <div className="cm-mobile-header-row" id="cm-mobile-header-row">
                      <ul className="cm-mobile-menu" id="cm-mobile-menu">
                        <li className="menu-item flex-wrap relative">
                          <a href="/national-news">உள்நாட்டு செய்திகள்</a>
                        </li>
                        <li className="menu-item flex-wrap relative">
                          <a href="/international-news">சர்வதேச செய்திகள்</a>
                        </li>
                        <li className="menu-item current-menu-item flex-wrap relative">
                          <a aria-current="page" href="#">பிரீமியம்</a>
                        </li>
                        <li className="menu-item flex-wrap relative">
                          <a href="/books">புத்தகங்கள் (Books)</a>
                        </li>
                        <li className="menu-item flex-wrap relative">
                          <a href="/archives">Archives</a>
                        </li>
                        <li className="menu-item flex-wrap relative">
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
        <div className="sticky-wrapper" style={{ height: "1px" }} id="sticky-wrapper" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"is-sticky\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"is-sticky\"],\"removed\":[],\"threshold\":692}}"}>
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
    <article className="page status-publish" id="post-42829">
      <div className="cm-entry-summary">
        <div className="clear-both" style={{ height: "30px" }} aria-hidden="true" />
        <div className="wp-block-columns is-layout-flex wp-container-core-columns-is-layout-b5d277d4 [align-items:normal]!" style={{ paddingRight: "2px", paddingBottom: "24px" }}>
          <div className="wp-block-column is-layout-flow wrap-break-word [min-width:0px] [word-break:break-word]">
            <div className="mp-tab-links flex gap-[12px]"><a className="mp-tab-link" style={{ background: "linear-gradient(90deg, rgb(11, 18, 32) 0%, rgb(17, 24, 39) 100%)", color: "rgb(255, 255, 255)", borderColor: "rgb(11, 18, 32)" }} href="/premium/tamil">தமிழ் Premium</a><a className="mp-tab-link" href="/premium/english">English Premium</a></div>
          </div>
          <div className="wp-block-column is-layout-flow wp-custom-css-83760fdf wrap-break-word [min-width:0px] [word-break:break-word]">
            <form className="wp-custom-css-30a849aa wp-block-search mp-autosuggest-form" role="search" method="get">
              <label className="wp-block-search__label hidden [width:100%]" htmlFor="wp-block-search__input-1">Search</label>
              <div className="wp-block-search__inside-wrapper flex flex-auto flex-nowrap [max-width:100%]">
                <input className="wp-block-search__input grow relative [min-width:3rem]" id="wp-block-search__input-1" placeholder="Search posts" defaultValue="" type="search" name="s" required autoComplete="off" aria-autocomplete="list" />
                <button className="wp-block-search__button wp-element-button items-center justify-center w-[48px] break-normal" aria-label="Search" type="submit">Search</button>
              </div>
              <div className="mp-title-suggestions" role="listbox" hidden />
            </form>
          </div>
        </div>
        <div className="mp-premium-loop grid">
          <article className="mp-premium-item [box-shadow:rgba(0,0,0,0.06)_0px_6px_18px] [overflow:hidden] [transition:transform_0.2s]">
            <a href="/premium-ta/beyond-wooden-clogs-the-next-stage-in-crocs-evolution">
              <img className="[transition:transform_0.35s] [width:100%]" decoding="async" width="300" height="200" src="/site-assets/1fecbd59f950bcc5.webp" alt="" srcSet="/site-assets/1fecbd59f950bcc5.webp 300w, /site-assets/55b7f99d427f4c76.webp 600w" sizes="(max-width: 300px) 100vw, 300px" />
            </a>
            <h2 className="mp-premium-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]">
              <a href="/premium-ta/beyond-wooden-clogs-the-next-stage-in-crocs-evolution">மரக்காலணிகளுக்கு அப்பால்: க்ராக்ஸின் அடுத்த கட்ட வளர்ச்சி</a>
            </h2>
            <div className="mp-premium-meta">November 11, 2026 12:54 PM</div>
          </article>
          <article className="mp-premium-item [box-shadow:rgba(0,0,0,0.06)_0px_6px_18px] [overflow:hidden] [transition:transform_0.2s]">
            <a href="/premium-ta/the-story-of-ai-development-is-microsoft-spending-too-much">
              <img className="[transition:transform_0.35s] [width:100%]" decoding="async" width="300" height="200" src="/site-assets/83ce878c91d7adac.webp" alt="" srcSet="/site-assets/83ce878c91d7adac.webp 300w, /site-assets/d15a869f2cf251ae.webp 600w" sizes="(max-width: 300px) 100vw, 300px" />
            </a>
            <h2 className="mp-premium-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]">
              <a href="/premium-ta/the-story-of-ai-development-is-microsoft-spending-too-much">AI வளர்ச்சிக் கதை: மைக்ரோசாப்ட் அதிகமாகச் செலவு செய்கிறதா?</a>
            </h2>
            <div className="mp-premium-meta">November 9, 2026 11:53 AM</div>
          </article>
          <article className="mp-premium-item [box-shadow:rgba(0,0,0,0.06)_0px_6px_18px] [overflow:hidden] [transition:transform_0.2s]">
            <a href="/premium-ta/a-major-turning-point-for-tmb-in-the-banking-sector-whats-next">
              <img className="[transition:transform_0.35s] [width:100%]" decoding="async" width="300" height="200" src="/site-assets/09440b4386cf93c0.png" alt="" srcSet="/site-assets/09440b4386cf93c0.png 300w, /site-assets/fd9a1e4eedcae97f.png 750w" sizes="(max-width: 300px) 100vw, 300px" />
            </a>
            <h2 className="mp-premium-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]">
              <a href="/premium-ta/a-major-turning-point-for-tmb-in-the-banking-sector-whats-next">TMB-யின் மாபெரும் வங்கித்துறை திருப்புமுனை – அடுத்து என்ன?</a>
            </h2>
            <div className="mp-premium-meta">November 7, 2026 9:00 AM</div>
          </article>
          <article className="mp-premium-item [box-shadow:rgba(0,0,0,0.06)_0px_6px_18px] [overflow:hidden] [transition:transform_0.2s]">
            <a href="/premium-ta/the-fmcg-business-serves-as-the-driving-force-behind-itcs-robust-growth">
              <img className="[transition:transform_0.35s] [width:100%]" loading="lazy" decoding="async" width="300" height="200" src="/site-assets/79de75d3b459c701.webp" alt="" srcSet="/site-assets/79de75d3b459c701.webp 300w, /site-assets/13f17af6cf352a93.webp 750w" sizes="auto, (max-width: 300px) 100vw, 300px" />
            </a>
            <h2 className="mp-premium-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]">
              <a href="/premium-ta/the-fmcg-business-serves-as-the-driving-force-behind-itcs-robust-growth">ஐடிசியின் வலுவான வளர்ச்சிக்கு உந்துசக்தியாக விளங்கும் எஃப்எம்சிஜி வணிகம்</a>
            </h2>
            <div className="mp-premium-meta">November 5, 2026 9:00 AM</div>
          </article>
          <article className="mp-premium-item [box-shadow:rgba(0,0,0,0.06)_0px_6px_18px] [overflow:hidden] [transition:transform_0.2s]">
            <a href="/premium-ta/reserve-bank-raises-interest-rates-twice-in-a-single-month-once-openly-and-once-quietly">
              <img className="[transition:transform_0.35s] [width:100%]" loading="lazy" decoding="async" width="300" height="200" src="/site-assets/4c43c81c19880b3e.webp" alt="" srcSet="/site-assets/4c43c81c19880b3e.webp 300w, /site-assets/d50e185a2285bc16.webp 600w" sizes="auto, (max-width: 300px) 100vw, 300px" />
            </a>
            <h2 className="mp-premium-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]">
              <a href="/premium-ta/reserve-bank-raises-interest-rates-twice-in-a-single-month-once-openly-and-once-quietly">ஒரே மாதத்தில் இரு முறை வட்டிகளை உயர்த்திய ரிசர்வ் வங்கி — ஒருமுறை வெளிப்படையாக, ஒருமுறை அமைதியாக</a>
            </h2>
            <div className="mp-premium-meta">November 3, 2026 11:00 AM</div>
          </article>
          <article className="mp-premium-item [box-shadow:rgba(0,0,0,0.06)_0px_6px_18px] [overflow:hidden] [transition:transform_0.2s]">
            <a href="/premium-ta/lt-shares-rise-on-record-level-new-orders-and-33-profit-growth">
              <img className="[transition:transform_0.35s] [width:100%]" loading="lazy" decoding="async" width="300" height="200" src="/site-assets/c3130f6f59e34ad3.webp" alt="" srcSet="/site-assets/c3130f6f59e34ad3.webp 300w, /site-assets/8f8a42a56b863627.webp 600w" sizes="auto, (max-width: 300px) 100vw, 300px" />
            </a>
            <h2 className="mp-premium-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]">
              <a href="/premium-ta/lt-shares-rise-on-record-level-new-orders-and-33-profit-growth">சாதனை அளவிலான புதிய ஆர்டர்கள், 33% லாப வளர்ச்சியால் உயரும் L&amp;T பங்குகள்</a>
            </h2>
            <div className="mp-premium-meta">November 1, 2026 11:00 AM</div>
          </article>
        </div>
        <div className="mp-premium-pagination text-center"><span className="page-numbers current content-between" aria-label="Page 1" aria-current="page">1</span><a className="page-numbers content-between" aria-label="Page 2" href="/premium/page/2">2</a><a className="page-numbers content-between" aria-label="Page 3" href="/premium/page/3">3</a><span className="page-numbers content-between">…</span><a className="page-numbers content-between" aria-label="Page 32" href="/premium/page/32">32</a><a className="next page-numbers content-between" href="/premium/page/2">Next »</a></div>
        <div className="wp-block-columns is-layout-flex wp-container-core-columns-is-layout-7387b849 [align-items:normal]!">
          <div className="wp-block-column is-layout-flow wrap-break-word [min-width:0px] [word-break:break-word]" />
        </div>
      </div>
      <div className="cm-entry-footer" />
    </article>
  );
}

function ImportedFooter() {
  return (
    <footer className="cm-footer cm-footer-builder" id="cm-footer">
      <div className="cm-row">
        <div className="cm-footer-main-row">
          <div className="cm-container">
            <div className="cm-main-row grid">
              <div className="cm-footer-col flex flex-col flex-wrap gap-[8px]">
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
                    <div className="social-icons footer-social-icons flex gap-[14px]"><a href="https://www.facebook.com/MoneyPechu/" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-facebook" />{"\n\t\t\t\t"}</a><a href="https://x.com/PechuMoney" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-x-twitter" />{"\n\t\t\t\t"}</a><a href="https://www.instagram.com/moneypechu/" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-square-instagram" />{"\n\t\t\t\t"}</a><a href="/youtube-channels" rel="noopener noreferrer" target="_blank">{"\n\t\t\t\t\t"}<i className="fa-brands fa-youtube" />{"\n\t\t\t\t"}</a></div>
                  </div>
                </aside>
              </div>
              <div className="cm-footer-col flex flex-col flex-wrap gap-[8px]">
                <aside className="widget" id="nav_menu-2">
                  <h3 className="cm-widget-title">
                    <span>பயனுள்ள இணைப்புகள்</span>
                  </h3>
                  <div>
                    <ul className="menu" id="menu-footer-menu">
                      <li className="menu-item" id="menu-item-35242">
                        <a href="/national-news">உள்நாட்டு செய்திகள்</a>
                      </li>
                      <li className="menu-item" id="menu-item-35243">
                        <a href="/international-news">சர்வதேச செய்திகள்</a>
                      </li>
                      <li className="menu-item current-menu-item" id="menu-item-35244">
                        <a aria-current="page" href="#">பிரீமியம்</a>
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
              <div className="cm-footer-col flex flex-col flex-wrap gap-[8px]">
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
            <div className="cm-bottom-row grid">
              <div className="cm-footer-col flex flex-col flex-wrap gap-[8px]">
                <div className="cm-copyright copyright">
                  <p>Copyright © 2026 Corona Creative Solutions Private Limited.</p>
                </div>
              </div>
              <div className="cm-footer-col cm-footer-bottom-2-col flex flex-col flex-wrap gap-[8px]">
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
