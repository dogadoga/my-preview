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

const kw = (s) => <span style={{ color: "#93c5fd" }}>{s}</span>;
const dec = (s) => <span style={{ color: "#f59e0b" }}>{s}</span>;
const str = (s) => <span style={{ color: "#86efac" }}>{s}</span>;
const cmt = (s) => <span style={{ color: "#64748b" }}>{s}</span>;
const typ = (s) => <span style={{ color: "#c084fc" }}>{s}</span>;

const tabs = [
  "概要",
  "intercept() の仕組み",
  "ユースケース別実装",
  "バインド方法",
  "RxJS 活用",
];

export default function App() {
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
            Interceptors
          </h1>
          <Tag color={theme.accent}>図解</Tag>
          <Tag color={theme.purple}>Overview #9</Tag>
        </div>
        <p
          style={{
            color: theme.textMuted,
            fontSize: 13,
            marginTop: 8,
            marginLeft: 20,
          }}
        >
          docs.nestjs.com/interceptors をビジュアルで理解する
        </p>
      </div>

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
              Interceptor は
              AOP（アスペクト指向プログラミング）に着想を得た仕組みです。
              <Code>intercept()</Code>{" "}
              メソッドがリクエスト/レスポンスストリームを
              <strong style={{ color: theme.text }}>ラップ</strong>することで、
              メソッド実行の前後に追加ロジックを差し込んだり、レスポンスを変換したりできます。
            </p>
          </Section>

          {/* 概念図: Interceptor がラップする構造 */}
          <Section title="Interceptor のラップ構造">
            <div style={{ position: "relative" }}>
              {/* 外枠: Interceptor */}
              <div
                style={{
                  border: `2px dashed ${theme.accent}66`,
                  borderRadius: 14,
                  padding: 20,
                  background: theme.accent + "06",
                }}
              >
                <div
                  style={{
                    color: theme.accent,
                    fontFamily: "monospace",
                    fontWeight: 700,
                    fontSize: 12,
                    marginBottom: 12,
                  }}
                >
                  Interceptor (intercept メソッド)
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {/* 前処理 */}
                  <div
                    style={{
                      border: `1px solid ${theme.blue}55`,
                      borderRadius: 8,
                      padding: "10px 14px",
                      background: theme.blue + "10",
                      textAlign: "center",
                      minWidth: 100,
                    }}
                  >
                    <div
                      style={{
                        color: theme.blue,
                        fontWeight: 700,
                        fontSize: 11,
                      }}
                    >
                      前処理
                    </div>
                    <div
                      style={{
                        color: theme.textMuted,
                        fontSize: 10,
                        fontFamily: "monospace",
                      }}
                    >
                      before handle()
                    </div>
                  </div>
                  <div style={{ color: theme.textMuted, fontSize: 16 }}>→</div>
                  {/* Pointcut: handle() */}
                  <div
                    style={{
                      border: `2px solid ${theme.green}88`,
                      borderRadius: 10,
                      padding: "12px 20px",
                      background: theme.green + "18",
                      textAlign: "center",
                      flex: 1,
                    }}
                  >
                    <div
                      style={{
                        color: theme.green,
                        fontWeight: 700,
                        fontSize: 13,
                      }}
                    >
                      next.handle()
                    </div>
                    <div
                      style={{
                        color: theme.textMuted,
                        fontSize: 11,
                        fontFamily: "monospace",
                      }}
                    >
                      Pointcut: Route Handler 実行
                    </div>
                  </div>
                  <div style={{ color: theme.textMuted, fontSize: 16 }}>→</div>
                  {/* 後処理 */}
                  <div
                    style={{
                      border: `1px solid ${theme.purple}55`,
                      borderRadius: 8,
                      padding: "10px 14px",
                      background: theme.purple + "10",
                      textAlign: "center",
                      minWidth: 100,
                    }}
                  >
                    <div
                      style={{
                        color: theme.purple,
                        fontWeight: 700,
                        fontSize: 11,
                      }}
                    >
                      後処理
                    </div>
                    <div
                      style={{
                        color: theme.textMuted,
                        fontSize: 10,
                        fontFamily: "monospace",
                      }}
                    >
                      pipe(tap/map/...)
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p style={{ color: theme.textMuted, fontSize: 11, marginTop: 10 }}>
              <Code>handle()</Code> は RxJS の Observable を返す。
              <Code>pipe()</Code> で RxJS
              オペレータを使ってレスポンスストリームを加工できる。
            </p>
          </Section>

          <Section title="5つの主要ユースケース">
            {[
              {
                label: "ロギング",
                color: theme.blue,
                desc: "メソッド実行前後に処理時間などをログ記録（tap オペレータ）",
              },
              {
                label: "レスポンス変換",
                color: theme.green,
                desc: "ハンドラの戻り値を別の構造に変換（map オペレータ）",
              },
              {
                label: "例外マッピング",
                color: theme.accent,
                desc: "例外を別の例外に変換（catchError オペレータ）",
              },
              {
                label: "ストリームオーバーライド",
                color: theme.purple,
                desc: "ハンドラを呼ばずにキャッシュした値を返す（of オペレータ）",
              },
              {
                label: "関数の拡張",
                color: theme.yellow,
                desc: "タイムアウト処理、再試行ロジックなど（timeout/retry オペレータ）",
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
                  alignItems: "center",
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

          <Section title="最小構成の例">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 4,
              }}
            >
              ロギング Interceptor：メソッド実行前後の時間を計測する最小パターン
            </p>
            <CodeBlock>
              {kw("import")} {"{"} Injectable, NestInterceptor,
              ExecutionContext, CallHandler {"}"} {kw("from")}{" "}
              {str("'@nestjs/common'")};{"\n"}
              {kw("import")} {"{"} Observable {"}"} {kw("from")} {str("'rxjs'")}
              ;{"\n"}
              {kw("import")} {"{"} tap {"}"} {kw("from")}{" "}
              {str("'rxjs/operators'")};{"\n\n"}
              {dec("@Injectable")}(){"\n"}
              {kw("export class")} <typ>LoggingInterceptor</typ>{" "}
              {kw("implements")} <typ>NestInterceptor</typ> {"{"}
              {"\n"}
              {"  "}intercept(context: <typ>ExecutionContext</typ>, next:{" "}
              <typ>CallHandler</typ>): <typ>Observable</typ>
              {"<"}
              {kw("any")}
              {">"} {"{"}
              {"\n"}
              {"    "}console.log({str("'Before...'")});{"\n"}
              {"    "}
              {kw("const")} now = Date.now();{"\n"}
              {"    "}
              {kw("return")} next{"\n"}
              {"      "}.handle(){"\n"}
              {"      "}.pipe(tap(() {"\u21d2"} console.log(
              {str("`After... ${Date.now() - now}ms`")})));{"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>

          <Hint type="hint">
            初めて読む場合：「intercept()
            の仕組み」→「ユースケース別実装」→「バインド方法」の順で読むと全体像がつかみやすい
          </Hint>
        </div>
      )}

      {active === 1 && (
        <div>
          <Section title="intercept() の2つの引数">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div
                style={{
                  border: `1px solid ${theme.blue}33`,
                  borderRadius: 8,
                  padding: 14,
                  background: theme.blue + "08",
                }}
              >
                <Tag color={theme.blue}>ExecutionContext</Tag>
                <p
                  style={{
                    color: theme.textDim,
                    fontSize: 12,
                    lineHeight: 1.7,
                    marginTop: 8,
                  }}
                >
                  Guards と同じ <Code>ExecutionContext</Code>。
                  <Code>ArgumentsHost</Code> を継承しており、 HTTP / WebSocket /
                  Microservices の各コンテキストに切り替えられる。
                </p>
              </div>
              <div
                style={{
                  border: `1px solid ${theme.green}33`,
                  borderRadius: 8,
                  padding: 14,
                  background: theme.green + "08",
                }}
              >
                <Tag color={theme.green}>CallHandler</Tag>
                <p
                  style={{
                    color: theme.textDim,
                    fontSize: 12,
                    lineHeight: 1.7,
                    marginTop: 8,
                  }}
                >
                  <Code>handle()</Code> メソッドを持つインターフェース。
                  <Code>handle()</Code> を呼ぶと Route Handler が実行され、RxJS
                  の <Code>Observable</Code> が返される。 呼ばなければ Route
                  Handler は実行されない。
                </p>
              </div>
            </div>
          </Section>

          <Section title="handle() を呼ばないパターン（ストリームオーバーライド）">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              <Code>handle()</Code> を呼ばずに <Code>of()</Code> などで別の
              Observable を返すと、 Route Handler
              がまったく実行されません。キャッシュの実装などに使います。
            </p>
            <CodeBlock>
              {kw("import")} {"{"} of {"}"} {kw("from")} {str("'rxjs'")};
              {"\n\n"}
              intercept(context: <typ>ExecutionContext</typ>, next:{" "}
              <typ>CallHandler</typ>) {"{"}
              {"\n"}
              {"  "}
              {kw("const")} isCached = {kw("true")};{"\n"}
              {"  "}
              {kw("if")} (isCached) {"{"}
              {"\n"}
              {"    "}
              {kw("return")} of([]); {cmt("// ハンドラを呼ばずに即座に返す")}
              {"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"  "}
              {kw("return")} next.handle(); {cmt("// 通常通りハンドラを実行")}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>
        </div>
      )}

      {active === 2 && (
        <div>
          <Section title="レスポンス変換 (map オペレータ)">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              すべてのレスポンスを <Code>{"{ data: ... }"}</Code>{" "}
              形式にラップする例。
              <Code>@Res()</Code> を直接使うルートハンドラには適用できません。
            </p>
            <CodeBlock>
              {kw("import")} {"{"} map {"}"} {kw("from")}{" "}
              {str("'rxjs/operators'")};{"\n\n"}
              {dec("@Injectable")}(){"\n"}
              {kw("export class")} <typ>TransformInterceptor</typ>
              {"<T>"} {kw("implements")} <typ>NestInterceptor</typ>
              {"<T, Response<T>>"} {"{"}
              {"\n"}
              {"  "}intercept(context: <typ>ExecutionContext</typ>, next:{" "}
              <typ>CallHandler</typ>): <typ>Observable</typ>
              {"<Response<T>>"} {"{"}
              {"\n"}
              {"    "}
              {kw("return")} next.handle().pipe(map(data {"\u21d2"} ({"{"} data{" "}
              {"}"})));{"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
              {"\n\n"}
              {cmt("// GET /cats の結果が { data: [...] } に変換される")}
              {"\n"}
              {cmt("// { data: [] }")}
              {"\n"}
            </CodeBlock>
          </Section>

          <Section title="例外マッピング (catchError オペレータ)">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              Route Handler から throw された例外を別の例外に変換します。
            </p>
            <CodeBlock>
              {kw("import")} {"{"} catchError {"}"} {kw("from")}{" "}
              {str("'rxjs/operators'")};{"\n"}
              {kw("import")} {"{"} throwError {"}"} {kw("from")} {str("'rxjs'")}
              ;{"\n\n"}
              {dec("@Injectable")}(){"\n"}
              {kw("export class")} <typ>ErrorsInterceptor</typ>{" "}
              {kw("implements")} <typ>NestInterceptor</typ> {"{"}
              {"\n"}
              {"  "}intercept(context: <typ>ExecutionContext</typ>, next:{" "}
              <typ>CallHandler</typ>) {"{"}
              {"\n"}
              {"    "}
              {kw("return")} next.handle().pipe({"\n"}
              {"      "}catchError(err {"\u21d2"} throwError(() {"\u21d2"}{" "}
              {kw("new")} <typ>BadGatewayException</typ>())),{"\n"}
              {"    "});{"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>

          <Section title="null → 空文字列への変換（グローバル適用例）">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              アプリ全体で <Code>null</Code> を <Code>''</Code> に変換するなど、
              横断的な処理をグローバル Interceptor で1か所に集約できます。
            </p>
            <CodeBlock>
              {kw("export class")} <typ>ExcludeNullInterceptor</typ>{" "}
              {kw("implements")} <typ>NestInterceptor</typ> {"{"}
              {"\n"}
              {"  "}intercept(context: <typ>ExecutionContext</typ>, next:{" "}
              <typ>CallHandler</typ>) {"{"}
              {"\n"}
              {"    "}
              {kw("return")} next.handle().pipe({"\n"}
              {"      "}map(value {"\u21d2"} value === {kw("null")} ?{" "}
              {str("''")} : value),{"\n"}
              {"    "});{"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>
        </div>
      )}

      {active === 3 && (
        <div>
          <Section title="3つのスコープでのバインド">
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                {
                  label: "コントローラスコープ",
                  color: theme.blue,
                  code: `${dec("@UseInterceptors")}(${typ("LoggingInterceptor")})\n${kw("export class")} ${typ("CatsController")} {}`,
                },
                {
                  label: "メソッドスコープ",
                  color: theme.purple,
                  code: `${dec("@Get")}()\n${dec("@UseInterceptors")}(${kw("new")} ${typ("LoggingInterceptor")}())\n${kw("async")} findAll() {}`,
                },
                {
                  label: "グローバルスコープ",
                  color: theme.accent,
                  code: `app.useGlobalInterceptors(${kw("new")} ${typ("LoggingInterceptor")}());`,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    border: `1px solid ${item.color}33`,
                    borderRadius: 10,
                    padding: 16,
                    background: item.color + "08",
                  }}
                >
                  <Tag color={item.color}>{item.label}</Tag>
                  <div
                    style={{
                      background: "#0a0e1a",
                      borderRadius: 8,
                      padding: "12px 16px",
                      fontFamily: "monospace",
                      fontSize: 12,
                      lineHeight: 1.9,
                      border: "1px solid #1e3a5f",
                      marginTop: 10,
                      whiteSpace: "pre",
                    }}
                  >
                    {item.code}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section title="DI対応のグローバル登録 (推奨)">
            <CodeBlock>
              {dec("@Module")}({"{"}
              {"\n"}
              {"  "}providers: [{"\n"}
              {"    "}
              {"{"}
              {"\n"}
              {"      "}provide: <typ>APP_INTERCEPTOR</typ>,{"\n"}
              {"      "}useClass: <typ>LoggingInterceptor</typ>,{"\n"}
              {"    "}
              {"}"},{"\n"}
              {"  "}],{"\n"}
              {"}"}){"\n"}
              {kw("export class")} <typ>AppModule</typ> {}
            </CodeBlock>
            <Hint type="hint">
              Interceptor はクラス渡しでも new
              インスタンス渡しでも使える。クラス渡しの方が DI が効いて Nest
              がインスタンスを管理する
            </Hint>
          </Section>
        </div>
      )}

      {active === 4 && (
        <div>
          <Section title="よく使う RxJS オペレータ">
            {[
              {
                op: "tap(fn)",
                color: theme.blue,
                desc: "ストリームを変化させずに副作用を実行。ロギングに最適",
              },
              {
                op: "map(fn)",
                color: theme.green,
                desc: "各値を変換して新しい Observable を作る。レスポンス変換に使う",
              },
              {
                op: "catchError(fn)",
                color: theme.accent,
                desc: "例外をキャッチして別の Observable に変換。例外マッピングに使う",
              },
              {
                op: "timeout(ms)",
                color: theme.yellow,
                desc: "指定時間内にレスポンスがなければタイムアウト例外を throw",
              },
              {
                op: "retry(n)",
                color: theme.purple,
                desc: "エラー時に指定回数リトライする",
              },
              {
                op: "of(value)",
                color: theme.blue,
                desc: "指定した値を持つ Observable を即座に作成。ハンドラをスキップしてキャッシュ値を返す",
              },
            ].map((item) => (
              <div
                key={item.op}
                style={{
                  display: "grid",
                  gridTemplateColumns: "160px 1fr",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: `1px solid ${theme.border}33`,
                  alignItems: "center",
                }}
              >
                <Code>{item.op}</Code>
                <span
                  style={{
                    fontSize: 12,
                    color: theme.textMuted,
                    lineHeight: 1.6,
                  }}
                >
                  <Tag color={item.color}>
                    {item.color === theme.blue && item.op.startsWith("of")
                      ? "stream"
                      : item.op.startsWith("tap")
                        ? "side-effect"
                        : item.op.startsWith("map")
                          ? "transform"
                          : item.op.startsWith("catch")
                            ? "error"
                            : item.op.startsWith("timeout")
                              ? "timing"
                              : item.op.startsWith("retry")
                                ? "resilience"
                                : "stream"}
                  </Tag>{" "}
                  {item.desc}
                </span>
              </div>
            ))}
          </Section>

          <Section title="タイムアウト Interceptor の例">
            <CodeBlock>
              {kw("import")} {"{"} Injectable, NestInterceptor,
              ExecutionContext, CallHandler, RequestTimeoutException {"}"}
              {"\n"}
              {"  "}
              {kw("from")} {str("'@nestjs/common'")};{"\n"}
              {kw("import")} {"{"} Observable, throwError, TimeoutError {"}"}{" "}
              {kw("from")} {str("'rxjs'")};{"\n"}
              {kw("import")} {"{"} catchError, timeout {"}"} {kw("from")}{" "}
              {str("'rxjs/operators'")};{"\n\n"}
              {dec("@Injectable")}(){"\n"}
              {kw("export class")} <typ>TimeoutInterceptor</typ>{" "}
              {kw("implements")} <typ>NestInterceptor</typ> {"{"}
              {"\n"}
              {"  "}intercept(context: <typ>ExecutionContext</typ>, next:{" "}
              <typ>CallHandler</typ>) {"{"}
              {"\n"}
              {"    "}
              {kw("return")} next.handle().pipe({"\n"}
              {"      "}timeout(5000),{"\n"}
              {"      "}catchError(err {"\u21d2"} {"{"}
              {"\n"}
              {"        "}
              {kw("if")} (err {kw("instanceof")} <typ>TimeoutError</typ>) {"{"}
              {"\n"}
              {"          "}
              {kw("throw new")} <typ>RequestTimeoutException</typ>();{"\n"}
              {"        "}
              {"}"}
              {"\n"}
              {"        "}
              {kw("return")} throwError(() {"\u21d2"} err);{"\n"}
              {"      "}
              {"}"},{"\n"}
              {"    "});{"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>
        </div>
      )}
    </div>
  );
}
