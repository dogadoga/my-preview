import { useState } from 'react';

const modules = import.meta.glob('./components/*.jsx', { eager: true });

const components = Object.entries(modules).map(([path, mod]) => {
  const fileName = path.replace('./components/', '').replace('.jsx', '');
  // Remove leading number prefix (e.g., "01_NestjsFirstSteps" -> "NestjsFirstSteps")
  const cleanName = fileName.replace(/^\d+_/, '');
  const title = cleanName.replace(/([A-Z])/g, ' $1').trim();
  return { title, Component: mod.default };
});

export default function App() {
  const [selected, setSelected] = useState(0);
  const current = components[selected];

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      {/* Sidebar */}
      <div style={{
        width: 220,
        minWidth: 220,
        background: '#111827',
        borderRight: '1px solid #1e3a5f',
        padding: '20px 0',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'auto',
      }}>
        <div style={{
          padding: '0 16px 16px',
          fontSize: 13,
          fontWeight: 700,
          color: '#64748b',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}>
          JSX Memos
        </div>
        {components.map((c, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            style={{
              display: 'block',
              width: '100%',
              textAlign: 'left',
              padding: '10px 16px',
              border: 'none',
              background: selected === i ? '#e8432d22' : 'transparent',
              color: selected === i ? '#ff6b4a' : '#94a3b8',
              fontSize: 13,
              fontWeight: selected === i ? 600 : 400,
              cursor: 'pointer',
              borderLeft: selected === i ? '3px solid #e8432d' : '3px solid transparent',
              transition: 'all 0.15s',
            }}
          >
            {c.title}
          </button>
        ))}
        {components.length === 0 && (
          <div style={{ padding: '10px 16px', fontSize: 12, color: '#64748b' }}>
            No components found. Add .jsx files to src/components/
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{
        flex: 1,
        overflow: 'auto',
      }}>
        {current ? <current.Component /> : (
          <div style={{ padding: 40, color: '#64748b' }}>
            Select a component from the sidebar.
          </div>
        )}
      </div>
    </div>
  );
}
