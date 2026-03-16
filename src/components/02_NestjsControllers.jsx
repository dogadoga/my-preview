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
  <span style={{
    background: color + "22",
    color: color,
    border: `1px solid ${color}44`,
    borderRadius: 4,
    padding: "2px 8px",
    fontSize: 12,
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 600,
    letterSpacing: "0.02em",
  }}>{children}</span>
);

const Code = ({ children }) => (
  <code style={{
    background: "#0a0e1a",
    color: "#93c5fd",
    borderRadius: 4,
    padding: "2px 6px",
    fontSize: 12,
    fontFamily: "'JetBrains Mono', monospace",
    border: "1px solid #1e3a5f",
  }}>{children}</code>
);

const Section = ({ title, children }) => (
  <div style={{
    background: theme.card,
    border: `1px solid ${theme.border}`,
    borderRadius: 12,
    padding: "20px 24px",
    marginBottom: 20,
  }}>
    <div style={{
      fontSize: 11,
      fontFamily: "'JetBrains Mono', monospace",
      color: theme.accent,
      letterSpacing: "0.15em",
      textTransform: "uppercase",
      marginBottom: 16,
      fontWeight: 700,
    }}>{title}</div>
    {children}
  </div>
);

const Row = ({ label, value, color = theme.blueSoft, extra }) => (
  <div style={{
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "8px 0",
    borderBottom: `1px solid ${theme.border}33`,
  }}>
    <Tag color={color}>{label}</Tag>
    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: theme.text }}>{value}</span>
    {extra && <span style={{ fontSize: 11, color: theme.textMuted, marginLeft: "auto" }}>{extra}</span>}
  </div>
);

// Flow diagram: Request → Controller → Response
const FlowDiagram = () => {
  const steps = [
    { label: "Client", icon: "🌐", color: theme.textDim, desc: "HTTP Request" },
    { label: "Routing", icon: "🔀", color: theme.yellow, desc: "@Controller()" },
    { label: "Handler", icon: "⚙️", color: theme.blue, desc: "@Get() @Post()..." },
    { label: "Response", icon: "📤", color: theme.green, desc: "JSON / Redirect" },
  ];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 0, flexWrap: "wrap", justifyContent: "center" }}>
      {steps.map((s, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center" }}>
          <div style={{
            background: s.color + "18",
            border: `1px solid ${s.color}55`,
            borderRadius: 10,
            padding: "14px 20px",
            textAlign: "center",
            minWidth: 90,
          }}>
            <div style={{ fontSize: 22 }}>{s.icon}</div>
            <div style={{ color: s.color, fontWeight: 700, fontSize: 13, marginTop: 4 }}>{s.label}</div>
            <div style={{ color: theme.textMuted, fontSize: 11, marginTop: 2, fontFamily: "'JetBrains Mono', monospace" }}>{s.desc}</div>
          </div>
          {i < steps.length - 1 && (
            <div style={{ color: theme.textMuted, fontSize: 20, margin: "0 6px" }}>→</div>
          )}
        </div>
      ))}
    </div>
  );
};

// Response mode comparison
const ResponseModes = () => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
    {[
      {
        title: "Standard（推奨）",
        color: theme.green,
        points: ["return でそのまま返す", "自動JSONシリアライズ", "デフォルト200（POST:201）", "Interceptors と互換あり"],
        code: "return { id: 1 };",
      },
      {
        title: "Library-specific",
        color: theme.yellow,
        points: ["@Res() でExpressオブジェクト", "res.status().json() で操作", "フレームワーク依存になる", "Interceptors と非互換"],
        code: "res.status(200).json({});",
      },
    ].map((m, i) => (
      <div key={i} style={{
        background: m.color + "0d",
        border: `1px solid ${m.color}33`,
        borderRadius: 10,
        padding: "16px 18px",
      }}>
        <div style={{ color: m.color, fontWeight: 700, fontSize: 13, marginBottom: 10 }}>{m.title}</div>
        {m.points.map((p, j) => (
          <div key={j} style={{ display: "flex", gap: 8, marginBottom: 6, fontSize: 12, color: theme.textDim, alignItems: "flex-start" }}>
            <span style={{ color: m.color, marginTop: 1 }}>▸</span>{p}
          </div>
        ))}
        <div style={{
          background: "#0a0e1a",
          borderRadius: 6,
          padding: "8px 10px",
          marginTop: 10,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
          color: "#93c5fd",
          border: "1px solid #1e3a5f",
        }}>{m.code}</div>
      </div>
    ))}
  </div>
);

// Decorator map
const decorators = [
  { dec: "@Req()", val: "req", desc: "リクエスト全体", color: theme.blue },
  { dec: "@Res()", val: "res", desc: "レスポンスオブジェクト", color: theme.accent },
  { dec: "@Param('id')", val: "req.params.id", desc: "URLパラメータ /cats/:id", color: theme.purple },
  { dec: "@Body()", val: "req.body", desc: "リクエストボディ (POST等)", color: theme.green },
  { dec: "@Query('key')", val: "req.query.key", desc: "クエリ文字列 ?key=value", color: theme.yellow },
  { dec: "@Headers('x')", val: "req.headers.x", desc: "リクエストヘッダー", color: theme.blueSoft },
  { dec: "@Ip()", val: "req.ip", desc: "クライアントIPアドレス", color: theme.textDim },
];

// CRUD sample
const crudMethods = [
  { method: "POST", dec: "@Post()", handler: "create(@Body() dto)", color: theme.green, desc: "作成" },
  { method: "GET", dec: "@Get()", handler: "findAll(@Query() q)", color: theme.blue, desc: "一覧取得" },
  { method: "GET", dec: "@Get(':id')", handler: "findOne(@Param('id') id)", color: theme.blueSoft, desc: "1件取得" },
  { method: "PUT", dec: "@Put(':id')", handler: "update(@Param('id') id, @Body() dto)", color: theme.yellow, desc: "更新" },
  { method: "DELETE", dec: "@Delete(':id')", handler: "remove(@Param('id') id)", color: theme.accent, desc: "削除" },
];

const methodColor = { POST: theme.green, GET: theme.blue, PUT: theme.yellow, DELETE: theme.accent };

export default function App() {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ["概要 & フロー", "デコレータ一覧", "レスポンス方式", "CRUDサンプル", "その他機能"];

  return (
    <div style={{
      background: theme.bg,
      minHeight: "100vh",
      color: theme.text,
      fontFamily: "'Segoe UI', 'Noto Sans JP', sans-serif",
      padding: "32px 24px",
      maxWidth: 820,
      margin: "0 auto",
    }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
          <div style={{
            background: theme.accent,
            width: 8, height: 32, borderRadius: 4,
          }} />
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: theme.text, letterSpacing: "-0.02em" }}>
            NestJS Controllers
          </h1>
          <Tag color={theme.accent}>図解</Tag>
        </div>
        <p style={{ margin: "0 0 0 20px", color: theme.textMuted, fontSize: 13 }}>
          docs.nestjs.com/controllers をビジュアルで理解する
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 24, flexWrap: "wrap" }}>
        {tabs.map((t, i) => (
          <button key={i} onClick={() => setActiveTab(i)} style={{
            background: activeTab === i ? theme.accent : theme.card,
            color: activeTab === i ? "#fff" : theme.textDim,
            border: `1px solid ${activeTab === i ? theme.accent : theme.border}`,
            borderRadius: 8,
            padding: "7px 14px",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.15s",
          }}>{t}</button>
        ))}
      </div>

      {/* Tab 0: Overview */}
      {activeTab === 0 && (
        <>
          <Section title="Controller の役割">
            <p style={{ color: theme.textDim, fontSize: 13, margin: "0 0 16px" }}>
              リクエストを受け取り、レスポンスを返す責務を持つクラス。デコレータでルーティングを定義する。
            </p>
            <FlowDiagram />
          </Section>

          <Section title="基本構造">
            <div style={{
              background: "#0a0e1a",
              borderRadius: 10,
              padding: 20,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              lineHeight: 1.8,
              border: "1px solid #1e3a5f",
            }}>
              <div><span style={{ color: "#64748b" }}>// cats.controller.ts</span></div>
              <div><span style={{ color: "#f59e0b" }}>@Controller</span><span style={{ color: "#94a3b8" }}>(</span><span style={{ color: "#86efac" }}>'cats'</span><span style={{ color: "#94a3b8" }}>)</span><span style={{ color: "#64748b" }}>  // プレフィックス → /cats</span></div>
              <div><span style={{ color: "#93c5fd" }}>export class</span> <span style={{ color: "#fde68a" }}>CatsController</span> {'{'}</div>
              <div style={{ paddingLeft: 24 }}>
                <div><span style={{ color: "#f59e0b" }}>@Get</span><span style={{ color: "#94a3b8" }}>()</span><span style={{ color: "#64748b" }}>              // GET /cats</span></div>
                <div><span style={{ color: "#93c5fd" }}>findAll</span><span style={{ color: "#94a3b8" }}>(): string {'{'}</span></div>
                <div style={{ paddingLeft: 24 }}><span style={{ color: "#93c5fd" }}>return</span> <span style={{ color: "#86efac" }}>'all cats'</span><span style={{ color: "#94a3b8" }}>;</span></div>
                <div><span style={{ color: "#94a3b8" }}>{'}'}</span></div>
              </div>
              <div><span style={{ color: "#94a3b8" }}>{'}'}</span></div>
            </div>

            <div style={{ marginTop: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <div style={{ background: theme.yellow + "18", border: `1px solid ${theme.yellow}33`, borderRadius: 8, padding: "10px 14px", flex: 1, minWidth: 140 }}>
                <div style={{ color: theme.yellow, fontWeight: 700, fontSize: 12, marginBottom: 4 }}>CLI生成</div>
                <Code>nest g controller cats</Code>
              </div>
              <div style={{ background: theme.purple + "18", border: `1px solid ${theme.purple}33`, borderRadius: 8, padding: "10px 14px", flex: 1, minWidth: 160 }}>
                <div style={{ color: theme.purple, fontWeight: 700, fontSize: 12, marginBottom: 4 }}>CRUD一括生成</div>
                <Code>nest g resource cats</Code>
              </div>
              <div style={{ background: theme.green + "18", border: `1px solid ${theme.green}33`, borderRadius: 8, padding: "10px 14px", flex: 1, minWidth: 160 }}>
                <div style={{ color: theme.green, fontWeight: 700, fontSize: 12, marginBottom: 4 }}>Moduleへ登録必須</div>
                <Code>controllers: [CatsController]</Code>
              </div>
            </div>
          </Section>

          <Section title="パスの決まり方">
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <div style={{ background: theme.accent + "22", border: `1px solid ${theme.accent}44`, borderRadius: 8, padding: "10px 16px", textAlign: "center" }}>
                <div style={{ fontSize: 11, color: theme.textMuted }}>@Controller</div>
                <div style={{ color: theme.accent, fontWeight: 700, fontFamily: "monospace" }}>'cats'</div>
              </div>
              <div style={{ fontSize: 24, color: theme.textMuted }}>+</div>
              <div style={{ background: theme.blue + "22", border: `1px solid ${theme.blue}44`, borderRadius: 8, padding: "10px 16px", textAlign: "center" }}>
                <div style={{ fontSize: 11, color: theme.textMuted }}>@Get</div>
                <div style={{ color: theme.blue, fontWeight: 700, fontFamily: "monospace" }}>'breed'</div>
              </div>
              <div style={{ fontSize: 24, color: theme.textMuted }}>=</div>
              <div style={{ background: theme.green + "22", border: `1px solid ${theme.green}44`, borderRadius: 8, padding: "10px 20px", textAlign: "center" }}>
                <div style={{ fontSize: 11, color: theme.textMuted }}>エンドポイント</div>
                <div style={{ color: theme.green, fontWeight: 700, fontFamily: "monospace" }}>GET /cats/breed</div>
              </div>
            </div>
          </Section>
        </>
      )}

      {/* Tab 1: Decorators */}
      {activeTab === 1 && (
        <Section title="デコレータ → Express オブジェクト 対応表">
          {decorators.map((d, i) => (
            <div key={i} style={{
              display: "grid",
              gridTemplateColumns: "160px 1fr 1fr",
              gap: 12,
              padding: "10px 0",
              borderBottom: `1px solid ${theme.border}33`,
              alignItems: "center",
            }}>
              <Tag color={d.color}>{d.dec}</Tag>
              <code style={{ fontSize: 11, color: "#93c5fd", fontFamily: "monospace" }}>{d.val}</code>
              <span style={{ fontSize: 12, color: theme.textMuted }}>{d.desc}</span>
            </div>
          ))}
          <div style={{
            marginTop: 20,
            background: theme.yellow + "0d",
            border: `1px solid ${theme.yellow}33`,
            borderRadius: 8,
            padding: "12px 16px",
            fontSize: 12,
            color: theme.textDim,
          }}>
            💡 <strong style={{ color: theme.yellow }}>Hint:</strong> 通常は <Code>@Body()</Code> / <Code>@Query()</Code> / <Code>@Param()</Code> の3つで大半のケースをカバーできます
          </div>
        </Section>
      )}

      {/* Tab 2: Response modes */}
      {activeTab === 2 && (
        <>
          <Section title="2種類のレスポンス方式">
            <ResponseModes />
          </Section>
          <Section title="passthrough: 両立する場合">
            <div style={{
              background: "#0a0e1a",
              borderRadius: 10,
              padding: 18,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              lineHeight: 1.8,
              border: "1px solid #1e3a5f",
              marginBottom: 12,
            }}>
              <div><span style={{ color: "#64748b" }}>// cats.controller.ts</span></div>
              <div><span style={{ color: "#f59e0b" }}>@Get</span><span style={{ color: "#94a3b8" }}>()</span></div>
              <div><span style={{ color: "#93c5fd" }}>findAll</span><span style={{ color: "#94a3b8" }}>(<span style={{ color: "#f59e0b" }}>@Res</span>({'{ passthrough: true }'}) res: Response) {'{'}</span></div>
              <div style={{ paddingLeft: 24 }}>
                <div><span style={{ color: "#94a3b8" }}>res.status(HttpStatus.OK);</span><span style={{ color: "#64748b" }}>  // ヘッダー操作は自分で</span></div>
                <div><span style={{ color: "#93c5fd" }}>return</span> <span style={{ color: "#94a3b8" }}>[];</span><span style={{ color: "#64748b" }}>          // 残りはNestに任せる</span></div>
              </div>
              <div><span style={{ color: "#94a3b8" }}>{'}'}</span></div>
            </div>
            <div style={{ fontSize: 12, color: theme.textMuted }}>
              <Code>passthrough: true</Code> にするとヘッダー/クッキー操作だけ自分でやりつつ、Interceptors等の恩恵も受け続けられます。
            </div>
          </Section>
        </>
      )}

      {/* Tab 3: CRUD */}
      {activeTab === 3 && (
        <Section title="CRUD フルサンプル — @Controller('cats')">
          {crudMethods.map((m, i) => (
            <div key={i} style={{
              display: "grid",
              gridTemplateColumns: "60px 130px 1fr 60px",
              gap: 10,
              padding: "12px 0",
              borderBottom: `1px solid ${theme.border}33`,
              alignItems: "center",
            }}>
              <Tag color={methodColor[m.method]}>{m.method}</Tag>
              <Tag color={m.color}>{m.dec}</Tag>
              <code style={{ fontSize: 11, color: "#93c5fd", fontFamily: "monospace" }}>{m.handler}</code>
              <span style={{ fontSize: 11, color: theme.textMuted }}>{m.desc}</span>
            </div>
          ))}
          <div style={{
            marginTop: 20,
            background: "#0a0e1a",
            borderRadius: 10,
            padding: 18,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            lineHeight: 1.9,
            border: "1px solid #1e3a5f",
          }}>
            <div style={{ color: "#64748b", marginBottom: 8 }}>// cats.controller.ts</div>
            <div style={{ color: "#64748b", marginBottom: 8 }}>// DTO はクラスで定義（interface は NG）</div>
            <div><span style={{ color: "#93c5fd" }}>export class</span> <span style={{ color: "#fde68a" }}>CreateCatDto</span> {'{'}</div>
            <div style={{ paddingLeft: 20 }}>
              <div><span style={{ color: "#e2e8f0" }}>name</span><span style={{ color: "#94a3b8" }}>: string;</span></div>
              <div><span style={{ color: "#e2e8f0" }}>age</span><span style={{ color: "#94a3b8" }}>: number;</span></div>
              <div><span style={{ color: "#e2e8f0" }}>breed</span><span style={{ color: "#94a3b8" }}>: string;</span></div>
            </div>
            <div><span style={{ color: "#94a3b8" }}>{'}'}</span></div>
          </div>
        </Section>
      )}

      {/* Tab 4: Other */}
      {activeTab === 4 && (
        <>
          <Section title="ステータスコード & ヘッダー & リダイレクト">
            <Row label="@HttpCode(204)" value="レスポンスのステータスコードを変更（デフォルトはGET:200, POST:201）" color={theme.blue} />
            <Row label="@Header('k','v')" value="レスポンスヘッダーを追加" color={theme.purple} />
            <Row label="@Redirect(url, 301)" value="指定URLにリダイレクト（動的にしたい場合は { url, statusCode } を return）" color={theme.yellow} />
          </Section>

          <Section title="URLパラメータ & クエリパラメータ">
            <div style={{
              background: "#0a0e1a",
              borderRadius: 10,
              padding: 16,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              lineHeight: 1.9,
              border: "1px solid #1e3a5f",
              marginBottom: 12,
            }}>
              <div style={{ color: "#64748b" }}>// cats.controller.ts</div>
              <div style={{ color: "#64748b" }}>// URLパラメータ: GET /cats/42</div>
              <div><span style={{ color: "#f59e0b" }}>@Get</span><span style={{ color: "#94a3b8" }}>(</span><span style={{ color: "#86efac" }}>':id'</span><span style={{ color: "#94a3b8" }}>)</span></div>
              <div><span style={{ color: "#93c5fd" }}>findOne</span><span style={{ color: "#94a3b8" }}>(<span style={{ color: "#f59e0b" }}>@Param</span>(<span style={{ color: "#86efac" }}>'id'</span>) id: string) {'{ ... }'}</span></div>
              <div style={{ marginTop: 8, color: "#64748b" }}>// クエリパラメータ: GET /cats?age=2&breed=Persian</div>
              <div><span style={{ color: "#f59e0b" }}>@Get</span><span style={{ color: "#94a3b8" }}>()</span></div>
              <div><span style={{ color: "#93c5fd" }}>findAll</span><span style={{ color: "#94a3b8" }}>(<span style={{ color: "#f59e0b" }}>@Query</span>(<span style={{ color: "#86efac" }}>'age'</span>) age: number) {'{ ... }'}</span></div>
            </div>
            <div style={{ fontSize: 12, color: theme.textMuted }}>
              💡 静的パス（<Code>/cats/new</Code>）は動的パス（<Code>/cats/:id</Code>）より<strong>前</strong>に宣言すること
            </div>
          </Section>

          <Section title="非同期 & ワイルドカード">
            <Row label="async/await" value="async findAll(): Promise<any[]> — 完全サポート" color={theme.green} />
            <Row label="Observable" value="return of([]) — RxJSもサポート（自動で subscribe & 解決）" color={theme.purple} />
            <Row label="ワイルドカード" value="@Get('abcd/*') — abcd/ 以降なんでもマッチ" color={theme.yellow} />
          </Section>

          <Section title="Moduleへの登録（必須）">
            <div style={{
              background: "#0a0e1a",
              borderRadius: 10,
              padding: 16,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              lineHeight: 1.9,
              border: "1px solid #1e3a5f",
            }}>
              <div><span style={{ color: "#64748b" }}>// app.module.ts</span></div>
              <div><span style={{ color: "#f59e0b" }}>@Module</span><span style={{ color: "#94a3b8" }}>({'{'}</span></div>
              <div style={{ paddingLeft: 20 }}><span style={{ color: "#e2e8f0" }}>controllers</span><span style={{ color: "#94a3b8" }}>: [</span><span style={{ color: "#fde68a" }}>CatsController</span><span style={{ color: "#94a3b8" }}>],</span></div>
              <div><span style={{ color: "#94a3b8" }}>{'}'}</span><span style={{ color: "#94a3b8" }}>)</span></div>
              <div><span style={{ color: "#93c5fd" }}>export class</span> <span style={{ color: "#fde68a" }}>AppModule</span> <span style={{ color: "#94a3b8" }}>{'{}'}</span></div>
            </div>
          </Section>
        </>
      )}
    </div>
  );
}
