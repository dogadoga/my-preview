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
  "組み込みParam Decorator一覧",
  "カスタムDecorator実装",
  "Decorator合成",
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
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>
            Custom Decorators
          </h1>
          <Tag color={theme.accent}>図解</Tag>
          <Tag color={theme.purple}>Overview #10</Tag>
        </div>
        <p
          style={{
            color: theme.textMuted,
            fontSize: 13,
            marginTop: 8,
            marginLeft: 20,
          }}
        >
          docs.nestjs.com/custom-decorators をビジュアルで理解する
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
              NestJS は ES2016 デコレータをフル活用したフレームワークです。
              <Code>createParamDecorator</Code> でカスタム param
              デコレータを作ることで、
              <Code>request.user</Code>{" "}
              などをコントローラで直接受け取れる読みやすいコードになります。
              <Code>applyDecorators</Code>{" "}
              で複数デコレータを合成することもできます。
            </p>
          </Section>

          {/* 概念図: デコレータの変換 */}
          <Section title="カスタムデコレータが何を解決するか">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 60px 1fr",
                gap: 12,
                alignItems: "center",
              }}
            >
              {/* Before */}
              <div
                style={{
                  border: `1px solid ${theme.accent}33`,
                  borderRadius: 10,
                  padding: 16,
                  background: theme.accent + "06",
                }}
              >
                <Tag color={theme.accent}>Before (ボイラープレート)</Tag>
                <div
                  style={{
                    background: "#0a0e1a",
                    borderRadius: 8,
                    padding: "12px 16px",
                    fontFamily: "monospace",
                    fontSize: 11,
                    lineHeight: 1.9,
                    border: "1px solid #1e3a5f",
                    marginTop: 10,
                    whiteSpace: "pre",
                  }}
                >
                  {dec("@Get")}(){"\n"}
                  {kw("async")} findOne({dec("@Req")}() req) {"{"}
                  {"\n"}
                  {"  "}
                  {cmt("// 毎回 req.user を取り出す")}
                  {"\n"}
                  {"  "}
                  {kw("const")} user = req.user;{"\n"}
                  {"  "}console.log(user);{"\n"}
                  {"}"}
                </div>
              </div>
              {/* 矢印 */}
              <div
                style={{
                  textAlign: "center",
                  color: theme.green,
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                →
              </div>
              {/* After */}
              <div
                style={{
                  border: `1px solid ${theme.green}33`,
                  borderRadius: 10,
                  padding: 16,
                  background: theme.green + "06",
                }}
              >
                <Tag color={theme.green}>After (カスタムデコレータ)</Tag>
                <div
                  style={{
                    background: "#0a0e1a",
                    borderRadius: 8,
                    padding: "12px 16px",
                    fontFamily: "monospace",
                    fontSize: 11,
                    lineHeight: 1.9,
                    border: "1px solid #1e3a5f",
                    marginTop: 10,
                    whiteSpace: "pre",
                  }}
                >
                  {dec("@Get")}(){"\n"}
                  {kw("async")} findOne({dec("@User")}() user:{" "}
                  <typ>UserEntity</typ>) {"{"}
                  {"\n"}
                  {"  "}
                  {cmt("// @User() で直接取得できる")}
                  {"\n"}
                  {"  "}console.log(user);{"\n"}
                  {"}"}
                </div>
              </div>
            </div>
            <p style={{ color: theme.textMuted, fontSize: 11, marginTop: 10 }}>
              <Code>request.user</Code> を毎回手動で取り出す代わりに、
              <Code>@User()</Code> で宣言的に取得できる。 Controller
              全体で再利用でき、コードの可読性が上がる。
            </p>
          </Section>

          <Section title="ドキュメントアウトライン">
            {[
              {
                section: "Param decorators",
                color: theme.blue,
                desc: "NestJS 組み込みの param デコレータ一覧（@Body, @Query など）",
              },
              {
                section: "createParamDecorator",
                color: theme.accent,
                desc: "カスタム param デコレータの作り方。ExecutionContext から値を取得",
              },
              {
                section: "Passing data",
                color: theme.purple,
                desc: "デコレータに引数を渡す方法（@User('firstName') のようなキー指定）",
              },
              {
                section: "Working with pipes",
                color: theme.green,
                desc: "カスタムデコレータと Pipe を組み合わせてバリデーションする方法",
              },
              {
                section: "Decorator composition",
                color: theme.yellow,
                desc: "applyDecorators で複数デコレータを1つに合成する @Auth() パターン",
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
              <Code>request.user</Code> を返す <Code>@User()</Code>{" "}
              カスタムデコレータの最小実装
            </p>
            <CodeBlock>
              {kw("import")} {"{"} createParamDecorator, ExecutionContext {"}"}{" "}
              {kw("from")} {str("'@nestjs/common'")};{"\n\n"}
              {kw("export const")} User = createParamDecorator({"\n"}
              {"  "}(data: {kw("unknown")}, ctx: <typ>ExecutionContext</typ>){" "}
              {"\u21d2"} {"{"}
              {"\n"}
              {"    "}
              {kw("const")} request = ctx.switchToHttp().getRequest();{"\n"}
              {"    "}
              {kw("return")} request.user;{"\n"}
              {"  "}
              {"}"},{"\n"}
              );{"\n\n"}
              {cmt("// コントローラでの使い方")}
              {"\n"}
              {dec("@Get")}(){"\n"}
              {kw("async")} findOne({dec("@User")}() user: <typ>UserEntity</typ>
              ) {"{"}
              {"\n"}
              {"  "}console.log(user);{"\n"}
              {"}"}
            </CodeBlock>
          </Section>

          <Hint type="hint">
            初めて読む場合：「組み込みParam
            Decorator一覧」→「カスタムDecorator実装」→「Decorator合成」の順で読むと体系的に理解できる
          </Hint>
        </div>
      )}

      {active === 1 && (
        <div>
          <Section title="組み込みParam Decorator一覧">
            <p
              style={{
                color: theme.textDim,
                fontSize: 12,
                lineHeight: 1.7,
                marginBottom: 12,
              }}
            >
              NestJS が提供する param デコレータと、対応する Express / Fastify
              オブジェクトの一覧です。
            </p>
            {[
              { dec: "@Request(), @Req()", obj: "req", color: theme.blue },
              { dec: "@Response(), @Res()", obj: "res", color: theme.accent },
              { dec: "@Next()", obj: "next", color: theme.textMuted },
              { dec: "@Session()", obj: "req.session", color: theme.purple },
              {
                dec: "@Param(param?: string)",
                obj: "req.params / req.params[param]",
                color: theme.green,
              },
              {
                dec: "@Body(param?: string)",
                obj: "req.body / req.body[param]",
                color: theme.yellow,
              },
              {
                dec: "@Query(param?: string)",
                obj: "req.query / req.query[param]",
                color: theme.blue,
              },
              {
                dec: "@Headers(param?: string)",
                obj: "req.headers / req.headers[param]",
                color: theme.purple,
              },
              { dec: "@Ip()", obj: "req.ip", color: theme.green },
              { dec: "@HostParam()", obj: "req.hosts", color: theme.accent },
            ].map((item) => (
              <div
                key={item.dec}
                style={{
                  display: "grid",
                  gridTemplateColumns: "240px 1fr",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: `1px solid ${theme.border}33`,
                  alignItems: "center",
                }}
              >
                <Tag color={item.color}>{item.dec}</Tag>
                <Code>{item.obj}</Code>
              </div>
            ))}
          </Section>
        </div>
      )}

      {active === 2 && (
        <div>
          <Section title="基本的なカスタムDecorator">
            <CodeBlock>
              {kw("import")} {"{"} createParamDecorator, ExecutionContext {"}"}{" "}
              {kw("from")} {str("'@nestjs/common'")};{"\n\n"}
              {kw("export const")} User = createParamDecorator({"\n"}
              {"  "}(data: {kw("unknown")}, ctx: <typ>ExecutionContext</typ>){" "}
              {"\u21d2"} {"{"}
              {"\n"}
              {"    "}
              {kw("const")} request = ctx.switchToHttp().getRequest();{"\n"}
              {"    "}
              {kw("return")} request.user;{"\n"}
              {"  "}
              {"}"},{"\n"}
              );
            </CodeBlock>
          </Section>

          <Section title="引数を受け取るカスタムDecorator">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              <Code>data</Code>{" "}
              パラメータにデコレータ呼び出し時の引数が渡されます。
              <Code>@User('firstName')</Code>{" "}
              のようにプロパティキーを指定して部分的に取得できます。
            </p>
            <CodeBlock>
              {kw("import")} {"{"} createParamDecorator, ExecutionContext {"}"}{" "}
              {kw("from")} {str("'@nestjs/common'")};{"\n\n"}
              {kw("export const")} User = createParamDecorator({"\n"}
              {"  "}(data: {kw("string")}, ctx: <typ>ExecutionContext</typ>){" "}
              {"\u21d2"} {"{"}
              {"\n"}
              {"    "}
              {kw("const")} request = ctx.switchToHttp().getRequest();{"\n"}
              {"    "}
              {kw("const")} user = request.user;{"\n"}
              {"    "}
              {kw("return")} data ? user?.[data] : user;{" "}
              {cmt("// data がある場合は指定プロパティを返す")}
              {"\n"}
              {"  "}
              {"}"},{"\n"}
              );{"\n\n"}
              {cmt("// 使い方例: user オブジェクト全体を取得")}
              {"\n"}
              {dec("@Get")}() {kw("async")} findOne({dec("@User")}() user:{" "}
              <typ>UserEntity</typ>) {"{}"}
              {"\n\n"}
              {cmt("// 使い方例: firstName プロパティだけを取得")}
              {"\n"}
              {dec("@Get")}() {kw("async")} findOne({dec("@User")}(
              {str("'firstName'")}) firstName: {kw("string")}) {}
            </CodeBlock>
          </Section>

          <Section title="Pipe との組み合わせ">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              カスタムデコレータは組み込みデコレータ（<Code>@Body()</Code>{" "}
              など）と同様に Pipe を適用できます。
              <Code>validateCustomDecorators: true</Code>{" "}
              を忘れずに設定してください。
            </p>
            <CodeBlock>
              {dec("@Get")}(){"\n"}
              {kw("async")} findOne({"\n"}
              {"  "}
              {dec("@User")}({kw("new")} <typ>ValidationPipe</typ>({"{"}{" "}
              validateCustomDecorators: {kw("true")} {"}"}) ){"\n"}
              {"  "}user: <typ>UserEntity</typ>,{"\n"}) {"{"}
              {"\n"}
              {"  "}console.log(user);{"\n"}
              {"}"}
            </CodeBlock>
            <Hint type="warn">
              validateCustomDecorators オプションを true にしないと
              ValidationPipe はカスタムデコレータの引数を検証しない
            </Hint>
          </Section>
        </div>
      )}

      {active === 3 && (
        <div>
          <Section title="applyDecorators で複数デコレータを合成">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              認証関連のデコレータをすべて <Code>@Auth()</Code>{" "}
              に合成する例です。 毎回
              4つのデコレータを並べる代わりに、1行で記述できます。
            </p>
            <CodeBlock>
              {cmt("// auth.decorator.ts")}
              {"\n"}
              {kw("import")} {"{"} applyDecorators {"}"} {kw("from")}{" "}
              {str("'@nestjs/common'")};{"\n\n"}
              {kw("export function")} Auth(...roles: <typ>Role</typ>[]) {"{"}
              {"\n"}
              {"  "}
              {kw("return")} applyDecorators({"\n"}
              {"    "}SetMetadata({str("'roles'")}, roles),{"\n"}
              {"    "}
              <typ>UseGuards</typ>(<typ>AuthGuard</typ>, <typ>RolesGuard</typ>),
              {"\n"}
              {"    "}
              <typ>ApiBearerAuth</typ>(),{"\n"}
              {"    "}
              <typ>ApiUnauthorizedResponse</typ>({"{"} description:{" "}
              {str("'Unauthorized'")} {"}"}),{"\n"}
              {"  "});{"\n"}
              {"}"}
            </CodeBlock>
            <CodeBlock>
              {cmt("// コントローラでの使い方: 4つのデコレータが1行になる")}
              {"\n"}
              {dec("@Get")}({str("'users'")}){"\n"}
              {dec("@Auth")}({str("'admin'")}){"\n"}
              findAllUsers() {}
            </CodeBlock>
            <Hint type="warn">
              @nestjs/swagger の @ApiHideProperty()
              は合成非対応。applyDecorators と組み合わせても正しく動作しない
            </Hint>
          </Section>

          <Section title="合成デコレータのユースケース">
            {[
              {
                pattern: "@Auth(...roles)",
                color: theme.accent,
                desc: "認証 Guard + ロール設定 + Swagger認証ヘッダーを一括適用",
              },
              {
                pattern: "@Public()",
                color: theme.green,
                desc: "Guard をスキップする public エンドポイント用デコレータ",
              },
              {
                pattern: "@ApiPaginatedResponse()",
                color: theme.blue,
                desc: "Swagger のページネーションレスポンス定義を合成",
              },
              {
                pattern: "@Throttle()",
                color: theme.purple,
                desc: "レートリミット設定とログ記録を合成",
              },
            ].map((item) => (
              <div
                key={item.pattern}
                style={{
                  display: "grid",
                  gridTemplateColumns: "200px 1fr",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: `1px solid ${theme.border}33`,
                  alignItems: "start",
                }}
              >
                <Code>{item.pattern}</Code>
                <div>
                  <Tag color={item.color}>合成例</Tag>
                  <span
                    style={{
                      fontSize: 12,
                      color: theme.textMuted,
                      marginLeft: 8,
                      lineHeight: 1.6,
                    }}
                  >
                    {item.desc}
                  </span>
                </div>
              </div>
            ))}
          </Section>
        </div>
      )}

      {active === 4 && (
        <div>
          <Section title="createParamDecorator の型安全な使い方">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              TypeScript のジェネリクスを使って <Code>data</Code>{" "}
              の型を指定できます。
            </p>
            <CodeBlock>
              {cmt("// data の型を string に明示")}
              {"\n"}
              {kw("export const")} User = createParamDecorator{"<string>"}(
              {"\n"}
              {"  "}(data: {kw("string")}, ctx: <typ>ExecutionContext</typ>){" "}
              {"\u21d2"} {"{"}
              {"\n"}
              {"    "}
              {kw("const")} request = ctx.switchToHttp().getRequest();{"\n"}
              {"    "}
              {kw("return")} data ? request.user[data] : request.user;{"\n"}
              {"  "}
              {"}"},{"\n"}
              );
            </CodeBlock>
          </Section>

          <Section title="カスタムデコレータの用途まとめ">
            {[
              {
                situation: "request から特定のプロパティを取得したい",
                solution:
                  "createParamDecorator でカスタム param decorator を作る",
                color: theme.blue,
              },
              {
                situation: "プロパティのキーを引数で指定したい",
                solution: "data パラメータを活用（@User('email') など）",
                color: theme.green,
              },
              {
                situation: "値にバリデーションを適用したい",
                solution:
                  "Pipe をデコレータに渡す（validateCustomDecorators: true）",
                color: theme.purple,
              },
              {
                situation: "よく組み合わせるデコレータをまとめたい",
                solution: "applyDecorators で合成デコレータを作る",
                color: theme.accent,
              },
              {
                situation: "Guard と Metadata を連携させたい",
                solution:
                  "@Roles() + Reflector.createDecorator パターン（Guards章参照）",
                color: theme.yellow,
              },
            ].map((row, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                  padding: "12px 0",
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

          <Section title="Decorator とは（基礎）">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              ES2016 デコレータは「関数を返す式」です。<Code>@</Code>{" "}
              を付けてクラス・メソッド・プロパティの上に配置します。
              target（クラス/メソッド）、name（メソッド名）、descriptor（プロパティ記述子）を引数に取ります。
              NestJS
              はこの仕組みを徹底活用してフレームワーク全体を構成しています。
            </p>
            <Hint type="hint">
              JavaScript（Vanilla JS）では TypeScript
              のインターフェース消去の問題がないため、createParamDecorator
              の動作は同じだが型安全性が失われる
            </Hint>
          </Section>
        </div>
      )}
    </div>
  );
}
