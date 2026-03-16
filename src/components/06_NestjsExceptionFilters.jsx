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
  const colors = { hint: theme.blue, tip: theme.green, warn: theme.yellow };
  const labels = { hint: "Hint", tip: "Tip", warn: "Warning" };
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
        marginTop: 12,
      }}
    >
      💡 <strong style={{ color: c }}>{labels[type]}:</strong> {children}
    </div>
  );
};

const CodeBlock = ({ children }) => (
  <div
    style={{
      background: "#0a0e1a",
      borderRadius: 10,
      padding: 18,
      fontFamily: "monospace",
      fontSize: 12,
      lineHeight: 1.9,
      border: "1px solid #1e3a5f",
      marginTop: 12,
      overflowX: "auto",
      whiteSpace: "pre",
    }}
  >
    {children}
  </div>
);

// シンタックスハイライト用のスパン
const kw = (s) => <span style={{ color: "#93c5fd" }}>{s}</span>;
const dec = (s) => <span style={{ color: "#f59e0b" }}>{s}</span>;
const str = (s) => <span style={{ color: "#86efac" }}>{s}</span>;
const cmt = (s) => <span style={{ color: "#64748b" }}>{s}</span>;
const typ = (s) => <span style={{ color: "#c084fc" }}>{s}</span>;

const tabs = [
  "概要",
  "組み込み例外",
  "カスタム Filter",
  "バインド方法",
  "注意点 & Tips",
];

export default function NestjsExceptionFilters() {
  const [active, setActive] = useState(0);

  return (
    <div
      style={{
        background: theme.bg,
        minHeight: "100vh",
        color: theme.text,
        padding: 32,
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {/* ヘッダー */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              background: theme.accent,
              width: 8,
              height: 32,
              borderRadius: 4,
            }}
          />
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>
            Exception Filters
          </h1>
          <Tag color={theme.accent}>図解</Tag>
          <Tag color={theme.purple}>Overview #6</Tag>
        </div>
        <p
          style={{
            color: theme.textMuted,
            fontSize: 13,
            marginTop: 8,
            marginLeft: 20,
          }}
        >
          docs.nestjs.com/exception-filters をビジュアルで理解する
        </p>
      </div>

      {/* タブナビゲーション */}
      <div
        style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}
      >
        {tabs.map((t, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              background: active === i ? theme.accent : theme.card,
              color: active === i ? "#fff" : theme.textDim,
              border: `1px solid ${active === i ? theme.accent : theme.border}`,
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

      {/* 概要タブ */}
      {active === 0 && (
        <div>
          <Section title="一言サマリー">
            <p
              style={{
                color: theme.textDim,
                fontSize: 13,
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              NestJS は未処理の例外をキャッチする <Code>例外レイヤー</Code>{" "}
              を備えています。
              <Code>HttpException</Code> を標準として、カスタム Filter
              で完全に制御できます。
            </p>
          </Section>

          {/* 概念図: フロー */}
          <Section title="例外処理フロー">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 6,
              }}
            >
              {[
                {
                  label: "Route Handler",
                  color: theme.blue,
                  icon: "🎯",
                  desc: "例外を throw",
                },
                {
                  label: "Exception Layer",
                  color: theme.accent,
                  icon: "🔥",
                  desc: "グローバルで受け取る",
                },
                {
                  label: "Exception Filter",
                  color: theme.purple,
                  icon: "🔎",
                  desc: "@Catch() で特定",
                },
                {
                  label: "HTTP Response",
                  color: theme.green,
                  icon: "📤",
                  desc: "JSON を返す",
                },
              ].map((s, i, arr) => (
                <div key={i} style={{ display: "flex", alignItems: "center" }}>
                  <div
                    style={{
                      background: s.color + "18",
                      border: `1px solid ${s.color}55`,
                      borderRadius: 10,
                      padding: "14px 18px",
                      textAlign: "center",
                      minWidth: 120,
                    }}
                  >
                    <div style={{ fontSize: 20 }}>{s.icon}</div>
                    <div
                      style={{ color: s.color, fontWeight: 700, fontSize: 12 }}
                    >
                      {s.label}
                    </div>
                    <div
                      style={{
                        color: theme.textMuted,
                        fontSize: 11,
                        fontFamily: "monospace",
                      }}
                    >
                      {s.desc}
                    </div>
                  </div>
                  {i < arr.length - 1 && (
                    <div
                      style={{
                        color: theme.textMuted,
                        fontSize: 20,
                        margin: "0 6px",
                      }}
                    >
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
            <p style={{ color: theme.textMuted, fontSize: 11, marginTop: 12 }}>
              認識されない例外は自動的に 500 Internal Server Error
              として返される。<Code>HttpException</Code>{" "}
              系は適切なステータスコードで返される。
            </p>
          </Section>

          {/* アウトライン */}
          <Section title="ドキュメントアウトライン">
            {[
              {
                section: "Exception Layer",
                color: theme.blue,
                desc: "未処理例外を自動キャッチするグローバルレイヤーの仕組み",
              },
              {
                section: "HttpException",
                color: theme.accent,
                desc: "標準例外クラスの使い方。response / status / cause の3引数",
              },
              {
                section: "Exceptions logging",
                color: theme.yellow,
                desc: "組み込み例外はデフォルトでログ出力されない理由とカスタム方法",
              },
              {
                section: "Custom exceptions",
                color: theme.purple,
                desc: "HttpException を継承した独自例外クラスの作り方",
              },
              {
                section: "Built-in HTTP exceptions",
                color: theme.green,
                desc: "NotFoundException など20以上の組み込み例外一覧",
              },
              {
                section: "Exception Filters",
                color: theme.accent,
                desc: "@Catch() デコレータでカスタム Filter を作成する方法",
              },
              {
                section: "Arguments host",
                color: theme.blue,
                desc: "ArgumentsHost から Request / Response を取得する仕組み",
              },
              {
                section: "Binding filters",
                color: theme.purple,
                desc: "メソッド / コントローラ / グローバルの3スコープでの適用方法",
              },
              {
                section: "Catch everything",
                color: theme.yellow,
                desc: "@Catch() を引数なしにして全例外をキャッチする方法",
              },
              {
                section: "Inheritance",
                color: theme.green,
                desc: "BaseExceptionFilter を継承してデフォルト挙動を拡張する方法",
              },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "28px 160px 1fr",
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
          </Section>

          {/* 最小構成コード例 */}
          <Section title="最小構成の例">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 4,
              }}
            >
              <Code>HttpException</Code> を継承したカスタム Filter
              を作り、メソッドにバインドする最小パターン
            </p>
            <CodeBlock>
              {cmt("// http-exception.filter.ts")}{"\n"}
              {dec("@Catch")}(<typ>HttpException</typ>){"\n"}
              {kw("export class")} <typ>HttpExceptionFilter</typ>{" "}
              {kw("implements")} <typ>ExceptionFilter</typ> {"{"}
              {"\n"}
              {"  "}catch(exception: <typ>HttpException</typ>, host:{" "}
              <typ>ArgumentsHost</typ>) {"{"}
              {"\n"}
              {"    "}
              {kw("const")} ctx = host.switchToHttp();{"\n"}
              {"    "}
              {kw("const")} response = ctx.getResponse{"\u003c"}
              <typ>Response</typ>
              {">"}
              {"\u0028\u0029"};{"\n"}
              {"    "}
              {kw("const")} request = ctx.getRequest{"\u003c"}
              <typ>Request</typ>
              {">"}
              {"\u0028\u0029"};{"\n"}
              {"    "}
              {kw("const")} status = exception.getStatus();{"\n"}
              {"    "}response.status(status).json({"{"}
              {"\n"}
              {"      "}statusCode: status,{"\n"}
              {"      "}timestamp: {kw("new")} <typ>Date</typ>().toISOString(),
              {"\n"}
              {"      "}path: request.url,{"\n"}
              {"    "}
              {"})"};{"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>

          <Hint type="hint">
            初めて読む場合：01(Layer) → 05(Built-in一覧) → 06(Filter作成) →
            08(Binding) の順で読むと全体像がつかみやすい
          </Hint>
          <Hint type="tip">
            特定の例外だけ処理したい場合：「カスタム
            Filter」タブへ。全例外をまとめてハンドリングしたい場合：「注意点 &
            Tips」タブの Catch everything セクションへ
          </Hint>
        </div>
      )}

      {/* 組み込み例外タブ */}
      {active === 1 && (
        <div>
          <Section title="標準例外: HttpException の使い方">
            <p
              style={{
                color: theme.textDim,
                fontSize: 13,
                lineHeight: 1.8,
                marginBottom: 12,
              }}
            >
              <Code>@nestjs/common</Code> の <Code>HttpException</Code> は{" "}
              <strong style={{ color: theme.text }}>response</strong>（文字列 or
              オブジェクト）、
              <strong style={{ color: theme.text }}>status</strong>
              （HTTPステータス）、オプションの{" "}
              <strong style={{ color: theme.text }}>options.cause</strong>{" "}
              を受け取ります。
            </p>
            <CodeBlock>
              {cmt("// cats.controller.ts")}{"\n"}
              {kw("throw new")} <typ>HttpException</typ>({"{"}
              {"\n"}
              {"  "}status: <typ>HttpStatus</typ>.FORBIDDEN,{"\n"}
              {"  "}error: <str>'This is a custom message'</str>,{"\n"}
              {"}"}, <typ>HttpStatus</typ>.FORBIDDEN, {"{"}
              {"\n"}
              {"  "}cause: error, {cmt("// ログ用。レスポンスには含まれない")}
              {"\n"}
              {"}"});
            </CodeBlock>
          </Section>

          <Section title="組み込み HTTP 例外一覧">
            <p
              style={{
                color: theme.textDim,
                fontSize: 12,
                marginBottom: 12,
                lineHeight: 1.7,
              }}
            >
              すべて <Code>HttpException</Code> を継承しており{" "}
              <Code>@nestjs/common</Code> からインポートできます。
              <Code>cause</Code> と <Code>description</Code>{" "}
              オプションも利用可能です。
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
              }}
            >
              {[
                ["BadRequestException", "400"],
                ["UnauthorizedException", "401"],
                ["ForbiddenException", "403"],
                ["NotFoundException", "404"],
                ["ConflictException", "409"],
                ["UnprocessableEntityException", "422"],
                ["InternalServerErrorException", "500"],
                ["BadGatewayException", "502"],
                ["ServiceUnavailableException", "503"],
                ["GatewayTimeoutException", "504"],
                ["RequestTimeoutException", "408"],
                ["PayloadTooLargeException", "413"],
              ].map(([name, code]) => (
                <div
                  key={name}
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    padding: "8px 12px",
                    background: theme.surface,
                    borderRadius: 8,
                    border: `1px solid ${theme.border}33`,
                  }}
                >
                  <Tag
                    color={
                      parseInt(code) >= 500
                        ? theme.accent
                        : parseInt(code) >= 400
                          ? theme.yellow
                          : theme.green
                    }
                  >
                    {code}
                  </Tag>
                  <Code>{name}</Code>
                </div>
              ))}
            </div>
            <p style={{ color: theme.textMuted, fontSize: 11, marginTop: 12 }}>
              ※ この他にも NotAcceptableException, GoneException,
              ImATeapotException など多数あり
            </p>
          </Section>

          <Section title="デフォルトのエラーレスポンス形式">
            <CodeBlock>
              {cmt("// HttpException の場合")}
              {"\n"}
              {"{"}
              {"\n"}
              {"  "}
              {str('"statusCode"')}: 403,{"\n"}
              {"  "}
              {str('"message"')}: {str('"Forbidden"')}
              {"\n"}
              {"}"}
              {"\n\n"}
              {cmt("// 認識されない例外の場合")}
              {"\n"}
              {"{"}
              {"\n"}
              {"  "}
              {str('"statusCode"')}: 500,{"\n"}
              {"  "}
              {str('"message"')}: {str('"Internal server error"')}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>
        </div>
      )}

      {/* カスタム Filter タブ */}
      {active === 2 && (
        <div>
          <Section title="カスタム Exception Filter の作り方">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              <Code>ExceptionFilter</Code> インターフェースに従ったクラスを定義し、
              <Code>@Catch()</Code> デコレータで対象例外を指定します。
              <Code>ArgumentsHost</Code> を介して Request / Response
              オブジェクトにアクセスできます。
            </p>
            <CodeBlock>
              {cmt("// http-exception.filter.ts")}{"\n"}
              {kw("import")} {"{"} ExceptionFilter, Catch, ArgumentsHost,
              HttpException {"}"} {kw("from")} {str("'@nestjs/common'")};{"\n"}
              {kw("import")} {"{"} Request, Response {"}"} {kw("from")}{" "}
              {str("'express'")};{"\n\n"}
              {dec("@Catch")}(<typ>HttpException</typ>){"\n"}
              {kw("export class")} <typ>HttpExceptionFilter</typ>{" "}
              {kw("implements")} <typ>ExceptionFilter</typ> {"{"}
              {"\n"}
              {"  "}catch(exception: <typ>HttpException</typ>, host:{" "}
              <typ>ArgumentsHost</typ>) {"{"}
              {"\n"}
              {"    "}
              {kw("const")} ctx = host.switchToHttp();{"\n"}
              {"    "}
              {kw("const")} response = ctx.getResponse{"\u003c"}
              <typ>Response</typ>
              {">"}
              {"\u0028\u0029"};{"\n"}
              {"    "}
              {kw("const")} request = ctx.getRequest{"\u003c"}
              <typ>Request</typ>
              {">"}
              {"\u0028\u0029"};{"\n"}
              {"    "}
              {kw("const")} status = exception.getStatus();{"\n\n"}
              {"    "}response.status(status).json({"{"}
              {"\n"}
              {"      "}statusCode: status,{"\n"}
              {"      "}timestamp: {kw("new")} <typ>Date</typ>().toISOString(),
              {"\n"}
              {"      "}path: request.url,{"\n"}
              {"    "}
              {"}"});{"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>

          <Section title="Catch everything: 全例外キャッチ">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              <Code>@Catch()</Code> を引数なしにすると、
              <Code>HttpException</Code> 以外も含むすべての例外を補足できます。
            </p>
            <CodeBlock>
              {cmt("// all-exceptions.filter.ts")}{"\n"}
              {dec("@Catch")}(){"\n"}
              {kw("export class")} <typ>AllExceptionsFilter</typ>{" "}
              {kw("implements")} <typ>ExceptionFilter</typ> {"{"}
              {"\n"}
              {"  "}catch(exception: {kw("unknown")}, host:{" "}
              <typ>ArgumentsHost</typ>) {"{"}
              {"\n"}
              {"    "}
              {cmt("// 全ての例外をここで受け取る")}
              {"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>

          <Section title="Inheritance: デフォルト動作を継承して拡張">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              <Code>BaseExceptionFilter</Code>{" "}
              を継承すると、デフォルトの例外処理を呼び出しながら独自の処理を追加できます。
            </p>
            <CodeBlock>
              {cmt("// all-exceptions.filter.ts")}{"\n"}
              {kw("import")} {"{"} Catch, ArgumentsHost {"}"} {kw("from")}{" "}
              {str("'@nestjs/common'")};{"\n"}
              {kw("import")} {"{"} BaseExceptionFilter {"}"} {kw("from")}{" "}
              {str("'@nestjs/core'")};{"\n\n"}
              {dec("@Catch")}(){"\n"}
              {kw("export class")} <typ>AllExceptionsFilter</typ>{" "}
              {kw("extends")} <typ>BaseExceptionFilter</typ> {"{"}
              {"\n"}
              {"  "}catch(exception: {kw("unknown")}, host:{" "}
              <typ>ArgumentsHost</typ>) {"{"}
              {"\n"}
              {"    "}
              {cmt("// 独自処理をここに追加")}
              {"\n"}
              {"    "}
              {kw("super")}.catch(exception, host);{" "}
              {cmt("// デフォルト動作を呼ぶ")}
              {"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>
        </div>
      )}

      {/* バインド方法タブ */}
      {active === 3 && (
        <div>
          <Section title="3つのスコープでのバインド">
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* メソッドスコープ */}
              <div style={{ border: `1px solid ${theme.blue}33`, borderRadius: 10, padding: 16, background: theme.blue + "08" }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                  <Tag color={theme.blue}>メソッドスコープ</Tag>
                  <span style={{ color: theme.textMuted, fontSize: 12 }}>@UseFilters() をメソッドに付与</span>
                </div>
                <CodeBlock>
                  {cmt("// cats.controller.ts")}{"\n"}
                  {dec("@Post")}(){"\n"}
                  {dec("@UseFilters")}({kw("new")} <typ>HttpExceptionFilter</typ>()){"\n"}
                  {kw("async")} create({dec("@Body")}() dto: <typ>CreateCatDto</typ>) {"{}"}
                </CodeBlock>
              </div>
              {/* コントローラスコープ */}
              <div style={{ border: `1px solid ${theme.purple}33`, borderRadius: 10, padding: 16, background: theme.purple + "08" }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                  <Tag color={theme.purple}>コントローラスコープ</Tag>
                  <span style={{ color: theme.textMuted, fontSize: 12 }}>@UseFilters() をクラスに付与</span>
                </div>
                <CodeBlock>
                  {cmt("// cats.controller.ts")}{"\n"}
                  {dec("@Controller")}(){"\n"}
                  {dec("@UseFilters")}({kw("new")} <typ>HttpExceptionFilter</typ>()){"\n"}
                  {kw("export class")} <typ>CatsController</typ> {"{}"}
                </CodeBlock>
              </div>
              {/* グローバルスコープ */}
              <div style={{ border: `1px solid ${theme.accent}33`, borderRadius: 10, padding: 16, background: theme.accent + "08" }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                  <Tag color={theme.accent}>グローバルスコープ</Tag>
                  <span style={{ color: theme.textMuted, fontSize: 12 }}>app.useGlobalFilters() で全体に適用</span>
                </div>
                <CodeBlock>
                  {cmt("// main.ts")}{"\n"}
                  app.useGlobalFilters({kw("new")} <typ>HttpExceptionFilter</typ>());
                </CodeBlock>
              </div>
            </div>
          </Section>

          <Section title="DI対応のグローバル登録 (推奨)">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              <Code>useGlobalFilters()</Code> はモジュール外の登録なので DI
              が効きません。 代わりに <Code>APP_FILTER</Code>{" "}
              トークンを使ってモジュールから登録すると DI を利用できます。
            </p>
            <CodeBlock>
              {cmt("// app.module.ts")}{"\n"}
              {dec("@Module")}({"{"}
              {"\n"}
              {"  "}providers: [{"\n"}
              {"    "}
              {"{"}
              {"\n"}
              {"      "}provide: <typ>APP_FILTER</typ>,{" "}
              {cmt("// @nestjs/core から import")}
              {"\n"}
              {"      "}useClass: <typ>HttpExceptionFilter</typ>,{"\n"}
              {"    "}
              {"}"},{"\n"}
              {"  "}],{"\n"}
              {"}"}){"\n"}
              {kw("export class")} <typ>AppModule</typ> {}
            </CodeBlock>
            <Hint type="tip">
              インスタンス渡しよりクラス渡しの方がメモリ効率が良い。Nest
              が同一インスタンスを再利用するため。
            </Hint>
          </Section>
        </div>
      )}

      {/* 注意点 & Tips タブ */}
      {active === 4 && (
        <div>
          <Section title="Exceptions logging の注意点">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              <Code>HttpException</Code> および <Code>WsException</Code>、
              <Code>RpcException</Code> などは
              <Code>IntrinsicException</Code>{" "}
              を継承しており、デフォルトでコンソールにログ出力されません。
              これらは「アプリケーションの正常フロー」として扱われるためです。
              ログが必要な場合はカスタム Filter を作成してください。
            </p>
          </Section>

          <Section title="ArgumentsHost について">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              <Code>ArgumentsHost</Code> は HTTP / WebSockets / Microservices
              すべてのコンテキストで動作します。
              <Code>host.switchToHttp()</Code> で HTTP コンテキストに切り替え、
              <Code>getRequest()</Code> / <Code>getResponse()</Code>{" "}
              でオブジェクトを取得します。 Fastify を使う場合は{" "}
              <Code>response.json()</Code> の代わりに{" "}
              <Code>response.send()</Code> を使います。
            </p>
          </Section>

          <Section title="まとめ: 使い分けチートシート">
            {[
              {
                situation: "標準的なHTTPエラーを返す",
                solution:
                  "組み込み例外（NotFoundException など）をそのまま使う",
                color: theme.green,
              },
              {
                situation: "独自のエラー型を定義したい",
                solution: "HttpException を継承したカスタム例外クラスを作る",
                color: theme.blue,
              },
              {
                situation: "レスポンス形式をカスタマイズしたい",
                solution: "@Catch(HttpException) でカスタム Filter を作る",
                color: theme.purple,
              },
              {
                situation: "全例外を一元処理したい",
                solution:
                  "@Catch() を引数なしにして Catch everything Filter を作る",
                color: theme.accent,
              },
              {
                situation: "既存の動作に処理を追加したい",
                solution: "BaseExceptionFilter を継承して super.catch() を呼ぶ",
                color: theme.yellow,
              },
              {
                situation: "Filter に DI（依存注入）を使いたい",
                solution: "APP_FILTER トークンでモジュールから登録する",
                color: theme.green,
              },
            ].map((row, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: `1px solid ${theme.border}33`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Tag color={row.color}>{String(i + 1).padStart(2, "0")}</Tag>
                  <span style={{ fontSize: 12, color: theme.textDim }}>
                    {row.situation}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 12,
                    color: theme.textMuted,
                    lineHeight: 1.6,
                  }}
                >
                  {row.solution}
                </span>
              </div>
            ))}
          </Section>
        </div>
      )}
    </div>
  );
}
