// Nilai otomatis dari Vercel; bisa ditimpa lewat Environment Variables CMS_REPO / CMS_BASE_URL / CMS_BRANCH
const e = process.env;
export default {
  repo: e.CMS_REPO || (e.VERCEL_GIT_REPO_OWNER && e.VERCEL_GIT_REPO_SLUG ? `${e.VERCEL_GIT_REPO_OWNER}/${e.VERCEL_GIT_REPO_SLUG}` : "GANTI-USERNAME/duaperan-id"),
  baseUrl: e.CMS_BASE_URL || (e.VERCEL_PROJECT_PRODUCTION_URL ? `https://${e.VERCEL_PROJECT_PRODUCTION_URL}` : "https://GANTI-NAMA-SITUS.vercel.app"),
  branch: e.CMS_BRANCH || "main",
};
