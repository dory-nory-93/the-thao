
const FEEDS = {
  home: [
    "Việt Nam tin tức mới nhất",
    "bóng đá thể thao mới nhất",
    "kinh tế tài chính chứng khoán Việt Nam",
    "tin tức xã hội pháp luật Việt Nam"
  ],

  football: [
    "bóng đá Việt Nam",
    "Ngoại hạng Anh Premier League",
    "La Liga Tây Ban Nha",
    "Serie A Italia",
    "Bundesliga Đức",
    "Ligue 1 Pháp",
    "Champions League",
    "Europa League",
    "Conference League",
    "World Cup bóng đá",
    "EURO bóng đá",
    "chuyển nhượng bóng đá"
  ],

  sports: [
    "tin thể thao mới nhất",
    "tennis",
    "bóng rổ",
    "cầu lông",
    "điền kinh",
    "thể thao Việt Nam"
  ],

  news: [
    "tin nóng Việt Nam",
    "chính trị Việt Nam",
    "tin tức xã hội Việt Nam",
    "pháp luật Việt Nam",
    "giáo dục Việt Nam",
    "y tế Việt Nam"
  ],

  finance: [
    "tài chính Việt Nam",
    "chứng khoán Việt Nam",
    "kinh tế Việt Nam",
    "ngân hàng Việt Nam",
    "bất động sản Việt Nam"
  ],

  vn: ["bóng đá Việt Nam"],
  epl: ["Ngoại hạng Anh Premier League"],
  laliga: ["La Liga Tây Ban Nha"],
  seriea: ["Serie A Italia"],
  bundesliga: ["Bundesliga Đức"],
  ligue1: ["Ligue 1 Pháp"],
  ucl: ["Champions League"],
  uel: ["Europa League"],
  uecl: ["Conference League"],
  worldcup: ["World Cup bóng đá"],
  euro: ["EURO bóng đá"],
  transfer: ["chuyển nhượng bóng đá"],
  tennis: ["tennis"],
  basketball: ["bóng rổ"],
  badminton: ["cầu lông"],
  economy: ["kinh tế Việt Nam"],
  stock: ["chứng khoán Việt Nam"],
  banking: ["ngân hàng Việt Nam"],
  realestate: ["bất động sản Việt Nam"]
};

// NGUỒN RSS TRỰC TIẾP CỦA CÁC BÁO (CÓ ẢNH)
// Google News không kèm ảnh, nên lấy thêm tin từ RSS của các báo.
// Nguồn nào lỗi sẽ được bỏ qua, không ảnh hưởng nguồn khác.
const SPORT_FEEDS = [
  "https://vnexpress.net/rss/the-thao.rss",
  "https://vietnamnet.vn/rss/the-thao.rss",
  "https://vietnamnet.vn/rss/the-thao/bong-da-quoc-te.rss",
  "https://vietnamnet.vn/rss/the-thao/bong-da-viet-nam.rss",
  "https://vov.vn/rss/the-thao.rss",
  "https://tuoitre.vn/rss/the-thao.rss",
  "https://thanhnien.vn/rss/the-thao.rss",
  "https://dantri.com.vn/rss/the-thao.rss",
  "https://cdn.24h.com.vn/upload/rss/bongda.rss",
  "https://cdn.24h.com.vn/upload/rss/thethao.rss"
];

const FINANCE_FEEDS = [
  "https://vnexpress.net/rss/kinh-doanh.rss",
  "https://vietnamnet.vn/rss/kinh-doanh.rss",
  "https://tuoitre.vn/rss/kinh-doanh.rss",
  "https://dantri.com.vn/rss/kinh-doanh.rss",
  "https://thanhnien.vn/rss/kinh-te.rss",
  "https://cafef.vn/thi-truong-chung-khoan.rss",
  "https://cdn.24h.com.vn/upload/rss/taichinhbatdongsan.rss"
];

const NEWS_FEEDS = [
  "https://vnexpress.net/rss/thoi-su.rss",
  "https://vnexpress.net/rss/the-gioi.rss",
  "https://vnexpress.net/rss/phap-luat.rss",
  "https://vnexpress.net/rss/giao-duc.rss",
  "https://vnexpress.net/rss/suc-khoe.rss",
  "https://tuoitre.vn/rss/thoi-su.rss",
  "https://dantri.com.vn/rss/xa-hoi.rss"
];

// Từ khóa để chọn tin đúng chuyên mục từ RSS của báo
const KEYWORDS = {
  football: ["bóng đá", "cầu thủ", "hlv", "đội tuyển", "clb", "ngoại hạng", "champions league", "la liga", "serie a", "bundesliga", "ligue 1", "v-league", "chuyển nhượng", "ghi bàn", "man utd", "man city", "arsenal", "liverpool", "chelsea", "real madrid", "barca", "barcelona", "bayern", "juventus", "inter", "psg", "messi", "ronaldo"],
  vn: ["bóng đá việt nam", "đội tuyển việt nam", "tuyển việt nam", "u23 việt nam", "u22 việt nam", "v-league", "hlv kim sang-sik", "hà nội fc", "công an hà nội", "nam định", "thể công"],
  epl: ["ngoại hạng anh", "premier league", "man utd", "mu ", "man city", "arsenal", "liverpool", "chelsea", "tottenham", "newcastle", "aston villa"],
  laliga: ["la liga", "real madrid", "barca", "barcelona", "atletico"],
  seriea: ["serie a", "juventus", "inter milan", "ac milan", "napoli", "as roma", "lazio"],
  bundesliga: ["bundesliga", "bayern", "dortmund", "leverkusen"],
  ligue1: ["ligue 1", "psg", "marseille", "monaco", "lyon"],
  ucl: ["champions league", "cúp c1", "cup c1", "c1 châu âu", "ucl"],
  uel: ["europa league", "cúp c2", "cup c2"],
  uecl: ["conference league", "cúp c3", "cup c3"],
  worldcup: ["world cup"],
  euro: ["euro 20"],
  transfer: ["chuyển nhượng", "hợp đồng", "chiêu mộ", "gia nhập"],
  tennis: ["tennis", "quần vợt", "djokovic", "sinner", "alcaraz"],
  basketball: ["bóng rổ", "nba", "vba"],
  badminton: ["cầu lông", "badminton"],
  economy: ["kinh tế", "gdp", "lạm phát", "xuất khẩu", "doanh nghiệp"],
  stock: ["chứng khoán", "cổ phiếu", "vn-index", "vnindex", "hose", "nhà đầu tư"],
  banking: ["ngân hàng", "lãi suất", "tín dụng", "tỷ giá"],
  realestate: ["bất động sản", "nhà đất", "chung cư", "căn hộ", "dự án nhà"]
};

// Chuyên mục nào dùng nguồn báo nào, và có lọc theo từ khóa không
function directFeedsFor(category) {
  if (category === "home") {
    return { feeds: ["https://vnexpress.net/rss/tin-moi-nhat.rss", ...SPORT_FEEDS.slice(0, 3), ...FINANCE_FEEDS.slice(0, 2)], keywords: null };
  }
  if (category === "sports") return { feeds: SPORT_FEEDS, keywords: null };
  if (category === "news") return { feeds: NEWS_FEEDS, keywords: null };
  if (category === "finance") return { feeds: FINANCE_FEEDS, keywords: null };
  if (["economy", "stock", "banking", "realestate"].includes(category)) {
    return { feeds: FINANCE_FEEDS, keywords: KEYWORDS[category] };
  }
  if (KEYWORDS[category]) return { feeds: SPORT_FEEDS, keywords: KEYWORDS[category] };
  return { feeds: [], keywords: null };
}

function sourceFromUrl(feedUrl) {
  const host = new URL(feedUrl).hostname;
  if (host.includes("vnexpress")) return "VnExpress";
  if (host.includes("tuoitre")) return "Tuổi Trẻ";
  if (host.includes("thanhnien")) return "Thanh Niên";
  if (host.includes("dantri")) return "Dân trí";
  if (host.includes("vietnamnet")) return "VietNamNet";
  if (host.includes("vov")) return "VOV";
  if (host.includes("24h")) return "24h";
  if (host.includes("cafef")) return "CafeF";
  return host;
}

function matchesKeywords(article, keywords) {
  if (!keywords) return true;
  const text = ` ${article.title} ${article.description} `.toLocaleLowerCase("vi");
  return keywords.some(word => text.includes(word));
}

async function fetchDirectFeed(feedUrl, category) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);

  try {
    const response = await fetch(feedUrl, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; THETHAO24H/1.0; RSS Reader)",
        "Accept": "application/rss+xml, application/xml, text/xml"
      }
    });

    if (!response.ok) throw new Error(`RSS HTTP ${response.status} ${feedUrl}`);

    const xml = await response.text();
    const source = sourceFromUrl(feedUrl);

    return parseRSS(xml, category).map(article => ({ ...article, source }));
  } finally {
    clearTimeout(timeout);
  }
}

const CACHE_TIME = 3 * 60 * 1000;
const cache = new Map();

function cleanText(value = "") {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) =>
      String.fromCodePoint(Number(n))
    )
    .replace(/&#x([0-9a-f]+);/gi, (_, n) =>
      String.fromCodePoint(parseInt(n, 16))
    )
    // Xóa thẻ HTML lần nữa sau khi giải mã (mô tả của Google News có HTML bị mã hóa)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getTag(xml, tag) {
  const escaped = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = xml.match(
    new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)</${escaped}>`, "i")
  );

  return match ? cleanText(match[1]) : "";
}

// LẤY URL ẢNH TỪ RSS
function getImageFromRSS(item) {
  const candidates = [];

  // 1. Lấy ảnh từ media:content, media:thumbnail, enclosure
  const tagNames = [
    "media:content",
    "media:thumbnail",
    "enclosure"
  ];

  for (const tag of tagNames) {
    const regex = new RegExp(
      `<${tag}\\b([^>]*)\\/?\\s*>`,
      "gi"
    );

    let match;

    while ((match = regex.exec(item)) !== null) {
      const attrs = match[1];

      const urlMatch = attrs.match(
        /\burl\s*=\s*["']([^"']+)["']/i
      );

      if (urlMatch) {
        candidates.push(urlMatch[1]);
      }
    }
  }

  // 2. Lấy ảnh trong description hoặc content:encoded
  const contentRegex =
    /<(?:description|content:encoded)\b[^>]*>([\s\S]*?)<\/(?:description|content:encoded)>/gi;

  let contentMatch;

  while ((contentMatch = contentRegex.exec(item)) !== null) {
    const content = contentMatch[1]
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, "&");

    const imgRegex =
      /<img\b[^>]*?\b(?:src|data-src)\s*=\s*["']([^"']+)["']/gi;

    let imgMatch;

    while ((imgMatch = imgRegex.exec(content)) !== null) {
      candidates.push(imgMatch[1]);
    }
  }

  // 3. Kiểm tra URL ảnh hợp lệ
  for (let image of candidates) {
    image = cleanText(image);

    try {
      const url = new URL(image);

      // Trang chạy https nên ảnh http sẽ bị trình duyệt chặn
      if (url.protocol === "http:") url.protocol = "https:";

      if (
        (url.protocol === "https:" || url.protocol === "http:") &&
        /\.(jpg|jpeg|png|webp|gif)(\?.*)?$/i.test(url.pathname + url.search)
      ) {
        return url.href;
      }

      // Một số CDN không có phần mở rộng ảnh
      if (
        url.protocol === "https:" &&
        /image|photo|media|cdn|img|googleusercontent|gstatic|vnecdn|tuoitre|thanhnien|dantri|24h|cafef/i.test(url.hostname)
      ) {
        return url.href;
      }
    } catch (error) {}
  }

  return null;
}

// PHÂN TÍCH DỮ LIỆU RSS
function parseRSS(xml, category) {
  const blocks =
    xml.match(/<item(?:\s[^>]*)?>[\s\S]*?<\/item>/gi) || [];

  return blocks.map(item => {
    const title = getTag(item, "title");
    const link = getTag(item, "link");
    const pubDate = getTag(item, "pubDate");
    const description = getTag(item, "description");
    const source = getTag(item, "source");

    // Quan trọng: lấy ảnh từ XML gốc trước khi làm sạch HTML
    const image = getImageFromRSS(item);

    return {
      id: link || title,
      title,
      link,
      description,
      source: source || "Google News",
      pubDate,
      category,
      image,
      timestamp: Date.parse(pubDate) || 0
    };
  }).filter(item => item.title && item.link);
}

async function fetchFeed(query, category) {
  const url =
    "https://news.google.com/rss/search?q=" +
    encodeURIComponent(query) +
    "&hl=vi&gl=VN&ceid=VN:vi";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "THETHAO24H/1.0 RSS Reader",
        "Accept": "application/rss+xml, application/xml, text/xml"
      }
    });

    if (!response.ok) {
      throw new Error(`RSS HTTP ${response.status}`);
    }

    const xml = await response.text();

    if (!xml.includes("<item")) {
      throw new Error("RSS không có dữ liệu");
    }

    // Bỏ tin từ báo nước ngoài (tên nguồn/tiêu đề có chữ Ả Rập, Hàn, Trung, Nhật, Nga, Thái)
    const foreign = /[\u0400-\u04FF\u0600-\u06FF\u0E00-\u0E7F\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/;

    return parseRSS(xml, category).filter(
      article => !foreign.test(`${article.title} ${article.source}`)
    );
  } finally {
    clearTimeout(timeout);
  }
}

// Khóa so trùng: tiêu đề bỏ phần " - Tên báo" ở cuối (kiểu Google News)
function titleKey(title) {
  return String(title || "")
    .replace(/\s+-\s+[^-]{2,40}$/, "")
    .toLocaleLowerCase("vi")
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

// Bỏ tin trùng, nếu trùng thì giữ bản có ảnh
function uniqueArticles(articles) {
  const byKey = new Map();

  for (const article of articles) {
    const key = titleKey(article.title) || article.link;
    const old = byKey.get(key);

    if (!old || (!old.image && article.image)) {
      byKey.set(key, article);
    }
  }

  return [...byKey.values()].sort((a, b) => b.timestamp - a.timestamp);
}

// KẾT NỐI VÀ LƯU TIN VÀO SUPABASE (TÙY CHỌN)
// Nếu chưa cài SUPABASE_URL và SUPABASE_SERVICE_ROLE_KEY trên Vercel
// thì bỏ qua bước lưu, trang vẫn hiển thị tin bình thường.
// Chỉ dùng 1 yêu cầu cho mỗi lần lưu (thay vì 2 yêu cầu cho mỗi bài)
// để API không bị quá thời gian chờ của Vercel.
async function saveToSupabase(articles) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return { enabled: false, saved: 0, skipped: 0 };
  }

  const baseUrl = supabaseUrl.trim().replace(/\/(rest\/v1)?\/?$/, "");

  if (!/^https:\/\/[^\s/]+$/i.test(baseUrl)) {
    throw new Error(
      "SUPABASE_URL không đúng dạng https://<mã-dự-án>.supabase.co"
    );
  }

  const headers = {
    "apikey": supabaseKey,
    "Content-Type": "application/json"
  };

  // Khóa kiểu cũ (JWT, bắt đầu bằng "eyJ") cần thêm Authorization
  if (supabaseKey.startsWith("eyJ")) {
    headers["Authorization"] = `Bearer ${supabaseKey}`;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    // Bảng articles có ràng buộc link không được trùng (articles_link_key).
    // Dùng on_conflict=link + ignore-duplicates: bài đã có (kể cả ở
    // chuyên mục khác) sẽ được bỏ qua thay vì báo lỗi.
    const records = articles.map(article => ({
      title: article.title,
      description: article.description,
      content: article.description,
      link: article.link,
      source: article.source,
      image: article.image || null,
      category: article.category,
      status: "draft"
    }));

    const insertUrl = new URL(`${baseUrl}/rest/v1/articles`);
    insertUrl.searchParams.set("on_conflict", "link");
    insertUrl.searchParams.set("select", "id");

    const insertResponse = await fetch(insertUrl, {
      method: "POST",
      headers: {
        ...headers,
        "Prefer": "resolution=ignore-duplicates,return=representation"
      },
      body: JSON.stringify(records),
      signal: controller.signal
    });

    if (!insertResponse.ok) {
      throw new Error(`Lưu Supabase lỗi: ${await insertResponse.text()}`);
    }

    const inserted = await insertResponse.json();

    return {
      enabled: true,
      saved: inserted.length,
      skipped: articles.length - inserted.length
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchCategory(category, queries, includeDirect = false) {
  const tasks = queries.map(query => fetchFeed(query, category));

  if (includeDirect) {
    const { feeds, keywords } = directFeedsFor(category);

    for (const feedUrl of feeds) {
      tasks.push(
        fetchDirectFeed(feedUrl, category).then(list =>
          list.filter(article => matchesKeywords(article, keywords))
        )
      );
    }
  }

  const results = await Promise.allSettled(tasks);

  const articles = [];
  let failedFeeds = 0;

  for (const result of results) {
    if (result.status === "fulfilled") {
      articles.push(...result.value);
    } else {
      failedFeeds++;
      console.error("RSS error:", result.reason?.message || result.reason);
    }
  }

  return { articles: uniqueArticles(articles), failedFeeds };
}

export default async function handler(req, res) {
  res.setHeader(
    "Cache-Control",
    "s-maxage=180, stale-while-revalidate=300"
  );

  const category = String(
    req.query.category || "home"
  ).toLowerCase();

  const limit = Math.min(
    Math.max(parseInt(req.query.limit, 10) || 60, 1),
    100
  );

  const queries = FEEDS[category];

  if (!queries) {
    return res.status(400).json({
      success: false,
      error: "Chuyên mục không tồn tại",
      availableCategories: Object.keys(FEEDS)
    });
  }

  const cached = cache.get(category);

  // Tin trong bộ nhớ đệm đã được lưu Supabase rồi, không lưu lại
  if (cached && Date.now() - cached.time < CACHE_TIME) {
    return res.status(200).json({
      success: true,
      category,
      total: cached.articles.length,
      cached: true,
      articles: cached.articles.slice(0, limit)
    });
  }

  // Ưu tiên tin trong 24-48 giờ qua
  let { articles: unique, failedFeeds } = await fetchCategory(
    category,
    queries.map(query => `${query} when:2d`),
    true
  );

  // Nếu quá ít tin mới thì lấy thêm tin không giới hạn thời gian
  if (unique.length < 12) {
    const fallback = await fetchCategory(category, queries);
    unique = uniqueArticles([...unique, ...fallback.articles]);
    failedFeeds += fallback.failedFeeds;
  }

  let saveResult = { enabled: false, saved: 0, skipped: 0 };
  let supabaseError = null;

  if (unique.length > 0) {
    cache.set(category, {
      time: Date.now(),
      articles: unique
    });

    try {
      saveResult = await saveToSupabase(unique);
    } catch (error) {
      // Thêm mã lỗi gốc (ví dụ ENOTFOUND = sai địa chỉ) để dễ tìm nguyên nhân
      const cause = error.cause?.code || error.cause?.message;
      supabaseError = cause ? `${error.message} (${cause})` : error.message;
      console.error("Supabase error:", error.message);
    }
  }

  return res.status(200).json({
    success: unique.length > 0,
    category,
    total: unique.length,
    failed: failedFeeds,
    cached: false,
    supabase: saveResult,
    supabaseError,
    warning: unique.length === 0
      ? "Không lấy được dữ liệu RSS. Vui lòng thử lại sau."
      : null,
    articles: unique.slice(0, limit)
  });
}
