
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
    const content = contentMatch[1];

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

      if (
        (url.protocol === "https:" || url.protocol === "http:") &&
        /\.(jpg|jpeg|png|webp|gif)(\?.*)?$/i.test(url.pathname + url.search)
      ) {
        return url.href;
      }

      // Một số CDN không có phần mở rộng ảnh
      if (
        url.protocol === "https:" &&
        /image|photo|media|cdn|googleusercontent|gstatic/i.test(url.hostname)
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
  const timeout = setTimeout(() => controller.abort(), 12000);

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

    return parseRSS(xml, category);
  } finally {
    clearTimeout(timeout);
  }
}

function uniqueArticles(articles) {
  const seen = new Set();

  return articles
    .filter(article => {
      const key = article.link || article.title;

      if (seen.has(key)) return false;

      seen.add(key);
      return true;
    })
    .sort((a, b) => b.timestamp - a.timestamp);
}

// KẾT NỐI VÀ LƯU TIN VÀO SUPABASE (TÙY CHỌN)
// Nếu chưa cài SUPABASE_URL và SUPABASE_SERVICE_ROLE_KEY trên Vercel
// thì bỏ qua bước lưu, trang vẫn hiển thị tin bình thường.
// Chỉ dùng 2 yêu cầu cho mỗi lần lưu (thay vì 2 yêu cầu cho mỗi bài)
// để API không bị quá thời gian chờ của Vercel.
async function saveToSupabase(articles) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return { enabled: false, saved: 0, skipped: 0 };
  }

  const baseUrl = supabaseUrl.replace(/\/$/, "");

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
    // 1. Lấy danh sách link đã lưu gần đây
    const checkUrl = new URL(`${baseUrl}/rest/v1/articles`);
    checkUrl.searchParams.set("select", "link");
    checkUrl.searchParams.set("category", `eq.${articles[0]?.category || ""}`);
    checkUrl.searchParams.set("order", "id.desc");
    checkUrl.searchParams.set("limit", "1000");

    const checkResponse = await fetch(checkUrl, {
      headers,
      signal: controller.signal
    });

    if (!checkResponse.ok) {
      throw new Error(`Đọc Supabase lỗi: ${await checkResponse.text()}`);
    }

    const existing = new Set(
      (await checkResponse.json()).map(row => row.link)
    );

    const newRecords = articles
      .filter(article => !existing.has(article.link))
      .map(article => ({
        title: article.title,
        description: article.description,
        content: article.description,
        link: article.link,
        source: article.source,
        image: article.image || null,
        category: article.category,
        status: "draft"
      }));

    if (newRecords.length === 0) {
      return { enabled: true, saved: 0, skipped: articles.length };
    }

    // 2. Lưu tất cả bài mới trong một lần
    const insertResponse = await fetch(`${baseUrl}/rest/v1/articles`, {
      method: "POST",
      headers: { ...headers, "Prefer": "return=minimal" },
      body: JSON.stringify(newRecords),
      signal: controller.signal
    });

    if (!insertResponse.ok) {
      throw new Error(`Lưu Supabase lỗi: ${await insertResponse.text()}`);
    }

    return {
      enabled: true,
      saved: newRecords.length,
      skipped: articles.length - newRecords.length
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchCategory(category, queries) {
  const results = await Promise.allSettled(
    queries.map(query => fetchFeed(query, category))
  );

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
    queries.map(query => `${query} when:2d`)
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
      supabaseError = error.message;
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
