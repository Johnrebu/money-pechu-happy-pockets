import type { CSSProperties } from "react";
import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/books.css?raw";

export const Route = createFileRoute("/books")({
  head: () => ({ meta: [{ title: "Buy Financial Literacy Books Online | Money Pechu" }] }),
  staticData: { importedDocument: { html: { "lang": "en-US" }, body: { "className": "woocommerce woocommerce-page cm-normal-container cm-no-sidebar wide cm-started-content", "data-site-import-responsive-incomplete": "scroll" } } },
  component: Index,
});

function Index() {
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
      <div className="site [max-width:100%] [@media_screen_and_(max-width:1190px)]:[width:100%]" id="page">
        <a className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} href="#main">Skip to content</a>
        <ImportedHeader />
        <div className="cm-content" id="cm-content">
          <div className="cm-container">
            <div className="cm-row gap-y-[60px]">
              <div className="cm-primary" id="cm-primary">
                <header />
                <div className="woocommerce-notices-wrapper" />
                <div className="cm-wc-filter flex text-left [@media_screen_and_(min-width:37.5em)]:justify-between">
                  <p role="status" aria-relevant="all">
      	Showing 1–12 of 16 results</p>
                  <form method="get">
                    <div>
                      <span role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-EXRjr-panel" aria-activedescendant="bb-customSelect-EXRjr-selectedOption" tabIndex={0}>
                        <span>Default sorting</span>
                      </span>
                      <select name="orderby" aria-label="Shop order" tabIndex={-1} defaultValue="menu_order">
                        <option value="menu_order" selected>Default sorting</option>
                        <option value="popularity">Sort by popularity</option>
                        <option value="rating">Sort by average rating</option>
                        <option value="date">Sort by latest</option>
                        <option value="price">Sort by price: low to high</option>
                        <option value="price-desc">Sort by price: high to low</option>
                      </select>
                      <div id="bb-customSelect-EXRjr-panel" role="listbox">
                        <div role="option" id="bb-customSelect-EXRjr-selectedOption">Default sorting</div>
                        <div role="option">Sort by popularity</div>
                        <div role="option">Sort by average rating</div>
                        <div role="option">Sort by latest</div>
                        <div role="option">Sort by price: low to high</div>
                        <div role="option">Sort by price: high to low</div>
                      </div>
                    </div>
                    <input type="hidden" name="paged" defaultValue="1" />
                  </form>
                </div>
                <ul className={"products \x63olumns-3 grid gap-[30px] [grid-template-columns:repeat(var(--products-column,1),1fr)]"}>
                  <li className="product status-publish first flex-col text-center [overflow:hidden]" style={{ position: "relative" }}><span className="custom-newly-launched-badge absolute! [left:0px]! [top:0px]! [z-index:999]!">Newly Launched</span><a href="/book/inspired-by-thirty-extraordinary-lives">{"\n\t"}<span className="onsale items-center justify-center left-[8px] absolute top-[8px] [box-shadow:rgba(0,0,0,0.25)_2px_2px_8px]">Sale!</span>{"\n\t"}<img className="[width:100%]" width="2560" height="1877" src="/site-assets/7da479c167cf31b1.png" alt="Inspired by Thirty Extraordinary Lives - How Great thinkers Shaped My Life" decoding="async" srcSet="/site-assets/7da479c167cf31b1.png 2560w, /site-assets/eb889b276105bec5.png 300w, /site-assets/4bbac024e3b3ed08.png 1024w, /site-assets/1ddce5f091ad90cb.png 768w, /site-assets/e4e994683c5558c8.png 1536w, /site-assets/f48046e99acb00ad.png 2048w, /site-assets/3f1ac5fca65494ed.png 800w" sizes="(max-width: 2560px) 100vw, 2560px" /><h2 className="woocommerce-loop-product__title min-h-[30px]">Inspired by Thirty Extraordinary Lives – How Great thinkers Shaped My Life</h2>{"\n\t"}<span className="price items-center flex-wrap gap-[8px] justify-center"><del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>600</bdi></span></del>{" "}<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Original price was: ₹600.</span><ins aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>500</bdi></span></ins><span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Current price is: ₹500.</span></span>{"\n"}</a><a className="button add_to_cart_button" aria-describedby="woocommerce_loop_add_to_cart_link_describedby_53406" aria-label="Add to cart: “Inspired by Thirty Extraordinary Lives - How Great thinkers Shaped My Life”" href="?add-to-cart=53406" rel="nofollow" role="button">Add to cart</a>	<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} id="woocommerce_loop_add_to_cart_link_describedby_53406">{"\n\t\t\t"}</span></li>
                  <li className="product status-publish flex-col text-center [overflow:hidden]"><a href="/book/a-commemorative-biography-of-dr-manmohan-singh">{"\n\t"}<span className="onsale items-center justify-center left-[8px] absolute top-[8px] [box-shadow:rgba(0,0,0,0.25)_2px_2px_8px]">Sale!</span>{"\n\t"}<img className="[width:100%]" width="2560" height="1707" src="/site-assets/3c113a7c0be93b08.png" alt="A COMMEMORATIVE BIOGRAPHY OF -  DR. MANMOHAN SINGH" decoding="async" srcSet="/site-assets/3c113a7c0be93b08.png 2560w, /site-assets/39e58f61b2b1b787.png 300w, /site-assets/beb4e1521d92723c.png 1024w, /site-assets/7877641063864d1f.png 768w, /site-assets/29c3f3396d41caa4.png 1536w, /site-assets/ea103e5a3efdd4f9.png 2048w, /site-assets/9466ce655ad8df1b.png 800w" sizes="(max-width: 2560px) 100vw, 2560px" /><h2 className="woocommerce-loop-product__title min-h-[30px]">A COMMEMORATIVE BIOGRAPHY OF –  DR. MANMOHAN SINGH</h2>{"\n\t"}<span className="price items-center flex-wrap gap-[8px] justify-center"><del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>400</bdi></span></del>{" "}<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Original price was: ₹400.</span><ins aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>0</bdi></span></ins><span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Current price is: ₹0.</span></span>{"\n"}</a><a className="button add_to_cart_button" aria-describedby="woocommerce_loop_add_to_cart_link_describedby_53802" aria-label="Add to cart: “A COMMEMORATIVE BIOGRAPHY OF -  DR. MANMOHAN SINGH”" href="?add-to-cart=53802" rel="nofollow" role="button">Add to cart</a>	<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} id="woocommerce_loop_add_to_cart_link_describedby_53802">{"\n\t\t\t"}</span></li>
                  <li className="product status-publish flex-col text-center [overflow:hidden]"><a href="/book/page-85c13941c67e0272">{"\n\t"}<span className="onsale items-center justify-center left-[8px] absolute top-[8px] [box-shadow:rgba(0,0,0,0.25)_2px_2px_8px]">Sale!</span>{"\n\t"}<img className="[width:100%]" width="2560" height="1707" src="/site-assets/883d7f44e8b34be5.png" alt="நினைவுக்கூர வேண்டிய வாழ்க்கை வரலாறு - டாக்டர்.மன்மோகன்சிங்" decoding="async" srcSet="/site-assets/883d7f44e8b34be5.png 2560w, /site-assets/b6977a5e42f126fa.png 300w, /site-assets/6cd9b12c45fbff59.png 1024w, /site-assets/28f2d6210cf5ea73.png 768w, /site-assets/b3fd7c7caecac6c7.png 1536w, /site-assets/81064f5746250e69.png 2048w, /site-assets/66226469bb05d203.png 800w" sizes="(max-width: 2560px) 100vw, 2560px" /><h2 className="woocommerce-loop-product__title min-h-[30px]">நினைவுக்கூர வேண்டிய வாழ்க்கை வரலாறு – டாக்டர்.மன்மோகன்சிங்</h2>{"\n\t"}<span className="price items-center flex-wrap gap-[8px] justify-center"><del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>400</bdi></span></del>{" "}<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Original price was: ₹400.</span><ins aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>0</bdi></span></ins><span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Current price is: ₹0.</span></span>{"\n"}</a><a className="button add_to_cart_button" aria-describedby="woocommerce_loop_add_to_cart_link_describedby_53798" aria-label="Add to cart: “நினைவுக்கூர வேண்டிய வாழ்க்கை வரலாறு - டாக்டர்.மன்மோகன்சிங்”" href="?add-to-cart=53798" rel="nofollow" role="button">Add to cart</a>	<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} id="woocommerce_loop_add_to_cart_link_describedby_53798">{"\n\t\t\t"}</span></li>
                  <li className="product post-51199 status-publish first mp-remove-after-badge flex-col text-center [overflow:hidden]"><a href="/book/free-money">{"\n\t"}<span className="onsale items-center justify-center left-[8px] absolute top-[8px] [box-shadow:rgba(0,0,0,0.25)_2px_2px_8px]">Sale!</span>{"\n\t"}<img className="[width:100%]" width="844" height="633" src="/site-assets/31afdac8e8234565.png" alt="Free Money" decoding="async" loading="lazy" srcSet="/site-assets/31afdac8e8234565.png 844w, /site-assets/b51d1c840fda7af2.png 300w, /site-assets/4617bf44b12a3cd4.png 768w, /site-assets/4ff879ce968b662c.png 800w" sizes="auto, (max-width: 844px) 100vw, 844px" /><h2 className="woocommerce-loop-product__title min-h-[30px]">Free Money</h2>{"\n\t"}<span className="price items-center flex-wrap gap-[8px] justify-center"><del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>600</bdi></span></del>{" "}<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Original price was: ₹600.</span><ins aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>500</bdi></span></ins><span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Current price is: ₹500.</span></span>{"\n"}</a><a className="button add_to_cart_button" aria-describedby="woocommerce_loop_add_to_cart_link_describedby_51199" aria-label="Add to cart: “Free Money”" href="?add-to-cart=51199" rel="nofollow" role="button">Add to cart</a>	<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} id="woocommerce_loop_add_to_cart_link_describedby_51199">{"\n\t\t\t"}</span></li>
                  <li className="product post-44488 status-publish flex-col text-center [overflow:hidden]"><a href="/book/financial-literacy-for-kids-series-2">{"\n\t"}<span className="onsale items-center justify-center left-[8px] absolute top-[8px] [box-shadow:rgba(0,0,0,0.25)_2px_2px_8px]">Sale!</span>{"\n\t"}<img className="[width:100%]" width="768" height="586" src="/site-assets/5d7953b9e613700b.png" alt="Financial Literacy for Kids – Series 2" decoding="async" loading="lazy" srcSet="/site-assets/5d7953b9e613700b.png 768w, /site-assets/49eb01ee1aeaa643.png 300w" sizes="auto, (max-width: 768px) 100vw, 768px" /><h2 className="woocommerce-loop-product__title min-h-[30px]">Financial Literacy for Kids – Series 2</h2>{"\n\t"}<span className="price items-center flex-wrap gap-[8px] justify-center"><del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>500</bdi></span></del>{" "}<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Original price was: ₹500.</span><ins aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>450</bdi></span></ins><span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Current price is: ₹450.</span></span>{"\n"}</a><a className="button add_to_cart_button" aria-describedby="woocommerce_loop_add_to_cart_link_describedby_44488" aria-label="Add to cart: “Financial Literacy for Kids – Series 2”" href="?add-to-cart=44488" rel="nofollow" role="button">Add to cart</a>	<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} id="woocommerce_loop_add_to_cart_link_describedby_44488">{"\n\t\t\t"}</span></li>
                  <li className="product status-publish flex-col text-center [overflow:hidden]"><a href="/book/financial-literacy-for-kids-series-1">{"\n\t"}<span className="onsale items-center justify-center left-[8px] absolute top-[8px] [box-shadow:rgba(0,0,0,0.25)_2px_2px_8px]">Sale!</span>{"\n\t"}<img className="[width:100%]" width="768" height="586" src="/site-assets/584d3a4180212a65.png" alt="Financial Literacy for Kids – Series 1" decoding="async" loading="lazy" srcSet="/site-assets/584d3a4180212a65.png 768w, /site-assets/41bd74775f36844a.png 300w" sizes="auto, (max-width: 768px) 100vw, 768px" /><h2 className="woocommerce-loop-product__title min-h-[30px]">Financial Literacy for Kids – Series 1</h2>{"\n\t"}<span className="price items-center flex-wrap gap-[8px] justify-center"><del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>400</bdi></span></del>{" "}<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Original price was: ₹400.</span><ins aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>350</bdi></span></ins><span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Current price is: ₹350.</span></span>{"\n"}</a><a className="button add_to_cart_button" aria-describedby="woocommerce_loop_add_to_cart_link_describedby_35702" aria-label="Add to cart: “Financial Literacy for Kids – Series 1”" href="?add-to-cart=35702" rel="nofollow" role="button">Add to cart</a>	<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} id="woocommerce_loop_add_to_cart_link_describedby_35702">{"\n\t\t\t"}</span></li>
                  <li className="product status-publish first flex-col text-center [overflow:hidden]"><a href="/book/mutual-fund-tamil"><img className="[width:100%]" width="844" height="633" src="/site-assets/bf9a34057d53b767.png" alt="தெரிந்து கொள்வோம் Mutual Fund Tamil" decoding="async" loading="lazy" srcSet="/site-assets/bf9a34057d53b767.png 844w, /site-assets/10d5330d68681b48.png 300w, /site-assets/47467647e81f3169.png 768w, /site-assets/fabb9223252237c1.png 800w" sizes="auto, (max-width: 844px) 100vw, 844px" /><h2 className="woocommerce-loop-product__title min-h-[30px]">தெரிந்து கொள்வோம் Mutual Fund Tamil</h2>{"\n\t"}<span className="price items-center flex-wrap gap-[8px] justify-center"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>400</bdi></span></span>{"\n"}</a><a className="button add_to_cart_button" aria-describedby="woocommerce_loop_add_to_cart_link_describedby_35709" aria-label="Add to cart: “தெரிந்து கொள்வோம் Mutual Fund Tamil”" href="?add-to-cart=35709" rel="nofollow" role="button">Add to cart</a>	<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} id="woocommerce_loop_add_to_cart_link_describedby_35709">{"\n\t\t\t"}</span></li>
                  <li className="product status-publish flex-col text-center [overflow:hidden]"><a href="/book/all-about-mutual-funds"><img className="[width:100%]" width="844" height="633" src="/site-assets/125959b1c73ec733.png" alt="All About Mutual Funds" decoding="async" loading="lazy" srcSet="/site-assets/125959b1c73ec733.png 844w, /site-assets/cfc5fc64803b5a05.png 300w, /site-assets/bf7ce3e59f24308c.png 768w, /site-assets/6493cfde3688b461.png 800w" sizes="auto, (max-width: 844px) 100vw, 844px" /><h2 className="woocommerce-loop-product__title min-h-[30px]">All About Mutual Funds</h2>{"\n\t"}<span className="price items-center flex-wrap gap-[8px] justify-center"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>400</bdi></span></span>{"\n"}</a><a className="button add_to_cart_button" aria-describedby="woocommerce_loop_add_to_cart_link_describedby_3105" aria-label="Add to cart: “All About Mutual Funds”" href="?add-to-cart=3105" rel="nofollow" role="button">Add to cart</a>	<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} id="woocommerce_loop_add_to_cart_link_describedby_3105">{"\n\t\t\t"}</span></li>
                  <li className="product status-publish flex-col text-center [overflow:hidden]"><a href="/book/panam-ennum-manthiram">{"\n\t"}<span className="onsale items-center justify-center left-[8px] absolute top-[8px] [box-shadow:rgba(0,0,0,0.25)_2px_2px_8px]">Sale!</span>{"\n\t"}<img className="[width:100%]" width="844" height="633" src="/site-assets/d3731a3090607fd8.png" alt="பணம் எனும் மந்திரம்" decoding="async" loading="lazy" srcSet="/site-assets/d3731a3090607fd8.png 844w, /site-assets/8ba48a0124d9e703.png 300w, /site-assets/b50aea001e38dba5.png 768w, /site-assets/45a550a5f9f95790.png 800w" sizes="auto, (max-width: 844px) 100vw, 844px" /><h2 className="woocommerce-loop-product__title min-h-[30px]">பணம் எனும் மந்திரம்</h2>{"\n\t"}<span className="price items-center flex-wrap gap-[8px] justify-center"><del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>450</bdi></span></del>{" "}<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Original price was: ₹450.</span><ins aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>400</bdi></span></ins><span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Current price is: ₹400.</span></span>{"\n"}</a><a className="button add_to_cart_button" aria-describedby="woocommerce_loop_add_to_cart_link_describedby_3103" aria-label="Add to cart: “பணம் எனும் மந்திரம்”" href="?add-to-cart=3103" rel="nofollow" role="button">Add to cart</a>	<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} id="woocommerce_loop_add_to_cart_link_describedby_3103">{"\n\t\t\t"}</span></li>
                  <li className="product status-publish first flex-col text-center [overflow:hidden]"><a href="/book/alchemy-of-money">{"\n\t"}<span className="onsale items-center justify-center left-[8px] absolute top-[8px] [box-shadow:rgba(0,0,0,0.25)_2px_2px_8px]">Sale!</span>{"\n\t"}<img className="[width:100%]" width="844" height="633" src="/site-assets/55e75853426ad79a.png" alt="Alchemy Of Money" decoding="async" loading="lazy" srcSet="/site-assets/55e75853426ad79a.png 844w, /site-assets/4c7e9799e4491e12.png 300w, /site-assets/e4a714b2326bb89d.png 768w, /site-assets/f120df489133176b.png 800w" sizes="auto, (max-width: 844px) 100vw, 844px" /><h2 className="woocommerce-loop-product__title min-h-[30px]">Alchemy Of Money</h2>{"\n\t"}<span className="price items-center flex-wrap gap-[8px] justify-center"><del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>450</bdi></span></del>{" "}<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Original price was: ₹450.</span><ins aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>400</bdi></span></ins><span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Current price is: ₹400.</span></span>{"\n"}</a><a className="button add_to_cart_button" aria-describedby="woocommerce_loop_add_to_cart_link_describedby_419" aria-label="Add to cart: “Alchemy Of Money”" href="?add-to-cart=419" rel="nofollow" role="button">Add to cart</a>	<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} id="woocommerce_loop_add_to_cart_link_describedby_419">{"\n\t\t\t"}</span></li>
                  <li className="product status-publish flex-col text-center [overflow:hidden]"><a href="/book/saadharana-pangu-asaadharana-laabam"><img className="[width:100%]" width="844" height="633" src="/site-assets/bab42595798c9695.png" alt="சாதாரண பங்கு, அசாதாரண லாபம்" decoding="async" loading="lazy" srcSet="/site-assets/bab42595798c9695.png 844w, /site-assets/4cb9df40e018d141.png 300w, /site-assets/b660c70ac4f86a7c.png 768w, /site-assets/2b96f43503641611.png 800w" sizes="auto, (max-width: 844px) 100vw, 844px" /><h2 className="woocommerce-loop-product__title min-h-[30px]">சாதாரண பங்கு, அசாதாரண லாபம்</h2>{"\n\t"}<span className="price items-center flex-wrap gap-[8px] justify-center"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>400</bdi></span></span>{"\n"}</a><a className="button add_to_cart_button" aria-describedby="woocommerce_loop_add_to_cart_link_describedby_35687" aria-label="Add to cart: “சாதாரண பங்கு, அசாதாரண லாபம்”" href="?add-to-cart=35687" rel="nofollow" role="button">Add to cart</a>	<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} id="woocommerce_loop_add_to_cart_link_describedby_35687">{"\n\t\t\t"}</span></li>
                  <li className="product status-publish flex-col text-center [overflow:hidden]"><a href="/book/ordinary-stocks-extraordinary-profits">{"\n\t"}<span className="onsale items-center justify-center left-[8px] absolute top-[8px] [box-shadow:rgba(0,0,0,0.25)_2px_2px_8px]">Sale!</span>{"\n\t"}<img className="[width:100%]" width="844" height="633" src="/site-assets/9d1d3f267e6656ce.png" alt="Ordinary Stocks Extra Ordinary Profits" decoding="async" loading="lazy" srcSet="/site-assets/9d1d3f267e6656ce.png 844w, /site-assets/7faea885bde8378c.png 300w, /site-assets/ad0e8bc7645d2e52.png 768w, /site-assets/7f470d416705e0cd.png 800w" sizes="auto, (max-width: 844px) 100vw, 844px" /><h2 className="woocommerce-loop-product__title min-h-[30px]">Ordinary Stocks Extra Ordinary Profits</h2>{"\n\t"}<span className="price items-center flex-wrap gap-[8px] justify-center"><del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>800</bdi></span></del>{" "}<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Original price was: ₹800.</span><ins aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol" translate="no">₹</span>400</bdi></span></ins><span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"}>Current price is: ₹400.</span></span>{"\n"}</a><a className="button add_to_cart_button" aria-describedby="woocommerce_loop_add_to_cart_link_describedby_35688" aria-label="Add to cart: “Ordinary Stocks Extra Ordinary Profits”" href="?add-to-cart=35688" rel="nofollow" role="button">Add to cart</a>	<span className={"screen-reader-text wrap-normal! absolute! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px] [&:focus]:[z-index:100000]"} id="woocommerce_loop_add_to_cart_link_describedby_35688">{"\n\t\t\t"}</span></li>
                </ul>
                <nav className="woocommerce-pagination justify-center mt-[60px]" aria-label="Product Pagination">
                  <ul className="page-numbers content-between">
                    <li>
                      <span className="page-numbers current content-between" aria-label="Page 1" aria-current="page">1</span>
                    </li>
                    <li>
                      <a className="page-numbers content-between" aria-label="Page 2" href="/books/page/2">2</a>
                    </li>
                    <li>
                      <a className="next page-numbers content-between" href="/books/page/2">→</a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
        <ImportedFooter />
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
                  <div style={{ fontFamily: "monospace", textAlign: "left" }} id="time">Wed Nov 11 2026 04:20:05</div>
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
        <div className="sticky-wrapper" style={{ height: "51px" }} id="sticky-wrapper" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"is-sticky\"],\"removed\":[],\"threshold\":648}}"} data-site-import-responsive="85">
          <div className="cm-header-bottom-row">
            <div className="cm-container">
              <div className="cm-bottom-row">
                <div className="cm-header-left-col">
                  <nav className="cm-primary-nav" id="cm-primary-nav">
                    <ul className="menu-scrollbar" id="cm-primary-menu" data-site-import-responsive="91">
                      <li className="menu-item" id="menu-item-677">
                        <a href="/national-news">உள்நாட்டு செய்திகள்</a>
                      </li>
                      <li className="menu-item" id="menu-item-39897">
                        <a href="/international-news">சர்வதேச செய்திகள்</a>
                      </li>
                      <li className="menu-item" id="menu-item-679">
                        <a href="/premium">பிரீமியம்</a>
                      </li>
                      <li className="menu-item current-menu-item" id="menu-item-35310">
                        <a aria-current="page" href="#">புத்தகங்கள் (Books)</a>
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
                        <li className="menu-item flex flex-wrap relative">
                          <a href="/national-news">உள்நாட்டு செய்திகள்</a>
                        </li>
                        <li className="menu-item flex flex-wrap relative">
                          <a href="/international-news">சர்வதேச செய்திகள்</a>
                        </li>
                        <li className="menu-item flex flex-wrap relative">
                          <a href="/premium">பிரீமியம்</a>
                        </li>
                        <li className="menu-item current-menu-item flex flex-wrap relative">
                          <a aria-current="page" href="#">புத்தகங்கள் (Books)</a>
                        </li>
                        <li className="menu-item flex flex-wrap relative">
                          <a href="/archives">Archives</a>
                        </li>
                        <li className="menu-item flex flex-wrap relative">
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
        <div className="sticky-wrapper" style={{ height: "1px" }} id="sticky-wrapper" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"is-sticky\"],\"removed\":[],\"threshold\":648}}"} data-site-import-responsive="439">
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
                      <li className="menu-item" id="menu-item-35244">
                        <a href="/premium">பிரீமியம்</a>
                      </li>
                      <li className="menu-item current-menu-item" id="menu-item-35400">
                        <a aria-current="page" href="#">புத்தகங்கள்</a>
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
