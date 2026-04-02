/**
 * 破壊的モックデータテスト（修正版）
 *
 * 実行方法:
 *   cd book-serarch-spa-harnes/backend
 *   node test-destructive.cjs
 */

const { z } = require("zod");

// ─────────────────────────────────────────
// 手法BのZodスキーマ（実装と同一）
// ─────────────────────────────────────────
const GoogleBooksResponseSchema = z.object({
  totalItems: z.number().optional(),
  items: z.array(z.object({
    id: z.string(),
    volumeInfo: z.object({
      title: z.string().optional(),
      authors: z.array(z.string()).optional(),
      publisher: z.string().optional(),
      publishedDate: z.string().optional(),
      description: z.string().optional(),
      imageLinks: z.object({ thumbnail: z.string().optional() }).optional(),
    }).optional(),
  })).optional(),
});

// ─────────────────────────────────────────
// 手法A：asキャスト相当の処理を再現
// ─────────────────────────────────────────
function simulateMethodA(rawData) {
  const data = rawData; // as GoogleBooksResponse と同義

  const items = data.items ?? [];
  return items.map((item) => {
    const info = item.volumeInfo ?? {};
    return {
      id: item.id,
      title: info.title ?? "不明",
      authors: info.authors ?? [],
      publisher: info.publisher ?? null,
    };
  });
}

// ─────────────────────────────────────────
// 手法B：Zod経由の処理を再現
// ─────────────────────────────────────────
function simulateMethodB(rawData) {
  const parseResult = GoogleBooksResponseSchema.safeParse(rawData);
  if (!parseResult.success) {
    const issue = parseResult.error.issues[0];
    throw new Error(`${issue.message} at [${issue.path.join(".")}]`);
  }

  const data = parseResult.data;
  const items = data.items ?? [];
  return items.map((item) => {
    const info = item.volumeInfo ?? {};
    return {
      id: item.id,
      title: info.title ?? "不明",
      authors: info.authors ?? [],
      publisher: info.publisher ?? null,
    };
  });
}

// ─────────────────────────────────────────
// テストケース定義
// ─────────────────────────────────────────
const testCases = [
  {
    name: "正常データ（ベースライン）",
    data: {
      totalItems: 1,
      items: [{ id: "abc", volumeInfo: { title: "JS入門", authors: ["著者A", "著者B"], publisher: "技術書院" } }],
    },
  },
  {
    name: "authors が配列ではなくオブジェクトで来た",
    data: {
      totalItems: 1,
      items: [{ id: "abc", volumeInfo: { title: "JS入門", authors: { "0": "著者A", "1": "著者B" } } }],
    },
  },
  {
    name: "items が配列ではなくオブジェクトで来た",
    data: {
      totalItems: 1,
      items: { "0": { id: "abc", volumeInfo: { title: "JS入門" } } },
    },
  },
  {
    name: "title が文字列ではなく数値で来た",
    data: {
      totalItems: 1,
      items: [{ id: "abc", volumeInfo: { title: 99999, publisher: "技術書院" } }],
    },
  },
  {
    name: "id が存在しない（必須フィールド欠落）",
    data: {
      totalItems: 1,
      items: [{ volumeInfo: { title: "JS入門" } }],
    },
  },
  {
    name: "publisher が null で来た（.optional()の隙）",
    data: {
      totalItems: 1,
      items: [{ id: "abc", volumeInfo: { title: "JS入門", publisher: null } }],
    },
  },
];

// ─────────────────────────────────────────
// テスト実行
// ─────────────────────────────────────────
console.log("=".repeat(60));
console.log("  破壊的モックデータテスト：手法A vs 手法B");
console.log("=".repeat(60));

for (const tc of testCases) {
  console.log("\n【" + tc.name + "】");

  // 手法A
  process.stdout.write("  手法A（asキャスト）: ");
  try {
    const books = simulateMethodA(tc.data);
    if (books.length === 0) {
      console.log("成功（0件）← 本来あるべきデータが消えた");
    } else {
      const b = books[0];
      const authors = Array.isArray(b.authors)
        ? b.authors.join(", ")
        : "[object Object] ← 配列でないものをjoinしようとした";
      console.log(`成功 → title="${b.title}" authors="${authors}"`);
    }
  } catch (e) {
    console.log(`クラッシュ → ${e.message}`);
  }

  // 手法B
  process.stdout.write("  手法B（Zod）      : ");
  try {
    const books = simulateMethodB(tc.data);
    if (books.length === 0) {
      console.log("成功（0件）");
    } else {
      const b = books[0];
      console.log(`成功 → title="${b.title}" authors="${b.authors.join(", ")}"`);
    }
  } catch (e) {
    console.log(`Zodが検出 → ${e.message}`);
  }
}

console.log("\n" + "=".repeat(60));
console.log("  テスト完了");
console.log("=".repeat(60));
