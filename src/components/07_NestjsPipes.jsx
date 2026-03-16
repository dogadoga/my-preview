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
  "組み込みPipe一覧",
  "カスタムPipe",
  "バリデーション",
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
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>Pipes</h1>
          <Tag color={theme.accent}>図解</Tag>
          <Tag color={theme.purple}>Overview #7</Tag>
        </div>
        <p
          style={{
            color: theme.textMuted,
            fontSize: 13,
            marginTop: 8,
            marginLeft: 20,
          }}
        >
          docs.nestjs.com/pipes をビジュアルで理解する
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
              Pipe は <Code>@Injectable()</Code> + <Code>PipeTransform</Code>{" "}
              インターフェースを持つクラスです。
              ルートハンドラが呼ばれる直前に引数を{" "}
              <strong style={{ color: theme.text }}>
                変換（transformation）
              </strong>{" "}
              または
              <strong style={{ color: theme.text }}>
                検証（validation）
              </strong>{" "}
              します。
            </p>
          </Section>

          {/* 概念図 */}
          <Section title="Pipe の処理タイミング">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                flexWrap: "wrap",
              }}
            >
              {[
                {
                  label: "Request",
                  color: theme.blue,
                  icon: "📥",
                  desc: "クライアントからの入力",
                },
                {
                  label: "Pipe",
                  color: theme.accent,
                  icon: "🔧",
                  desc: "変換 / 検証",
                },
                {
                  label: "Controller",
                  color: theme.green,
                  icon: "🎯",
                  desc: "変換済み引数を受け取る",
                },
                {
                  label: "Response",
                  color: theme.purple,
                  icon: "📤",
                  desc: "処理結果を返す",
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
                      minWidth: 100,
                    }}
                  >
                    <div style={{ fontSize: 20 }}>{s.icon}</div>
                    <div
                      style={{ color: s.color, fontWeight: 700, fontSize: 12 }}
                    >
                      {s.label}
                    </div>
                    <div style={{ color: theme.textMuted, fontSize: 11 }}>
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
              Pipe は例外ゾーン内で動作する。Pipe が例外を throw すると
              Controller メソッドは実行されない。
            </p>
          </Section>

          <Section title="2つのユースケース">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
              }}
            >
              <div
                style={{
                  border: `1px solid ${theme.blue}33`,
                  borderRadius: 10,
                  padding: 16,
                  background: theme.blue + "08",
                }}
              >
                <Tag color={theme.blue}>transformation</Tag>
                <p
                  style={{
                    color: theme.textDim,
                    fontSize: 12,
                    lineHeight: 1.8,
                    marginTop: 8,
                  }}
                >
                  入力データを目的の形式に変換する。例：文字列 → 数値、文字列 →
                  UUID 検証。
                  <Code>ParseIntPipe</Code> や <Code>ParseUUIDPipe</Code>{" "}
                  がこのパターン。
                </p>
              </div>
              <div
                style={{
                  border: `1px solid ${theme.green}33`,
                  borderRadius: 10,
                  padding: 16,
                  background: theme.green + "08",
                }}
              >
                <Tag color={theme.green}>validation</Tag>
                <p
                  style={{
                    color: theme.textDim,
                    fontSize: 12,
                    lineHeight: 1.8,
                    marginTop: 8,
                  }}
                >
                  入力データが有効なら変更せずに通す。無効なら例外を throw
                  する。
                  <Code>ValidationPipe</Code> + class-validator がこのパターン。
                </p>
              </div>
            </div>
          </Section>

          <Section title="ドキュメントアウトライン">
            {[
              {
                section: "Built-in pipes",
                color: theme.blue,
                desc: "ParseIntPipe など10種の組み込みPipe一覧",
              },
              {
                section: "Binding pipes",
                color: theme.accent,
                desc: "パラメータ・メソッド・コントローラ・グローバルでのバインド方法",
              },
              {
                section: "Custom pipes",
                color: theme.purple,
                desc: "PipeTransform を実装したカスタムPipeの作り方",
              },
              {
                section: "Schema based validation",
                color: theme.green,
                desc: "Zod を使ったスキーマベースバリデーション",
              },
              {
                section: "Class validator",
                color: theme.yellow,
                desc: "class-validator + class-transformer を使ったデコレータバリデーション",
              },
              {
                section: "Global scoped pipes",
                color: theme.blue,
                desc: "app.useGlobalPipes() とDI対応のモジュール登録",
              },
              {
                section: "Built-in ValidationPipe",
                color: theme.green,
                desc: "Nestが提供する高機能なValidationPipeのオプション",
              },
              {
                section: "Transformation use case",
                color: theme.accent,
                desc: "DefaultValuePipe などの変換パターン",
              },
            ].map((item, i) => (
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
              <Code>ParseIntPipe</Code> をパラメータにバインドして文字列 →
              数値変換を行う最小パターン
            </p>
            <CodeBlock>
              {kw("import")} {"{"} Controller, Get, Param, ParseIntPipe {"}"}{" "}
              {kw("from")} {str("'@nestjs/common'")};{"\n"}
              {kw("import")} {"{"} CatsService {"}"} {kw("from")}{" "}
              {str("'./cats.service'")};{"\n\n"}
              {dec("@Controller")}({str("'cats'")}){"\n"}
              {kw("export class")} <typ>CatsController</typ> {"{"}
              {"\n"}
              {"  "}
              {kw("constructor")}({kw("private")} catsService:{" "}
              <typ>CatsService</typ>) {}
              {"\n\n"}
              {"  "}
              {dec("@Get")}({str("':id'")}){"\n"}
              {"  "}
              {kw("async")} findOne({dec("@Param")}({str("'id'")},{" "}
              <typ>ParseIntPipe</typ>) id: {kw("number")}) {"{"}
              {"\n"}
              {"    "}
              {kw("return")} {kw("this")}.catsService.findOne(id);{"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>

          <Hint type="hint">
            初めて読む場合：01(Built-in一覧) → 02(Binding) →
            「バリデーション」タブ の順が理解しやすい
          </Hint>
          <Hint type="tip">
            実際のプロジェクトでは built-in の ValidationPipe を global
            に設定するだけで大半のケースをカバーできる
          </Hint>
        </div>
      )}

      {active === 1 && (
        <div>
          <Section title="組み込みPipe一覧 (@nestjs/common からインポート)">
            {[
              {
                name: "ValidationPipe",
                category: "validation",
                desc: "class-validator で DTO を検証する最強Pipe",
              },
              {
                name: "ParseIntPipe",
                category: "transform",
                desc: "文字列 → integer。変換失敗で BadRequest",
              },
              {
                name: "ParseFloatPipe",
                category: "transform",
                desc: "文字列 → float",
              },
              {
                name: "ParseBoolPipe",
                category: "transform",
                desc: "文字列 → boolean（'true'/'false'）",
              },
              {
                name: "ParseArrayPipe",
                category: "transform",
                desc: "文字列 → 配列。区切り文字を指定可",
              },
              {
                name: "ParseUUIDPipe",
                category: "transform",
                desc: "UUID v3/v4/v5 を検証。バージョン指定可",
              },
              {
                name: "ParseEnumPipe",
                category: "transform",
                desc: "値が指定の Enum に含まれるか検証",
              },
              {
                name: "ParseDatePipe",
                category: "transform",
                desc: "文字列 → Date オブジェクト",
              },
              {
                name: "DefaultValuePipe",
                category: "transform",
                desc: "undefined の場合にデフォルト値を設定",
              },
              {
                name: "ParseFilePipe",
                category: "validation",
                desc: "アップロードファイルを検証・変換",
              },
            ].map((pipe) => (
              <div
                key={pipe.name}
                style={{
                  display: "grid",
                  gridTemplateColumns: "180px 100px 1fr",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: `1px solid ${theme.border}33`,
                  alignItems: "center",
                }}
              >
                <Code>{pipe.name}</Code>
                <Tag
                  color={
                    pipe.category === "validation" ? theme.green : theme.blue
                  }
                >
                  {pipe.category}
                </Tag>
                <span style={{ fontSize: 12, color: theme.textMuted }}>
                  {pipe.desc}
                </span>
              </div>
            ))}
          </Section>

          <Section title="ParseIntPipe の使用例">
            <CodeBlock>
              {cmt("// パラメータに直接バインド")}
              {"\n"}
              {dec("@Get")}({str("':id'")}){"\n"}
              {kw("async")} findOne({dec("@Param")}({str("'id'")},{" "}
              <typ>ParseIntPipe</typ>) id: {kw("number")}) {}
              {"\n\n"}
              {cmt("// オプションを渡す場合はインスタンス渡し")}
              {"\n"}
              {dec("@Get")}({str("':id'")}){"\n"}
              {kw("async")} findOne({"\n"}
              {"  "}
              {dec("@Param")}({str("'id'")}, {kw("new")} <typ>ParseIntPipe</typ>
              ({"{"} errorHttpStatusCode: <typ>HttpStatus</typ>.NOT_ACCEPTABLE{" "}
              {"}"}) ){"\n"}
              {"  "}id: {kw("number")},{"\n"}) {}
              {"\n\n"}
              {cmt("// クエリパラメータにも同様に使える")}
              {"\n"}
              {dec("@Get")}(){"\n"}
              {kw("async")} findOne({dec("@Query")}({str("'id'")},{" "}
              <typ>ParseIntPipe</typ>) id: {kw("number")}) {}
            </CodeBlock>
          </Section>
        </div>
      )}

      {active === 2 && (
        <div>
          <Section title="カスタムPipe: PipeTransform を実装する">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              すべての Pipe は <Code>transform(value, metadata)</Code>{" "}
              メソッドを実装する必要があります。
              <Code>value</Code> は処理対象の引数、<Code>metadata</Code>{" "}
              は型情報などのメタデータです。
            </p>
            <CodeBlock>
              {kw("import")} {"{"} PipeTransform, Injectable, ArgumentMetadata{" "}
              {"}"} {kw("from")} {str("'@nestjs/common'")};{"\n\n"}
              {dec("@Injectable")}(){"\n"}
              {kw("export class")} <typ>ValidationPipe</typ> {kw("implements")}{" "}
              <typ>PipeTransform</typ> {"{"}
              {"\n"}
              {"  "}transform(value: {kw("any")}, metadata:{" "}
              <typ>ArgumentMetadata</typ>) {"{"}
              {"\n"}
              {"    "}
              {kw("return")} value; {cmt("// 最小実装: そのままの値を返す")}
              {"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>

          <Section title="ArgumentMetadata の構造">
            {[
              {
                prop: "type",
                type: "'body' | 'query' | 'param' | 'custom'",
                desc: "引数の種類（@Body, @Query, @Param など）",
              },
              {
                prop: "metatype",
                type: "Type<unknown> | undefined",
                desc: "引数の型情報（TypeScriptの型。JSでは undefined）",
              },
              {
                prop: "data",
                type: "string | undefined",
                desc: "デコレータに渡した文字列（@Body('name') の 'name'）",
              },
            ].map((item) => (
              <div
                key={item.prop}
                style={{
                  display: "grid",
                  gridTemplateColumns: "100px 220px 1fr",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: `1px solid ${theme.border}33`,
                  alignItems: "start",
                }}
              >
                <Code>{item.prop}</Code>
                <Code>{item.type}</Code>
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
            <Hint type="warn">
              TypeScript の interface は transpile 時に消えるため、metatype が
              interface の場合は Object になる
            </Hint>
          </Section>

          <Section title="Zod を使ったスキーマバリデーションPipe">
            <CodeBlock>
              {kw("import")} {"{"} PipeTransform, ArgumentMetadata,
              BadRequestException {"}"} {kw("from")} {str("'@nestjs/common'")};
              {"\n"}
              {kw("import")} {"{"} ZodSchema {"}"} {kw("from")} {str("'zod'")};
              {"\n\n"}
              {kw("export class")} <typ>ZodValidationPipe</typ>{" "}
              {kw("implements")} <typ>PipeTransform</typ> {"{"}
              {"\n"}
              {"  "}
              {kw("constructor")}({kw("private")} schema: <typ>ZodSchema</typ>){" "}
              {}
              {"\n\n"}
              {"  "}transform(value: {kw("unknown")}, metadata:{" "}
              <typ>ArgumentMetadata</typ>) {"{"}
              {"\n"}
              {"    "}
              {kw("try")} {"{"}
              {"\n"}
              {"      "}
              {kw("return")} {kw("this")}.schema.parse(value);{"\n"}
              {"    "} {"}"} {kw("catch")} {"{"}
              {"\n"}
              {"      "}
              {kw("throw new")} <typ>BadRequestException</typ>(
              {str("'Validation failed'")});{"\n"}
              {"    "}
              {"}"}
              {"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
            </CodeBlock>
            <Hint type="hint">
              使い方:{" "}
              <Code>@UsePipes(new ZodValidationPipe(createCatSchema))</Code>{" "}
              をメソッドに付与する
            </Hint>
          </Section>
        </div>
      )}

      {active === 3 && (
        <div>
          <Section title="class-validator を使ったDTOバリデーション">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              <Code>class-validator</Code> + <Code>class-transformer</Code>{" "}
              を組み合わせると、 DTO クラス自体がバリデーションの定義を持つ
              Single Source of Truth パターンになります。
            </p>
            <CodeBlock>
              {cmt("// 1. DTO に class-validator デコレータを付与")}
              {"\n"}
              {kw("import")} {"{"} IsString, IsInt {"}"} {kw("from")}{" "}
              {str("'class-validator'")};{"\n\n"}
              {kw("export class")} <typ>CreateCatDto</typ> {"{"}
              {"\n"}
              {"  "}
              {dec("@IsString")}(){"\n"}
              {"  "}name: {kw("string")};{"\n\n"}
              {"  "}
              {dec("@IsInt")}(){"\n"}
              {"  "}age: {kw("number")};{"\n\n"}
              {"  "}
              {dec("@IsString")}(){"\n"}
              {"  "}breed: {kw("string")};{"\n"}
              {"}"}
            </CodeBlock>
            <CodeBlock>
              {cmt(
                "// 2. ValidationPipe の実装（class-transformer で型付きオブジェクトに変換）",
              )}
              {"\n"}
              {kw("import")} {"{"} PipeTransform, Injectable, ArgumentMetadata,
              BadRequestException {"}"} {kw("from")} {str("'@nestjs/common'")};
              {"\n"}
              {kw("import")} {"{"} validate {"}"} {kw("from")}{" "}
              {str("'class-validator'")};{"\n"}
              {kw("import")} {"{"} plainToInstance {"}"} {kw("from")}{" "}
              {str("'class-transformer'")};{"\n\n"}
              {dec("@Injectable")}(){"\n"}
              {kw("export class")} <typ>ValidationPipe</typ> {kw("implements")}{" "}
              <typ>PipeTransform</typ>
              {"<"}
              {kw("any")}
              {">"} {"{"}
              {"\n"}
              {"  "}
              {kw("async")} transform(value: {kw("any")}, {"{"} metatype {"}"}:{" "}
              <typ>ArgumentMetadata</typ>) {"{"}
              {"\n"}
              {"    "}
              {kw("if")} (!metatype || !{kw("this")}.toValidate(metatype)){" "}
              {kw("return")} value;{"\n"}
              {"    "}
              {kw("const")} object = plainToInstance(metatype, value);{"\n"}
              {"    "}
              {kw("const")} errors = {kw("await")} validate(object);{"\n"}
              {"    "}
              {kw("if")} (errors.length {">"} 0) {kw("throw new")}{" "}
              <typ>BadRequestException</typ>({str("'Validation failed'")});
              {"\n"}
              {"    "}
              {kw("return")} value;{"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"  "}
              {kw("private")} toValidate(metatype: <typ>Function</typ>):{" "}
              {kw("boolean")} {"{"}
              {"\n"}
              {"    "}
              {kw("const")} types: <typ>Function</typ>[] = [String, Boolean,
              Number, Array, Object];{"\n"}
              {"    "}
              {kw("return")} !types.includes(metatype);{"\n"}
              {"  "}
              {"}"}
              {"\n"}
              {"}"}
            </CodeBlock>
          </Section>

          <Section title="グローバル ValidationPipe (推奨)">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.8 }}>
              実際のプロジェクトでは <Code>app.useGlobalPipes()</Code>{" "}
              でグローバルに設定するのが一般的です。 Nest 組み込みの{" "}
              <Code>ValidationPipe</Code> を使えばカスタム実装は不要です。
            </p>
            <CodeBlock>
              {cmt("// main.ts")}
              {"\n"}
              {kw("async function")} bootstrap() {"{"}
              {"\n"}
              {"  "}
              {kw("const")} app = {kw("await")} <typ>NestFactory</typ>.create(
              <typ>AppModule</typ>);{"\n"}
              {"  "}app.useGlobalPipes({kw("new")} <typ>ValidationPipe</typ>());
              {"\n"}
              {"  "}
              {kw("await")} app.listen(process.env.PORT ?? 3000);{"\n"}
              {"}"}
            </CodeBlock>
            <Hint type="tip">
              DI を利用する場合は APP_PIPE トークンでモジュールから登録する
            </Hint>
          </Section>
        </div>
      )}

      {active === 4 && (
        <div>
          <Section title="スコープの種類と優先順位">
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                {
                  scope: "パラメータスコープ",
                  dec: "@Param('id', ParseIntPipe)",
                  color: theme.green,
                  desc: "特定パラメータだけに適用。最も細かい制御",
                },
                {
                  scope: "メソッドスコープ",
                  dec: "@UsePipes(ValidationPipe)",
                  color: theme.blue,
                  desc: "ルートハンドラ全体に適用",
                },
                {
                  scope: "コントローラスコープ",
                  dec: "@UsePipes(ValidationPipe)",
                  color: theme.purple,
                  desc: "コントローラの全ハンドラに適用",
                },
                {
                  scope: "グローバルスコープ",
                  dec: "app.useGlobalPipes()",
                  color: theme.accent,
                  desc: "アプリ全体に適用。最も広い範囲",
                },
              ].map((item) => (
                <div
                  key={item.scope}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "160px 1fr 200px",
                    gap: 12,
                    padding: "12px 16px",
                    borderRadius: 8,
                    background: item.color + "08",
                    border: `1px solid ${item.color}33`,
                    alignItems: "center",
                  }}
                >
                  <Tag color={item.color}>{item.scope}</Tag>
                  <Code>{item.dec}</Code>
                  <span style={{ fontSize: 11, color: theme.textMuted }}>
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="DefaultValuePipe: デフォルト値の設定">
            <CodeBlock>
              {dec("@Get")}(){"\n"}
              {kw("async")} findAll({"\n"}
              {"  "}
              {dec("@Query")}({str("'page'")}, {kw("new")}{" "}
              <typ>DefaultValuePipe</typ>(1), <typ>ParseIntPipe</typ>) page:{" "}
              {kw("number")},{"\n"}
              {"  "}
              {dec("@Query")}({str("'limit'")}, {kw("new")}{" "}
              <typ>DefaultValuePipe</typ>(10), <typ>ParseIntPipe</typ>) limit:{" "}
              {kw("number")},{"\n"}) {"{"}
              {"\n"}
              {"  "}
              {kw("return")} {kw("this")}.service.findAll({"{"} page, limit{" "}
              {"}"});{"\n"}
              {"}"}
            </CodeBlock>
          </Section>

          <Section title="重要な注意点">
            <p style={{ color: theme.textDim, fontSize: 13, lineHeight: 1.9 }}>
              Pipe は{" "}
              <strong style={{ color: theme.text }}>例外ゾーン内</strong>{" "}
              で実行されます。 つまり Pipe が例外を throw すると、その後の
              Controller メソッドは実行されません。
              これはシステム境界での入力値検証として最適なパターンです。 また、
              <Code>ValidationPipe</Code> で{" "}
              <Code>validateCustomDecorators: true</Code> を設定しないと、
              カスタムデコレータの引数はバリデーションされません。
            </p>
          </Section>
        </div>
      )}
    </div>
  );
}
