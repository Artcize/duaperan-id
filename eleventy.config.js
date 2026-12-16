import MarkdownIt from "markdown-it";
import fs from "node:fs";
import path from "node:path";

const md = new MarkdownIt({ html: true, breaks: false, typographer: false });

export default function (eleventyConfig) {
  // file statis
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/style.css");
  eleventyConfig.addPassthroughCopy("src/script.js");
  eleventyConfig.addPassthroughCopy("src/favicon.png");
  // Sveltia CMS di-host sendiri (tanpa CDN), tanpa file .map
  eleventyConfig.on("eleventy.after", ({ dir }) => {
    fs.cpSync("node_modules/@sveltia/cms/dist", path.join(dir.output, "admin", "cms"), {
      recursive: true,
      filter: (src) => !src.endsWith(".map"),
    });
  });

  // filter
  eleventyConfig.addFilter("md", (s) => (s ? md.render(String(s)) : ""));
  eleventyConfig.addFilter("mdi", (s) => (s ? md.renderInline(String(s)) : ""));
  eleventyConfig.addFilter("tglID", (d) =>
    new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(d))
  );
  eleventyConfig.addFilter("igembed", (url) => {
    const m = String(url || "").match(/instagram\.com\/(p|reel|tv)\/([\w-]+)/);
    return m ? `https://www.instagram.com/${m[1]}/${m[2]}/embed/` : "";
  });
  eleventyConfig.addFilter("pct", (n) => Math.max(0, Math.min(100, Number(n) || 0)));

  // koleksi artikel: terbaru dulu, hanya yang dipublikasikan
  const published = (api) =>
    api.getFilteredByTag("artikel")
      .filter((p) => p.data.terbit !== false)
      .sort((a, b) => new Date(b.data.date) - new Date(a.data.date));
  eleventyConfig.addCollection("semua", published);
  eleventyConfig.addCollection("data", (api) => published(api).filter((p) => p.data.kategori === "data"));
  eleventyConfig.addCollection("feature", (api) => published(api).filter((p) => p.data.kategori === "feature"));

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md", "html"],
  };
}
