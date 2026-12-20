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
await p.waitForTimeout(3200);
const shot = async (name) => {
  await p.waitForTimeout(900);
  await p.screenshot({ path: "/tmp/bg-" + name + ".jpg" });
};
await shot("home");
await p.locator(".lift").click();
await shot("open");
await p.locator("header nav a").nth(1).click();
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
