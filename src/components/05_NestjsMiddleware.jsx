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
  "定義方法",
  "適用・ルート設定",
  "Functional & Multiple",
  "Global Middleware",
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
            Middleware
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
          docs.nestjs.com/middleware をビジュアルで理解する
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
              Middleware はルートハンドラが呼ばれる
              <strong style={{ color: theme.text }}>前に実行される関数</strong>
              。<Code>request</Code>・<Code>response</Code> オブジェクトと{" "}
              <Code>next()</Code> 関数にアクセスでき、
              ロギング・認証前処理・リクエスト変換などに使う。Express の
              Middleware と同等の概念。
            </p>
          </Section>

          {/* 概念図: リクエストパイプラインのフロー */}
          <Section title="概念図 — リクエストパイプライン上の Middleware">
            <div style={{ overflowX: "auto" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0,
                  minWidth: 560,
                  marginBottom: 12,
                }}
              >
                {/* Client */}
                <div
                  style={{
                    background: theme.surface,
                    border: `1px solid ${theme.border}`,
                    borderRadius: 10,
                    padding: "12px 16px",
                    textAlign: "center",
                    minWidth: 80,
                  }}
                >
                  <div style={{ fontSize: 18, marginBottom: 4 }}>🌐</div>
                  <div
                    style={{
                      color: theme.textDim,
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    Client
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    margin: "0 4px",
                  }}
                >
                  <div style={{ color: theme.blue, fontSize: 16 }}>→</div>
                  <div
                    style={{
                      color: theme.textMuted,
                      fontSize: 9,
                      fontFamily: "monospace",
                    }}
                  >
                    Request
                  </div>
                </div>

                {/* Middleware 1 */}
                <div
                  style={{
                    background: theme.purple + "18",
                    border: `2px solid ${theme.purple}55`,
                    borderRadius: 10,
                    padding: "12px 16px",
                    textAlign: "center",
                    minWidth: 110,
                  }}
                >
                  <div
                    style={{
                      color: theme.purple,
                      fontWeight: 700,
                      fontSize: 12,
                      fontFamily: "monospace",
                    }}
                  >
                    Middleware 1
                  </div>
                  <div
                    style={{
                      color: theme.textMuted,
                      fontSize: 10,
                      marginTop: 4,
                    }}
                  >
                    例: LoggerMiddleware
                  </div>
                  <div
                    style={{
                      color: theme.purple,
                      fontSize: 10,
                      marginTop: 6,
                      fontFamily: "monospace",
                    }}
                  >
                    next() →
                  </div>
                </div>

                <div
                  style={{ color: theme.purple, fontSize: 16, margin: "0 4px" }}
                >
                  →
                </div>

                {/* Middleware 2 */}
                <div
                  style={{
                    background: theme.purple + "18",
                    border: `2px solid ${theme.purple}55`,
                    borderRadius: 10,
                    padding: "12px 16px",
                    textAlign: "center",
                    minWidth: 110,
                  }}
                >
                  <div
                    style={{
                      color: theme.purple,
                      fontWeight: 700,
                      fontSize: 12,
                      fontFamily: "monospace",
                    }}
                  >
                    Middleware 2
                  </div>
                  <div
                    style={{
                      color: theme.textMuted,
                      fontSize: 10,
                      marginTop: 4,
                    }}
                  >
                    例: AuthMiddleware
                  </div>
                  <div
                    style={{
                      color: theme.purple,
                      fontSize: 10,
                      marginTop: 6,
                      fontFamily: "monospace",
                    }}
                  >
                    next() →
                  </div>
                </div>

                <div
                  style={{ color: theme.green, fontSize: 16, margin: "0 4px" }}
                >
                  →
                </div>

                {/* Route Handler */}
                <div
                  style={{
                    background: theme.green + "18",
                    border: `2px solid ${theme.green}55`,
                    borderRadius: 10,
                    padding: "12px 16px",
                    textAlign: "center",
                    minWidth: 110,
                  }}
                >
                  <div
                    style={{
                      color: theme.green,
                      fontWeight: 700,
                      fontSize: 12,
                      fontFamily: "monospace",
                    }}
                  >
                    Route Handler
                  </div>
                  <div
                    style={{
                      color: theme.textMuted,
                      fontSize: 10,
                      marginTop: 4,
                    }}
                  >
                    Controller のメソッド
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    margin: "0 4px",
                  }}
                >
                  <div style={{ color: theme.blue, fontSize: 16 }}>→</div>
                  <div
                    style={{
                      color: theme.textMuted,
                      fontSize: 9,
                      fontFamily: "monospace",
                    }}
                  >
                    Response
                  </div>
                </div>

                {/* Client (response) */}
                <div
                  style={{
                    background: theme.surface,
                    border: `1px solid ${theme.border}`,
                    borderRadius: 10,
                    padding: "12px 16px",
                    textAlign: "center",
                    minWidth: 80,
                  }}
                >
                  <div style={{ fontSize: 18, marginBottom: 4 }}>🌐</div>
                  <div
                    style={{
                      color: theme.textDim,
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    Client
                  </div>
                </div>
              </div>
            </div>
            <p
              style={{
                fontSize: 12,
                color: theme.textMuted,
                margin: "4px 0 0",
                lineHeight: 1.7,
              }}
            >
              Middleware は複数チェーンでき、各 Middleware が{" "}
              <Code>next()</Code> を呼ぶことで次に処理が渡る。
              <Code>next()</Code>{" "}
              を呼ばないとリクエストがそこで止まる（応答が返らなくなる）。
            </p>
          </Section>

          {/* アウトライン */}
          <Section title="ドキュメントアウトライン">
            {[
              {
                no: "01",
                section: "Middleware",
                color: theme.purple,
                tab: "定義方法",
                desc: "Middleware の概念と、クラスベースでの定義方法（NestMiddleware インターフェース）",
              },
              {
                no: "02",
                section: "Dependency Injection",
                color: theme.blue,
                tab: "定義方法",
                desc: "Middleware でも DI が使えることと、constructor 経由の注入",
              },
              {
                no: "03",
                section: "Applying middleware",
                color: theme.green,
                tab: "適用・ルート設定",
                desc: "configure() メソッドと MiddlewareConsumer を使った適用方法",
              },
              {
                no: "04",
                section: "Route wildcards",
                color: theme.yellow,
                tab: "適用・ルート設定",
                desc: "ワイルドカード（*splat）を使ったパスパターンへの適用",
              },
              {
                no: "05",
                section: "Middleware consumer",
                color: theme.green,
                tab: "適用・ルート設定",
                desc: "MiddlewareConsumer のメソッドチェーンと forRoutes() の使い方",
              },
              {
                no: "06",
                section: "Excluding routes",
                color: theme.accentSoft,
                tab: "適用・ルート設定",
                desc: "exclude() で特定ルートを Middleware 適用から除外する",
              },
              {
                no: "07",
                section: "Functional middleware",
                color: theme.blue,
                tab: "Functional & Multiple",
                desc: "依存なしの場合はシンプルな関数として定義できる",
              },
              {
                no: "08",
                section: "Multiple middleware",
                color: theme.purple,
                tab: "Functional & Multiple",
                desc: "apply() に複数渡して順番に実行する方法",
              },
              {
                no: "09",
                section: "Global middleware",
                color: theme.yellow,
                tab: "Global Middleware",
                desc: "app.use() で全ルートに一括適用する方法と DI の制約",
              },
            ].map((item) => (
              <div
                key={item.no}
                style={{
                  display: "grid",
                  gridTemplateColumns: "28px 200px 1fr",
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
              LoggerMiddleware を定義し、AppModule の configure() で /cats
              ルートに適用する最小パターン（import 文含む完全なコード）
            </p>
            <div style={codeBlockStyle}>
              {CB.cmt("// common/middleware/logger.middleware.ts")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ Injectable, NestMiddleware }")}
              {CB.kw(" from ")}
              {CB.str("'@nestjs/common'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ Request, Response, NextFunction }")}
              {CB.kw(" from ")}
              {CB.str("'express'")}
              {CB.plain(";")}
              <br />
              <br />
              {CB.dec("@Injectable()")}
              <br />
              {CB.kw("export class ")}
              {CB.plain("LoggerMiddleware ")}
              {CB.kw("implements ")}
              {CB.plain("NestMiddleware {")}
              <br />
              &nbsp;&nbsp;{CB.fn("use")}
              {CB.plain("(req: Request, res: Response, next: NextFunction) {")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.plain("console.")}
              {CB.fn("log")}
              {CB.plain("(")}
              {CB.str("'Request...'")}
              {CB.plain(");")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.fn("next")}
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
              {CB.plain("{ Module, NestModule, MiddlewareConsumer }")}
              {CB.kw(" from ")}
              {CB.str("'@nestjs/common'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ LoggerMiddleware }")}
              {CB.kw(" from ")}
              {CB.str("'./common/middleware/logger.middleware'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ CatsModule }")}
              {CB.kw(" from ")}
              {CB.str("'./cats/cats.module'")}
              {CB.plain(";")}
              <br />
              <br />
              {CB.dec("@Module")}
              {CB.plain("({")}
              <br />
              &nbsp;&nbsp;{CB.plain("imports: [CatsModule],")}
              <br />
              {CB.plain("})")}
              <br />
              {CB.kw("export class ")}
              {CB.plain("AppModule ")}
              {CB.kw("implements ")}
              {CB.plain("NestModule {")}
              <br />
              &nbsp;&nbsp;{CB.fn("configure")}
              {CB.plain("(consumer: MiddlewareConsumer) {")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.plain("consumer")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{CB.plain(".")}
              {CB.fn("apply")}
              {CB.plain("(LoggerMiddleware)")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{CB.plain(".")}
              {CB.fn("forRoutes")}
              {CB.plain("(")}
              {CB.str("'cats'")}
              {CB.plain(");")}
              <br />
              &nbsp;&nbsp;{CB.plain("}")}
              <br />
              {CB.plain("}")}
            </div>
          </Section>

          <Hint type="hint">
            初めて読む場合：01（定義）→ 03（適用）→
            07（Functional）の順が理解しやすい
          </Hint>
          <Hint type="tip">
            依存が不要なシンプルな処理なら「Functional & Multiple」タブの関数型
            Middleware が手軽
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
              先に読むべきページ：<Code>Modules</Code>（configure() を実装する
              NestModule インターフェース）、<Code>Controllers</Code>
              （forRoutes() で指定するコントローラ）。 Middleware は
              Guard・Interceptor・Pipe より前に実行される。処理順の全体像は{" "}
              <Code>Request lifecycle</Code>
              （docs.nestjs.com/faq/request-lifecycle）を参照。
            </p>
          </Section>
        </div>
      )}

      {/* ── 定義方法 タブ ── */}
      {active === "定義方法" && (
        <div>
          <Section title="クラスベースの Middleware">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 12,
                marginTop: 0,
              }}
            >
              <Code>@Injectable()</Code> を付け、<Code>NestMiddleware</Code>{" "}
              インターフェースを実装する。 必須メソッドは{" "}
              <Code>use(req, res, next)</Code> の1つのみ。
            </p>
            <div style={codeBlockStyle}>
              {CB.kw("import ")}
              {CB.plain("{ Injectable, NestMiddleware }")}
              {CB.kw(" from ")}
              {CB.str("'@nestjs/common'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ Request, Response, NextFunction }")}
              {CB.kw(" from ")}
              {CB.str("'express'")}
              {CB.plain(";")}
              <br />
              <br />
              {CB.dec("@Injectable()")}
              <br />
              {CB.kw("export class ")}
              {CB.plain("LoggerMiddleware ")}
              {CB.kw("implements ")}
              {CB.plain("NestMiddleware {")}
              <br />
              &nbsp;&nbsp;{CB.fn("use")}
              {CB.plain("(req: Request, res: Response, next: NextFunction) {")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.plain("console.")}
              {CB.fn("log")}
              {CB.plain("(")}
              {CB.str("'Request...'")}
              {CB.plain(");")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.fn("next")}
              {CB.plain("();")}
              <br />
              &nbsp;&nbsp;{CB.plain("}")}
              <br />
              {CB.plain("}")}
            </div>
            <Hint type="warn">
              Express と Fastify では Middleware
              のメソッドシグネチャが異なる。アダプタを切り替える場合は要注意。
            </Hint>
          </Section>

          <Section title="Dependency Injection">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              Middleware はクラスベースであれば Provider・Controller と同様に DI
              が使える。 同一 Module
              内で利用可能な依存をコンストラクタ経由で注入できる。
            </p>
            <div style={{ ...codeBlockStyle, marginTop: 12 }}>
              {CB.dec("@Injectable()")}
              <br />
              {CB.kw("export class ")}
              {CB.plain("LoggerMiddleware ")}
              {CB.kw("implements ")}
              {CB.plain("NestMiddleware {")}
              <br />
              &nbsp;&nbsp;{CB.kw("constructor")}
              {CB.plain("(")}
              {CB.kw("private readonly ")}
              {CB.plain("logService: LogService) {}")}
              <br />
              <br />
              &nbsp;&nbsp;{CB.fn("use")}
              {CB.plain("(req: Request, res: Response, next: NextFunction) {")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.plain("this.logService.")}
              {CB.fn("log")}
              {CB.plain("(req.path);")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.fn("next")}
              {CB.plain("();")}
              <br />
              &nbsp;&nbsp;{CB.plain("}")}
              <br />
              {CB.plain("}")}
            </div>
          </Section>
        </div>
      )}

      {/* ── 適用・ルート設定 タブ ── */}
      {active === "適用・ルート設定" && (
        <div>
          <Section title="configure() で適用する">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 12,
                marginTop: 0,
              }}
            >
              Middleware は <Code>@Module()</Code>{" "}
              デコレータには書けない。代わりにモジュールクラスに{" "}
              <Code>NestModule</Code> を実装し、
              <Code>configure()</Code> メソッドで{" "}
              <Code>MiddlewareConsumer</Code> を使って設定する。
            </p>
            <div style={codeBlockStyle}>
              {CB.kw("import ")}
              {CB.plain(
                "{ Module, NestModule, RequestMethod, MiddlewareConsumer }",
              )}
              {CB.kw(" from ")}
              {CB.str("'@nestjs/common'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ LoggerMiddleware }")}
              {CB.kw(" from ")}
              {CB.str("'./common/middleware/logger.middleware'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ CatsModule }")}
              {CB.kw(" from ")}
              {CB.str("'./cats/cats.module'")}
              {CB.plain(";")}
              <br />
              <br />
              {CB.dec("@Module")}
              {CB.plain("({ imports: [CatsModule] })")}
              <br />
              {CB.kw("export class ")}
              {CB.plain("AppModule ")}
              {CB.kw("implements ")}
              {CB.plain("NestModule {")}
              <br />
              &nbsp;&nbsp;{CB.fn("configure")}
              {CB.plain("(consumer: MiddlewareConsumer) {")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.plain("consumer")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{CB.plain(".")}
              {CB.fn("apply")}
              {CB.plain("(LoggerMiddleware)")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{CB.plain(".")}
              {CB.fn("forRoutes")}
              {CB.plain("({ path: ")}
              {CB.str("'cats'")}
              {CB.plain(", method: RequestMethod.GET });")}
              <br />
              &nbsp;&nbsp;{CB.plain("}")}
              <br />
              {CB.plain("}")}
            </div>
            <Hint type="hint">
              <Code>configure()</Code> は async/await
              に対応している。非同期処理（DB接続確認など）も書ける。
            </Hint>
          </Section>

          <Section title="forRoutes() の引数バリエーション">
            {[
              {
                label: "文字列パス",
                color: theme.green,
                code: ".forRoutes('cats')",
              },
              {
                label: "パス + メソッド",
                color: theme.blue,
                code: ".forRoutes({ path: 'cats', method: RequestMethod.GET })",
              },
              {
                label: "Controllerクラス",
                color: theme.purple,
                code: ".forRoutes(CatsController)",
              },
              {
                label: "複数Controller",
                color: theme.yellow,
                code: ".forRoutes(CatsController, DogsController)",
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
                <Tag color={item.color}>{item.label}</Tag>
                <Code>{item.code}</Code>
              </div>
            ))}
          </Section>

          <Section title="Route wildcards">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 12,
                marginTop: 0,
              }}
            >
              パスに名前付きワイルドカード <Code>*splat</Code>{" "}
              を使うと、任意の文字列にマッチするパターンを指定できる。
            </p>
            <div style={codeBlockStyle}>
              {CB.fn("forRoutes")}
              {CB.plain("({ path: ")}
              {CB.str("'abcd/*splat'")}
              {CB.plain(", method: RequestMethod.ALL });")}
              <br />
              {CB.cmt("// abcd/1, abcd/abc, abcd/foo/bar などにマッチ")}
              <br />
              <br />
              {CB.cmt(
                "// ワイルドカードをオプションにする場合はブレースで囲む",
              )}
              <br />
              {CB.fn("forRoutes")}
              {CB.plain("({ path: ")}
              {CB.str("'abcd/{*splat}'")}
              {CB.plain(", method: RequestMethod.ALL });")}
              <br />
              {CB.cmt("// abcd/ 単体にもマッチ")}
            </div>
          </Section>

          <Section title="Excluding routes — 特定ルートを除外する">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 12,
                marginTop: 0,
              }}
            >
              <Code>exclude()</Code> を使うと、特定のルートを Middleware
              の適用から除外できる。
            </p>
            <div style={codeBlockStyle}>
              {CB.plain("consumer")}
              <br />
              &nbsp;&nbsp;{CB.plain(".")}
              {CB.fn("apply")}
              {CB.plain("(LoggerMiddleware)")}
              <br />
              &nbsp;&nbsp;{CB.plain(".")}
              {CB.fn("exclude")}
              {CB.plain("(")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.plain("{ path: ")}
              {CB.str("'cats'")}
              {CB.plain(", method: RequestMethod.GET },")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.plain("{ path: ")}
              {CB.str("'cats'")}
              {CB.plain(", method: RequestMethod.POST },")}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{CB.str("'cats/{*splat}'")}
              {CB.plain(",")}
              <br />
              &nbsp;&nbsp;{CB.plain(")")}
              <br />
              &nbsp;&nbsp;{CB.plain(".")}
              {CB.fn("forRoutes")}
              {CB.plain("(CatsController);")}
            </div>
          </Section>
        </div>
      )}

      {/* ── Functional & Multiple タブ ── */}
      {active === "Functional & Multiple" && (
        <div>
          <Section title="Functional Middleware — 関数として定義する">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 12,
                marginTop: 0,
              }}
            >
              依存を注入する必要がない Middleware
              はクラスではなく、シンプルな関数として定義できる。
              記述量が減りコードがシンプルになる。
            </p>
            <div style={codeBlockStyle}>
              {CB.kw("import ")}
              {CB.plain("{ Request, Response, NextFunction }")}
              {CB.kw(" from ")}
              {CB.str("'express'")}
              {CB.plain(";")}
              <br />
              <br />
              {CB.kw("export function ")}
              {CB.fn("logger")}
              {CB.plain("(req: Request, res: Response, next: NextFunction) {")}
              <br />
              &nbsp;&nbsp;{CB.plain("console.")}
              {CB.fn("log")}
              {CB.plain("(")}
              {CB.str("`Request...`")}
              {CB.plain(");")}
              <br />
              &nbsp;&nbsp;{CB.fn("next")}
              {CB.plain("();")}
              <br />
              {CB.plain("}")}
              <br />
              <br />
              {CB.cmt("// app.module.ts の configure() 内で使う")}
              <br />
              {CB.plain("consumer.")}
              {CB.fn("apply")}
              {CB.plain("(logger).")}
              {CB.fn("forRoutes")}
              {CB.plain("(CatsController);")}
            </div>
            <Hint type="tip">
              依存が不要なケースでは Functional Middleware を優先するとよい。
            </Hint>
          </Section>

          <Section title="Multiple Middleware — 複数を順番に実行する">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 12,
                marginTop: 0,
              }}
            >
              <Code>apply()</Code>{" "}
              にカンマ区切りで渡すと、左から順番に実行される。
            </p>
            <div style={codeBlockStyle}>
              {CB.plain("consumer")}
              <br />
              &nbsp;&nbsp;{CB.plain(".")}
              {CB.fn("apply")}
              {CB.plain("(cors(), helmet(), logger)")}
              <br />
              &nbsp;&nbsp;{CB.plain(".")}
              {CB.fn("forRoutes")}
              {CB.plain("(CatsController);")}
            </div>
            <div
              style={{
                marginTop: 12,
                display: "flex",
                alignItems: "center",
                gap: 6,
                flexWrap: "wrap",
              }}
            >
              {["cors()", "helmet()", "logger"].map((name, i) => (
                <div
                  key={i}
                  style={{ display: "flex", alignItems: "center", gap: 6 }}
                >
                  <div
                    style={{
                      background: theme.purple + "18",
                      border: `1px solid ${theme.purple}44`,
                      borderRadius: 8,
                      padding: "6px 12px",
                      color: theme.purple,
                      fontSize: 12,
                      fontFamily: "monospace",
                    }}
                  >
                    {name}
                  </div>
                  {i < 2 && (
                    <div style={{ color: theme.textMuted, fontSize: 14 }}>
                      →
                    </div>
                  )}
                </div>
              ))}
              <div style={{ color: theme.green, fontSize: 14 }}>→</div>
              <div
                style={{
                  background: theme.green + "18",
                  border: `1px solid ${theme.green}44`,
                  borderRadius: 8,
                  padding: "6px 12px",
                  color: theme.green,
                  fontSize: 12,
                  fontFamily: "monospace",
                }}
              >
                Route Handler
              </div>
            </div>
          </Section>
        </div>
      )}

      {/* ── Global Middleware タブ ── */}
      {active === "Global Middleware" && (
        <div>
          <Section title="app.use() で全ルートに適用する">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 12,
                marginTop: 0,
              }}
            >
              <Code>INestApplication</Code> の <Code>use()</Code>{" "}
              メソッドを使うと、全登録ルートに一括で Middleware を適用できる。
              <Code>main.ts</Code> に書く。
            </p>
            <div style={codeBlockStyle}>
              {CB.kw("import ")}
              {CB.plain("{ NestFactory }")}
              {CB.kw(" from ")}
              {CB.str("'@nestjs/core'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ AppModule }")}
              {CB.kw(" from ")}
              {CB.str("'./app.module'")}
              {CB.plain(";")}
              <br />
              {CB.kw("import ")}
              {CB.plain("{ logger }")}
              {CB.kw(" from ")}
              {CB.str("'./common/middleware/logger.middleware'")}
              {CB.plain(";")}
              <br />
              <br />
              {CB.kw("async function ")}
              {CB.fn("bootstrap")}
              {CB.plain("() {")}
              <br />
              &nbsp;&nbsp;{CB.kw("const ")}
              {CB.plain("app = ")}
              {CB.kw("await ")}
              {CB.plain("NestFactory.")}
              {CB.fn("create")}
              {CB.plain("(AppModule);")}
              <br />
              &nbsp;&nbsp;{CB.plain("app.")}
              {CB.fn("use")}
              {CB.plain("(logger);")}&nbsp;&nbsp;{CB.cmt("// 全ルートに適用")}
              <br />
              &nbsp;&nbsp;{CB.kw("await ")}
              {CB.plain("app.")}
              {CB.fn("listen")}
              {CB.plain("(process.env.PORT ?? 3000);")}
              <br />
              {CB.plain("}")}
              <br />
              {CB.fn("bootstrap")}
              {CB.plain("();")}
            </div>
          </Section>

          <Section title="Global Middleware の制約">
            <Hint type="warn">
              <Code>app.use()</Code> 経由の Global Middleware では DI
              コンテナにアクセスできない。依存を注入したい場合は Functional
              Middleware を使うか、クラスベースで <Code>.forRoutes('*')</Code>{" "}
              を使う。
            </Hint>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <div
                style={{
                  flex: "1 1 200px",
                  background: theme.green + "08",
                  border: `1px solid ${theme.green}33`,
                  borderRadius: 10,
                  padding: 16,
                }}
              >
                <div
                  style={{
                    color: theme.green,
                    fontWeight: 700,
                    fontSize: 12,
                    marginBottom: 8,
                  }}
                >
                  DI 不要な場合
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: theme.textMuted,
                    lineHeight: 1.6,
                  }}
                >
                  Functional Middleware を<br />
                  <Code>app.use(logger)</Code> で渡す
                </div>
              </div>
              <div
                style={{
                  flex: "1 1 200px",
                  background: theme.blue + "08",
                  border: `1px solid ${theme.blue}33`,
                  borderRadius: 10,
                  padding: 16,
                }}
              >
                <div
                  style={{
                    color: theme.blue,
                    fontWeight: 700,
                    fontSize: 12,
                    marginBottom: 8,
                  }}
                >
                  DI が必要な場合
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: theme.textMuted,
                    lineHeight: 1.6,
                  }}
                >
                  クラスベースで <Code>.forRoutes('*')</Code>
                  <br />を AppModule に書く
                </div>
              </div>
            </div>
          </Section>
        </div>
      )}
    </div>
  );
}
