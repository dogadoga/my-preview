import { useState } from "react";

const theme = {
  bg: "#0a0e1a",
  surface: "#111827",
  card: "#1a2235",
  border: "#1e3a5f",
  accent: "#e8432d",
  accentSoft: "#ff6b4a",
  blue: "#3b82f6",
  blueSoft: "#60a5fa",
  green: "#10b981",
  yellow: "#f59e0b",
  purple: "#8b5cf6",
  text: "#e2e8f0",
  textMuted: "#64748b",
  textDim: "#94a3b8",
};

const Tag = ({ color, children }) => (
  <span
    style={{
      background: color + "22",
      color,
      border: `1px solid ${color}44`,
      borderRadius: 4,
      padding: "2px 8px",
      fontSize: 12,
      fontFamily: "monospace",
      fontWeight: 600,
      display: "inline-block",
    }}
  >
    {children}
  </span>
);

const Code = ({ children }) => (
  <code
    style={{
      background: "#0a0e1a",
      color: "#93c5fd",
      borderRadius: 4,
      padding: "2px 6px",
      fontSize: 12,
      fontFamily: "monospace",
      border: "1px solid #1e3a5f",
    }}
  >
    {children}
  </code>
);

const Section = ({ title, children }) => (
  <div
    style={{
      background: theme.card,
      border: `1px solid ${theme.border}`,
      borderRadius: 12,
      padding: "20px 24px",
      marginBottom: 20,
    }}
  >
    <div
      style={{
        fontSize: 11,
        fontFamily: "monospace",
        color: theme.accent,
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        marginBottom: 16,
        fontWeight: 700,
      }}
    >
      {title}
    </div>
    {children}
  </div>
);

const Hint = ({ type = "hint", children }) => {
  const styles = {
    hint: {
      bg: theme.yellow + "0d",
      border: theme.yellow + "33",
      icon: "💡",
      color: theme.yellow,
      label: "Hint",
    },
    warn: {
      bg: "#ef444408",
      border: "#ef444433",
      icon: "⚠️",
      color: "#ef4444",
      label: "Warning",
    },
  };
  const s = styles[type];
  return (
    <div
      style={{
        background: s.bg,
        border: `1px solid ${s.border}`,
        borderRadius: 8,
        padding: "12px 16px",
        fontSize: 12,
        color: theme.textDim,
        marginTop: 12,
      }}
    >
      {s.icon} <strong style={{ color: s.color }}>{s.label}:</strong> {children}
    </div>
  );
};

const CodeBlock = ({ lines }) => (
  <div
    style={{
      background: "#0a0e1a",
      borderRadius: 10,
      padding: 16,
      fontFamily: "monospace",
      fontSize: 12,
      lineHeight: 1.9,
      border: "1px solid #1e3a5f",
      marginTop: 12,
    }}
  >
    {lines.map((line, i) => (
      <div key={i} dangerouslySetInnerHTML={{ __html: line }} />
    ))}
  </div>
);

const Tab0 = () => (
  <>
    <Section title="Module とは">
      <p
        style={{
          color: theme.textDim,
          fontSize: 13,
          lineHeight: 1.8,
          marginBottom: 16,
        }}
      >
        <Code>@Module()</Code>{" "}
        デコレータを付けたクラスで、アプリの構造を整理する単位。
        すべてのNestアプリには最低1つ{" "}
        <strong style={{ color: theme.text }}>
          ルートモジュール（AppModule）
        </strong>{" "}
        が必要で、 そこを起点にNestが{" "}
        <strong style={{ color: theme.text }}>アプリケーショングラフ</strong>{" "}
        を構築する。
      </p>
      <svg
        viewBox="0 0 520 200"
        width="100%"
        xmlns="http://www.w3.org/2000/svg"
        style={{ marginBottom: 16 }}
      >
        <rect
          x="10"
          y="20"
          width="500"
          height="165"
          rx="10"
          fill="#1a2235"
          stroke="#1e3a5f"
          strokeWidth="1.5"
        />
        <text
          x="260"
          y="44"
          fill="#e8432d"
          textAnchor="middle"
          fontSize="11"
          fontFamily="monospace"
          fontWeight="bold"
        >
          AppModule
        </text>
        <rect
          x="30"
          y="55"
          width="200"
          height="115"
          rx="8"
          fill="#0f1a2e"
          stroke="#3b82f6"
          strokeWidth="1.5"
          strokeDasharray="4,3"
        />
        <text
          x="130"
          y="74"
          fill="#60a5fa"
          textAnchor="middle"
          fontSize="10"
          fontFamily="monospace"
        >
          CatsModule
        </text>
        <rect
          x="50"
          y="82"
          width="75"
          height="28"
          rx="5"
          fill="#1a2235"
          stroke="#3b82f6"
          strokeWidth="1"
        />
        <text
          x="87"
          y="100"
          fill="#e2e8f0"
          textAnchor="middle"
          fontSize="10"
          fontFamily="monospace"
        >
          Controller
        </text>
        <rect
          x="140"
          y="82"
          width="75"
          height="28"
          rx="5"
          fill="#1a2235"
          stroke="#10b981"
          strokeWidth="1"
        />
        <text
          x="177"
          y="100"
          fill="#e2e8f0"
          textAnchor="middle"
          fontSize="10"
          fontFamily="monospace"
        >
          Service
        </text>
        <text
          x="130"
          y="145"
          fill="#64748b"
          textAnchor="middle"
          fontSize="9"
          fontFamily="monospace"
        >
          providers / controllers
        </text>
        <rect
          x="250"
          y="55"
          width="200"
          height="115"
          rx="8"
          fill="#0f1a2e"
          stroke="#8b5cf6"
          strokeWidth="1.5"
          strokeDasharray="4,3"
        />
        <text
          x="350"
          y="74"
          fill="#a78bfa"
          textAnchor="middle"
          fontSize="10"
          fontFamily="monospace"
        >
          DogsModule
        </text>
        <rect
          x="270"
          y="82"
          width="75"
          height="28"
          rx="5"
          fill="#1a2235"
          stroke="#8b5cf6"
          strokeWidth="1"
        />
        <text
          x="307"
          y="100"
          fill="#e2e8f0"
          textAnchor="middle"
          fontSize="10"
          fontFamily="monospace"
        >
          Controller
        </text>
        <rect
          x="360"
          y="82"
          width="75"
          height="28"
          rx="5"
          fill="#1a2235"
          stroke="#10b981"
          strokeWidth="1"
        />
        <text
          x="397"
          y="100"
          fill="#e2e8f0"
          textAnchor="middle"
          fontSize="10"
          fontFamily="monospace"
        >
          Service
        </text>
        <text
          x="350"
          y="145"
          fill="#64748b"
          textAnchor="middle"
          fontSize="9"
          fontFamily="monospace"
        >
          providers / controllers
        </text>
        <line
          x1="130"
          y1="170"
          x2="130"
          y2="185"
          stroke="#1e3a5f"
          strokeWidth="1.5"
        />
        <line
          x1="350"
          y1="170"
          x2="350"
          y2="185"
          stroke="#1e3a5f"
          strokeWidth="1.5"
        />
        <text
          x="260"
          y="196"
          fill="#64748b"
          textAnchor="middle"
          fontSize="9"
          fontFamily="monospace"
        >
          imports: [CatsModule, DogsModule]
        </text>
      </svg>
      <p style={{ color: theme.textDim, fontSize: 12, lineHeight: 1.7 }}>
        プロバイダーはデフォルトでモジュール内に閉じている。他のモジュールから使うには{" "}
        <Code>exports</Code> への追加が必要。
      </p>
    </Section>
    <Section title="@Module() のプロパティ">
      {[
        {
          prop: "providers",
          color: theme.green,
          desc: "このモジュール内でDIコンテナに登録するサービス等",
        },
        {
          prop: "controllers",
          color: theme.blue,
          desc: "このモジュールに属するコントローラー",
        },
        {
          prop: "imports",
          color: theme.yellow,
          desc: "他モジュールをインポート（そのexportsが使えるようになる）",
        },
        {
          prop: "exports",
          color: theme.purple,
          desc: "他モジュールに公開するプロバイダー（公開APIとなる）",
        },
      ].map((item, i) => (
        <div
          key={i}
          style={{
            display: "grid",
            gridTemplateColumns: "130px 1fr",
            gap: 12,
            padding: "10px 0",
            borderBottom: `1px solid ${theme.border}33`,
            alignItems: "start",
          }}
        >
          <Tag color={item.color}>{item.prop}</Tag>
          <span style={{ fontSize: 12, color: theme.textDim, lineHeight: 1.6 }}>
            {item.desc}
          </span>
        </div>
      ))}
    </Section>
    <Section title="基本的な Module ファイル">
      <p
        style={{
          color: theme.textDim,
          fontSize: 13,
          lineHeight: 1.8,
          marginBottom: 12,
        }}
      >
        最小構成のモジュール。Controller と Service を登録し、Service を外部に公開する典型的なパターン。
      </p>
      <CodeBlock
        lines={[
          `<span style="color:#64748b">// cats.module.ts</span>`,
          `<span style="color:#93c5fd">import</span> <span style="color:#94a3b8">{ Module }</span> <span style="color:#93c5fd">from</span> <span style="color:#86efac">'@nestjs/common'</span><span style="color:#94a3b8">;</span>`,
          `<span style="color:#93c5fd">import</span> <span style="color:#94a3b8">{ CatsController }</span> <span style="color:#93c5fd">from</span> <span style="color:#86efac">'./cats.controller'</span><span style="color:#94a3b8">;</span>`,
          `<span style="color:#93c5fd">import</span> <span style="color:#94a3b8">{ CatsService }</span> <span style="color:#93c5fd">from</span> <span style="color:#86efac">'./cats.service'</span><span style="color:#94a3b8">;</span>`,
          ``,
          `<span style="color:#f59e0b">@Module</span><span style="color:#94a3b8">({</span>`,
          `  <span style="color:#e2e8f0">controllers</span><span style="color:#94a3b8">: [</span><span style="color:#fde68a">CatsController</span><span style="color:#94a3b8">],</span>`,
          `  <span style="color:#e2e8f0">providers</span><span style="color:#94a3b8">:    [</span><span style="color:#fde68a">CatsService</span><span style="color:#94a3b8">],</span>`,
          `  <span style="color:#e2e8f0">exports</span><span style="color:#94a3b8">:      [</span><span style="color:#fde68a">CatsService</span><span style="color:#94a3b8">],</span>  <span style="color:#64748b">// 他モジュールへ公開</span>`,
          `<span style="color:#94a3b8">})</span>`,
          `<span style="color:#93c5fd">export class</span> <span style="color:#fde68a">CatsModule</span> <span style="color:#94a3b8">{}</span>`,
        ]}
      />
      <div style={{ marginTop: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div
          style={{
            background: theme.green + "18",
            border: `1px solid ${theme.green}33`,
            borderRadius: 8,
            padding: "10px 14px",
            flex: 1,
            minWidth: 140,
          }}
        >
          <div style={{ color: theme.green, fontWeight: 700, fontSize: 12, marginBottom: 4 }}>CLI生成</div>
          <Code>nest g module cats</Code>
        </div>
        <div
          style={{
            background: theme.purple + "18",
            border: `1px solid ${theme.purple}33`,
            borderRadius: 8,
            padding: "10px 14px",
            flex: 1,
            minWidth: 160,
          }}
        >
          <div style={{ color: theme.purple, fontWeight: 700, fontSize: 12, marginBottom: 4 }}>CRUD一括生成</div>
          <Code>nest g resource cats</Code>
        </div>
      </div>
      <Hint>
        <Code>exports</Code> を省略するとプロバイダーはモジュール内に閉じる。外部に公開する必要がなければ省略してOK。
      </Hint>
    </Section>
  </>
);

const Tab1 = () => (
  <>
    <Section title="Feature Module（機能モジュール）">
      <p
        style={{
          color: theme.textDim,
          fontSize: 13,
          lineHeight: 1.8,
          marginBottom: 12,
        }}
      >
        関連する Controller・Service を1つのモジュールにまとめる考え方。
        アプリやチームが大きくなるほど重要になり、SOLIDの原則に沿った設計になる。
      </p>
      <CodeBlock
        lines={[
          `<span style="color:#64748b">// cats/cats.module.ts</span>`,
          `<span style="color:#f59e0b">@Module</span><span style="color:#94a3b8">({</span>`,
          `  <span style="color:#e2e8f0">controllers</span><span style="color:#94a3b8">: [</span><span style="color:#fde68a">CatsController</span><span style="color:#94a3b8">],</span>`,
          `  <span style="color:#e2e8f0">providers</span><span style="color:#94a3b8">: [</span><span style="color:#fde68a">CatsService</span><span style="color:#94a3b8">],</span>`,
          `<span style="color:#94a3b8">})</span>`,
          `<span style="color:#93c5fd">export class</span> <span style="color:#fde68a">CatsModule</span> <span style="color:#94a3b8">{}</span>`,
        ]}
      />
      <CodeBlock
        lines={[
          `<span style="color:#64748b">// app.module.ts — ルートへ登録</span>`,
          `<span style="color:#f59e0b">@Module</span><span style="color:#94a3b8">({</span>`,
          `  <span style="color:#e2e8f0">imports</span><span style="color:#94a3b8">: [</span><span style="color:#fde68a">CatsModule</span><span style="color:#94a3b8">],</span>`,
          `<span style="color:#94a3b8">})</span>`,
          `<span style="color:#93c5fd">export class</span> <span style="color:#fde68a">AppModule</span> <span style="color:#94a3b8">{}</span>`,
        ]}
      />
      <Hint>
        CLIで生成:{" "}
        <code
          style={{
            background: "#0a0e1a",
            color: "#93c5fd",
            padding: "1px 5px",
            borderRadius: 3,
            fontFamily: "monospace",
          }}
        >
          nest g module cats
        </code>
      </Hint>
    </Section>
    <Section title="Shared Module（共有モジュール）">
      <p
        style={{
          color: theme.textDim,
          fontSize: 13,
          lineHeight: 1.8,
          marginBottom: 12,
        }}
      >
        モジュールはデフォルトで{" "}
        <strong style={{ color: theme.text }}>シングルトン</strong>。
        <Code>exports</Code>{" "}
        に追加するだけで、インポートした全モジュールが同一インスタンスを共有できる。
      </p>
      <svg
        viewBox="0 0 480 160"
        width="100%"
        xmlns="http://www.w3.org/2000/svg"
        style={{ marginBottom: 12 }}
      >
        <rect
          x="170"
          y="10"
          width="140"
          height="50"
          rx="8"
          fill="#0f1a2e"
          stroke="#10b981"
          strokeWidth="1.5"
        />
        <text
          x="240"
          y="30"
          fill="#10b981"
          textAnchor="middle"
          fontSize="10"
          fontFamily="monospace"
          fontWeight="bold"
        >
          CatsModule
        </text>
        <text
          x="240"
          y="48"
          fill="#64748b"
          textAnchor="middle"
          fontSize="9"
          fontFamily="monospace"
        >
          exports: [CatsService]
        </text>
        <rect
          x="30"
          y="100"
          width="120"
          height="45"
          rx="8"
          fill="#1a2235"
          stroke="#3b82f6"
          strokeWidth="1.5"
          strokeDasharray="4,3"
        />
        <text
          x="90"
          y="126"
          fill="#60a5fa"
          textAnchor="middle"
          fontSize="10"
          fontFamily="monospace"
        >
          ModuleA
        </text>
        <rect
          x="180"
          y="100"
          width="120"
          height="45"
          rx="8"
          fill="#1a2235"
          stroke="#8b5cf6"
          strokeWidth="1.5"
          strokeDasharray="4,3"
        />
        <text
          x="240"
          y="126"
          fill="#a78bfa"
          textAnchor="middle"
          fontSize="10"
          fontFamily="monospace"
        >
          ModuleB
        </text>
        <rect
          x="330"
          y="100"
          width="120"
          height="45"
          rx="8"
          fill="#1a2235"
          stroke="#f59e0b"
          strokeWidth="1.5"
          strokeDasharray="4,3"
        />
        <text
          x="390"
          y="126"
          fill="#fbbf24"
          textAnchor="middle"
          fontSize="10"
          fontFamily="monospace"
        >
          ModuleC
        </text>
        <line
          x1="240"
          y1="60"
          x2="90"
          y2="100"
          stroke="#10b981"
          strokeWidth="1.5"
          strokeDasharray="3,2"
        />
        <line
          x1="240"
          y1="60"
          x2="240"
          y2="100"
          stroke="#10b981"
          strokeWidth="1.5"
          strokeDasharray="3,2"
        />
        <line
          x1="240"
          y1="60"
          x2="390"
          y2="100"
          stroke="#10b981"
          strokeWidth="1.5"
          strokeDasharray="3,2"
        />
        <text
          x="90"
          y="153"
          fill="#64748b"
          textAnchor="middle"
          fontSize="8"
          fontFamily="monospace"
        >
          同一インスタンス
        </text>
        <text
          x="240"
          y="153"
          fill="#64748b"
          textAnchor="middle"
          fontSize="8"
          fontFamily="monospace"
        >
          同一インスタンス
        </text>
        <text
          x="390"
          y="153"
          fill="#64748b"
          textAnchor="middle"
          fontSize="8"
          fontFamily="monospace"
        >
          同一インスタンス
        </text>
      </svg>
      <CodeBlock
        lines={[
          `<span style="color:#f59e0b">@Module</span><span style="color:#94a3b8">({</span>`,
          `  <span style="color:#e2e8f0">providers</span><span style="color:#94a3b8">: [</span><span style="color:#fde68a">CatsService</span><span style="color:#94a3b8">],</span>`,
          `  <span style="color:#e2e8f0">exports</span><span style="color:#94a3b8">: [</span><span style="color:#fde68a">CatsService</span><span style="color:#94a3b8">],  </span><span style="color:#64748b">// ← これを追加するだけ</span>`,
          `<span style="color:#94a3b8">})</span>`,
          `<span style="color:#93c5fd">export class</span> <span style="color:#fde68a">CatsModule</span> <span style="color:#94a3b8">{}</span>`,
        ]}
      />
    </Section>
  </>
);

const Tab2 = () => (
  <>
    <Section title="Module の再エクスポート">
      <p
        style={{
          color: theme.textDim,
          fontSize: 13,
          lineHeight: 1.8,
          marginBottom: 12,
        }}
      >
        インポートしたモジュールをそのまま他へ公開できる。
        <Code>CoreModule</Code> をインポートするだけで <Code>CommonModule</Code>{" "}
        のプロバイダーも使えるようになる。
      </p>
      <CodeBlock
        lines={[
          `<span style="color:#f59e0b">@Module</span><span style="color:#94a3b8">({</span>`,
          `  <span style="color:#e2e8f0">imports</span><span style="color:#94a3b8">: [</span><span style="color:#fde68a">CommonModule</span><span style="color:#94a3b8">],</span>`,
          `  <span style="color:#e2e8f0">exports</span><span style="color:#94a3b8">: [</span><span style="color:#fde68a">CommonModule</span><span style="color:#94a3b8">],</span>`,
          `<span style="color:#94a3b8">})</span>`,
          `<span style="color:#93c5fd">export class</span> <span style="color:#fde68a">CoreModule</span> <span style="color:#94a3b8">{}</span>`,
        ]}
      />
    </Section>
    <Section title="Module クラス内での DI">
      <p
        style={{
          color: theme.textDim,
          fontSize: 13,
          lineHeight: 1.8,
          marginBottom: 12,
        }}
      >
        モジュールクラス自身もコンストラクタでプロバイダーを受け取れる（設定用途など）。
        ただし{" "}
        <strong style={{ color: theme.text }}>
          モジュールクラス自体をプロバイダーとして注入することはできない
        </strong>
        （循環依存になるため）。
      </p>
      <CodeBlock
        lines={[
          `<span style="color:#f59e0b">@Module</span><span style="color:#94a3b8">({</span>`,
          `  <span style="color:#e2e8f0">controllers</span><span style="color:#94a3b8">: [</span><span style="color:#fde68a">CatsController</span><span style="color:#94a3b8">],</span>`,
          `  <span style="color:#e2e8f0">providers</span><span style="color:#94a3b8">: [</span><span style="color:#fde68a">CatsService</span><span style="color:#94a3b8">],</span>`,
          `<span style="color:#94a3b8">})</span>`,
          `<span style="color:#93c5fd">export class</span> <span style="color:#fde68a">CatsModule</span> <span style="color:#94a3b8">{</span>`,
          `  <span style="color:#93c5fd">constructor</span><span style="color:#94a3b8">(</span><span style="color:#93c5fd">private</span> catsService<span style="color:#94a3b8">:</span> <span style="color:#fde68a">CatsService</span><span style="color:#94a3b8">) {}</span>`,
          `<span style="color:#94a3b8">}</span>`,
        ]}
      />
    </Section>
  </>
);

const Tab3 = () => (
  <>
    <Section title="Global Module（グローバルモジュール）">
      <p
        style={{
          color: theme.textDim,
          fontSize: 13,
          lineHeight: 1.8,
          marginBottom: 12,
        }}
      >
        DBコネクションや共通ユーティリティなど、どこからでも使いたいプロバイダーには
        <Code>@Global()</Code>{" "}
        を付けてグローバル化できる。一度だけルートかコアモジュールで登録すればよい。
      </p>
      <CodeBlock
        lines={[
          `<span style="color:#f59e0b">@Global</span><span style="color:#94a3b8">()</span>`,
          `<span style="color:#f59e0b">@Module</span><span style="color:#94a3b8">({</span>`,
          `  <span style="color:#e2e8f0">providers</span><span style="color:#94a3b8">: [</span><span style="color:#fde68a">CatsService</span><span style="color:#94a3b8">],</span>`,
          `  <span style="color:#e2e8f0">exports</span><span style="color:#94a3b8">: [</span><span style="color:#fde68a">CatsService</span><span style="color:#94a3b8">],</span>`,
          `<span style="color:#94a3b8">})</span>`,
          `<span style="color:#93c5fd">export class</span> <span style="color:#fde68a">CatsModule</span> <span style="color:#94a3b8">{}</span>`,
        ]}
      />
      <div
        style={{
          background: "#ef444408",
          border: "1px solid #ef444433",
          borderRadius: 8,
          padding: "12px 16px",
          fontSize: 12,
          color: theme.textDim,
          marginTop: 12,
        }}
      >
        ⚠️ <strong style={{ color: "#ef4444" }}>Warning:</strong>{" "}
        すべてをグローバルにするのは非推奨。依存関係が不明瞭になり保守性が下がる。本当にアプリ全体で使うものだけに限定すること。
      </div>
    </Section>
    <Section title="Dynamic Module（動的モジュール）">
      <p
        style={{
          color: theme.textDim,
          fontSize: 13,
          lineHeight: 1.8,
          marginBottom: 12,
        }}
      >
        実行時にオプションを渡して構成を変えられるモジュール。TypeORMやConfigModuleのような
        「設定を受け取るライブラリ」でよく使われるパターン。静的メソッド（慣例的に{" "}
        <Code>forRoot()</Code>）でオプションを受け取り{" "}
        <Code>DynamicModule</Code> を返す。
      </p>
      <CodeBlock
        lines={[
          `<span style="color:#f59e0b">@Module</span><span style="color:#94a3b8">({ providers: [</span><span style="color:#fde68a">Connection</span><span style="color:#94a3b8">], exports: [</span><span style="color:#fde68a">Connection</span><span style="color:#94a3b8">] })</span>`,
          `<span style="color:#93c5fd">export class</span> <span style="color:#fde68a">DatabaseModule</span> <span style="color:#94a3b8">{</span>`,
          `  <span style="color:#93c5fd">static</span> <span style="color:#93c5fd">forRoot</span><span style="color:#94a3b8">(entities = [], options?):</span> <span style="color:#fde68a">DynamicModule</span> <span style="color:#94a3b8">{</span>`,
          `    <span style="color:#93c5fd">const</span> providers <span style="color:#94a3b8">=</span> <span style="color:#93c5fd">createDatabaseProviders</span><span style="color:#94a3b8">(options, entities);</span>`,
          `    <span style="color:#93c5fd">return</span> <span style="color:#94a3b8">{ module:</span> <span style="color:#fde68a">DatabaseModule</span><span style="color:#94a3b8">, providers, exports: providers };</span>`,
          `  <span style="color:#94a3b8">}</span>`,
          `<span style="color:#94a3b8">}</span>`,
        ]}
      />
      <div style={{ marginTop: 12 }}>
        <div style={{ fontSize: 12, color: theme.textMuted, marginBottom: 4 }}>
          使う側：
        </div>
        <CodeBlock
          lines={[
            `<span style="color:#f59e0b">@Module</span><span style="color:#94a3b8">({</span>`,
            `  <span style="color:#e2e8f0">imports</span><span style="color:#94a3b8">: [</span><span style="color:#fde68a">DatabaseModule</span><span style="color:#94a3b8">.</span><span style="color:#93c5fd">forRoot</span><span style="color:#94a3b8">([</span><span style="color:#fde68a">User</span><span style="color:#94a3b8">])],</span>`,
            `<span style="color:#94a3b8">})</span>`,
            `<span style="color:#93c5fd">export class</span> <span style="color:#fde68a">AppModule</span> <span style="color:#94a3b8">{}</span>`,
          ]}
        />
      </div>
      <div
        style={{
          background: theme.yellow + "0d",
          border: `1px solid ${theme.yellow}33`,
          borderRadius: 8,
          padding: "12px 16px",
          fontSize: 12,
          color: theme.textDim,
          marginTop: 12,
        }}
      >
        💡 <strong style={{ color: theme.yellow }}>Hint:</strong> forRoot() は
        async（Promise）でも動作する。詳細は Fundamentals &gt; Dynamic modules
        を参照。
      </div>
    </Section>
  </>
);

export default function App() {
  const [tab, setTab] = useState(0);
  const tabs = [
    "概要 & 構造図",
    "Feature & Shared",
    "再エクスポート & DI",
    "Global & Dynamic",
  ];

  return (
    <div
      style={{
        background: theme.bg,
        minHeight: "100vh",
        color: theme.text,
        fontFamily: "'Segoe UI', 'Noto Sans JP', sans-serif",
        padding: "28px 20px",
        maxWidth: 780,
        margin: "0 auto",
      }}
    >
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 6,
          }}
        >
          <div
            style={{
              background: theme.accent,
              width: 8,
              height: 32,
              borderRadius: 4,
            }}
          />
          <h1
            style={{
              margin: 0,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            NestJS Modules
          </h1>
          <Tag color={theme.accent}>図解</Tag>
        </div>
        <p
          style={{ margin: "0 0 0 20px", color: theme.textMuted, fontSize: 13 }}
        >
          docs.nestjs.com/modules をビジュアルで理解する
        </p>
      </div>
      <div
        style={{ display: "flex", gap: 4, marginBottom: 24, flexWrap: "wrap" }}
      >
        {tabs.map((t, i) => (
          <button
            key={i}
            onClick={() => setTab(i)}
            style={{
              background: tab === i ? theme.accent : theme.card,
              color: tab === i ? "#fff" : theme.textDim,
              border: `1px solid ${tab === i ? theme.accent : theme.border}`,
              borderRadius: 8,
              padding: "7px 14px",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {t}
          </button>
        ))}
      </div>
      {tab === 0 && <Tab0 />}
      {tab === 1 && <Tab1 />}
      {tab === 2 && <Tab2 />}
      {tab === 3 && <Tab3 />}
    </div>
  );
}
