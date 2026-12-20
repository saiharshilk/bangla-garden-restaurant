import { createRoot } from "react-dom/client";
import {
  useState as state,
  useRef,
  useEffect,
  lazy,
  Suspense,
  createContext,
  useContext,
} from "react";
import { HashRouter, Link, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Menu,
  X,
  ArrowLeft,
  ArrowRight,
  Star,
} from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import {
  info as b,
  dishes,
  descriptions,
  garden,
  flavor,
  kitchen,
  notes,
  cats,
  faq,
} from "./data";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/noto-serif-bengali";
import "./style.css";
gsap.registerPlugin(ScrollTrigger);
const Scene = lazy(() => import("./Scene")),
  Lang = createContext(false);
const pages = [
    "Home|হোম",
    "Menu|মেনু",
    "Our Kitchen|রান্নাঘর",
    "Visit|আসুন",
    "Help|সহায়তা",
  ],
  paths = ["/", "/menu", "/kitchen", "/visit", "/help"];
function tr() {
  let bn = useContext(Lang);
  return (s: string) => s.split("|")[+bn] || s.split("|")[0];
}
function Call({ full = false }) {
  return (
    <a href={b.tel}>
      <Phone />
      {full ? b.phone : tr()("Call Us|ফোন করুন")}
    </a>
  );
}
function Directions({ plain = false }) {
  return (
    <a className={plain ? "plain" : "cta"} href={b.map}>
      {plain && <MapPin />}
      {tr()("Get Directions|পথ দেখুন")}
      {!plain && <ArrowUpRight />}
    </a>
  );
}
function MenuLink() {
  return (
    <Link className="cta" to="/menu">
      {tr()("Explore Our Menu|মেনু দেখুন")}
      <ArrowUpRight />
    </Link>
  );
}
function Logo() {
  return (
    <Link className="logo" to="/">
      <img src="./leaf.svg" />
      Bangla Garden
    </Link>
  );
}
const webgl = !!document.createElement("canvas").getContext("webgl2");
function Art({ children, ...props }: any) {
  return (
    <div className="art">
      <Suspense fallback={<img width="57" src="./leaf.svg" />}>
        {webgl ? (
          <Scene {...props} />
        ) : (
          <img width="110" alt="Bangla Garden" src="./leaf.svg" />
        )}
      </Suspense>
      {children}
    </div>
  );
}
function Home() {
  const t = tr(),
    [open, set] = state(false),
    progress = useRef(0),
    [explode, show] = state(false);
  useEffect(() => {
    if (
      matchMedia("(prefers-reduced-motion: reduce), (max-width:780px)").matches
    )
      return;
    let st = ScrollTrigger.create({
      trigger: ".track",
      start: "top 80px",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress.current = innerWidth > 780 ? self.progress : 0;
        show(self.progress > 0.58 && self.progress < 0.84);
      },
    });
    return () => st.kill();
  }, []);
  const toggle = () => set(!open);
  return (
    <>
      <div className="track">
        <div className="hero">
          {explode ? (
            <div className="inside fade">
              <small>হাঁড়ির ভেতরে</small>
              <h2>{t("Inside the handi.|হাঁড়ির ভেতরে")}</h2>
              {[
                "Rice forms the base, with tender pieces of beef tucked between the grains.|ঝরঝরে ভাতের মাঝে নরম গরুর মাংস।",
                "Green chilies add a bright heat. Fried onions bring sweetness and crunch.|কাঁচা মরিচে ঝাঁজ আর বেরেস্তায় মিষ্টি মচমচে স্বাদ।",
                "Whole spices release their fragrance as the rice steams.|ভাপে গোটা মসলার গন্ধ ভাতে মিশে যায়।",
              ].map((x) => (
                <p key={x}>{t(x)}</p>
              ))}
              <Link className="cta" to="/kitchen">
                {t("Explore Our Kitchen|রান্নাঘর দেখুন")} ↗
              </Link>
            </div>
          ) : (
            <div className="intro">
              <small>
                ✳　{t("Bangladeshi Kitchen|বাংলাদেশি রান্না")}　·　
                {t("The Bronx, New York|ব্রঙ্কস, নিউ ইয়র্ক")}
              </small>
              <h1>
                Bangla
                <br />
                Garden<em>.</em>
              </h1>
              <div className="bn">বাংলা গার্ডেন</div>
              <h3>{t("Good food grows here.|ভালো খাবারের শুরু এখানেই।")}</h3>
              <p>
                {t(
                  "Beef tehari, chicken biryani, grilled kebabs, and the comfort of Bengali cooking on Westchester Avenue.|ওয়েস্টচেস্টার অ্যাভিনিউয়ে গরুর তেহারি, চিকেন বিরিয়ানি, কাবাব আর ঘরোয়া বাঙালি রান্না।",
                )}
              </p>
              <div className="actions">
                <MenuLink />
                <Directions plain />
              </div>
              <a className="rating" href={b.reviews}>
                {b.score} <Star fill="#df9b19" color="#df9b19" />{" "}
                {t("on Google|গুগলে")}　·　{b.count} {t("reviews|রিভিউ")}　·　
                {b.price} {t("per person|জনপ্রতি")}
              </a>
            </div>
          )}
          <Art {...{ progress, open, toggle }}>
            <div className="arch" />
            {explode ? (
              <aside>
                {[
                  "Coriander · ধনেপাতা",
                  "Green chili · কাঁচা মরিচ",
                  "Fried onions · বেরেস্তা",
                  "Beef · গরুর মাংস",
                  "Rice · চাল",
                ].map((x) => (
                  <div key={x}>{x}</div>
                ))}
              </aside>
            ) : (
              <button
                className="lift"
                onClick={() => {
                  if (progress.current > 0.15) {
                    window.scrollTo(0, 0);
                    set(false);
                  } else toggle();
                }}
              >
                {open || progress.current > 0.15
                  ? t("Close the lid|ঢেকে দিন")
                  : t("Lift the lid|ঢাকনা তুলুন")}
                <svg viewBox="0 0 92 53">
                  <path
                    d="M88 4Q84 47 9 38M21 27L7 38L19 50"
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                  />
                </svg>
              </button>
            )}
            <button
              className="skip"
              onClick={() => document.querySelector(".band")?.scrollIntoView()}
            >
              {t("Skip animation|অ্যানিমেশন এড়িয়ে যান")} ↓
            </button>
          </Art>
        </div>
      </div>
      <div className="band">
        ধনেপাতা　 ✳　 কাঁচা মরিচ　 ✳　 গরুর তেহারি　 ✳　 চিকেন বিরিয়ানি　 ✳　
        বাংলা গার্ডেন　 ✳　 দারুচিনি
      </div>
      <Explorer />
      <Explorer kind={1} />
      <section>
        <h2>{t("Menu Highlights|মেনুর বিশেষ পদ")}</h2>
        {dishes.map((d) => (
          <Link className="row" key={d} to="/menu">
            {t(d)} <ArrowUpRight />
          </Link>
        ))}
        <MenuLink />
      </section>
      <section className="sage">
        <h3>
          {b.score} ★ Google · {b.count} {t("reviews|রিভিউ")}
        </h3>
        <a href={b.reviews}>{t("Read guest reviews|রিভিউ পড়ুন")} ↗</a>
      </section>
      <Visit compact />
    </>
  );
}
function Explorer({ kind = 0, initial = 0, modal = false }) {
  const t = tr(),
    [i, pick] = state(initial),
    [zoom, z] = state(1),
    [open, set] = state(false);
  let items = [dishes, garden, kitchen][kind],
    select = (j: number) => {
      pick((j + items.length) % items.length);
      set(false);
      z(1);
    };
  return (
    <section
      className={"split " + ["dark", "sage", ""][kind]}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") select(i + 1);
        if (e.key === "ArrowLeft") select(i - 1);
      }}
      tabIndex={0}
    >
      <div>
        {!modal && (
          <>
            <small>
              {["আপনার পছন্দ", "স্বাদ ও গন্ধ", "আমাদের রান্নাঘর"][kind]}
            </small>
            <h2>
              {t(
                [
                  "Pick your plate.|আপনার পছন্দ",
                  "Small ingredients. Big character.|ছোট মসলায় বড় স্বাদ",
                  "The Bengali kitchen.|বাঙালির রান্নাঘর",
                ][kind],
              )}
            </h2>
          </>
        )}
        <div className="tabs">
          {items.map((d, j) => (
            <button key={d} aria-pressed={i === j} onClick={() => select(j)}>
              {t(d)}
            </button>
          ))}
        </div>
        <div key={i} className="fade">
          <h3>{items[i].split("|").join(" · ")}</h3>
          <p>{t([descriptions, flavor, notes][kind][i])}</p>
        </div>
        {modal ? (
          <Call full />
        ) : !kind ? (
          <MenuLink />
        ) : (
          kind === 2 && (
            <button className="cta" onClick={() => set(!open)}>
              {t("Explore|দেখুন")} ↗
            </button>
          )
        )}
      </div>
      <Art
        key={i}
        id={
          kind === 0
            ? i + 1
            : kind === 1
              ? i + 6
              : [0, 14, 15, 16, 17, 18, 19, 8][i]
        }
        open={open}
        toggle={() => set(!open)}
        zoom={
          zoom * (open && kind === 2 && [1, 2, 6, 7].includes(i) ? 1.25 : 1)
        }
        swipe={(d: number) => select(i + d)}
      >
        <div className="controls">
          <button aria-label="Previous" onClick={() => select(i - 1)}>
            <ArrowLeft />
          </button>
          <button
            aria-label="Zoom out"
            onClick={() => z(Math.max(0.7, zoom - 0.1))}
          >
            −
          </button>
          {t("Drag to rotate|টেনে ঘোরান")}
          <button
            aria-label="Zoom in"
            onClick={() => z(Math.min(1.4, zoom + 0.1))}
          >
            +
          </button>
          <button aria-label="Next" onClick={() => select(i + 1)}>
            <ArrowRight />
          </button>
        </div>
      </Art>
    </section>
  );
}
function Visit({ compact = false }) {
  let t = tr();
  return (
    <section>
      <div className="split">
        <div>
          <small>স্বাগতম</small>
          <h2>{t("Come hungry.|ক্ষুধা নিয়ে আসুন।")}</h2>
          <h3>{b.name}</h3>
          <p>{b.address}</p>
          <p>
            {t("Dine-in · Takeout · Delivery|এখানে খাওয়া · টেকআউট · ডেলিভারি")}{" "}
            · {b.price}
          </p>
          <p>{t(b.hours)}</p>
          <div className="actions">
            <Directions />
            <Call full />
          </div>
          <a href={b.tel}>{t("Call for Takeout|টেকআউটের জন্য ফোন করুন")} ↗</a>
        </div>
        {!compact && <Art id={5} />}
      </div>
      {!compact && (
        <iframe
          loading="lazy"
          title="Google Maps"
          src={
            "https://maps.google.com/maps?q=" +
            encodeURIComponent(b.name + " " + b.address) +
            "&output=embed"
          }
        />
      )}
    </section>
  );
}
function List({ help = false }) {
  let t = tr(),
    [q, search] = state(""),
    [cat, filter] = state(-1),
    [dish, set] = state(-1),
    ref = useRef<HTMLDialogElement>(null);
  let groups = help
      ? cats
      : ["Rice & Biryani|ভাত ও বিরিয়ানি", "Kebabs & Grill|কাবাব ও গ্রিল"],
    rows = help
      ? faq
      : dishes.map(
          (d, i) =>
            [+(i === 2), d, descriptions[i]] as [number, string, string],
        );
  let matches = rows
    .map(([c, d, a], i) => ({ c, d, a, i }))
    .filter(
      ({ c, d, a }) =>
        (cat < 0 || cat === c) &&
        (d + a)
          .toLowerCase()
          .includes(
            q
              .trim()
              .toLowerCase()
              .replace("tehri", "tehari")
              .replace("biriyani", "biryani")
              .replace("kabab", "kebab"),
          ),
    );
  return (
    <section>
      <div className={help ? "split" : ""}>
        <div>
          <small>{help ? "আমরা কীভাবে সাহায্য করতে পারি?" : "আমাদের মেনু"}</small>
          <h2>
            {t(
              help
                ? "How can we help?|কীভাবে সাহায্য করতে পারি?"
                : "Menu Highlights|মেনুর বিশেষ পদ",
            )}
          </h2>
          {!help && (
            <>
              <p>
                {t(
                  "Please call for today's selection and prices.|আজকের খাবার ও দাম জানতে ফোন করুন।",
                )}
              </p>
              <Call full />
            </>
          )}
        </div>
        {help && <Art id={4} />}
      </div>
      <div className="filter">
        <input
          type="search"
          aria-label="Search"
          placeholder={t(
            help ? "Search questions|প্রশ্ন খুঁজুন" : "Search dishes|খাবার খুঁজুন",
          )}
          value={q}
          onChange={(e) => search(e.target.value)}
        />
        <div className="tabs">
          {["All|সব", ...groups].map((g, i) => (
            <button
              key={g}
              aria-pressed={cat === i - 1}
              onClick={() => filter(i - 1)}
            >
              {t(g)}
            </button>
          ))}
        </div>
      </div>
      {!matches.length && (
        <p>
          {t(
            "No matches. Try another search.|কিছু পাওয়া যায়নি। আবার চেষ্টা করুন।",
          )}
        </p>
      )}
      {groups.map(
        (g, j) =>
          matches.some((m) => m.c === j) && (
            <article key={g}>
              <h3>
                <em>0{j + 1}</em>　{g.replace("|", " · ")}
              </h3>
              {matches
                .filter((m) => m.c === j)
                .map(({ d, a, i }) =>
                  help ? (
                    <details key={d}>
                      <summary>{t(d)}</summary>
                      <p>
                        {i === 15 ? (
                          <Directions />
                        ) : i === 1 ? (
                          <Call full />
                        ) : (
                          t(a)
                        )}
                      </p>
                    </details>
                  ) : (
                    <button
                      key={d}
                      className="row"
                      onClick={() => {
                        set(i);
                        ref.current?.showModal();
                      }}
                    >
                      {d.replace("|", " · ")} <ArrowUpRight />
                    </button>
                  ),
                )}
            </article>
          ),
      )}
      {help && (
        <>
          <h3>{t("Still have a question?|আরও প্রশ্ন আছে?")}</h3>
          <div className="actions">
            <Call full />
            <Directions />
          </div>
        </>
      )}
      <dialog aria-label="Dish" ref={ref} onClose={() => set(-1)}>
        <button
          className="close"
          aria-label="Close"
          onClick={() => ref.current?.close()}
        >
          <X />
        </button>
        {dish >= 0 && <Explorer initial={dish} modal />}
      </dialog>
    </section>
  );
}
function App() {
  let [bn, set] = state(localStorage.lang === "bn"),
    [menu, toggle] = state(false),
    path = useLocation().pathname,
    i = paths.indexOf(path),
    t = (x: string) => x.split("|")[+bn];
  useEffect(() => {
    window.scrollTo(0, 0);
    toggle(false);
    document.title = t(pages[i] || pages[0]) + " · " + b.name + " | Bronx, NY";
    document.documentElement.lang = bn ? "bn" : "en";
    localStorage.lang = bn ? "bn" : "en";
  }, [path, bn]);
  let links = pages.map((p, j) => (
    <Link
      key={p}
      aria-current={i === j ? "page" : undefined}
      to={paths[j]}
      onClick={() => toggle(false)}
    >
      {t(p)}
    </Link>
  ));
  return (
    <Lang.Provider value={bn}>
      <a
        href="#content"
        className="jump"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <header onKeyDown={(e) => e.key === "Escape" && toggle(false)}>
        <Logo />
        <nav className={menu ? "visible" : ""}>
          {links}
          <Call />
          <Directions />
        </nav>
        <button className="language" onClick={() => set(!bn)}>
          {bn ? "EN / বাংলা" : "EN / বাংলা"}
        </button>
        <Call />
        <Directions />
        <button
          className="burger"
          aria-expanded={menu}
          aria-label="Menu"
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main tabIndex={-1} id="content" key={path}>
        {[<Home />, <List />, <Explorer kind={2} />, <Visit />, <List help />][
          i
        ] || <Home />}
      </main>
      <footer>
        <Logo />
        {links}
        <Call full />
        <p>{b.address}</p>
      </footer>
      <div className="bottom">
        {links[1]}
        <Call />
        <Directions plain />
        {links[4]}
      </div>
    </Lang.Provider>
  );
}
let ld = document.createElement("script");
ld.type = "application/ld+json";
ld.textContent = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: b.name,
  address: b.address,
  telephone: b.phone,
  servesCuisine: "Bangladeshi",
  priceRange: b.price,
  url: location.href.split("#")[0],
  hasMenu: location.href.split("#")[0] + "#/menu",
});
document.head.append(ld);
createRoot(document.querySelector("#root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
