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
  const map = {
    hint: { color: theme.blue, label: "Hint", icon: "💡" },
    tip: { color: theme.green, label: "Tip", icon: "✅" },
    warn: { color: theme.yellow, label: "Warning", icon: "⚠️" },
  };
  const { color, label, icon } = map[type];
  return (
    <div
      style={{
        background: color + "0d",
        border: `1px solid ${color}33`,
        borderRadius: 8,
        padding: "12px 16px",
        fontSize: 12,
        color: theme.textDim,
        marginBottom: 12,
        lineHeight: 1.7,
      }}
    >
      {icon} <strong style={{ color }}>{label}:</strong> {children}
    </div>
  );
};

const CB = {
  kw: (s) => <span style={{ color: "#93c5fd" }}>{s}</span>,
  dec: (s) => <span style={{ color: "#f59e0b" }}>{s}</span>,
  str: (s) => <span style={{ color: "#86efac" }}>{s}</span>,
  fn: (s) => <span style={{ color: "#10b981" }}>{s}</span>,
  cmt: (s) => <span style={{ color: "#64748b" }}>{s}</span>,
  dim: (s) => <span style={{ color: "#94a3b8" }}>{s}</span>,
  plain: (s) => <span style={{ color: "#e2e8f0" }}>{s}</span>,
};

const codeBlockStyle = {
  background: "#0a0e1a",
  borderRadius: 10,
  padding: 18,
  fontFamily: "monospace",
  fontSize: 12,
  lineHeight: 1.9,
  border: "1px solid #1e3a5f",
  overflowX: "auto",
};

const TABS = [
  "概要",
  "Services",
  "Dependency Injection",
  "その他のパターン",
  "Provider 登録",
];

export default function App() {
  const [active, setActive] = useState("概要");

  return (
    <div
      style={{
        background: theme.bg,
        minHeight: "100vh",
        padding: "32px 24px",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        color: theme.text,
        maxWidth: 860,
        margin: "0 auto",
      }}
    >
      {/* ヘッダー */}
      <div style={{ marginBottom: 28 }}>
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
              flexShrink: 0,
            }}
          />
          <h1 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>
            Providers
          </h1>
          <Tag color={theme.accent}>図解</Tag>
          <Tag color={theme.blue}>NestJS</Tag>
        </div>
        <p
          style={{
            color: theme.textMuted,
            fontSize: 13,
            margin: 0,
            paddingLeft: 20,
          }}
        >
          docs.nestjs.com/providers をビジュアルで理解する
        </p>
      </div>

      {/* タブ */}
      <div
        style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}
      >
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            style={{
              background: active === tab ? theme.accent : theme.card,
              color: active === tab ? "#fff" : theme.textDim,
              border: `1px solid ${active === tab ? theme.accent : theme.border}`,
              borderRadius: 8,
              padding: "7px 14px",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── 概要タブ ── */}
      {active === "概要" && (
        <div>
          <Section title="一言サマリー">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              Provider は NestJS の中核概念で、<Code>@Injectable()</Code>{" "}
              を付けたクラスのこと。 Service・Repository・Factory・Helper
              などが該当し、
              <strong style={{ color: theme.text }}>
                NestのIoCコンテナが依存関係を自動解決して注入
              </strong>
              する。 Controller
              はHTTPリクエストのハンドリングに専念し、複雑なロジックは Provider
              に委ねるのが基本設計。
            </p>
          </Section>

          {/* 概念図 */}
          <Section title="概念図 — Module・Controller・Provider の関係">
            <div
              style={{
                border: `2px solid ${theme.blue}55`,
                borderRadius: 12,
                padding: 20,
                background: theme.blue + "06",
              }}
            >
              <div
                style={{
                  color: theme.blueSoft,
                  fontFamily: "monospace",
                  fontWeight: 700,
                  fontSize: 13,
                  marginBottom: 16,
                }}
              >
                AppModule
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  flexWrap: "wrap",
                  alignItems: "stretch",
                }}
              >
                {/* Controller */}
                <div
                  style={{
                    border: `2px dashed ${theme.green}66`,
                    borderRadius: 10,
                    padding: 16,
                    background: theme.green + "08",
                    flex: "1 1 180px",
                  }}
                >
                  <div
                    style={{
                      color: theme.green,
                      fontWeight: 700,
                      fontSize: 12,
                      fontFamily: "monospace",
                      marginBottom: 8,
                    }}
                  >
                    CatsController
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: theme.textMuted,
                      lineHeight: 1.6,
                      marginBottom: 10,
                    }}
                  >
                    HTTPリクエストを受け取り
                    <br />
                    CatsService に処理を委譲
                  </div>
                  <Tag color={theme.green}>controllers[]</Tag>
                </div>

                {/* 矢印 */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 2,
                    minWidth: 52,
                  }}
                >
                  <div style={{ color: theme.accent, fontSize: 20 }}>→</div>
                  <div
                    style={{
                      color: theme.textMuted,
                      fontSize: 10,
                      fontFamily: "monospace",
                    }}
                  >
                    inject
                  </div>
                </div>

                {/* Service */}
                <div
                  style={{
                    border: `2px dashed ${theme.purple}66`,
                    borderRadius: 10,
                    padding: 16,
                    background: theme.purple + "08",
                    flex: "1 1 180px",
                  }}
                >
                  <div
                    style={{
                      color: theme.purple,
                      fontWeight: 700,
                      fontSize: 12,
                      fontFamily: "monospace",
                      marginBottom: 8,
                    }}
                  >
                    CatsService
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: theme.textMuted,
                      lineHeight: 1.6,
                      marginBottom: 10,
                    }}
                  >
                    ビジネスロジックを担う Provider。
                    <br />
                    IoC コンテナがシングルトン管理
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <Tag color={theme.yellow}>@Injectable()</Tag>
                    <Tag color={theme.purple}>providers[]</Tag>
                  </div>
                </div>
              </div>
              <div
                style={{
                  marginTop: 14,
                  paddingTop: 12,
                  borderTop: `1px solid ${theme.border}44`,
                  fontSize: 11,
                  color: theme.textMuted,
                  fontFamily: "monospace",
                }}
              >
                @Module{"({"} controllers: [CatsController], providers:
                [CatsService] {"})"}
              </div>
            </div>
            <p
              style={{
                fontSize: 12,
                color: theme.textMuted,
                margin: "10px 0 0",
                lineHeight: 1.7,
              }}
            >
              Controller は <Code>controllers</Code> 配列に、Provider は{" "}
              <Code>providers</Code> 配列に登録する。 NestJS
              はコンストラクタの型情報を解析して対応 Provider を自動注入する。
            </p>
          </Section>

          {/* アウトライン */}
          <Section title="ドキュメントアウトライン">
            {[
              {
                no: "01",
                section: "Services",
                color: theme.green,
                tab: "Services",
                desc: "@Injectable() を使った Service クラスの定義と Controller からの利用",
              },
              {
                no: "02",
                section: "Dependency Injection",
                color: theme.blue,
                tab: "Dependency Injection",
                desc: "TypeScript 型情報による依存の自動解決とコンストラクタ注入の仕組み",
              },
              {
                no: "03",
                section: "Scopes",
                color: theme.purple,
                tab: "その他のパターン",
                desc: "Provider のライフタイム（DEFAULT / REQUEST / TRANSIENT）",
              },
              {
                no: "04",
                section: "Custom Providers",
                color: theme.yellow,
                tab: "その他のパターン",
                desc: "値・クラス・ファクトリなど多様な Provider 定義方法",
              },
              {
                no: "05",
                section: "Optional Providers",
                color: theme.accentSoft,
                tab: "Dependency Injection",
                desc: "@Optional() で依存を省略可能にする",
              },
              {
                no: "06",
                section: "Property-based Injection",
                color: theme.textDim,
                tab: "Dependency Injection",
                desc: "@Inject() をプロパティに付与する注入パターン",
              },
              {
                no: "07",
                section: "Provider Registration",
                color: theme.green,
                tab: "Provider 登録",
                desc: "Module の providers 配列への登録手順とディレクトリ構成",
              },
              {
                no: "08",
                section: "Manual Instantiation",
                color: theme.blue,
                tab: "Provider 登録",
                desc: "DIシステム外での手動取得（ModuleRef / Standalone）",
              },
            ].map((item) => (
              <div
                key={item.no}
                style={{
                  display: "grid",
                  gridTemplateColumns: "28px 210px 1fr",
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
                  {item.no}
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
          </Section>

          {/* 最小構成コード例 — import 省略なし */}
          <Section title="最小構成の例">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                margin: "0 0 12px",
              }}
            >
              @Injectable() を付けた Service を定義し、Controller
              に注入して、Module に登録する最小パターン（import
              文含む完全なコード）
            </p>
            <div style={codeBlockStyle}>
              {CB.cmt("// cats/interfaces/cat.interface.ts")}
              <br />
              {CB.kw("export interface ")}
              {CB.plain("Cat {")}
              <br />
              &nbsp;&nbsp;{CB.plain("name: ")}
              {CB.kw("string")}
              {CB.plain(";")}
              <br />
              &nbsp;&nbsp;{CB.plain("age: ")}
              {CB.kw("number")}
              {CB.plain(";")}
              <br />
              &nbsp;&nbsp;{CB.plain("breed: ")}
              {CB.kw("string")}
              {CB.plain(";")}
              <br />
              {CB.plain("}")}
              <br />
              <br />
              {CB.cmt("// cats/cats.service.ts")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ Injectable }")}
              {CB.kw(" from ")}
              {CB.str("'@nestjs/common'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ Cat }")}
              {CB.kw(" from ")}
              {CB.str("'./interfaces/cat.interface'")}
              {CB.plain(";")}
              <br />
              <br />
              {CB.dec("@Injectable()")}
              <br />
              {CB.kw("export class ")}
              {CB.plain("CatsService {")}
              <br />
              &nbsp;&nbsp;{CB.kw("private readonly ")}
              {CB.plain("cats: Cat[] = [];")}
              <br />
              <br />
              &nbsp;&nbsp;{CB.fn("create")}
              {CB.plain("(cat: Cat) { this.cats.push(cat); }")}
              <br />
              &nbsp;&nbsp;{CB.fn("findAll")}
              {CB.plain("(): Cat[] { ")}
              {CB.kw("return ")}
              {CB.plain("this.cats; }")}
              <br />
              {CB.plain("}")}
              <br />
              <br />
              {CB.cmt("// cats/cats.controller.ts")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ Controller, Get, Post, Body }")}
              {CB.kw(" from ")}
              {CB.str("'@nestjs/common'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ CatsService }")}
              {CB.kw(" from ")}
              {CB.str("'./cats.service'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ Cat }")}
              {CB.kw(" from ")}
              {CB.str("'./interfaces/cat.interface'")}
              {CB.plain(";")}
              <br />
              <br />
              {CB.dec("@Controller")}
              {CB.plain("(")}
              {CB.str("'cats'")}
              {CB.plain(")")}
              <br />
              {CB.kw("export class ")}
              {CB.plain("CatsController {")}
              <br />
              &nbsp;&nbsp;{CB.kw("constructor")}
              {CB.plain("(")}
              {CB.kw("private ")}
              {CB.plain("catsService: CatsService) {}")}
              <br />
              <br />
              &nbsp;&nbsp;{CB.dec("@Post()")}
              <br />
              &nbsp;&nbsp;{CB.kw("async ")}
              {CB.fn("create")}
              {CB.plain("(")}
              {CB.dec("@Body()")}
              {CB.plain(" createCatDto: CreateCatDto) {")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.plain("this.catsService.")}
              {CB.fn("create")}
              {CB.plain("(createCatDto);")}
              <br />
              &nbsp;&nbsp;{CB.plain("}")}
              <br />
              <br />
              &nbsp;&nbsp;{CB.dec("@Get()")}
              <br />
              &nbsp;&nbsp;{CB.kw("async ")}
              {CB.fn("findAll")}
              {CB.plain("(): Promise<Cat[]> {")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.kw("return ")}
              {CB.plain("this.catsService.")}
              {CB.fn("findAll")}
              {CB.plain("();")}
              <br />
              &nbsp;&nbsp;{CB.plain("}")}
              <br />
              {CB.plain("}")}
              <br />
              <br />
              {CB.cmt("// app.module.ts")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ Module }")}
              {CB.kw(" from ")}
              {CB.str("'@nestjs/common'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ CatsController }")}
              {CB.kw(" from ")}
              {CB.str("'./cats/cats.controller'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ CatsService }")}
              {CB.kw(" from ")}
              {CB.str("'./cats/cats.service'")}
              {CB.plain(";")}
              <br />
              <br />
              {CB.dec("@Module")}
              {CB.plain("({")}
              <br />
              &nbsp;&nbsp;{CB.plain("controllers: [CatsController],")}
              <br />
              &nbsp;&nbsp;{CB.plain("providers: [CatsService],")}
              <br />
              {CB.plain("})")}
              <br />
              {CB.kw("export class ")}
              {CB.plain("AppModule {}")}
            </div>
          </Section>

          <Hint type="hint">
            初めて読む場合：01（Services）→ 02（DI）→
            07（登録）の順が理解しやすい
          </Hint>
          <Hint type="tip">
            特定のパターンを調べたい場合：「その他のパターン」タブで
            Scopes・Optional・Custom Provider を確認できる
          </Hint>

          <Section title="前提知識 & 関連ページ">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              先に読むべきページ：<Code>Controllers</Code>
              （HTTPハンドリングの基礎）、<Code>Modules</Code>
              （providers配列の意味）。 このページの後は{" "}
              <Code>Custom Providers</Code>（値・ファクトリ定義）や{" "}
              <Code>Injection Scopes</Code>
              （リクエストスコープ）に進むと理解が深まる。
            </p>
          </Section>
        </div>
      )}

      {/* ── Services タブ ── */}
      {active === "Services" && (
        <div>
          <Section title="Service とは">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              Service は Provider
              の最も代表的な形態で、データの保存・取得・ビジネスロジックを担う。
              <Code>@Injectable()</Code>{" "}
              がクラスにメタデータを付与し、NestのIoCコンテナが管理対象として認識する。
            </p>
          </Section>

          <Section title="CatsService の定義">
            <div style={codeBlockStyle}>
              {CB.kw("import ")}
              {CB.plain("{ Injectable }")}
              {CB.kw(" from ")}
              {CB.str("'@nestjs/common'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ Cat }")}
              {CB.kw(" from ")}
              {CB.str("'./interfaces/cat.interface'")}
              {CB.plain(";")}
              <br />
              <br />
              {CB.dec("@Injectable()")}
              <br />
              {CB.kw("export class ")}
              {CB.plain("CatsService {")}
              <br />
              &nbsp;&nbsp;{CB.kw("private readonly ")}
              {CB.plain("cats: Cat[] = [];")}
              <br />
              <br />
              &nbsp;&nbsp;{CB.fn("create")}
              {CB.plain("(cat: Cat) {")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.plain("this.cats.push(cat);")}
              <br />
              &nbsp;&nbsp;{CB.plain("}")}
              <br />
              <br />
              &nbsp;&nbsp;{CB.fn("findAll")}
              {CB.plain("(): Cat[] {")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.kw("return ")}
              {CB.plain("this.cats;")}
              <br />
              &nbsp;&nbsp;{CB.plain("}")}
              <br />
              {CB.plain("}")}
            </div>
            <Hint type="hint">
              CLIで生成する場合は <Code>nest g service cats</Code>{" "}
              を実行。ファイル生成と Module 登録が自動で行われる。
            </Hint>
          </Section>

          <Section title="Controller から Service を利用する">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 12,
                marginTop: 0,
              }}
            >
              コンストラクタ引数に型を書くだけで NestJS が自動注入する。
              <Code>private</Code> キーワードで宣言と初期化が1行に集約される。
            </p>
            <div style={codeBlockStyle}>
              {CB.dec("@Controller")}
              {CB.plain("(")}
              {CB.str("'cats'")}
              {CB.plain(")")}
              <br />
              {CB.kw("export class ")}
              {CB.plain("CatsController {")}
              <br />
              &nbsp;&nbsp;{CB.kw("constructor")}
              {CB.plain("(")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.kw("private ")}
              {CB.plain("catsService: CatsService,")}
              <br />
              &nbsp;&nbsp;{CB.plain(") {}")}
              <br />
              <br />
              &nbsp;&nbsp;{CB.dec("@Get()")}
              <br />
              &nbsp;&nbsp;{CB.kw("async ")}
              {CB.fn("findAll")}
              {CB.plain("() {")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.kw("return ")}
              {CB.plain("this.catsService.")}
              {CB.fn("findAll")}
              {CB.plain("();")}
              <br />
              &nbsp;&nbsp;{CB.plain("}")}
              <br />
              {CB.plain("}")}
            </div>
          </Section>
        </div>
      )}

      {/* ── Dependency Injection タブ ── */}
      {active === "Dependency Injection" && (
        <div>
          <Section title="DI の仕組み">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              NestJS は TypeScript
              のリフレクションメタデータを利用して依存を解決する。
              コンストラクタ引数の型を見て IoCコンテナが対応 Provider
              のインスタンスを作成・注入する。
              シングルトンとして登録済みの場合は既存インスタンスを再利用する。
            </p>
          </Section>

          <Section title="コンストラクタ注入（推奨）">
            <div style={codeBlockStyle}>
              {CB.cmt("// この1行だけで DI が完結する")}
              <br />
              {CB.kw("constructor")}
              {CB.plain("(")}
              {CB.kw("private ")}
              {CB.plain("catsService: CatsService) {}")}
            </div>
            <Hint type="hint">
              型情報から自動解決されるため明示的なトークン指定は不要。依存が可視化されテストでのモック差し替えも容易。
            </Hint>
          </Section>

          <Section title="Property-based Injection">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 12,
                marginTop: 0,
              }}
            >
              継承クラスで <Code>super()</Code>{" "}
              に全依存を渡す設計が煩雑になる場合にのみ使う。通常のクラスではコンストラクタ注入が推奨される。
            </p>
            <div style={codeBlockStyle}>
              {CB.kw("import ")}
              {CB.plain("{ Injectable, Inject }")}
              {CB.kw(" from ")}
              {CB.str("'@nestjs/common'")}
              {CB.plain(";")}
              <br />
              <br />
              {CB.dec("@Injectable()")}
              <br />
              {CB.kw("export class ")}
              {CB.plain("HttpService<T> {")}
              <br />
              &nbsp;&nbsp;{CB.dec("@Inject")}
              {CB.plain("(")}
              {CB.str("'HTTP_OPTIONS'")}
              {CB.plain(")")}
              <br />
              &nbsp;&nbsp;{CB.kw("private readonly ")}
              {CB.plain("httpClient: T;")}
              <br />
              {CB.plain("}")}
            </div>
            <Hint type="warn">
              継承クラス以外での Property-based injection
              は避けること。依存がコンストラクタで宣言されず可読性が下がる。
            </Hint>
          </Section>

          <Section title="Optional Providers">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 12,
                marginTop: 0,
              }}
            >
              <Code>@Optional()</Code> を付けると Provider
              が未登録でもエラーにならない。設定オブジェクトなど「あれば使う」依存に適している。
            </p>
            <div style={codeBlockStyle}>
              {CB.kw("import ")}
              {CB.plain("{ Injectable, Optional, Inject }")}
              {CB.kw(" from ")}
              {CB.str("'@nestjs/common'")}
              {CB.plain(";")}
              <br />
              <br />
              {CB.dec("@Injectable()")}
              <br />
              {CB.kw("export class ")}
              {CB.plain("HttpService<T> {")}
              <br />
              &nbsp;&nbsp;{CB.kw("constructor")}
              {CB.plain("(")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.dec("@Optional() @Inject")}
              {CB.plain("(")}
              {CB.str("'HTTP_OPTIONS'")}
              {CB.plain(")")}
              {CB.kw(" private ")}
              {CB.plain("httpClient: T,")}
              <br />
              &nbsp;&nbsp;{CB.plain(") {}")}
              <br />
              {CB.plain("}")}
            </div>
          </Section>
        </div>
      )}

      {/* ── その他のパターン タブ ── */}
      {active === "その他のパターン" && (
        <div>
          <Section title="Scopes — Provider のライフタイム">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 16,
                marginTop: 0,
              }}
            >
              Provider
              はデフォルトでアプリケーションのライフサイクルに紐づくシングルトン。リクエストごとにインスタンスを変えたい場合は
              Scope を変更する。
            </p>
            {[
              {
                scope: "DEFAULT",
                color: theme.green,
                desc: "アプリ起動時に1度だけインスタンス化。終了まで同じインスタンスを使い回す。最も一般的で効率的。",
              },
              {
                scope: "REQUEST",
                color: theme.blue,
                desc: "リクエストごとに新しいインスタンスが生成される。リクエスト固有の状態を持ちたい場合に使う。",
              },
              {
                scope: "TRANSIENT",
                color: theme.yellow,
                desc: "注入のたびに新しいインスタンスが作られる。インスタンスの共有が不要な場合に使う。",
              },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "120px 1fr",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: `1px solid ${theme.border}33`,
                  alignItems: "start",
                }}
              >
                <Tag color={item.color}>{item.scope}</Tag>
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
            <Hint type="hint">
              詳細は <Code>Injection Scopes</Code>
              （docs.nestjs.com/fundamentals/injection-scopes）を参照。
            </Hint>
          </Section>

          <Section title="Custom Providers">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              通常のクラス定義以外に、
              <strong style={{ color: theme.text }}>
                値・クラス・同期／非同期ファクトリ
              </strong>
              など複数の方法で Provider を定義できる。 IoC
              コンテナの機能は基本の DI
              を大幅に超えており、複雑な依存グラフにも対応する。 詳細は{" "}
              <Code>Custom Providers</Code>
              （docs.nestjs.com/fundamentals/custom-providers）を参照。
            </p>
          </Section>
        </div>
      )}

      {/* ── Provider 登録 タブ ── */}
      {active === "Provider 登録" && (
        <div>
          <Section title="Module の providers 配列に登録する">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 12,
                marginTop: 0,
              }}
            >
              定義した Provider は Module の <Code>providers</Code>{" "}
              配列に追加して初めて
              IoCコンテナに認識される。これが済むまで注入は機能しない。
            </p>
            <div style={codeBlockStyle}>
              {CB.kw("import ")}
              {CB.plain("{ Module }")}
              {CB.kw(" from ")}
              {CB.str("'@nestjs/common'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ CatsController }")}
              {CB.kw(" from ")}
              {CB.str("'./cats/cats.controller'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ CatsService }")}
              {CB.kw(" from ")}
              {CB.str("'./cats/cats.service'")}
              {CB.plain(";")}
              <br />
              <br />
              {CB.dec("@Module")}
              {CB.plain("({")}
              <br />
              &nbsp;&nbsp;{CB.plain("controllers: [CatsController],")}
              <br />
              &nbsp;&nbsp;{CB.plain("providers: [CatsService],")}&nbsp;&nbsp;
              {CB.cmt("// ← ここに追加")}
              <br />
              {CB.plain("})")}
              <br />
              {CB.kw("export class ")}
              {CB.plain("AppModule {}")}
            </div>
          </Section>

          <Section title="ディレクトリ構成の目安">
            <div style={{ ...codeBlockStyle, lineHeight: 2.0 }}>
              {CB.dim("src/")}
              <br />
              &nbsp;&nbsp;{CB.dim("cats/")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.dim("dto/")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              {CB.plain("create-cat.dto.ts")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.dim("interfaces/")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{CB.plain("cat.interface.ts")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.fn("cats.controller.ts")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.dec("cats.service.ts")}&nbsp;&nbsp;
              {CB.cmt("// Provider")}
              <br />
              &nbsp;&nbsp;{CB.plain("app.module.ts")}
              <br />
              &nbsp;&nbsp;{CB.plain("main.ts")}
            </div>
          </Section>

          <Section title="Manual Instantiation">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 12,
                marginTop: 0,
              }}
            >
              DI
              システムを介さず手動でインスタンスを取得・生成したい場合は2つの手段がある。
            </p>
            {[
              {
                label: "Module Reference",
                color: theme.blue,
                desc: "既存インスタンスの取得や動的なインスタンス化に使う。docs.nestjs.com/fundamentals/module-ref を参照。",
              },
              {
                label: "Standalone App",
                color: theme.purple,
                desc: "bootstrap() 関数内など、DIシステム外で Provider を取得したい場合に使う。",
              },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "160px 1fr",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: `1px solid ${theme.border}33`,
                  alignItems: "start",
                }}
              >
                <Tag color={item.color}>{item.label}</Tag>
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
          </Section>
        </div>
      )}
    </div>
  );
}
