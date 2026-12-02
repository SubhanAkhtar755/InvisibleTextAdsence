"use client";
import { useState, useMemo, useRef, useCallback, useEffect } from "react";

// ─── Helpers ──────────────────────────────────────────────────────────────────
const B = (t) => t.split("");
const cm = (U, L, D) => {
  const m = {};
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((c, i) => {
    if (U) m[c] = U[i] || c;
  });
  "abcdefghijklmnopqrstuvwxyz".split("").forEach((c, i) => {
    if (L) m[c] = L[i] || c;
  });
  if (D)
    "0123456789".split("").forEach((c, i) => {
      m[c] = D[i] || c;
    });
  return m;
};
const cv = (t, m) =>
  t
    .split("")
    .map((c) => m[c] || c)
    .join("");
const ov = (t, ch) =>
  t
    .split("")
    .map((c) => (c === " " ? c : c + ch))
    .join("");

// ─── All Styles (original + fancytexty.com) ───────────────────────────────────
const STYLES = [
  // ── Script ──
  {
    n: "Cursive Script",
    cat: "script",
    fn: (t) =>
      cv(
        t,
        cm(B("𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩"), B("𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃")),
      ),
  },
  {
    n: "Script Light",
    cat: "script",
    fn: (t) =>
      cv(
        t,
        cm(B("𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵"), B("𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏")),
      ),
  },
  {
    n: "Script Bold",
    cat: "script",
    fn: (t) =>
      cv(
        t,
        cm(B("𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩"), B("𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏")),
      ),
  },
  {
    n: "Handwriting",
    cat: "script",
    fn: (t) =>
      cv(
        t,
        cm(B("𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵"), B("𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏")),
      ),
  },
  {
    n: "Handwriting Bold",
    cat: "script",
    fn: (t) =>
      cv(
        t,
        cm(B("𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩"), B("𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃")),
      ),
  },
  {
    n: "Script Strike",
    cat: "script",
    fn: (t) =>
      ov(
        cv(
          t,
          cm(B("𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩"), B("𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃")),
        ),
        "\u0336",
      ),
  },

  // ── Bold ──
  {
    n: "Bold Serif",
    cat: "bold",
    fn: (t) =>
      cv(
        t,
        cm(
          B("𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙"),
          B("𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳"),
          B("𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗"),
        ),
      ),
  },
  {
    n: "Bold Sans",
    cat: "bold",
    fn: (t) =>
      cv(
        t,
        cm(
          B("𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭"),
          B("𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇"),
          B("𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵"),
        ),
      ),
  },
  {
    n: "Bold Underlined",
    cat: "bold",
    fn: (t) =>
      ov(
        cv(
          t,
          cm(B("𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙"), B("𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳")),
        ),
        "\u0332",
      ),
  },

  // ── Italic ──
  {
    n: "Italic Serif",
    cat: "italic",
    fn: (t) =>
      cv(
        t,
        cm(B("𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍"), B("𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧")),
      ),
  },
  {
    n: "Italic Sans",
    cat: "italic",
    fn: (t) =>
      cv(
        t,
        cm(B("𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡"), B("𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻")),
      ),
  },
  {
    n: "Bold Italic",
    cat: "italic",
    fn: (t) =>
      cv(
        t,
        cm(B("𝑨𝑩𝑪𝑫𝑬𝑭𝑮𝑯𝑰𝑱𝑲𝑳𝑴𝑵𝑶𝑷𝑸𝑹𝑺𝑻𝑼𝑽𝑾𝑿𝒀𝒁"), B("𝒂𝒃𝒄𝒅𝒆𝒇𝒈𝒉𝒊𝒋𝒌𝒍𝒎𝒏𝒐𝒑𝒒𝒓𝒔𝒕𝒖𝒗𝒘𝒙𝒚𝒛")),
      ),
  },
  {
    n: "Bold Italic Sans",
    cat: "italic",
    fn: (t) =>
      cv(
        t,
        cm(B("𝘼𝘽𝘾𝘿𝙀𝙁𝙂𝙃𝙄𝙅𝙆𝙇𝙈𝙉𝙊𝙋𝙌𝙍𝙎𝙏𝙐𝙑𝙒𝙓𝙔𝙕"), B("𝙖𝙗𝙘𝙙𝙚𝙛𝙜𝙝𝙞𝙟𝙠𝙡𝙢𝙣𝙤𝙥𝙦𝙧𝙨𝙩𝙪𝙫𝙬𝙭𝙮𝙯")),
      ),
  },
  {
    n: "Italic Dots",
    cat: "italic",
    fn: (t) =>
      ov(
        cv(
          t,
          cm(B("𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍"), B("𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧")),
        ),
        "\u0307",
      ),
  },

  // ── Gothic / Fraktur ──
  {
    n: "Gothic",
    cat: "gothic",
    fn: (t) =>
      cv(
        t,
        cm(B("𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ"), B("𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷")),
      ),
  },
  {
    n: "Gothic Bold",
    cat: "gothic",
    fn: (t) =>
      cv(
        t,
        cm(B("𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅"), B("𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟")),
      ),
  },
  {
    n: "Fraktur",
    cat: "gothic",
    fn: (t) =>
      cv(
        t,
        cm(B("𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ"), B("𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷")),
      ),
  },
  {
    n: "Fraktur Bold",
    cat: "gothic",
    fn: (t) =>
      cv(
        t,
        cm(B("𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅"), B("𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟")),
      ),
  },
  {
    n: "Double Struck",
    cat: "gothic",
    fn: (t) =>
      cv(
        t,
        cm(
          B("𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ"),
          B("𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫"),
          B("𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡"),
        ),
      ),
  },
  {
    n: "Gothic Underline",
    cat: "gothic",
    fn: (t) =>
      ov(
        cv(
          t,
          cm(B("𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ"), B("𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷")),
        ),
        "\u0332",
      ),
  },
  {
    n: "Box Drawing",
    cat: "gothic",
    fn: (t) =>
      "┌─" +
      "─".repeat(t.length) +
      "─┐\n│ " +
      t +
      " │\n└─" +
      "─".repeat(t.length) +
      "─┘",
  },
  {
    n: "Double Box",
    cat: "gothic",
    fn: (t) =>
      "╔═" +
      "═".repeat(t.length) +
      "═╗\n║ " +
      t +
      " ║\n╚═" +
      "═".repeat(t.length) +
      "═╝",
  },

  // ── Bubble ──
  {
    n: "Bubble",
    cat: "bubble",
    fn: (t) =>
      cv(
        t,
        cm(
          B("ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ"),
          B("ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ"),
          B("⓪①②③④⑤⑥⑦⑧⑨"),
        ),
      ),
  },
  {
    n: "Black Bubble",
    cat: "bubble",
    fn: (t) =>
      cv(
        t,
        cm(B("🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩"), B("🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩")),
      ),
  },
  {
    n: "Black Square",
    cat: "bubble",
    fn: (t) =>
      t
        .split("")
        .map((c) => (c === " " ? c : "🅱".replace("🅱", "") || c))
        .join("") ||
      cv(t, {
        A: "🄰",
        B: "🄱",
        C: "🄲",
        D: "🄳",
        E: "🄴",
        F: "🄵",
        G: "🄶",
        H: "🄷",
        I: "🄸",
        J: "🄹",
        K: "🄺",
        L: "🄻",
        M: "🄼",
        N: "🄽",
        O: "🄾",
        P: "🄿",
        Q: "🅀",
        R: "🅁",
        S: "🅂",
        T: "🅃",
        U: "🅄",
        V: "🅅",
        W: "🅆",
        X: "🅇",
        Y: "🅈",
        Z: "🅉",
        a: "🄰",
        b: "🄱",
        c: "🄲",
        d: "🄳",
        e: "🄴",
        f: "🄵",
        g: "🄶",
        h: "🄷",
        i: "🄸",
        j: "🄹",
        k: "🄺",
        l: "🄻",
        m: "🄼",
        n: "🄽",
        o: "🄾",
        p: "🄿",
        q: "🅀",
        r: "🅁",
        s: "🅂",
        t: "🅃",
        u: "🅄",
        v: "🅅",
        w: "🅆",
        x: "🅇",
        y: "🅈",
        z: "🅉",
      }),
  },
  {
    n: "Square Brackets",
    cat: "bubble",
    fn: (t) =>
      t
        .split("")
        .map((c) => (c === " " ? c : "【" + c + "】"))
        .join(""),
  },
  {
    n: "Parentheses",
    cat: "bubble",
    fn: (t) =>
      t
        .split("")
        .map((c) => (c === " " ? c : "(" + c + ")"))
        .join(""),
  },
  {
    n: "Curly Braces",
    cat: "bubble",
    fn: (t) =>
      t
        .split("")
        .map((c) => (c === " " ? c : "{" + c + "}"))
        .join(""),
  },
  {
    n: "Angle Brackets",
    cat: "bubble",
    fn: (t) =>
      t
        .split("")
        .map((c) => (c === " " ? c : "«" + c + "»"))
        .join(""),
  },
  {
    n: "Brackets Each",
    cat: "bubble",
    fn: (t) =>
      t
        .split("")
        .map((c) => (c === " " ? c : "[" + c + "]"))
        .join(""),
  },
  { n: "Stars Wrap", cat: "bubble", fn: (t) => "✦ " + t + " ✦" },
  { n: "Sparkle Wrap", cat: "bubble", fn: (t) => "✨ " + t + " ✨" },
  { n: "Diamond Wrap", cat: "bubble", fn: (t) => "◆ " + t + " ◆" },
  { n: "Heart Wrap", cat: "bubble", fn: (t) => "♡ " + t + " ♡" },
  { n: "Arrow Wrap", cat: "bubble", fn: (t) => "→ " + t + " ←" },
  { n: "Crown Wrap", cat: "bubble", fn: (t) => "👑 " + t + " 👑" },
  { n: "Fire Wrap", cat: "bubble", fn: (t) => "🔥 " + t + " 🔥" },
  { n: "Moon Wrap", cat: "bubble", fn: (t) => "🌙 " + t + " 🌙" },
  {
    n: "Flower Border",
    cat: "bubble",
    fn: (t) => "✿ " + t.split("").join(" ✿ ") + " ✿",
  },

  // ── Caps / Size ──
  {
    n: "Small Caps",
    cat: "caps",
    fn: (t) =>
      cv(
        t,
        cm(B("ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘQʀꜱᴛᴜᴠᴡxʏᴢ"), B("ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘQʀꜱᴛᴜᴠᴡxʏᴢ")),
      ),
  },
  {
    n: "Tiny Caps",
    cat: "caps",
    fn: (t) =>
      cv(
        t,
        cm(
          B("ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁᵛᵂˣʸᶻ"),
          B("ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ"),
          B("⁰¹²³⁴⁵⁶⁷⁸⁹"),
        ),
      ),
  },
  {
    n: "Subscript",
    cat: "caps",
    fn: (t) =>
      cv(t, {
        a: "ₐ",
        e: "ₑ",
        h: "ₕ",
        i: "ᵢ",
        j: "ⱼ",
        k: "ₖ",
        l: "ₗ",
        m: "ₘ",
        n: "ₙ",
        o: "ₒ",
        p: "ₚ",
        r: "ᵣ",
        s: "ₛ",
        t: "ₜ",
        u: "ᵤ",
        v: "ᵥ",
        x: "ₓ",
        0: "₀",
        1: "₁",
        2: "₂",
        3: "₃",
        4: "₄",
        5: "₅",
        6: "₆",
        7: "₇",
        8: "₈",
        9: "₉",
      }),
  },
  {
    n: "Superscript",
    cat: "caps",
    fn: (t) =>
      cv(t, {
        a: "ᵃ",
        b: "ᵇ",
        c: "ᶜ",
        d: "ᵈ",
        e: "ᵉ",
        f: "ᶠ",
        g: "ᵍ",
        h: "ʰ",
        i: "ⁱ",
        j: "ʲ",
        k: "ᵏ",
        l: "ˡ",
        m: "ᵐ",
        n: "ⁿ",
        o: "ᵒ",
        p: "ᵖ",
        r: "ʳ",
        s: "ˢ",
        t: "ᵗ",
        u: "ᵘ",
        v: "ᵛ",
        w: "ʷ",
        x: "ˣ",
        y: "ʸ",
        z: "ᶻ",
        0: "⁰",
        1: "¹",
        2: "²",
        3: "³",
        4: "⁴",
        5: "⁵",
        6: "⁶",
        7: "⁷",
        8: "⁸",
        9: "⁹",
      }),
  },
  {
    n: "Superscript 2",
    cat: "caps",
    fn: (t) =>
      cv(
        t,
        cm(
          B("ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁᵛᵂˣʸᶻ"),
          B("ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ"),
          B("⁰¹²³⁴⁵⁶⁷⁸⁹"),
        ),
      ),
  },
  {
    n: "Supersub Combo 1",
    cat: "caps",
    fn: (t) =>
      t
        .split("")
        .map((c, i) =>
          i % 2 === 0
            ? cv(c, {
                a: "ᵃ",
                b: "ᵇ",
                c: "ᶜ",
                d: "ᵈ",
                e: "ᵉ",
                f: "ᶠ",
                g: "ᵍ",
                h: "ʰ",
                i: "ⁱ",
                j: "ʲ",
                k: "ᵏ",
                l: "ˡ",
                m: "ᵐ",
                n: "ⁿ",
                o: "ᵒ",
                p: "ᵖ",
                r: "ʳ",
                s: "ˢ",
                t: "ᵗ",
                u: "ᵘ",
                v: "ᵛ",
                w: "ʷ",
                x: "ˣ",
                y: "ʸ",
                z: "ᶻ",
                A: "ᴬ",
                B: "ᴮ",
                C: "ᶜ",
                D: "ᴰ",
                E: "ᴱ",
                F: "ᶠ",
                G: "ᴳ",
                H: "ᴴ",
                I: "ᴵ",
                J: "ᴶ",
                K: "ᴷ",
                L: "ᴸ",
                M: "ᴹ",
                N: "ᴺ",
                O: "ᴼ",
                P: "ᴾ",
                R: "ᴿ",
                S: "ˢ",
                T: "ᵀ",
                U: "ᵁ",
                V: "ᵛ",
                W: "ᵂ",
                X: "ˣ",
                Y: "ʸ",
                Z: "ᶻ",
              })
            : cv(c, {
                a: "ₐ",
                e: "ₑ",
                h: "ₕ",
                i: "ᵢ",
                j: "ⱼ",
                k: "ₖ",
                l: "ₗ",
                m: "ₘ",
                n: "ₙ",
                o: "ₒ",
                p: "ₚ",
                r: "ᵣ",
                s: "ₛ",
                t: "ₜ",
                u: "ᵤ",
                v: "ᵥ",
                x: "ₓ",
              }),
        )
        .join(""),
  },
  {
    n: "Supersub Combo 2",
    cat: "caps",
    fn: (t) =>
      t
        .split("")
        .map((c, i) =>
          i % 2 !== 0
            ? cv(c, {
                a: "ᵃ",
                b: "ᵇ",
                c: "ᶜ",
                d: "ᵈ",
                e: "ᵉ",
                f: "ᶠ",
                g: "ᵍ",
                h: "ʰ",
                i: "ⁱ",
                j: "ʲ",
                k: "ᵏ",
                l: "ˡ",
                m: "ᵐ",
                n: "ⁿ",
                o: "ᵒ",
                p: "ᵖ",
                r: "ʳ",
                s: "ˢ",
                t: "ᵗ",
                u: "ᵘ",
                v: "ᵛ",
                w: "ʷ",
                x: "ˣ",
                y: "ʸ",
                z: "ᶻ",
              })
            : cv(c, {
                a: "ₐ",
                e: "ₑ",
                h: "ₕ",
                i: "ᵢ",
                j: "ⱼ",
                k: "ₖ",
                l: "ₗ",
                m: "ₘ",
                n: "ₙ",
                o: "ₒ",
                p: "ₚ",
                r: "ᵣ",
                s: "ₛ",
                t: "ₜ",
                u: "ᵤ",
                v: "ᵥ",
                x: "ₓ",
              }),
        )
        .join(""),
  },
  {
    n: "Alternate Case",
    cat: "caps",
    fn: (t) =>
      t
        .split("")
        .map((c, i) => (i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()))
        .join(""),
  },
  {
    n: "Inverse Alternate",
    cat: "caps",
    fn: (t) =>
      t
        .split("")
        .map((c, i) => (i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()))
        .join(""),
  },
  {
    n: "Spongebob",
    cat: "caps",
    fn: (t) => {
      let u = false;
      return t
        .split("")
        .map((c) => {
          if (/[a-z]/i.test(c)) {
            u = !u;
            return u ? c.toUpperCase() : c.toLowerCase();
          }
          return c;
        })
        .join("");
    },
  },
  { n: "All Caps", cat: "caps", fn: (t) => t.toUpperCase() },
  { n: "All Lower", cat: "caps", fn: (t) => t.toLowerCase() },
  {
    n: "Random Case",
    cat: "caps",
    fn: (t) =>
      t
        .split("")
        .map((c) => (Math.random() > 0.5 ? c.toUpperCase() : c.toLowerCase()))
        .join(""),
  },

  // ── Special / Unique ──
  {
    n: "Wide Fullwidth",
    cat: "special",
    fn: (t) =>
      cv(
        t,
        cm(
          B("ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ"),
          B("ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ"),
          B("０１２３４５６７８９"),
        ),
      ),
  },
  {
    n: "Monospace",
    cat: "special",
    fn: (t) =>
      cv(
        t,
        cm(
          B("𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉"),
          B("𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣"),
          B("𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿"),
        ),
      ),
  },
  {
    n: "Upside Down",
    cat: "special",
    fn: (t) => {
      const m = {
        a: "ɐ",
        b: "q",
        c: "ɔ",
        d: "p",
        e: "ǝ",
        f: "ɟ",
        g: "ƃ",
        h: "ɥ",
        i: "ᴉ",
        j: "ɾ",
        k: "ʞ",
        l: "l",
        m: "ɯ",
        n: "u",
        o: "o",
        p: "d",
        q: "b",
        r: "ɹ",
        s: "s",
        t: "ʇ",
        u: "n",
        v: "ʌ",
        w: "ʍ",
        x: "x",
        y: "ʎ",
        z: "z",
        A: "∀",
        B: "𐐒",
        C: "Ɔ",
        D: "ᗡ",
        E: "Ǝ",
        F: "Ⅎ",
        G: "פ",
        H: "H",
        I: "I",
        J: "ſ",
        K: "ʞ",
        L: "˥",
        M: "W",
        N: "N",
        O: "O",
        P: "Ԁ",
        Q: "Q",
        R: "ɹ",
        S: "S",
        T: "┴",
        U: "∩",
        V: "Λ",
        W: "M",
        X: "X",
        Y: "⅄",
        Z: "Z",
        " ": " ",
      };
      return t
        .split("")
        .map((c) => m[c] || c)
        .reverse()
        .join("");
    },
  },
  {
    n: "Mirror Text",
    cat: "special",
    fn: (t) => {
      const m = {
        a: "ɒ",
        b: "d",
        c: "ɔ",
        d: "b",
        e: "ɘ",
        f: "ꟻ",
        g: "ᵷ",
        h: "ʜ",
        i: "i",
        j: "ꞁ",
        k: "ʞ",
        l: "l",
        m: "m",
        n: "n",
        o: "o",
        p: "q",
        q: "p",
        r: "ɿ",
        s: "ƨ",
        t: "ƚ",
        u: "u",
        v: "v",
        w: "w",
        x: "x",
        y: "y",
        z: "z",
        " ": " ",
      };
      return t
        .split("")
        .map((c) => m[c] || c)
        .reverse()
        .join("");
    },
  },
  { n: "Aesthetic Spaced", cat: "special", fn: (t) => t.split("").join(" ") },
  {
    n: "H4ck3r",
    cat: "special",
    fn: (t) =>
      cv(t, {
        a: "4",
        e: "3",
        i: "1",
        o: "0",
        s: "5",
        t: "7",
        A: "4",
        E: "3",
        I: "1",
        O: "0",
        S: "5",
        T: "7",
      }),
  },
  {
    n: "L33tspeak",
    cat: "special",
    fn: (t) =>
      cv(t, {
        a: "4",
        b: "8",
        c: "(",
        d: "|)",
        e: "3",
        f: "|=",
        g: "9",
        h: "|-|",
        i: "!",
        j: "_|",
        k: "|<",
        l: "1",
        m: "|v|",
        n: "|\\|",
        o: "0",
        p: "|>",
        r: "|2",
        s: "5",
        t: "7",
        u: "|_|",
        v: "\\/",
        w: "\\/\\/",
        x: "><",
        y: "'/",
        z: "2",
        A: "4",
        B: "8",
        C: "(",
        D: "|)",
        E: "3",
        F: "|=",
        G: "9",
        H: "|-|",
        I: "!",
        J: "_|",
        K: "|<",
        L: "1",
        M: "|v|",
        N: "|\\|",
        O: "0",
        P: "|>",
        R: "|2",
        S: "5",
        T: "7",
        U: "|_|",
        V: "\\/",
        W: "\\/\\/",
        X: "><",
        Y: "'/",
        Z: "2",
      }),
  },
  {
    n: "Runic",
    cat: "special",
    fn: (t) =>
      cv(t, {
        a: "ᚨ",
        b: "ᛒ",
        c: "ᚲ",
        d: "ᛞ",
        e: "ᛖ",
        f: "ᚠ",
        g: "ᚷ",
        h: "ᚺ",
        i: "ᛁ",
        j: "ᛃ",
        k: "ᚲ",
        l: "ᛚ",
        m: "ᛗ",
        n: "ᚾ",
        o: "ᛟ",
        p: "ᛈ",
        q: "ᛩ",
        r: "ᚱ",
        s: "ᛋ",
        t: "ᛏ",
        u: "ᚢ",
        v: "ᚡ",
        w: "ᚹ",
        x: "ᛪ",
        y: "ᚤ",
        z: "ᛉ",
        A: "ᚨ",
        B: "ᛒ",
        C: "ᚲ",
        D: "ᛞ",
        E: "ᛖ",
        F: "ᚠ",
        G: "ᚷ",
        H: "ᚺ",
        I: "ᛁ",
        J: "ᛃ",
        K: "ᚲ",
        L: "ᛚ",
        M: "ᛗ",
        N: "ᚾ",
        O: "ᛟ",
        P: "ᛈ",
        Q: "ᛩ",
        R: "ᚱ",
        S: "ᛋ",
        T: "ᛏ",
        U: "ᚢ",
        V: "ᚡ",
        W: "ᚹ",
        X: "ᛪ",
        Y: "ᚤ",
        Z: "ᛉ",
      }),
  },
  {
    n: "Morse Code",
    cat: "special",
    fn: (t) =>
      t
        .toUpperCase()
        .split("")
        .map(
          (c) =>
            ({
              A: ".-",
              B: "-...",
              C: "-.-.",
              D: "-..",
              E: ".",
              F: "..-.",
              G: "--.",
              H: "....",
              I: "..",
              J: ".---",
              K: "-.-",
              L: ".-..",
              M: "--",
              N: "-.",
              O: "---",
              P: ".--.",
              Q: "--.-",
              R: ".-.",
              S: "...",
              T: "-",
              U: "..-",
              V: "...-",
              W: ".--",
              X: "-..-",
              Y: "-.--",
              Z: "--..",
              " ": "/",
              " ": "/",
            })[c] || c,
        )
        .join(" "),
  },
  {
    n: "NATO Alphabet",
    cat: "special",
    fn: (t) =>
      t
        .toUpperCase()
        .split("")
        .map(
          (c) =>
            ({
              A: "Alpha",
              B: "Bravo",
              C: "Charlie",
              D: "Delta",
              E: "Echo",
              F: "Foxtrot",
              G: "Golf",
              H: "Hotel",
              I: "India",
              J: "Juliet",
              K: "Kilo",
              L: "Lima",
              M: "Mike",
              N: "November",
              O: "Oscar",
              P: "Papa",
              Q: "Quebec",
              R: "Romeo",
              S: "Sierra",
              T: "Tango",
              U: "Uniform",
              V: "Victor",
              W: "Whiskey",
              X: "X-ray",
              Y: "Yankee",
              Z: "Zulu",
              " ": "/ ",
            })[c] || c,
        )
        .join("-"),
  },
  {
    n: "Currency",
    cat: "special",
    fn: (t) =>
      cv(t, {
        a: "₳",
        b: "฿",
        c: "¢",
        d: "Đ",
        e: "€",
        f: "₣",
        g: "₲",
        h: "Ħ",
        i: "ł",
        j: "J",
        k: "K",
        l: "£",
        m: "₥",
        n: "₦",
        o: "Ø",
        p: "₱",
        q: "Q",
        r: "₹",
        s: "$",
        t: "₮",
        u: "µ",
        v: "V",
        w: "₩",
        x: "✕",
        y: "¥",
        z: "Z",
        A: "₳",
        B: "฿",
        C: "¢",
        D: "Đ",
        E: "€",
        F: "₣",
        G: "₲",
        H: "Ħ",
        I: "ł",
        J: "J",
        K: "K",
        L: "£",
        M: "₥",
        N: "₦",
        O: "Ø",
        P: "₱",
        Q: "Q",
        R: "₹",
        S: "$",
        T: "₮",
        U: "µ",
        V: "V",
        W: "₩",
        X: "✕",
        Y: "¥",
        Z: "Z",
      }),
  },
  {
    n: "Fancy Symbols",
    cat: "special",
    fn: (t) =>
      cv(t, {
        a: "α",
        b: "в",
        c: "¢",
        d: "∂",
        e: "є",
        f: "ƒ",
        g: "g",
        h: "н",
        i: "ι",
        j: "נ",
        k: "к",
        l: "ℓ",
        m: "м",
        n: "η",
        o: "σ",
        p: "ρ",
        q: "q",
        r: "я",
        s: "ѕ",
        t: "т",
        u: "υ",
        v: "ν",
        w: "ω",
        x: "χ",
        y: "у",
        z: "z",
        A: "α",
        B: "в",
        C: "¢",
        D: "∂",
        E: "є",
        F: "ƒ",
        G: "g",
        H: "н",
        I: "ι",
        J: "נ",
        K: "к",
        L: "ℓ",
        M: "м",
        N: "η",
        O: "σ",
        P: "ρ",
        Q: "q",
        R: "я",
        S: "ѕ",
        T: "т",
        U: "υ",
        V: "ν",
        W: "ω",
        X: "χ",
        Y: "у",
        Z: "z",
      }),
  },
  {
    n: "Fantasy",
    cat: "special",
    fn: (t) =>
      cv(t, {
        a: "ꋬ",
        b: "ꃃ",
        c: "ꀸ",
        d: "ꁕ",
        e: "ꍟ",
        f: "ꎇ",
        g: "ꁍ",
        h: "ꃬ",
        i: "꒐",
        j: "ꀭ",
        k: "ꀘ",
        l: "꒒",
        m: "ꂵ",
        n: "ꋊ",
        o: "ꄲ",
        p: "ꉣ",
        q: "ꁷ",
        r: "ꋪ",
        s: "꒔",
        t: "꓄",
        u: "ꀎ",
        v: "꒦",
        w: "ꅐ",
        x: "ꉧ",
        y: "ꐟ",
        z: "ꁴ",
        A: "ꋬ",
        B: "ꃃ",
        C: "ꀸ",
        D: "ꁕ",
        E: "ꍟ",
        F: "ꎇ",
        G: "ꁍ",
        H: "ꃬ",
        I: "꒐",
        J: "ꀭ",
        K: "ꀘ",
        L: "꒒",
        M: "ꂵ",
        N: "ꋊ",
        O: "ꄲ",
        P: "ꉣ",
        Q: "ꁷ",
        R: "ꋪ",
        S: "꒔",
        T: "꓄",
        U: "ꀎ",
        V: "꒦",
        W: "ꅐ",
        X: "ꉧ",
        Y: "ꐟ",
        Z: "ꁴ",
      }),
  },
  {
    n: "Rusify",
    cat: "special",
    fn: (t) =>
      cv(t, {
        a: "д",
        b: "Б",
        c: "ч",
        d: "ↁ",
        e: "з",
        f: "F",
        g: "G",
        h: "Ή",
        i: "И",
        j: "J",
        k: "K",
        l: "Ĺ",
        m: "M",
        n: "И",
        o: "Ø",
        p: "Р",
        q: "Q",
        r: "Я",
        s: "Ƨ",
        t: "т",
        u: "Ц",
        v: "V",
        w: "Щ",
        x: "X",
        y: "У",
        z: "Z",
        A: "д",
        B: "Б",
        C: "ч",
        D: "ↁ",
        E: "з",
        F: "F",
        G: "G",
        H: "Ή",
        I: "И",
        J: "J",
        K: "K",
        L: "Ĺ",
        M: "M",
        N: "И",
        O: "Ø",
        P: "Р",
        Q: "Q",
        R: "Я",
        S: "Ƨ",
        T: "т",
        U: "Ц",
        V: "V",
        W: "Щ",
        X: "X",
        Y: "У",
        Z: "Z",
      }),
  },
  {
    n: "Sorcerer",
    cat: "special",
    fn: (t) =>
      cv(t, {
        a: "ค",
        b: "ც",
        c: "ƈ",
        d: "ɖ",
        e: "ɛ",
        f: "ʄ",
        g: "ɠ",
        h: "ɦ",
        i: "ı",
        j: "ʝ",
        k: "ƙ",
        l: "ʟ",
        m: "ɱ",
        n: "ɳ",
        o: "ơ",
        p: "ρ",
        q: "զ",
        r: "ཞ",
        s: "ʂ",
        t: "ɬ",
        u: "ų",
        v: "ʋ",
        w: "ῳ",
        x: "ҳ",
        y: "ყ",
        z: "ʑ",
        A: "ค",
        B: "ც",
        C: "ƈ",
        D: "ɖ",
        E: "ɛ",
        F: "ʄ",
        G: "ɠ",
        H: "ɦ",
        I: "ı",
        J: "ʝ",
        K: "ƙ",
        L: "ʟ",
        M: "ɱ",
        N: "ɳ",
        O: "ơ",
        P: "ρ",
        Q: "զ",
        R: "ཞ",
        S: "ʂ",
        T: "ɬ",
        U: "ų",
        V: "ʋ",
        W: "ῳ",
        X: "ҳ",
        Y: "ყ",
        Z: "ʑ",
      }),
  },
  {
    n: "Smooth",
    cat: "special",
    fn: (t) =>
      cv(t, {
        a: "ą",
        b: "ҍ",
        c: "ç",
        d: "ժ",
        e: "ҽ",
        f: "ƒ",
        g: "ց",
        h: "հ",
        i: "ì",
        j: "ʝ",
        k: "ƙ",
        l: "Ӏ",
        m: "ʍ",
        n: "ղ",
        o: "ơ",
        p: "ρ",
        q: "զ",
        r: "ɾ",
        s: "ʂ",
        t: "է",
        u: "մ",
        v: "ѵ",
        w: "ա",
        x: "×",
        y: "վ",
        z: "ʐ",
        A: "ą",
        B: "ҍ",
        C: "ç",
        D: "ժ",
        E: "ҽ",
        F: "ƒ",
        G: "ց",
        H: "հ",
        I: "ì",
        J: "ʝ",
        K: "ƙ",
        L: "Ӏ",
        M: "ʍ",
        N: "ղ",
        O: "ơ",
        P: "ρ",
        Q: "զ",
        R: "ɾ",
        S: "ʂ",
        T: "է",
        U: "մ",
        V: "ѵ",
        W: "ա",
        X: "×",
        Y: "վ",
        Z: "ʐ",
      }),
  },
  {
    n: "Vaporwave",
    cat: "special",
    fn: (t) =>
      "ﾟ･✿ " +
      cv(
        t,
        cm(
          B("ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ"),
          B("ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ"),
        ),
      ) +
      " ✿･ﾟ",
  },
  { n: "Japanese Style", cat: "special", fn: (t) => "「" + t + "」" },
  { n: "Chinese Brackets", cat: "special", fn: (t) => "『" + t + "』" },
  {
    n: "Hashtag Style",
    cat: "special",
    fn: (t) => "#" + t.split(" ").join(" #"),
  },
  {
    n: "Banner Asterisk",
    cat: "special",
    fn: (t) => "** " + t.toUpperCase() + " **",
  },
  { n: "Reverse", cat: "special", fn: (t) => t.split("").reverse().join("") },
  {
    n: "Pig Latin",
    cat: "special",
    fn: (t) =>
      t
        .split(" ")
        .map((w) => {
          if (!w) return w;
          const v = "aeiouAEIOU";
          if (v.includes(w[0])) return w + "ay";
          const m = w.match(/^([^aeiouAEIOU]+)(.*)/);
          return m ? m[2] + m[1] + "ay" : w;
        })
        .join(" "),
  },
  {
    n: "Uwu Style",
    cat: "special",
    fn: (t) =>
      t
        .replace(/r/gi, "w")
        .replace(/l/gi, "w")
        .replace(/th/gi, "d")
        .replace(/na/gi, "nya")
        .replace(/ne/gi, "nye")
        .replace(/ni/gi, "nyi")
        .replace(/no/gi, "nyo")
        .replace(/nu/gi, "nyu"),
  },
  {
    n: "Wingdings-ish",
    cat: "special",
    fn: (t) =>
      cv(t, {
        a: "✌",
        b: "☞",
        c: "✂",
        d: "☎",
        e: "✉",
        f: "☁",
        g: "☀",
        h: "♥",
        i: "☛",
        j: "♫",
        k: "★",
        l: "☽",
        m: "♦",
        n: "✿",
        o: "●",
        p: "✦",
        q: "✧",
        r: "♠",
        s: "✪",
        t: "✈",
        u: "☂",
        v: "❖",
        w: "❤",
        x: "✗",
        y: "☯",
        z: "⚡",
        A: "✌",
        B: "☞",
        C: "✂",
        D: "☎",
        E: "✉",
        F: "☁",
        G: "☀",
        H: "♥",
        I: "☛",
        J: "♫",
        K: "★",
        L: "☽",
        M: "♦",
        N: "✿",
        O: "●",
        P: "✦",
        Q: "✧",
        R: "♠",
        S: "✪",
        T: "✈",
        U: "☂",
        V: "❖",
        W: "❤",
        X: "✗",
        Y: "☯",
        Z: "⚡",
      }),
  },
  { n: "Dash Spaced", cat: "special", fn: (t) => t.split("").join("-") },
  { n: "Dot Spaced", cat: "special", fn: (t) => t.split("").join("·") },
  { n: "Star Spaced", cat: "special", fn: (t) => t.split("").join("★") },
  { n: "Heart Spaced", cat: "special", fn: (t) => t.split("").join("♥") },
  { n: "Wave Spaced", cat: "special", fn: (t) => t.split("").join("~") },
  { n: "Comma Sep", cat: "special", fn: (t) => t.split("").join(",") },
  { n: "Colon Sep", cat: "special", fn: (t) => t.split("").join(":") },

  // ── Decorative (from fancytexty) ──
  {
    n: "Decorative 1",
    cat: "decorative",
    fn: (t) =>
      t
        .split("")
        .map((c) => (c === " " ? c : "꧁" + c + "꧂"))
        .join(""),
  },
  { n: "Decorative 2", cat: "decorative", fn: (t) => "꧁༺ " + t + " ༻꧂" },
  {
    n: "Decorative 3",
    cat: "decorative",
    fn: (t) => "░" + t.split("").join("░") + "░",
  },
  {
    n: "Decorative 4",
    cat: "decorative",
    fn: (t) => "▓" + t.split("").join("▓") + "▓",
  },
  {
    n: "Decorative 5",
    cat: "decorative",
    fn: (t) => "『" + t.split("").join("·") + "』",
  },
  { n: "Decorative 6", cat: "decorative", fn: (t) => "✮ " + t + " ✮" },
  { n: "Decorative 7", cat: "decorative", fn: (t) => "⊱✿ " + t + " ✿⊰" },
  {
    n: "Decorative 8",
    cat: "decorative",
    fn: (t) => "«─────「 " + t + " 」─────»",
  },
  { n: "Decorative 9", cat: "decorative", fn: (t) => "◤◢◤◢ " + t + " ◤◢◤◢" },
  { n: "Decorative 10", cat: "decorative", fn: (t) => "•°•°• " + t + " •°•°•" },
  {
    n: "Antrophobia",
    cat: "decorative",
    fn: (t) =>
      cv(t, {
        a: "ä",
        b: "b̈",
        c: "c̈",
        d: "d̈",
        e: "ë",
        f: "f̈",
        g: "g̈",
        h: "ḧ",
        i: "ï",
        j: "j̈",
        k: "k̈",
        l: "l̈",
        m: "m̈",
        n: "n̈",
        o: "ö",
        p: "p̈",
        q: "q̈",
        r: "r̈",
        s: "s̈",
        t: "ẗ",
        u: "ü",
        v: "v̈",
        w: "ẅ",
        x: "ẍ",
        y: "ÿ",
        z: "z̈",
        A: "Ä",
        B: "B̈",
        C: "C̈",
        D: "D̈",
        E: "Ë",
        F: "F̈",
        G: "G̈",
        H: "Ḧ",
        I: "Ï",
        J: "J̈",
        K: "K̈",
        L: "L̈",
        M: "M̈",
        N: "N̈",
        O: "Ö",
        P: "P̈",
        Q: "Q̈",
        R: "R̈",
        S: "S̈",
        T: "T̈",
        U: "Ü",
        V: "V̈",
        W: "Ẅ",
        X: "Ẍ",
        Y: "Ÿ",
        Z: "Z̈",
      }),
  },
  {
    n: "Swap",
    cat: "decorative",
    fn: (t) => {
      const p = {
        A: "Ą",
        B: "Ɓ",
        C: "Ç",
        D: "Ð",
        E: "Ę",
        F: "Ƒ",
        G: "Ɠ",
        H: "Ħ",
        I: "Ĭ",
        J: "Ĵ",
        K: "Ķ",
        L: "Ĺ",
        M: "Ɱ",
        N: "Ŋ",
        O: "Ɔ",
        P: "Ƥ",
        Q: "Ɋ",
        R: "Ʀ",
        S: "Ş",
        T: "Ţ",
        U: "Ŭ",
        V: "Ʋ",
        W: "Ŵ",
        X: "Ẋ",
        Y: "Ŷ",
        Z: "Ƶ",
        a: "ą",
        b: "ɓ",
        c: "ç",
        d: "ð",
        e: "ę",
        f: "ƒ",
        g: "ɠ",
        h: "ħ",
        i: "ĭ",
        j: "ĵ",
        k: "ķ",
        l: "ĺ",
        m: "ɱ",
        n: "ŋ",
        o: "ɔ",
        p: "ƥ",
        q: "ɋ",
        r: "ʀ",
        s: "ş",
        t: "ţ",
        u: "ŭ",
        v: "ʋ",
        w: "ŵ",
        x: "ẋ",
        y: "ŷ",
        z: "ƶ",
      };
      return cv(t, p);
    },
  },
  {
    n: "Manga",
    cat: "decorative",
    fn: (t) =>
      cv(t, {
        a: "卂",
        b: "乃",
        c: "匚",
        d: "ᗪ",
        e: "乇",
        f: "千",
        g: "Ꮆ",
        h: "卄",
        i: "ノ",
        j: "ﾌ",
        k: "ズ",
        l: "乚",
        m: "爪",
        n: "几",
        o: "ㄖ",
        p: "卩",
        q: "ㄑ",
        r: "尺",
        s: "丂",
        t: "ㄒ",
        u: "ㄩ",
        v: "ᐯ",
        w: "山",
        x: "乂",
        y: "ㄚ",
        z: "乙",
        A: "卂",
        B: "乃",
        C: "匚",
        D: "ᗪ",
        E: "乇",
        F: "千",
        G: "Ꮆ",
        H: "卄",
        I: "ノ",
        J: "ﾌ",
        K: "ズ",
        L: "乚",
        M: "爪",
        N: "几",
        O: "ㄖ",
        P: "卩",
        Q: "ㄑ",
        R: "尺",
        S: "丂",
        T: "ㄒ",
        U: "ㄩ",
        V: "ᐯ",
        W: "山",
        X: "乂",
        Y: "ㄚ",
        Z: "乙",
      }),
  },
  {
    n: "Block",
    cat: "decorative",
    fn: (t) =>
      cv(t, {
        a: "🄰",
        b: "🄱",
        c: "🄲",
        d: "🄳",
        e: "🄴",
        f: "🄵",
        g: "🄶",
        h: "🄷",
        i: "🄸",
        j: "🄹",
        k: "🄺",
        l: "🄻",
        m: "🄼",
        n: "🄽",
        o: "🄾",
        p: "🄿",
        q: "🅀",
        r: "🅁",
        s: "🅂",
        t: "🅃",
        u: "🅄",
        v: "🅅",
        w: "🅆",
        x: "🅇",
        y: "🅈",
        z: "🅉",
        A: "🄰",
        B: "🄱",
        C: "🄲",
        D: "🄳",
        E: "🄴",
        F: "🄵",
        G: "🄶",
        H: "🄷",
        I: "🄸",
        J: "🄹",
        K: "🄺",
        L: "🄻",
        M: "🄼",
        N: "🄽",
        O: "🄾",
        P: "🄿",
        Q: "🅀",
        R: "🅁",
        S: "🅂",
        T: "🅃",
        U: "🅄",
        V: "🅅",
        W: "🅆",
        X: "🅇",
        Y: "🅈",
        Z: "🅉",
      }),
  },

  // ── Arrow Styles ──
  { n: "Arrow Style 1", cat: "arrows", fn: (t) => "→ " + t + " →" },
  { n: "Arrow Style 2", cat: "arrows", fn: (t) => "➜ " + t + " ➜" },
  { n: "Arrow Style 3", cat: "arrows", fn: (t) => "⇒ " + t + " ⇒" },
  { n: "Arrow Style 4", cat: "arrows", fn: (t) => "▶ " + t + " ◀" },
  { n: "Arrow Style 5", cat: "arrows", fn: (t) => "»» " + t + " ««" },
  { n: "Arrow Style 6", cat: "arrows", fn: (t) => "↠ " + t + " ↠" },
  { n: "Arrow Style 7", cat: "arrows", fn: (t) => t.split(" ").join(" ➤ ") },
  { n: "Arrow Style 8", cat: "arrows", fn: (t) => "⇢ " + t + " ⇢" },

  // ── Love Styles ──
  { n: "Love Style 1", cat: "love", fn: (t) => "❤ " + t + " ❤" },
  { n: "Love Style 2", cat: "love", fn: (t) => "💕 " + t + " 💕" },
  {
    n: "Love Style 3",
    cat: "love",
    fn: (t) => "♡ " + t.split("").join("♡") + " ♡",
  },
  { n: "Love Style 4", cat: "love", fn: (t) => "❣ " + t + " ❣" },
  {
    n: "Love Style 5",
    cat: "love",
    fn: (t) =>
      t
        .split("")
        .map((c) => c + " 💗")
        .join(""),
  },
  {
    n: "Love Style 6",
    cat: "love",
    fn: (t) => "💖 " + t.split(" ").join(" 💖 ") + " 💖",
  },
  { n: "Love Style 7", cat: "love", fn: (t) => "🌹 " + t + " 🌹" },

  // ── Wave ──
  { n: "Wave Style", cat: "wave", fn: (t) => ov(t, "\u0330") },
  { n: "Wave Above", cat: "wave", fn: (t) => ov(t, "\u0303") },
  { n: "Ripple", cat: "wave", fn: (t) => ov(t, "\u0330\u0303") },
  { n: "Squiggles Under", cat: "wave", fn: (t) => ov(t, "\u0330") },
  { n: "Upper Squiggles", cat: "wave", fn: (t) => ov(t, "\u0303") },
  { n: "Lower Squiggles", cat: "wave", fn: (t) => ov(t, "\u0330") },
  { n: "Squiggles", cat: "wave", fn: (t) => ov(t, "\u0330\u0306") },

  // ── Overlay / Underline ──
  { n: "Strikethrough", cat: "overlay", fn: (t) => ov(t, "\u0336") },
  { n: "Underline", cat: "overlay", fn: (t) => ov(t, "\u0332") },
  { n: "Double Underline", cat: "overlay", fn: (t) => ov(t, "\u0333") },
  { n: "Overline", cat: "overlay", fn: (t) => ov(t, "\u0305") },
  { n: "Tilde Strike", cat: "overlay", fn: (t) => ov(t, "\u0334") },
  { n: "Slash Through", cat: "overlay", fn: (t) => ov(t, "\u0338") },
  { n: "Dots Above", cat: "overlay", fn: (t) => ov(t, "\u0307") },
  { n: "Ring Above", cat: "overlay", fn: (t) => ov(t, "\u030A") },
  { n: "Caron Above", cat: "overlay", fn: (t) => ov(t, "\u030C") },
  { n: "Line Below", cat: "overlay", fn: (t) => ov(t, "\u0331") },
  { n: "X Above", cat: "overlay", fn: (t) => ov(t, "\u033D") },
  { n: "X Above Below", cat: "overlay", fn: (t) => ov(t, "\u033D\u0353") },
  { n: "Bridge Above", cat: "overlay", fn: (t) => ov(t, "\u0346") },
  { n: "Bridge Below", cat: "overlay", fn: (t) => ov(t, "\u032A") },
  { n: "Bridge Above Below", cat: "overlay", fn: (t) => ov(t, "\u0346\u032A") },
  { n: "Dot Above", cat: "overlay", fn: (t) => ov(t, "\u0307") },
  { n: "Dot Below", cat: "overlay", fn: (t) => ov(t, "\u0323") },
  { n: "Asterisk Below", cat: "overlay", fn: (t) => ov(t, "\u0359") },
  { n: "Plus Below", cat: "overlay", fn: (t) => ov(t, "\u031F") },
  { n: "Upward Arrow Below", cat: "overlay", fn: (t) => ov(t, "\u031D") },
  { n: "Eye", cat: "overlay", fn: (t) => ov(t, "\u0367") },
  { n: "Happy", cat: "overlay", fn: (t) => ov(t, "\u036D") },
  { n: "Sad", cat: "overlay", fn: (t) => ov(t, "\u0322") },
  { n: "Bud", cat: "overlay", fn: (t) => ov(t, "\u0301\u0300") },
  { n: "Double Bud", cat: "overlay", fn: (t) => ov(t, "\u0308\u030B") },
  { n: "Bars", cat: "overlay", fn: (t) => ov(t, "\u0305\u0332") },
  { n: "Over", cat: "overlay", fn: (t) => ov(t, "\u0305\u0305") },
  { n: "Under", cat: "overlay", fn: (t) => ov(t, "\u0332\u0332") },
  { n: "Below", cat: "overlay", fn: (t) => ov(t, "\u0320") },
  { n: "Checked", cat: "overlay", fn: (t) => ov(t, "\u030D") },
  { n: "Lines", cat: "overlay", fn: (t) => ov(t, "\u0305\u0332\u0336") },
  { n: "Pin", cat: "overlay", fn: (t) => ov(t, "\u036B") },
  { n: "Double Pin", cat: "overlay", fn: (t) => ov(t, "\u036B\u0302") },
  { n: "Ring", cat: "overlay", fn: (t) => ov(t, "\u030A\u0325") },
  { n: "High Above", cat: "overlay", fn: (t) => ov(t, "\u0308\u030A") },
  { n: "Double", cat: "overlay", fn: (t) => ov(t, "\u0300\u0301\u0302\u0308") },
  { n: "Double Ink", cat: "overlay", fn: (t) => ov(t, "\u0336\u0332") },
  {
    n: "Infinite",
    cat: "overlay",
    fn: (t) => ov(t, "\u0305\u0332\u0300\u0301"),
  },
  {
    n: "Invisible Ink",
    cat: "overlay",
    fn: (t) => ov(t, "\u0300\u0301\u0302\u0303\u0304\u0305\u0306\u0307"),
  },
  { n: "Cloudy", cat: "overlay", fn: (t) => ov(t, "\u0364") },
  { n: "Sohot", cat: "overlay", fn: (t) => ov(t, "\u0300\u0301") },
  { n: "Birdy", cat: "overlay", fn: (t) => ov(t, "\u0302\u0308") },
  { n: "Flaky", cat: "overlay", fn: (t) => ov(t, "\u0302\u0307") },
  { n: "Stinky", cat: "overlay", fn: (t) => ov(t, "\u0303\u0308\u030A") },
  { n: "Messy", cat: "overlay", fn: (t) => ov(t, "\u0307\u0308\u030A\u0302") },
  {
    n: "Noisy",
    cat: "overlay",
    fn: (t) => ov(t, "\u0300\u0301\u0302\u0303\u0308"),
  },
  { n: "Wierd", cat: "overlay", fn: (t) => ov(t, "\u0300\u0308\u030A") },
  { n: "Fire", cat: "overlay", fn: (t) => ov(t, "\u0353\u0339\u0330") },
  { n: "Lightning", cat: "overlay", fn: (t) => ov(t, "\u0301\u0302\u0308") },
  {
    n: "Blurry",
    cat: "overlay",
    fn: (t) => ov(t, "\u0302\u0300\u0301\u0308\u0307"),
  },
  { n: "Stop", cat: "overlay", fn: (t) => ov(t, "\u0336\u0305") },
  { n: "Zigzag", cat: "overlay", fn: (t) => ov(t, "\u0348") },
  {
    n: "Stringy",
    cat: "overlay",
    fn: (t) => ov(t, "\u0305\u0300\u0301\u0302\u0303"),
  },
  { n: "Smooth", cat: "overlay", fn: (t) => ov(t, "\u0304") },
  { n: "Spacing", cat: "overlay", fn: (t) => t.split("").join("\u200A") },

  // ── Glitch ──
  { n: "Glitch Light", cat: "glitch", fn: (t) => ov(t, "\u0307\u0308") },
  { n: "Glitch Medium", cat: "glitch", fn: (t) => ov(t, "\u0307\u0308\u030A") },
  {
    n: "Zalgo",
    cat: "glitch",
    fn: (t) =>
      t
        .split("")
        .map((c) => {
          if (c === " ") return c;
          const d = [
            "\u0300",
            "\u0301",
            "\u0302",
            "\u0308",
            "\u030a",
            "\u0360",
            "\u0361",
          ];
          return (
            c +
            d[Math.floor(Math.random() * d.length)] +
            d[Math.floor(Math.random() * d.length)]
          );
        })
        .join(""),
  },
  {
    n: "Heavy Zalgo",
    cat: "glitch",
    fn: (t) =>
      t
        .split("")
        .map((c) => {
          if (c === " ") return c;
          const d = [
            "\u0300",
            "\u0301",
            "\u0302",
            "\u0303",
            "\u0304",
            "\u0305",
            "\u0308",
            "\u030a",
            "\u030B",
            "\u030C",
            "\u0360",
            "\u0361",
            "\u0344",
          ];
          return (
            c +
            d[Math.floor(Math.random() * d.length)] +
            d[Math.floor(Math.random() * d.length)] +
            d[Math.floor(Math.random() * d.length)] +
            d[Math.floor(Math.random() * d.length)]
          );
        })
        .join(""),
  },
  {
    n: "Creepy",
    cat: "glitch",
    fn: (t) =>
      t
        .split("")
        .map((c) => c + "\u0351\u0357\u034A\u0344")
        .join(""),
  },
  {
    n: "Zalgo Max",
    cat: "glitch",
    fn: (t) =>
      t
        .split("")
        .map((c) => {
          if (c === " ") return c;
          let s = c;
          for (let i = 0; i < 6; i++)
            s += String.fromCharCode(0x0300 + Math.floor(Math.random() * 0x60));
          return s;
        })
        .join(""),
  },
];

const CATS = [
  "all",
  "script",
  "bold",
  "italic",
  "gothic",
  "bubble",
  "caps",
  "special",
  "decorative",
  "arrows",
  "love",
  "wave",
  "overlay",
  "glitch",
];
const CAT_LABELS = {
  all: "All Styles",
  script: "Script",
  bold: "Bold",
  italic: "Italic",
  gothic: "Gothic",
  bubble: "Bubble",
  caps: "Caps",
  special: "Special",
  decorative: "Decorative",
  arrows: "Arrows",
  love: "Love",
  wave: "Wave",
  overlay: "Overlay",
  glitch: "Glitch",
};
const BADGE_COLORS = {
  script: "bg-violet-100 text-violet-800",
  bold: "bg-blue-100 text-blue-800",
  italic: "bg-emerald-100 text-emerald-800",
  gothic: "bg-purple-100 text-purple-800",
  bubble: "bg-amber-100 text-amber-800",
  caps: "bg-green-100 text-green-800",
  special: "bg-gray-100 text-gray-700",
  decorative: "bg-pink-100 text-pink-800",
  arrows: "bg-cyan-100 text-cyan-800",
  love: "bg-rose-100 text-rose-800",
  wave: "bg-teal-100 text-teal-800",
  overlay: "bg-orange-100 text-orange-800",
  glitch: "bg-red-100 text-red-800",
};

export default function FancyTextTool() {
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("all");
  const [copied, setCopied] = useState(null);
  const [favs, setFavs] = useState(new Set());
  const [copyAllDone, setCopyAllDone] = useState(false);
  const [previewIdx, setPreviewIdx] = useState(0);
  const inputRef = useRef(null);

  // ── Rotate preview every 2s ──────────────────────────────────────────────────
  useEffect(() => {
    const t = setInterval(() => setPreviewIdx((i) => i + 1), 2000);
    return () => clearInterval(t);
  }, []);

  const doCopy = useCallback((name, text) => {
    navigator.clipboard.writeText(text).catch(() => {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    });
    setCopied(name);
    setTimeout(() => setCopied(null), 1500);
  }, []);

  const toggleFav = useCallback((name) => {
    setFavs((prev) => {
      const n = new Set(prev);
      n.has(name) ? n.delete(name) : n.add(name);
      return n;
    });
  }, []);

  const transformInput = (type) => {
    if (type === "upper") setInput((v) => v.toUpperCase());
    else if (type === "lower") setInput((v) => v.toLowerCase());
    else if (type === "title")
      setInput((v) => v.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()));
  };

  const filtered = useMemo(() => {
    let list = STYLES;
    if (activeCat === "favorites") list = list.filter((s) => favs.has(s.n));
    else if (activeCat !== "all")
      list = list.filter((s) => s.cat === activeCat);
    if (search)
      list = list.filter((s) =>
        s.n.toLowerCase().includes(search.toLowerCase()),
      );
    return list;
  }, [activeCat, search, favs]);

  const results = useMemo(() => {
    if (!input) return [];
    return filtered.map((s) => ({ ...s, result: s.fn(input) }));
  }, [input, filtered]);

  const previewStyle =
    filtered.length > 0 ? filtered[previewIdx % filtered.length] : null;
  const previewText = previewStyle && input ? previewStyle.fn(input) : null;

  const copyAll = () => {
    const text = results.map((r) => `${r.n}: ${r.result}`).join("\n");
    navigator.clipboard.writeText(text);
    setCopyAllDone(true);
    setTimeout(() => setCopyAllDone(false), 2000);
  };

  return (
    <div className="font-sans">
      {/* ── Input Panel ── */}
      <div className="bg-gray-900 border border-gray-700 rounded p-4 mb-3">
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={2}
          maxLength={300}
          placeholder="Type text — see styles instantly…"
          aria-label="Enter text to convert"
          className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-3 text-white text-base placeholder-gray-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none transition font-mono"
        />

        {/* Char count + transform buttons + clear */}
        <div className="flex justify-between items-center mt-2 mb-3">
          <span className="text-xs text-gray-500">{input.length} / 300</span>
          <div className="flex gap-1.5">
            {[
              ["AA", "upper", "UPPERCASE"],
              ["aa", "lower", "lowercase"],
              ["Aa", "title", "Title Case"],
            ].map(([lbl, type, tip]) => (
              <button
                key={type}
                onClick={() => transformInput(type)}
                title={tip}
                className="text-xs px-2.5 py-1 rounded border border-gray-700 bg-gray-800 text-gray-400 hover:border-blue-500 hover:text-blue-400 transition font-mono"
              >
                {lbl}
              </button>
            ))}
            {input && (
              <button
                onClick={() => setInput("")}
                className="text-xs px-2.5 py-1 rounded border border-gray-700 bg-gray-800 text-gray-400 hover:border-red-500 hover:text-red-400 transition"
              >
                ✕ Clear
              </button>
            )}
          </div>
        </div>
        
        {/* Live Preview */}
        <div className="bg-gray-800 border border-gray-700 rounded px-4 py-3 mb-3 min-h-[56px] flex flex-col items-center justify-center text-center">
          {previewText ? (
            <>
              <div className="text-white text-xl leading-relaxed break-all">
                {previewText}
              </div>
              <div className="text-[10px] text-gray-500 mt-1 uppercase tracking-wider">
                {previewStyle.n}
              </div>
            </>
          ) : (
            <div className="text-gray-600 text-sm">✦ Preview yahan dikhega</div>
          )}
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none">
            🔍
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Style naam search karo…"
            aria-label="Search styles"
            className="w-full bg-gray-800 border border-gray-700 rounded pl-8 pr-4 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* Category tabs */}
        <div
          className="flex gap-2 overflow-x-auto pb-1 flex-wrap"
          style={{ scrollbarWidth: "none" }}
        >
          {[...CATS, ...(favs.size > 0 ? ["favorites"] : [])].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-3 py-1 rounded text-xs font-medium border whitespace-nowrap transition ${
                activeCat === cat
                  ? "bg-blue-600 border-blue-500 text-white"
                  : "bg-gray-800 border-gray-700 text-gray-400 hover:border-blue-500 hover:text-blue-400"
              }`}
            >
              {cat === "favorites" ? "⭐ Saved" : CAT_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* ── Stats + Copy All ── */}
      <div className="flex justify-between items-center mb-2 px-1">
        <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">
          {input
            ? `${results.length} style${results.length !== 1 ? "s" : ""}`
            : `${STYLES.length}+ styles ready`}
        </span>
        {results.length > 0 && (
          <button
            onClick={copyAll}
            className={`text-xs px-3 py-1.5 rounded border transition ${
              copyAllDone
                ? "border-green-500 text-green-400 bg-green-500/10"
                : "border-gray-700 bg-gray-900 text-gray-400 hover:border-blue-500 hover:text-blue-400"
            }`}
          >
            {copyAllDone ? "✓ Copied all!" : "Copy all results"}
          </button>
        )}
      </div>
 
      {/* ── Results ── */}
      {!input ? (
        <div className="text-center py-16 text-gray-600">
          <div className="text-4xl mb-3 leading-none">𝓐𝔄Ⓐ𝗔</div>
          <div className="text-sm font-medium text-gray-500">
            Start typing above
          </div>
          <div className="text-xs mt-1">
            {STYLES.length}+ styles will appear instantly
          </div>
        </div>
      ) : results.length === 0 ? (
        <div className="text-center py-10 text-gray-600 text-sm">
          No styles found — try a different filter
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          {results.map((item) => (
            <div
              key={item.n}
              className="bg-gray-900 border border-gray-800 rounded px-4 py-3 flex items-center gap-3 hover:border-gray-700 transition"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">
                    {item.n}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${BADGE_COLORS[item.cat] || "bg-gray-100 text-gray-700"}`}
                  >
                    {item.cat}
                  </span>
                </div>
                <div className="text-base text-white leading-relaxed break-all">
                  {item.result}
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => toggleFav(item.n)}
                  aria-label={
                    favs.has(item.n) ? "Remove from saved" : "Save style"
                  }
                  className={`text-lg leading-none p-1 rounded transition ${favs.has(item.n) ? "text-amber-400" : "text-gray-600 hover:text-amber-400"}`}
                >
                  {favs.has(item.n) ? "⭐" : "☆"}
                </button>
                <button
                  onClick={() => doCopy(item.n, item.result)}
                  aria-label={`Copy ${item.n}`}
                  className={`text-xs px-4 py-2 rounded border font-medium min-w-[64px] transition ${
                    copied === item.n
                      ? "bg-green-500/10 border-green-500 text-green-400"
                      : "bg-gray-800 border-gray-700 text-gray-300 hover:border-blue-500 hover:text-blue-400"
                  }`}
                >
                  {copied === item.n ? "✓ Done" : "Copy"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
