import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/archives.css?raw";

export const Route = createFileRoute("/archives")({
  head: () => ({ meta: [{ title: "Archives - Money Pechu" }] }),
  staticData: { importedDocument: { html: { "lang": "en-US" }, body: { "className": "page cm-no-sidebar cm-normal-container wide cm-started-content", "data-site-import-responsive-incomplete": "scroll" } } },
  component: Index,
});

function Index() {
  useImportedLayout();
  return (
    <>
      <style>{`@layer imported-inline {\n${capturedCSS}\n}`}</style>
      <div className="site [max-width:100%] [@media_screen_and_(max-width:1190px)]:[width:100%]" id="page">
        <a className={"screen-reader-text wrap-normal! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px]"} href="#main">Skip to content</a>
        <Header />
        <div className="cm-content" id="cm-content">
          <div className="cm-container">
            <div className="cm-row gap-y-[60px]">
              <div className="cm-primary" id="cm-primary">
                <div className="cm-posts clearfix gap-[20px]">
                  <ImportedArticle />
                  <div className="comments-area" id="comments">
                    <h3 className="comments-title">
      			19 thoughts on “<span>Archives</span>”		</h3>
                    <ul className="comment-list">
                      <li className="comment" id="li-comment-24652">
                        <article className="comment" id="comment-24652">
                          <footer>
                            <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/a1285255ad005eab.jpg" height="74" width="74" /><b className="fn">
      								Venkatesan G								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>March 12, 2026 9:52 PM at 9:52 pm</div><a className="comment-permalink" href="#comment-24652"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                          </footer>
                          <section className="comment-content comment mt-[16px]">
                            <p>i want to see your pattasu list . where can i see the list</p>
                            <a className="comment-reply-link wrap-break-word" aria-label="Reply to Venkatesan G" href="#comment-24652" rel="nofollow">Reply</a>
                          </section>
                        </article>
                        <ul className="children">
                          <li className="comment bypostauthor" id="li-comment-27847">
                            <article className="comment" id="comment-27847">
                              <footer>
                                <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/6acd6adbf3187bec.jpg" srcSet="/site-assets/13ea7180949fcb57.jpg 2x" height="74" width="74" decoding="async" /><b className="fn">{"\n\t\t\t\t\t\t\t\t"}<a className="url" href="/" rel="ugc">moneypechu</a><span>Post author</span>{"\t\t\t\t\t\t\t\t"}</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>April 20, 2026 5:51 PM at 5:51 pm</div><a className="comment-permalink" href="#comment-27847"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                              </footer>
                              <section className="comment-content comment mt-[16px]">
                                <p>kindly send your mobile number,so that our executive will be calling you.</p>
                                <a className="comment-reply-link wrap-break-word" aria-label="Reply to moneypechu" href="#comment-27847" rel="nofollow">Reply</a>
                              </section>
                            </article>
                            <ul className="children">
                              <li className="comment" id="li-comment-39990">
                                <article className="comment" id="comment-39990">
                                  <footer>
                                    <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/6acd6adbf3187bec.jpg" srcSet="/site-assets/13ea7180949fcb57.jpg 2x" height="74" width="74" decoding="async" /><b className="fn">
      								Moneypechu Editorial								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>September 10, 2026 3:24 PM at 3:24 pm</div><a className="comment-permalink" href="#comment-39990"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                                  </footer>
                                  <section className="comment-content comment mt-[16px]">
                                    <p>72000 06273 kindly contact the number</p>
                                    <a className="comment-reply-link wrap-break-word" aria-label="Reply to Moneypechu Editorial" href="#comment-39990" rel="nofollow">Reply</a>
                                  </section>
                                </article>
                              </li>
                            </ul>
                          </li>
                          <li className="comment" id="li-comment-39753">
                            <article className="comment" id="comment-39753">
                              <footer>
                                <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/6acd6adbf3187bec.jpg" srcSet="/site-assets/13ea7180949fcb57.jpg 2x" height="74" width="74" loading="lazy" decoding="async" /><b className="fn">
      								Moneypechu Editorial								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>September 7, 2026 1:54 PM at 1:54 pm</div><a className="comment-permalink" href="#comment-39753"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                              </footer>
                              <section className="comment-content comment mt-[16px]">
                                <p>Do you need investment advice</p>
                                <a className="comment-reply-link wrap-break-word" aria-label="Reply to Moneypechu Editorial" href="#comment-39753" rel="nofollow">Reply</a>
                              </section>
                            </article>
                            <ul className="children">
                              <li className="comment" id="li-comment-39986">
                                <article className="comment" id="comment-39986">
                                  <footer>
                                    <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/6acd6adbf3187bec.jpg" srcSet="/site-assets/13ea7180949fcb57.jpg 2x" height="74" width="74" loading="lazy" decoding="async" /><b className="fn">
      								Moneypechu Editorial								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>September 10, 2026 3:15 PM at 3:15 pm</div><a className="comment-permalink" href="#comment-39986"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                                  </footer>
                                  <section className="comment-content comment mt-[16px]">
                                    <p>yes Kindly contact 72000 06273</p>
                                    <a className="comment-reply-link wrap-break-word" aria-label="Reply to Moneypechu Editorial" href="#comment-39986" rel="nofollow">Reply</a>
                                  </section>
                                </article>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                      <li className="comment" id="li-comment-28708">
                        <article className="comment" id="comment-28708">
                          <footer>
                            <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/96a4fc697b32961b.jpg" height="74" width="74" /><b className="fn">
      								RAMACHANDRAN VEEMANATHAN								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>May 5, 2026 10:30 AM at 10:30 am</div><a className="comment-permalink" href="#comment-28708"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                          </footer>
                          <section className="comment-content comment mt-[16px]">
                            <p>If we want to unsubscribe monthly “MONEY PECHU.com” (RS. 99) , how to communicate you ?. There is no Menu here.</p>
                            <a className="comment-reply-link wrap-break-word" aria-label="Reply to RAMACHANDRAN VEEMANATHAN" href="#comment-28708" rel="nofollow">Reply</a>
                          </section>
                        </article>
                        <ul className="children">
                          <li className="comment" id="li-comment-39984">
                            <article className="comment" id="comment-39984">
                              <footer>
                                <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/6acd6adbf3187bec.jpg" srcSet="/site-assets/13ea7180949fcb57.jpg 2x" height="74" width="74" loading="lazy" decoding="async" /><b className="fn">
      								Moneypechu Editorial								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>September 10, 2026 3:12 PM at 3:12 pm</div><a className="comment-permalink" href="#comment-39984"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                              </footer>
                              <section className="comment-content comment mt-[16px]">
                                <p>kindly contact 72000 06273</p>
                                <a className="comment-reply-link wrap-break-word" aria-label="Reply to Moneypechu Editorial" href="#comment-39984" rel="nofollow">Reply</a>
                              </section>
                            </article>
                          </li>
                        </ul>
                      </li>
                      <li className="comment" id="li-comment-30565">
                        <article className="comment" id="comment-30565">
                          <footer>
                            <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/6acd6adbf3187bec.jpg" srcSet="/site-assets/13ea7180949fcb57.jpg 2x" height="74" width="74" loading="lazy" decoding="async" /><b className="fn">
      								Swathi lakshmi Dilip								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>June 14, 2026 10:15 PM at 10:15 pm</div><a className="comment-permalink" href="#comment-30565"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                          </footer>
                          <section className="comment-content comment mt-[16px]">
                            <p>Hi sir, Can you share some knowledge about bonds?</p>
                            <a className="comment-reply-link wrap-break-word" aria-label="Reply to Swathi lakshmi Dilip" href="#comment-30565" rel="nofollow">Reply</a>
                          </section>
                        </article>
                        <ul className="children">
                          <li className="comment" id="li-comment-39983">
                            <article className="comment" id="comment-39983">
                              <footer>
                                <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/6acd6adbf3187bec.jpg" srcSet="/site-assets/13ea7180949fcb57.jpg 2x" height="74" width="74" loading="lazy" decoding="async" /><b className="fn">
      								Moneypechu Editorial								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>September 10, 2026 3:12 PM at 3:12 pm</div><a className="comment-permalink" href="#comment-39983"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                              </footer>
                              <section className="comment-content comment mt-[16px]">
                                <p>Kindly contact 72000 06273</p>
                                <a className="comment-reply-link wrap-break-word" aria-label="Reply to Moneypechu Editorial" href="#comment-39983" rel="nofollow">Reply</a>
                              </section>
                            </article>
                          </li>
                          <li className="comment" id="li-comment-39987">
                            <article className="comment" id="comment-39987">
                              <footer>
                                <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/6acd6adbf3187bec.jpg" srcSet="/site-assets/13ea7180949fcb57.jpg 2x" height="74" width="74" loading="lazy" decoding="async" /><b className="fn">
      								Moneypechu Editorial								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>September 10, 2026 3:21 PM at 3:21 pm</div><a className="comment-permalink" href="#comment-39987"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                              </footer>
                              <section className="comment-content comment mt-[16px]">
                                <p>kindly call this number 72000 06273</p>
                                <a className="comment-reply-link wrap-break-word" aria-label="Reply to Moneypechu Editorial" href="#comment-39987" rel="nofollow">Reply</a>
                              </section>
                            </article>
                          </li>
                        </ul>
                      </li>
                      <li className="comment" id="li-comment-30648">
                        <article className="comment" id="comment-30648">
                          <footer>
                            <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/6acd6adbf3187bec.jpg" srcSet="/site-assets/13ea7180949fcb57.jpg 2x" height="74" width="74" loading="lazy" decoding="async" /><b className="fn">
      								Jasper Jacob Ponraj Jebaraj								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>June 16, 2026 8:33 PM at 8:33 pm</div><a className="comment-permalink" href="#comment-30648"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                          </footer>
                          <section className="comment-content comment mt-[16px]">
                            <p>I want to how to invest in US stocks from India. Currently I am having my demat account with zerodha. Kindly guide me.</p>
                            <a className="comment-reply-link wrap-break-word" aria-label="Reply to Jasper Jacob Ponraj Jebaraj" href="#comment-30648" rel="nofollow">Reply</a>
                          </section>
                        </article>
                        <ul className="children">
                          <li className="comment" id="li-comment-39985">
                            <article className="comment" id="comment-39985">
                              <footer>
                                <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/6acd6adbf3187bec.jpg" srcSet="/site-assets/13ea7180949fcb57.jpg 2x" height="74" width="74" loading="lazy" decoding="async" /><b className="fn">
      								Moneypechu Editorial								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>September 10, 2026 3:13 PM at 3:13 pm</div><a className="comment-permalink" href="#comment-39985"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                              </footer>
                              <section className="comment-content comment mt-[16px]">
                                <p>kindly contact 72000 06273</p>
                                <a className="comment-reply-link wrap-break-word" aria-label="Reply to Moneypechu Editorial" href="#comment-39985" rel="nofollow">Reply</a>
                              </section>
                            </article>
                          </li>
                        </ul>
                      </li>
                      <li className="comment" id="li-comment-30649">
                        <article className="comment" id="comment-30649">
                          <footer>
                            <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/6acd6adbf3187bec.jpg" srcSet="/site-assets/13ea7180949fcb57.jpg 2x" height="74" width="74" loading="lazy" decoding="async" /><b className="fn">
      								Jasper Jacob Ponraj Jebaraj								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>June 16, 2026 8:35 PM at 8:35 pm</div><a className="comment-permalink" href="#comment-30649"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                          </footer>
                          <section className="comment-content comment mt-[16px]">
                            <p>I want to know how to invest in US stocks from India. Currently I am having my demat account with zerodha. Kindly guide me</p>
                            <a className="comment-reply-link wrap-break-word" aria-label="Reply to Jasper Jacob Ponraj Jebaraj" href="#comment-30649" rel="nofollow">Reply</a>
                          </section>
                        </article>
                        <ul className="children">
                          <li className="comment" id="li-comment-39989">
                            <article className="comment" id="comment-39989">
                              <footer>
                                <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/6acd6adbf3187bec.jpg" srcSet="/site-assets/13ea7180949fcb57.jpg 2x" height="74" width="74" loading="lazy" decoding="async" /><b className="fn">
      								Moneypechu Editorial								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>September 10, 2026 3:23 PM at 3:23 pm</div><a className="comment-permalink" href="#comment-39989"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                              </footer>
                              <section className="comment-content comment mt-[16px]">
                                <p>kindly contact this number 72000 06273</p>
                                <a className="comment-reply-link wrap-break-word" aria-label="Reply to Moneypechu Editorial" href="#comment-39989" rel="nofollow">Reply</a>
                              </section>
                            </article>
                          </li>
                        </ul>
                      </li>
                      <li className="comment" id="li-comment-32429">
                        <article className="comment" id="comment-32429">
                          <footer>
                            <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/d585bc8b9df389e1.jpg" height="74" width="74" /><b className="fn">
      								Ramesh M								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>July 21, 2026 8:02 AM at 8:02 am</div><a className="comment-permalink" href="#comment-32429"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                          </footer>
                          <section className="comment-content comment mt-[16px]">
                            <p>Where will I get new book “Free Money “ written by Mr.Anand Srinivasan</p>
                            <a className="comment-reply-link wrap-break-word" aria-label="Reply to Ramesh M" href="#comment-32429" rel="nofollow">Reply</a>
                          </section>
                        </article>
                        <ul className="children">
                          <li className="comment" id="li-comment-39823">
                            <article className="comment" id="comment-39823">
                              <footer>
                                <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/6acd6adbf3187bec.jpg" srcSet="/site-assets/13ea7180949fcb57.jpg 2x" height="74" width="74" loading="lazy" decoding="async" /><b className="fn">
      								Moneypechu Editorial								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>September 8, 2026 12:03 PM at 12:03 pm</div><a className="comment-permalink" href="#comment-39823"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                              </footer>
                              <section className="comment-content comment mt-[16px]">
                                <p>kindly contact 72000 06273</p>
                                <a className="comment-reply-link wrap-break-word" aria-label="Reply to Moneypechu Editorial" href="#comment-39823" rel="nofollow">Reply</a>
                              </section>
                            </article>
                          </li>
                          <li className="comment" id="li-comment-39988">
                            <article className="comment" id="comment-39988">
                              <footer>
                                <div className="vcard"><img className="avatar w-[40px] [@media_screen_and_(max-width:600px)]:float-none" alt="" src="/site-assets/6acd6adbf3187bec.jpg" srcSet="/site-assets/13ea7180949fcb57.jpg 2x" height="74" width="74" loading="lazy" decoding="async" /><b className="fn">
      								Moneypechu Editorial								</b><div className="comment-metadata items-center gap-[8px]"><div className="comment-date-time"> <svg className="cm-icon cm-icon--calendar-fill [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.1 6.6v1.6c0 .6-.4 1-1 1H3.9c-.6 0-1-.4-1-1V6.6c0-1.5 1.3-2.8 2.8-2.8h1.7V3c0-.6.4-1 1-1s1 .4 1 1v.8h5.2V3c0-.6.4-1 1-1s1 .4 1 1v.8h1.7c1.5 0 2.8 1.3 2.8 2.8zm-1 4.6H3.9c-.6 0-1 .4-1 1v7c0 1.5 1.3 2.8 2.8 2.8h12.6c1.5 0 2.8-1.3 2.8-2.8v-7c0-.6-.4-1-1-1z" /></svg>September 10, 2026 3:21 PM at 3:21 pm</div><a className="comment-permalink" href="#comment-39988"><svg className="cm-icon [transition:0.3s]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.48 21.91a5.45 5.45 0 0 0 3.91-9.22L17.66 10a7.19 7.19 0 0 0-.59-.51 5.45 5.45 0 0 0-7.61 1.1.91.91 0 1 0 1.45 1.09 3.62 3.62 0 0 1 5.09-.77 3.14 3.14 0 0 1 .4.34L19.09 14a3.57 3.57 0 0 1 1 2.57A3.63 3.63 0 0 1 14 19.08l-1.54-1.54a.89.89 0 0 0-1.28 0 .91.91 0 0 0 0 1.28l1.55 1.55a5.43 5.43 0 0 0 3.75 1.54Zm-6.3-6.28a5.46 5.46 0 0 0 4.36-2.18.92.92 0 0 0-.19-1.27.91.91 0 0 0-1.27.18 3.62 3.62 0 0 1-5.08.73 2.5 2.5 0 0 1-.39-.34L4.9 10A3.63 3.63 0 0 1 10 4.92l1.55 1.54a.9.9 0 1 0 1.27-1.28L11.3 3.63a5.43 5.43 0 0 0-7.69 7.68L6.34 14a5.48 5.48 0 0 0 3.84 1.59Z" /></svg>Permalink</a>								</div></div>
                              </footer>
                              <section className="comment-content comment mt-[16px]">
                                <p>kindly call this number 72000 06273</p>
                                <a className="comment-reply-link wrap-break-word" aria-label="Reply to Moneypechu Editorial" href="#comment-39988" rel="nofollow">Reply</a>
                              </section>
                            </article>
                          </li>
                        </ul>
                      </li>
                    </ul>
                    <div className="comment-respond [@media_screen_and_(min-width:48em)]:[width:100%]" id="respond">
                      <h3 className="comment-reply-title flex-wrap gap-[10px]" id="reply-title">Leave a Reply <small><a style={{ display: "none" }} href="#respond" id="cancel-comment-reply-link" rel="nofollow">Cancel reply</a></small></h3>
                      <form className="comment-form" method="post" id="commentform">
                        <p className="comment-notes"><span id="email-notes">Your email address will not be published.</span> <span>Required fields are marked <span className="required">*</span></span></p>
                        <p><label htmlFor="comment">Comment <span className="required">*</span></label> <textarea id="comment" name="comment" cols={45} rows={8} maxLength={65525} required /></p>
                        <p><label htmlFor="author">Name <span className="required">*</span></label> <input id="author" name="author" type="text" defaultValue="" maxLength={245} autoComplete="name" required {...({ size: "30" } as any)} /></p>
                        <p><label htmlFor="email">Email <span className="required">*</span></label> <input id="email" name="email" type="email" defaultValue="" maxLength={100} aria-describedby="email-notes" autoComplete="email" required {...({ size: "30" } as any)} /></p>
                        <p><label htmlFor="url">Website</label> <input id="url" name="url" type="url" defaultValue="" maxLength={200} autoComplete="url" {...({ size: "30" } as any)} /></p>
                        <p className="comment-form-cookies-consent"><input id="wp-comment-cookies-consent" name="wp-comment-cookies-consent" type="checkbox" defaultValue="yes" /> <label htmlFor="wp-comment-cookies-consent">Save my name, email, and website in this browser for the next time I comment.</label></p>
                        <p><input name="submit" type="submit" id="submit" value="Post Comment" /> <input type="hidden" name="comment_post_ID" defaultValue="35150" id="comment_post_ID" /><input type="hidden" name="comment_parent" id="comment_parent" defaultValue="0" /></p>
                        <p style={{ display: "none" }}>
                          <label>Δ<textarea name="ak_hp_textarea" cols={45} rows={8} maxLength={100} /></label>
                          <input type="hidden" id="ak_js_1" name="ak_js" defaultValue="1794399650086" />
                        </p>
                      </form>
                    </div>
                  </div>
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
      <div className={"screen-reader-text wrap-normal! [overflow:hidden] [&:focus]:left-[5px] [&:focus]:top-[5px]"} role="status" />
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
                  <div style={{ fontFamily: "monospace", textAlign: "left" }} id="time">Wed Nov 11 2026 04:22:09</div>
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
        <div className="sticky-wrapper" style={{ height: "51px" }} id="sticky-wrapper" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"is-sticky\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"is-sticky\"],\"removed\":[],\"threshold\":633}}"}>
          <div className="cm-header-bottom-row">
            <div className="cm-container">
              <div className="cm-bottom-row">
                <div className="cm-header-left-col">
                  <nav className="cm-primary-nav" id="cm-primary-nav">
                    <ul className="cm-primary-menu menu-scrollbar" id="cm-primary-menu" data-site-import-responsive="91" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"menu-scrollbar\"],\"removed\":[],\"threshold\":633}}"}>
                      <li className="menu-item" id="menu-item-677">
                        <a href="/national-news">உள்நாட்டு செய்திகள்</a>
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
                      <li className="menu-item current-menu-item" id="menu-item-35405">
                        <a aria-current="page" href="#">Archives</a>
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
                        <li className="menu-item flex-wrap">
                          <a href="/national-news">உள்நாட்டு செய்திகள்</a>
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
                        <li className="menu-item current-menu-item flex-wrap">
                          <a aria-current="page" href="#">Archives</a>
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
        <div className="sticky-wrapper" style={{ height: "1px" }} id="sticky-wrapper" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"is-sticky\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"is-sticky\"],\"removed\":[],\"threshold\":633}}"}>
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
    <article className="page status-publish" id="post-35150">
      <div className="cm-entry-summary">
        <div className="wp-block-columns is-layout-flex wp-container-core-columns-is-layout-7387b849 [align-items:normal]!">
          <div className="wp-block-column is-layout-flow wrap-break-word [min-width:0px] [word-break:break-word]" style={{ flexBasis: "50%" }}>
            <div className="mzb-section mzb-section-48be9840 [transition:200ms]">
              <div className="mzb-container max-w-[1170px]">
                <div className="mzb-section-inner items-start flex-row gap-y-[8px] [@media(max-width:62em)]:flex-wrap">
                  <div className="mzb-column mzb-column-c646c2ef">
                    <div className="mzb-column-inner [transition:200ms]">
                      <p style={{ fontSize: "16px" }} />
                      <ul className="wp-block-archives-list wp-block-archives">
                        <li><a href="/2026/11">நவம்பர் 2026</a> (46)</li>
                        <li><a href="/2026/10">அக்டோபர் 2026</a> (132)</li>
                        <li><a href="/2026/09">செப்டம்பர் 2026</a> (128)</li>
                        <li><a href="/2026/08">ஆகஸ்ட் 2026</a> (136)</li>
                        <li><a href="/2026/07">ஜூலை 2026</a> (138)</li>
                        <li><a href="/2026/06">ஜூன் 2026</a> (125)</li>
                        <li><a href="/2026/05">மே 2026</a> (133)</li>
                        <li><a href="/2026/04">ஏப்ரல் 2026</a> (128)</li>
                        <li><a href="/2026/03">மார்ச் 2026</a> (131)</li>
                        <li><a href="/2026/02">பிப்ரவரி 2026</a> (122)</li>
                        <li><a href="/2026/01">ஜனவரி 2026</a> (137)</li>
                        <li><a href="/2025/12">டிசம்பர் 2025</a> (113)</li>
                        <li><a href="/2025/11">நவம்பர் 2025</a> (93)</li>
                        <li><a href="/2025/10">அக்டோபர் 2025</a> (31)</li>
                        <li><a href="/2025/09">செப்டம்பர் 2025</a> (38)</li>
                        <li><a href="/2025/04">ஏப்ரல் 2025</a> (94)</li>
                        <li><a href="/2025/03">மார்ச் 2025</a> (83)</li>
                        <li><a href="/2025/02">பிப்ரவரி 2025</a> (32)</li>
                        <li><a href="/2024/12">டிசம்பர் 2024</a> (129)</li>
                        <li><a href="/2024/11">நவம்பர் 2024</a> (128)</li>
                        <li><a href="/2024/10">அக்டோபர் 2024</a> (150)</li>
                        <li><a href="/2024/09">செப்டம்பர் 2024</a> (136)</li>
                        <li><a href="/2024/08">ஆகஸ்ட் 2024</a> (129)</li>
                        <li><a href="/2024/03">மார்ச் 2024</a> (124)</li>
                        <li><a href="/2024/02">பிப்ரவரி 2024</a> (100)</li>
                        <li><a href="/2024/01">ஜனவரி 2024</a> (109)</li>
                        <li><a href="/2023/11">நவம்பர் 2023</a> (15)</li>
                        <li><a href="/2023/10">அக்டோபர் 2023</a> (6)</li>
                        <li><a href="/2023/09">செப்டம்பர் 2023</a> (3)</li>
                        <li><a href="/2023/08">ஆகஸ்ட் 2023</a> (10)</li>
                        <li><a href="/2023/07">ஜூலை 2023</a> (7)</li>
                        <li><a href="/2023/06">ஜூன் 2023</a> (2)</li>
                        <li><a href="/2022/11">நவம்பர் 2022</a> (163)</li>
                        <li><a href="/2022/10">அக்டோபர் 2022</a> (178)</li>
                        <li><a href="/2022/09">செப்டம்பர் 2022</a> (149)</li>
                        <li><a href="/2022/08">ஆகஸ்ட் 2022</a> (128)</li>
                        <li><a href="/2022/07">ஜூலை 2022</a> (1)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="wp-block-column is-layout-flow wrap-break-word [min-width:0px] [word-break:break-word]" style={{ flexBasis: "50%" }} />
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
                      <li className="menu-item" id="menu-item-35242">
                        <a href="/national-news">உள்நாட்டு செய்திகள்</a>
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
                      <li className="menu-item current-menu-item" id="menu-item-35309">
                        <a aria-current="page" href="#">Archives</a>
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
