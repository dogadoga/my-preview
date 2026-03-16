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
      whiteSpace: "nowrap",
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
  const colors = { hint: theme.blue, tip: theme.green, warning: theme.yellow };
  const icons = { hint: "💡", tip: "✅", warning: "⚠️" };
  const labels = { hint: "Hint", tip: "Tip", warning: "Warning" };
  const c = colors[type];
  return (
    <div
      style={{
        background: c + "0d",
        border: `1px solid ${c}33`,
        borderRadius: 8,
        padding: "12px 16px",
        fontSize: 12,
        color: theme.textDim,
        lineHeight: 1.8,
        marginTop: 12,
      }}
    >
      {icons[type]} <strong style={{ color: c }}>{labels[type]}:</strong>{" "}
      {children}
    </div>
  );
};

const CodeBlock = ({ lines }) => (
  <div
    style={{
      background: "#0a0e1a",
      borderRadius: 10,
      padding: 18,
      fontFamily: "monospace",
      fontSize: 12,
      lineHeight: 1.9,
      border: "1px solid #1e3a5f",
      overflowX: "auto",
    }}
  >
    {lines.map((line, i) => (
      <div key={i} style={{ whiteSpace: "pre" }}>
        {line.replace(/IM_PORT /g, "import ")}
      </div>
    ))}
  </div>
);

const highlight = (text) => {
  text = text.replace(/IM_PORT /g, "import ");
  if (text.startsWith("//"))
    return <span style={{ color: "#64748b" }}>{text}</span>;
  return text
    .split(
      /(@\w+|import|from|export|class|const|static|return|new|true|false|'[^']*'|"[^"]*")/g,
    )
    .map((part, i) => {
      if (part.startsWith("@"))
        return (
          <span key={i} style={{ color: "#f59e0b" }}>
            {part}
          </span>
        );
      if (
        [
          "import",
          "from",
          "export",
          "class",
          "const",
          "static",
          "return",
          "new",
        ].includes(part)
      )
        return (
          <span key={i} style={{ color: "#93c5fd" }}>
            {part}
          </span>
        );
      if (part === "true" || part === "false")
        return (
          <span key={i} style={{ color: "#f59e0b" }}>
            {part}
          </span>
        );
      if (
        (part.startsWith("'") && part.endsWith("'")) ||
        (part.startsWith('"') && part.endsWith('"'))
      )
        return (
          <span key={i} style={{ color: "#86efac" }}>
            {part}
          </span>
        );
      return <span key={i}>{part}</span>;
    });
};

const HLCodeBlock = ({ lines }) => (
  <div>
    <div style={{
      background: "#0a0e1a",
      borderRadius: 10,
      padding: 18,
      fontFamily: "monospace",
      fontSize: 12,
      lineHeight: 1.9,
      border: "1px solid #1e3a5f",
      overflowX: "auto",
    }}
  >
    {lines.map((line, i) => (
      <div key={i} style={{ whiteSpace: "pre", color: theme.text }}>
        {highlight(line)}
      </div>
    ))}
  </div>
  </div>
);

// ---- Tab Contents ----

function OverviewTab() {
  const outline = [
    {
      section: "Modules",
      color: theme.accent,
      desc: "@Module() デコレータの基本・providers / controllers / imports / exports の4プロパティを解説",
    },
    {
      section: "Feature Modules",
      color: theme.blue,
      desc: "関連するController・Serviceをひとつのモジュールにまとめ、責務の境界を明確にする方法",
    },
    {
      section: "Shared Modules",
      color: theme.green,
      desc: "シングルトンである Providerを複数モジュールで共有する仕組みとメリット",
    },
    {
      section: "Module Re-exporting",
      color: theme.purple,
      desc: "import したモジュールをそのまま re-export して、さらに上流に公開する方法",
    },
    {
      section: "Dependency Injection",
      color: theme.yellow,
      desc: "Module クラス自身に Provider を inject できる（ただし循環依存は不可）",
    },
    {
      section: "Global Modules",
      color: theme.accentSoft,
      desc: "@Global() で全モジュールからimport不要にする方法と、乱用を避けるべき理由",
    },
    {
      section: "Dynamic Modules",
      color: theme.blueSoft,
      desc: "forRoot() などの静的メソッドでランタイムに構成可能なモジュールを作成する",
    },
  ];

  const minimalCode = [
    `// cats/cats.module.ts`,
    `IM_PORT { Module } from '@nestjs/common';`,
    `IM_PORT { CatsController } from './cats.controller';`,
    `IM_PORT { CatsService } from './cats.service';`,
    ``,
    `@Module({`,
    `  controllers: [CatsController],  // このモジュールのController`,
    `  providers:   [CatsService],     // このモジュールのProvider`,
    `  exports:     [CatsService],     // 他モジュールへ公開するProvider`,
    `})`,
    `export class CatsModule {}`,
  ];

  return (
    <div>
      <Section title="概要">
        <p
          style={{
            fontSize: 13,
            color: theme.textDim,
            lineHeight: 1.9,
            margin: "0 0 20px",
          }}
        >
          NestJS の <strong style={{ color: theme.text }}>Module</strong>{" "}
          は、アプリケーションを機能単位に分割するための基本構造です。
          <Code>@Module()</Code>{" "}
          デコレータを付けたクラスが1つのモジュールを表し、 Nest
          はモジュールのグラフを構築することで Provider の依存関係を解決します。
        </p>

        {/* 概念図: 入れ子構造 */}
        <div
          style={{
            border: `2px solid ${theme.accent}44`,
            borderRadius: 14,
            padding: 24,
            background: theme.accent + "06",
            marginBottom: 16,
          }}
        >
          <div
            style={{
              color: theme.accent,
              fontFamily: "monospace",
              fontWeight: 700,
              marginBottom: 16,
              fontSize: 13,
            }}
          >
            AppModule{" "}
            <span style={{ color: theme.textMuted, fontSize: 11 }}>
              （ルートモジュール）
            </span>
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {[
              {
                name: "CatsModule",
                color: theme.blue,
                parts: ["CatsController", "CatsService"],
              },
              {
                name: "DogsModule",
                color: theme.green,
                parts: ["DogsController", "DogsService"],
              },
              {
                name: "DatabaseModule",
                color: theme.purple,
                parts: ["Connection"],
              },
            ].map((mod) => (
              <div
                key={mod.name}
                style={{
                  border: `2px dashed ${mod.color}66`,
                  borderRadius: 10,
                  padding: 16,
                  background: mod.color + "08",
                  flex: 1,
                  minWidth: 140,
                }}
              >
                <div
                  style={{
                    color: mod.color,
                    fontWeight: 700,
                    fontSize: 13,
                    fontFamily: "monospace",
                    marginBottom: 10,
                  }}
                >
                  {mod.name}
                </div>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 6 }}
                >
                  {mod.parts.map((p) => (
                    <div
                      key={p}
                      style={{
                        border: `1px solid ${mod.color}44`,
                        borderRadius: 6,
                        padding: "5px 10px",
                        color: mod.color,
                        fontSize: 11,
                        fontFamily: "monospace",
                      }}
                    >
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              color: theme.textMuted,
              fontSize: 11,
              marginTop: 14,
              fontFamily: "monospace",
            }}
          >
            imports: [CatsModule, DogsModule, DatabaseModule.forRoot([User])]
          </div>
        </div>
        <p
          style={{
            fontSize: 12,
            color: theme.textMuted,
            lineHeight: 1.7,
            margin: "0 0 20px",
          }}
        >
          各 Module は Controller・Provider をカプセル化し、<Code>exports</Code>{" "}
          に列挙したものだけを外部へ公開します。 Module
          はデフォルトでシングルトンなので、同一インスタンスを複数モジュール間で共有できます。
        </p>

        {/* アウトライン */}
        <div style={{ marginBottom: 20 }}>
          {outline.map((item, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "28px 180px 1fr",
                gap: 12,
                padding: "10px 0",
                borderBottom: `1px solid ${theme.border}33`,
                alignItems: "start",
              }}
            >
              <span
                style={{
                  color: theme.accent,
                  fontFamily: "monospace",
                  fontWeight: 700,
                  fontSize: 12,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <Tag color={item.color}>{item.section}</Tag>
              <span
                style={{
                  fontSize: 12,
                  color: theme.textMuted,
                  lineHeight: 1.6,
                }}
              >
                {item.desc}
              </span>
            </div>
          ))}
        </div>

        <Hint type="hint">
          初めて読む場合: 01 → 02 → 03 の順に読むと全体像をつかみやすい
        </Hint>
        <Hint type="tip">
          DBや設定など共通基盤を作りたい場合: 06「Global Modules」または
          07「Dynamic Modules」タブへ
        </Hint>
      </Section>

      <Section title="最小構成の例">
        <p
          style={{
            fontSize: 13,
            color: theme.textDim,
            lineHeight: 1.8,
            marginBottom: 12,
          }}
        >
          CatsController と CatsService を持ち、CatsService
          を外部へ公開する基本的な Feature Module のパターン。
        </p>
        <HLCodeBlock lines={minimalCode} />
      </Section>

      <Section title="前提知識・関連ページ">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            {
              label: "Controllers",
              color: theme.blue,
              desc: "先に読む — Module に登録する Controller の作り方",
            },
            {
              label: "Providers",
              color: theme.green,
              desc: "先に読む — @Injectable() Provider・DI の基礎",
            },
            {
              label: "Dynamic Modules",
              color: theme.purple,
              desc: "次に読む — forRoot() / ConfigurableModuleBuilder の詳細",
            },
            {
              label: "Circular Dependency",
              color: theme.yellow,
              desc: "次に読む — Module 間の循環依存を解決する方法",
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "8px 0",
                borderBottom: `1px solid ${theme.border}33`,
              }}
            >
              <Tag color={item.color}>{item.label}</Tag>
              <span style={{ fontSize: 12, color: theme.textMuted }}>
                {item.desc}
              </span>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function DecoratorTab() {
  const props = [
    {
      key: "providers",
      color: theme.green,
      desc: "Nest の DI コンテナがインスタンス化する Service・Repository などの Provider を列挙する。このモジュール内でのみ利用可能（exports しない限り）。",
    },
    {
      key: "controllers",
      color: theme.blue,
      desc: "このモジュールに属する Controller を列挙する。Nest がリクエストルーティングのために自動でインスタンス化する。",
    },
    {
      key: "imports",
      color: theme.purple,
      desc: "このモジュールが必要とする Provider を export している他のモジュールを列挙する。Dynamic Module の場合は forRoot() などの返り値を渡す。",
    },
    {
      key: "exports",
      color: theme.accent,
      desc: "他のモジュールに公開したい Provider（またはそのトークン）を列挙する。ここに含まれていない Provider は外部から注入できない。",
    },
  ];

  return (
    <div>
      <Section title="@Module() デコレータのプロパティ">
        <p
          style={{
            fontSize: 13,
            color: theme.textDim,
            lineHeight: 1.9,
            marginBottom: 20,
          }}
        >
          <Code>@Module()</Code>{" "}
          は単一のオブジェクトを受け取り、そのモジュールの構成を宣言します。
          4つのプロパティを持ち、すべて省略可能です。
        </p>
        {props.map((p, i) => (
          <div
            key={i}
            style={{
              background: theme.surface,
              border: `1px solid ${p.color}33`,
              borderRadius: 10,
              padding: "16px 18px",
              marginBottom: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 8,
              }}
            >
              <Tag color={p.color}>{p.key}</Tag>
            </div>
            <p
              style={{
                fontSize: 12,
                color: theme.textDim,
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              {p.desc}
            </p>
          </div>
        ))}
        <Hint type="tip">
          Module はデフォルトで Provider をカプセル化します。exports に含めない
          Provider は外部から参照できません。 これがモジュールの「公開
          API」の境界を形成します。
        </Hint>
      </Section>

      <Section title="@Global() デコレータ">
        <p
          style={{
            fontSize: 13,
            color: theme.textDim,
            lineHeight: 1.9,
            marginBottom: 16,
          }}
        >
          <Code>@Global()</Code>{" "}
          を付けると、そのモジュールのエクスポートが全モジュールから import
          なしで利用できるようになります。
          ルートまたはコアモジュールで一度だけ登録するのが原則です。
        </p>
        <HLCodeBlock
          lines={[
            `// cats/cats.module.ts`,
            `IM_PORT { Module, Global } from '@nestjs/common';`,
            `IM_PORT { CatsController } from './cats.controller';`,
            `IM_PORT { CatsService } from './cats.service';`,
            ``,
            `@Global()`,
            `@Module({`,
            `  controllers: [CatsController],`,
            `  providers:   [CatsService],`,
            `  exports:     [CatsService],  // これで全モジュールからimport不要で使える`,
            `})`,
            `export class CatsModule {}`,
          ]}
        />
        <Hint type="warning">
          グローバル化はボイラープレートを減らしますが、モジュール間の依存関係が不透明になるため乱用は非推奨。
          基本は imports 配列を明示的に使う方が保守性が高い。
        </Hint>
      </Section>
    </div>
  );
}

function CodeExamplesTab() {
  const [activeEx, setActiveEx] = useState(0);

  const examples = [
    {
      title: "Feature Module",
      color: theme.blue,
      desc: "Controller と Service を1つの Feature Module にまとめ、AppModule に登録する典型パターン",
      lines: [
        `// cats/cats.module.ts`,
        `IM_PORT { Module } from '@nestjs/common';`,
        `IM_PORT { CatsController } from './cats.controller';`,
        `IM_PORT { CatsService } from './cats.service';`,
        ``,
        `@Module({`,
        `  controllers: [CatsController],`,
        `  providers:   [CatsService],`,
        `})`,
        `export class CatsModule {}`,
        ``,
        `// app.module.ts`,
        `IM_PORT { Module } from '@nestjs/common';`,
        `IM_PORT { CatsModule } from './cats/cats.module';`,
        ``,
        `@Module({`,
        `  imports: [CatsModule],`,
        `})`,
        `export class AppModule {}`,
      ],
    },
    {
      title: "Shared Module",
      color: theme.green,
      desc: "CatsService を exports に追加して他モジュールと共有する。同一インスタンスが再利用される",
      lines: [
        `// cats/cats.module.ts`,
        `IM_PORT { Module } from '@nestjs/common';`,
        `IM_PORT { CatsController } from './cats.controller';`,
        `IM_PORT { CatsService } from './cats.service';`,
        ``,
        `@Module({`,
        `  controllers: [CatsController],`,
        `  providers:   [CatsService],`,
        `  exports:     [CatsService],  // ← これで他モジュールが利用可能に`,
        `})`,
        `export class CatsModule {}`,
      ],
    },
    {
      title: "Module Re-exporting",
      color: theme.purple,
      desc: "import したモジュールをそのまま exports にも含めることで、さらに上流のモジュールへ公開する",
      lines: [
        `@Module({`,
        `  imports: [CommonModule],`,
        `  exports: [CommonModule],  // ← import と exports 両方に記載`,
        `})`,
        `export class CoreModule {}`,
      ],
    },
    {
      title: "Dependency Injection in Module",
      color: theme.yellow,
      desc: "Module クラス自身のコンストラクタで Provider を inject できる（設定目的など）",
      lines: [
        `IM_PORT { Module } from '@nestjs/common';`,
        `IM_PORT { CatsController } from './cats.controller';`,
        `IM_PORT { CatsService } from './cats.service';`,
        ``,
        `@Module({`,
        `  controllers: [CatsController],`,
        `  providers:   [CatsService],`,
        `})`,
        `export class CatsModule {`,
        `  constructor(private catsService: CatsService) {}`,
        `  // ※ Module クラス自体を Provider として inject することは不可`,
        `}`,
      ],
    },
    {
      title: "Dynamic Module",
      color: theme.accent,
      desc: "forRoot() 静的メソッドでランタイムに構成可能な DatabaseModule の例",
      lines: [
        `IM_PORT { Module, DynamicModule } from '@nestjs/common';`,
        `IM_PORT { createDatabaseProviders } from './database.providers';`,
        `IM_PORT { Connection } from './connection.provider';`,
        ``,
        `@Module({`,
        `  providers: [Connection],`,
        `  exports:   [Connection],`,
        `})`,
        `export class DatabaseModule {`,
        `  static forRoot(entities = [], options?): DynamicModule {`,
        `    const providers = createDatabaseProviders(options, entities);`,
        `    return {`,
        `      module:    DatabaseModule,`,
        `      providers: providers,`,
        `      exports:   providers,`,
        `    };`,
        `  }`,
        `}`,
        ``,
        `// 利用側 app.module.ts`,
        `IM_PORT { Module } from '@nestjs/common';`,
        `IM_PORT { DatabaseModule } from './database/database.module';`,
        `IM_PORT { User } from './users/entities/user.entity';`,
        ``,
        `@Module({`,
        `  imports: [DatabaseModule.forRoot([User])],`,
        `})`,
        `export class AppModule {}`,
      ],
    },
  ];

  return (
    <div>
      <div
        style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}
      >
        {examples.map((ex, i) => (
          <button
            key={i}
            onClick={() => setActiveEx(i)}
            style={{
              background: activeEx === i ? ex.color : theme.card,
              color: activeEx === i ? "#fff" : theme.textDim,
              border: `1px solid ${activeEx === i ? ex.color : theme.border}`,
              borderRadius: 8,
              padding: "7px 14px",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {ex.title}
          </button>
        ))}
      </div>

      <Section title={examples[activeEx].title}>
        <p
          style={{
            fontSize: 13,
            color: theme.textDim,
            lineHeight: 1.8,
            marginBottom: 14,
          }}
        >
          {examples[activeEx].desc}
        </p>
        <HLCodeBlock lines={examples[activeEx].lines} />
      </Section>
    </div>
  );
}

function TipsTab() {
  const tips = [
    {
      title: "Shared Module はシングルトン",
      color: theme.green,
      body: "Nest の Module はデフォルトでシングルトンです。複数のモジュールが同じ CatsModule を import しても、CatsService のインスタンスは1つだけ作られ共有されます。直接 providers に登録すると各モジュールごとに別インスタンスになるため、共有したい場合は必ず exports を使ってください。",
    },
    {
      title: "Global Module は慎重に",
      color: theme.yellow,
      body: "@Global() を使うと imports の記述が省けて便利ですが、依存関係がコード上から見えなくなり保守性が下がります。DB 接続や設定など本当に全モジュールで使うものに限定し、基本は imports 配列を明示する設計を推奨します。",
    },
    {
      title: "Module クラスへの DI に循環依存注意",
      color: theme.accent,
      body: "Module クラスのコンストラクタで Provider を inject できますが、Module クラス自体を別の Module の Provider として inject することはできません。また循環依存が生まれる場合は forwardRef() を使う必要があります（詳細は Circular Dependency のページ参照）。",
    },
    {
      title: "Dynamic Module の forRoot() / forFeature() パターン",
      color: theme.blue,
      body: "慣例として、グローバル設定は forRoot()、モジュールごとの設定は forFeature() という名前の静的メソッドを使います（例: TypeORM の TypeOrmModule.forRoot() / forFeature()）。forRoot() は Promise を返す非同期バージョンも作れます。",
    },
    {
      title: "CLI でモジュールを自動生成",
      color: theme.purple,
      body: "$ nest g module <name> コマンドで Module ファイルとディレクトリ構造を自動生成でき、AppModule への import も自動追記されます。手作業でのミスを防ぐために積極的に使いましょう。",
    },
    {
      title: "Re-export で抽象レイヤーを作る",
      color: theme.accentSoft,
      body: "CoreModule が CommonModule を import かつ export することで、各 Feature Module は CoreModule だけを import すれば CommonModule の Provider も使えます。共通基盤をひとつの「窓口」Module に集約するパターンとして有効です。",
    },
  ];

  return (
    <div>
      <Section title="注意点 & Tips">
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {tips.map((tip, i) => (
            <div
              key={i}
              style={{
                background: theme.surface,
                border: `1px solid ${tip.color}33`,
                borderRadius: 10,
                padding: "16px 18px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    background: tip.color + "22",
                    color: tip.color,
                    border: `1px solid ${tip.color}44`,
                    borderRadius: 4,
                    padding: "2px 8px",
                    fontSize: 11,
                    fontFamily: "monospace",
                    fontWeight: 700,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <strong style={{ color: theme.text, fontSize: 13 }}>
                  {tip.title}
                </strong>
              </div>
              <p
                style={{
                  fontSize: 12,
                  color: theme.textDim,
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                {tip.body}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

// ---- Main App ----

export default function App() {
  const tabs = [
    { id: "overview", label: "概要" },
    { id: "decorator", label: "Decorator & API" },
    { id: "code", label: "コード例" },
    { id: "tips", label: "注意点 & Tips" },
  ];
  const [activeTab, setActiveTab] = useState("overview");

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab />;
      case "decorator":
        return <DecoratorTab />;
      case "code":
        return <CodeExamplesTab />;
      case "tips":
        return <TipsTab />;
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        background: theme.bg,
        color: theme.text,
        minHeight: "100vh",
        padding: "32px 24px",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
      }}
    >
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                background: theme.accent,
                width: 8,
                height: 32,
                borderRadius: 4,
                flexShrink: 0,
              }}
            />
            <h1
              style={{
                margin: 0,
                fontSize: 24,
                fontWeight: 800,
                color: theme.text,
              }}
            >
              NestJS Modules
            </h1>
            <Tag color={theme.accent}>図解</Tag>
          </div>
          <p
            style={{
              color: theme.textMuted,
              fontSize: 13,
              marginTop: 8,
              marginLeft: 20,
            }}
          >
            docs.nestjs.com/modules をビジュアルで理解する
          </p>
        </div>

        {/* Tab Nav */}
        <div
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            marginBottom: 24,
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: activeTab === tab.id ? theme.accent : theme.card,
                color: activeTab === tab.id ? "#fff" : theme.textDim,
                border: `1px solid ${activeTab === tab.id ? theme.accent : theme.border}`,
                borderRadius: 8,
                padding: "7px 16px",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {renderContent()}

        {/* Footer */}
        <div
          style={{
            textAlign: "center",
            color: theme.textMuted,
            fontSize: 11,
            marginTop: 32,
          }}
        >
          docs.nestjs.com/modules — NestJS Documentation Visualizer
        </div>
      </div>
    </div>
  );
}
