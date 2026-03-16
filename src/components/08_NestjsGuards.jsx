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
  "Guard の実装",
  "ロールベース認可",
  "バインド方法",
  "注意点 & Tips",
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
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>Guards</h1>
          <Tag color={theme.accent}>図解</Tag>
          <Tag color={theme.purple}>Overview #8</Tag>
        </div>
        <p
          style={{
            color: theme.textMuted,
            fontSize: 13,
            marginTop: 8,
            marginLeft: 20,
          }}
        >
          docs.nestjs.com/guards をビジュアルで理解する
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
              Guard は <Code>@Injectable()</Code> + <Code>CanActivate</Code>{" "}
              インターフェースを持つクラスです。
              リクエストがルートハンドラに到達できるかどうかを{" "}
              <strong style={{ color: theme.text }}>実行時の条件</strong>
              （権限・ロール・ACLなど）に基づいて決定します。
            </p>
          </Section>

          {/* 概念図: リクエスト処理フロー */}
          <Section title="Guard の実行タイミング（リクエストライフサイクル）">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                flexWrap: "wrap",
              }}
            >
              {[
                { label: "Middleware", color: theme.textMuted, icon: "🔗" },
                {
                  label: "Guard",
                  color: theme.accent,
                  icon: "🛡️",
                  highlight: true,
                },
                { label: "Interceptor (前)", color: theme.blue, icon: "🔄" },
                { label: "Pipe", color: theme.purple, icon: "🔧" },
                { label: "Controller", color: theme.green, icon: "🎯" },
              ].map((s, i, arr) => (
                <div key={i} style={{ display: "flex", alignItems: "center" }}>
                  <div
                    style={{
                      background: s.highlight ? s.color + "22" : s.color + "11",
                      border: `${s.highlight ? 2 : 1}px solid ${s.color}${s.highlight ? "88" : "33"}`,
                      borderRadius: 10,
                      padding: "12px 14px",
                      textAlign: "center",
                      minWidth: 90,
                    }}
                  >
                    <div style={{ fontSize: 18 }}>{s.icon}</div>
                    <div
                      style={{
                        color: s.highlight ? s.color : theme.textMuted,
                        fontWeight: s.highlight ? 700 : 400,
                        fontSize: 11,
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                  {i < arr.length - 1 && (
                    <div
                      style={{
                        color: theme.textMuted,
                        fontSize: 16,
                        margin: "0 4px",
                      }}
                    >
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
            <p style={{ color: theme.textMuted, fontSize: 11, marginTop: 12 }}>
              Guard は Middleware の後、Interceptor や Pipe より前に実行される。
              <Code>canActivate()</Code> が false を返すと Nest は自動的に 403
              ForbiddenException を返す。
            </p>
          </Section>

          <Section title="ドキュメントアウトライン">
            {[
              {
                section: "Authorization guard",
                color: theme.blue,
                desc: "AuthGuard の基本実装。canActivate() の仕組み",
              },
              {
                section: "Execution context",
                color: theme.purple,
                desc: "ExecutionContext から Request を取得する方法",
              },
              {
                section: "Role-based authentication",
                color: theme.green,
                desc: "RolesGuard の実装。Reflector でメタデータを読む",
              },
              {
                section: "Binding guards",
                color: theme.accent,
                desc: "@UseGuards() でコントローラ / メソッド / グローバルに適用",
              },
              {
                section: "Setting roles per handler",
                color: theme.yellow,
                desc: "@Roles() カスタムデコレータでハンドラごとにロールを設定",
              },
              {
                section: "Putting it all together",
                color: theme.blue,
                desc: "Reflector で取得したロールとリクエストユーザーを照合する完全実装",
              },
            ].map((item, i) => (
              <div
                key={i}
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

          <Section title="最小構成の例">
            <p
              style={{
                fontSize: 13,
                color: theme.textDim,
                lineHeight: 1.8,
                marginBottom: 4,
              }}
            >
              JWT トークンを検証して認可を行う最小 AuthGuard パターン
            </p>
            <CodeBlock>
              {kw("import")} {"{"} Injectable, CanActivate, ExecutionContext{" "}
              {"}"} {kw("from")} {str("'@nestjs/common'")};{"\n"}
              {kw("import")} {"{"} Observable {"}"} {kw("from")} {str("'rxjs'")}
              ;{"\n\n"}
              {dec("@Injectable")}(){"\n"}
              {kw("export class")} <typ>AuthGuard</typ> {kw("implements")}{" "}
              <typ>CanActivate</typ> {"{"}
              {"\n"}
              {"  "}canActivate({"\n"}
              {"    "}context: <typ>ExecutionContext</typ>,{"\n"}
              {"  "}): {kw("boolean")} | <typ>Promise</typ>
              {"<"}
              {kw("boolean")}
              {">"} | <typ>Observable</typ>
              {"<"}
              {kw("boolean")}
              {">"} {"{"}
              {"\n"}
              {"    "}
              {kw("const")} request = context.switchToHttp().getRequest();{"\n"}
              {"    "}
              {kw("return")} validateRequest(request);{" "}
              {cmt("// true → 許可 / false → 拒否")}
              {"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>

          <Hint type="hint">
            初めて読む場合：01(AuthGuard) → 04(Binding) → 03+05(ロールベース)
            の順で読むと体系的に理解できる
          </Hint>
          <Hint type="tip">
            Middleware との違い：Middleware は次のハンドラを知らないが、Guard は
            ExecutionContext 経由で実行されるハンドラの情報にアクセスできる
          </Hint>
        </div>
      )}

      {active === 1 && (
        <div>
          <Section title="CanActivate インターフェース">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              すべての Guard は <Code>canActivate()</Code>{" "}
              メソッドを実装する必要があります。 このメソッドは{" "}
              <Code>boolean</Code>、<Code>Promise&lt;boolean&gt;</Code>、
              <Code>Observable&lt;boolean&gt;</Code> のいずれかを返します。
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                marginTop: 12,
              }}
            >
              <div
                style={{
                  border: `1px solid ${theme.green}33`,
                  borderRadius: 8,
                  padding: 14,
                  background: theme.green + "08",
                }}
              >
                <Tag color={theme.green}>true を返す</Tag>
                <p
                  style={{
                    color: theme.textDim,
                    fontSize: 12,
                    lineHeight: 1.7,
                    marginTop: 8,
                  }}
                >
                  リクエストの処理を許可する。次のハンドラに進む。
                </p>
              </div>
              <div
                style={{
                  border: `1px solid ${theme.accent}33`,
                  borderRadius: 8,
                  padding: 14,
                  background: theme.accent + "08",
                }}
              >
                <Tag color={theme.accent}>false を返す</Tag>
                <p
                  style={{
                    color: theme.textDim,
                    fontSize: 12,
                    lineHeight: 1.7,
                    marginTop: 8,
                  }}
                >
                  リクエストを拒否する。Nest が自動的に 403 ForbiddenException
                  を返す。
                </p>
              </div>
            </div>
          </Section>

          <Section title="ExecutionContext の使い方">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              <Code>ExecutionContext</Code> は <Code>ArgumentsHost</Code>{" "}
              を継承しており、
              現在の実行プロセスに関する詳細情報を提供します。HTTP / WebSockets
              / Microservices すべてで動作します。
            </p>
            <CodeBlock>
              {cmt("// HTTP コンテキストで Request オブジェクトを取得")}
              {"\n"}
              {kw("const")} request = context.switchToHttp().getRequest();
              {"\n\n"}
              {cmt(
                "// 実行されるハンドラの情報を取得（メタデータ読み取りに使う）",
              )}
              {"\n"}
              {kw("const")} handler = context.getHandler();{"\n"}
              {kw("const")} classRef = context.getClass();
            </CodeBlock>
          </Section>

          <Section title="独自例外を throw する場合">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              false を返す代わりに独自の例外を throw することもできます。 throw
              された例外は例外レイヤーで処理されます。
            </p>
            <CodeBlock>
              {cmt("// false を返すと自動的に 403 になる")}
              {"\n"}
              {kw("if")} (!isAuthorized) {kw("return false")};{"\n\n"}
              {cmt(
                "// 明示的に例外を throw すると任意のステータスコードを返せる",
              )}
              {"\n"}
              {kw("if")} (!isAuthorized) {kw("throw new")}{" "}
              <typ>UnauthorizedException</typ>();
            </CodeBlock>
          </Section>
        </div>
      )}

      {active === 2 && (
        <div>
          <Section title="ロールベース認可の完全実装">
            <p
              style={{
                color: theme.textDim,
                fontSize: 13,
                lineHeight: 1.8,
                marginBottom: 8,
              }}
            >
              <Code>Reflector.createDecorator</Code>{" "}
              でカスタムデコレータを作り、 Guard の中で <Code>Reflector</Code>{" "}
              を使ってメタデータを読み取る2段構成です。
            </p>

            <p
              style={{
                color: theme.textDim,
                fontSize: 12,
                marginBottom: 4,
                fontWeight: 600,
              }}
            >
              Step 1: @Roles() デコレータの作成
            </p>
            <CodeBlock>
              {cmt("// roles.decorator.ts")}
              {"\n"}
              {kw("import")} {"{"} Reflector {"}"} {kw("from")}{" "}
              {str("'@nestjs/core'")};{"\n\n"}
              {kw("export const")} Roles = <typ>Reflector</typ>.createDecorator
              {"<"}
              {kw("string")}[]{">"}
              {"\u0028\u0029"};
            </CodeBlock>

            <p
              style={{
                color: theme.textDim,
                fontSize: 12,
                marginBottom: 4,
                marginTop: 16,
                fontWeight: 600,
              }}
            >
              Step 2: Controller でロールを指定
            </p>
            <CodeBlock>
              {dec("@Post")}(){"\n"}
              {dec("@Roles")}([{str("'admin'")}]){"\n"}
              {kw("async")} create({dec("@Body")}() createCatDto:{" "}
              <typ>CreateCatDto</typ>) {}
            </CodeBlock>

            <p
              style={{
                color: theme.textDim,
                fontSize: 12,
                marginBottom: 4,
                marginTop: 16,
                fontWeight: 600,
              }}
            >
              Step 3: RolesGuard の実装
            </p>
            <CodeBlock>
              {kw("import")} {"{"} Injectable, CanActivate, ExecutionContext{" "}
              {"}"} {kw("from")} {str("'@nestjs/common'")};{"\n"}
              {kw("import")} {"{"} Reflector {"}"} {kw("from")}{" "}
              {str("'@nestjs/core'")};{"\n"}
              {kw("import")} {"{"} Roles {"}"} {kw("from")}{" "}
              {str("'./roles.decorator'")};{"\n\n"}
              {dec("@Injectable")}(){"\n"}
              {kw("export class")} <typ>RolesGuard</typ> {kw("implements")}{" "}
              <typ>CanActivate</typ> {"{"}
              {"\n"}
              {"  "}
              {kw("constructor")}({kw("private")} reflector:{" "}
              <typ>Reflector</typ>) {}
              {"\n\n"}
              {"  "}canActivate(context: <typ>ExecutionContext</typ>):{" "}
              {kw("boolean")} {"{"}
              {"\n"}
              {"    "}
              {kw("const")} roles = {kw("this")}.reflector.get(Roles,
              context.getHandler());{"\n"}
              {"    "}
              {kw("if")} (!roles) {kw("return true")};{" "}
              {cmt("// @Roles なしのハンドラは許可")}
              {"\n"}
              {"    "}
              {kw("const")} request = context.switchToHttp().getRequest();{"\n"}
              {"    "}
              {kw("const")} user = request.user;{"\n"}
              {"    "}
              {kw("return")} matchRoles(roles, user.roles);{"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>

          <Hint type="hint">
            @SetMetadata() を直接使う Low-level
            アプローチもある。Reflector.createDecorator の方が型安全で推奨
          </Hint>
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
                  code: `${dec("@Controller")}(${str("'cats'")})\n${dec("@UseGuards")}(${typ("RolesGuard")})\n${kw("export class")} ${typ("CatsController")} {}`,
                },
                {
                  label: "メソッドスコープ",
                  color: theme.purple,
                  code: `${dec("@Post")}()\n${dec("@UseGuards")}(${kw("new")} ${typ("RolesGuard")}())\n${kw("async")} create() {}`,
                },
                {
                  label: "グローバルスコープ",
                  color: theme.accent,
                  code: `${kw("const")} app = ${kw("await")} ${typ("NestFactory")}.create(${typ("AppModule")});\napp.useGlobalGuards(${kw("new")} ${typ("RolesGuard")}());`,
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
              {"      "}provide: <typ>APP_GUARD</typ>,{" "}
              {cmt("// @nestjs/core から import")}
              {"\n"}
              {"      "}useClass: <typ>RolesGuard</typ>,{"\n"}
              {"    "}
              {"}"},{"\n"}
              {"  "}],{"\n"}
              {"}"}){"\n"}
              {kw("export class")} <typ>AppModule</typ> {}
            </CodeBlock>
            <Hint type="tip">
              useGlobalGuards() はモジュール外なので DI 不可。Reflector を
              inject したい場合は APP_GUARD での登録が必須
            </Hint>
          </Section>
        </div>
      )}

      {active === 4 && (
        <div>
          <Section title="Middleware vs Guard">
            {[
              {
                aspect: "実行タイミング",
                middleware: "Guard より前",
                guard: "Middleware の後、Interceptor より前",
              },
              {
                aspect: "ExecutionContext",
                middleware: "次のハンドラを知らない",
                guard: "getHandler() でハンドラ情報にアクセスできる",
              },
              {
                aspect: "主なユースケース",
                middleware:
                  "トークン検証、request オブジェクトへのプロパティ付与",
                guard: "認可（Authorization）、ACL、ロールチェック",
              },
              {
                aspect: "DI の利用",
                middleware: "利用可能",
                guard: "利用可能（APP_GUARD で登録すればグローバルでも）",
              },
            ].map((row, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "160px 1fr 1fr",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: `1px solid ${theme.border}33`,
                  alignItems: "start",
                }}
              >
                <Tag color={theme.yellow}>{row.aspect}</Tag>
                <span
                  style={{
                    fontSize: 12,
                    color: theme.textMuted,
                    lineHeight: 1.6,
                  }}
                >
                  <span style={{ color: theme.blue }}>Middleware: </span>
                  {row.middleware}
                </span>
                <span
                  style={{
                    fontSize: 12,
                    color: theme.textMuted,
                    lineHeight: 1.6,
                  }}
                >
                  <span style={{ color: theme.accent }}>Guard: </span>
                  {row.guard}
                </span>
              </div>
            ))}
          </Section>

          <Section title="Guard が返す 403 のデフォルトレスポンス">
            <CodeBlock>
              {cmt("// canActivate() が false を返した場合の自動レスポンス")}
              {"\n"}
              {"{"}
              {"\n"}
              {"  "}
              {str('"statusCode"')}: 403,{"\n"}
              {"  "}
              {str('"message"')}: {str('"Forbidden resource"')},{"\n"}
              {"  "}
              {str('"error"')}: {str('"Forbidden"')}
              {"\n"}
              {"}"}
            </CodeBlock>
            <Hint type="warn">
              ハイブリッドアプリでは useGlobalGuards() が Gateway と
              Microservices に適用されない。APP_GUARD
              での登録か、各コンテキストで明示的に設定する必要がある
            </Hint>
          </Section>
        </div>
      )}
    </div>
  );
}
