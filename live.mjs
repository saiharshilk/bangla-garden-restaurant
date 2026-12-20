import { chromium } from "playwright";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
let p = await browser.newPage({ viewport: { width: 1360, height: 820 } });
p.on("pageerror", (e) => console.log(e.message));
p.on("console", (m) => {
  if (m.type() === "error") console.log(m.text().slice(0, 220));
});
let url = process.argv[2] || "http://localhost:5198/bangla-garden-restaurant/";
await p.goto(url);
console.log(
  await p.title(),
  await p.locator("header>a").evaluateAll((a) => a.map((x) => x.href)),
  await p.locator("meta[property='og:image']").count(),
);
await p.waitForTimeout(3200);
const shot = async (name) => {
  await p.waitForTimeout(900);
  await p.screenshot({ path: "/tmp/bg-" + name + ".jpg" });
};
await shot("home");
await p.locator(".lift").click();
await shot("open");
await p.locator(".lift").click();
await p.evaluate(() => scrollTo(0, innerHeight * 0.98));
await shot("layers");
await p.locator(".skip").click();
await p.locator(".dark [aria-label=Next]").click();
await p.locator('.dark [aria-label="Zoom in"]').click();
await shot("plate");
await p.locator(".sage .tabs button").nth(3).click();
await p.locator(".sage .scene").scrollIntoViewIfNeeded();
await shot("garden");

await p.locator("header nav a").nth(1).click();
await p.locator(".filter button").last().click();
console.log("filtered", await p.locator(".row").allTextContents());
await p.locator(".filter button").first().click();
await p.locator("input").fill("tehri");
await p.locator(".row").click();
await shot("menu");
await p.keyboard.press("Escape");
for (let i of [2, 3, 4]) {
  await p.locator("header nav a").nth(i).click();
  await shot(i);
}
await p.locator("input").fill("halal");
await p.locator("summary").click();
await p.locator(".language").click();
await p.setViewportSize({ width: 390, height: 844 });
await p.locator("header .logo").click();
await shot("bn");
await p.locator(".language").click();
await shot("mobile");
await p.locator(".burger").click();
await p.locator("nav a").nth(4).click();
await p.reload();
await p.locator("input").waitFor();
console.log("passed");
await browser.close();
