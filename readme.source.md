```aura width=848 height=376
<div style={{
  width: '100%',
  height: '100%',
  background: '#09090F',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  padding: '24px 40px 28px 40px',
  fontFamily: 'Inter',
  position: 'relative',
  overflow: 'hidden',
  borderRadius: 24,
  border: '1px solid rgba(245, 245, 247, 0.08)',
}}>
  <svg width="848" height="376" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <linearGradient id="horizon-wash" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#09090F" stopOpacity="0" />
        <stop offset="58%" stopColor="#09090F" stopOpacity="0" />
        <stop offset="82%" stopColor="#3455FF" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#B8A1FF" stopOpacity="0.52" />
      </linearGradient>
      <radialGradient id="horizon-core" cx="56%" cy="108%" r="62%">
        <stop offset="0%" stopColor="#B8A1FF" stopOpacity="0.62" />
        <stop offset="48%" stopColor="#3455FF" stopOpacity="0.32" />
        <stop offset="100%" stopColor="#09090F" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="848" height="376" fill="url(#horizon-wash)" />
    <rect width="848" height="376" fill="url(#horizon-core)" />
  </svg>

  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
    <div style={{ display: 'flex', fontSize: 12, color: '#9696A6', letterSpacing: '1.2px' }}>
      POLVORAA · 2026
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        height: 32, padding: '0 14px', borderRadius: 999,
        background: '#16161E', border: '1px solid rgba(245, 245, 247, 0.10)',
        fontSize: 12, color: '#F5F5F7',
      }}>
        <span>Nova Studio</span>
        <div style={{ width: 5, height: 5, borderRadius: 999, background: '#B8A1FF' }} />
      </div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        height: 32, padding: '0 6px 0 14px', borderRadius: 999,
        background: '#16161E', border: '1px solid rgba(245, 245, 247, 0.10)',
        fontSize: 12, color: '#F5F5F7',
      }}>
        <span>Contato</span>
        <div style={{
          width: 22, height: 22, borderRadius: 999, background: '#B8A1FF',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <img src="./assets/icons/arrow-r-dark.svg" width={11} height={11} />
        </div>
      </div>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#9696A6', letterSpacing: '1.2px' }}>
      <span>PORTFÓLIO</span>
      <img src="./assets/icons/arrow-d-muted.svg" width={11} height={11} />
    </div>
  </div>

  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
    <div style={{ display: 'flex', flexDirection: 'column', position: 'relative', paddingRight: 44 }}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontSize: 92, fontWeight: 400, color: '#F5F5F7', letterSpacing: '-4px', lineHeight: 0.92 }}>
          MATHEUS
        </div>
        <div style={{ display: 'flex', fontSize: 92, fontWeight: 400, color: '#F5F5F7', letterSpacing: '-4px', lineHeight: 0.92 }}>
          SARAIVA
        </div>
      </div>

      <img
        src="./assets/spider-lavender.svg"
        width={216}
        height={112}
        style={{
          position: 'absolute',
          right: -12,
          bottom: -14,
        }}
      />
    </div>
  </div>

  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', width: '100%' }}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <div style={{ display: 'flex', fontSize: 11, color: '#F5F5F7', letterSpacing: '1.5px' }}>
        FRONT-END &amp; PRODUTO
      </div>
      <div style={{ display: 'flex', fontSize: 11, color: 'rgba(245, 245, 247, 0.72)', letterSpacing: '1.5px' }}>
        INTERFACES COM DIREÇÃO
      </div>
    </div>

    <div style={{ display: 'flex', gap: 18, fontSize: 11, color: '#F5F5F7', letterSpacing: '1.4px' }}>
      {['GITHUB', 'X / TWITTER', 'TELEGRAM'].map((label) => (
        <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span>{label}</span>
          <img src="./assets/icons/arrow-tr-light.svg" width={10} height={10} />
        </div>
      ))}
    </div>
  </div>
</div>
```

<p align="center">
  <img src="assets/about-clouds.gif" alt="Sobre — Construindo coisas que importam" width="100%" />
</p>

```aura width=848 height=420
<div style={{
  width: '100%',
  height: '100%',
  background: '#09090F',
  display: 'flex',
  flexDirection: 'column',
  fontFamily: 'Inter',
  position: 'relative',
  overflow: 'hidden',
  borderRadius: 24,
  padding: '28px 36px 28px 36px',
  border: '1px solid rgba(245, 245, 247, 0.08)',
}}>
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
    <div style={{ display: 'flex', fontSize: 34, fontWeight: 400, color: '#F5F5F7', letterSpacing: '-1.6px', lineHeight: 1 }}>
      O QUE EU FAÇO
    </div>
    <div style={{ display: 'flex', fontSize: 11, color: '#9696A6', letterSpacing: '1.4px' }}>
      01 DE 03
    </div>
  </div>

  <div style={{ display: 'flex', alignItems: 'flex-end' }}>
    <div style={{
      display: 'flex', alignItems: 'center', height: 34, padding: '0 18px',
      borderTopLeftRadius: 12, borderTopRightRadius: 12,
      background: '#16161E', color: '#F5F5F7', fontSize: 11, letterSpacing: '1.4px',
      borderTop: '1px solid rgba(245, 245, 247, 0.10)',
      borderLeft: '1px solid rgba(245, 245, 247, 0.10)',
      borderRight: '1px solid rgba(245, 245, 247, 0.10)',
    }}>
      INTERFACES &amp; CÓDIGO
    </div>
    {['DESIGN SYSTEMS', 'IA COM DIREÇÃO', 'DADOS & DASHBOARDS'].map((tab) => (
      <div key={tab} style={{
        display: 'flex', alignItems: 'center', height: 32, padding: '0 16px',
        color: '#9696A6', fontSize: 11, letterSpacing: '1.4px',
      }}>
        {tab}
      </div>
    ))}
  </div>

  <div style={{
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    flex: 1,
    background: '#16161E',
    borderRadius: '0 16px 16px 16px',
    border: '1px solid rgba(245, 245, 247, 0.10)',
    padding: '24px 28px',
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 480 }}>
        <div style={{ display: 'flex', fontSize: 22, fontWeight: 400, color: '#F5F5F7', letterSpacing: '-0.8px' }}>
          Interfaces com direção
        </div>
        <div style={{ display: 'flex', fontSize: 13.5, color: '#9696A6', lineHeight: 1.45 }}>
          Produto, design systems e front-end pensados com rigor visual — para a ferramenta seguir a ideia, sem complicar.
        </div>
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        height: 36, padding: '0 18px', borderRadius: 999,
        background: '#F5F5F7', color: '#09090F', fontSize: 12.5, fontWeight: 700,
      }}>
        <span>Nova Studio</span>
        <img src="./assets/icons/arrow-r-dark.svg" width={12} height={12} />
      </div>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', marginTop: 14 }}>
      <div style={{ display: 'flex', fontSize: 10.5, color: '#9696A6', letterSpacing: '1.6px', marginBottom: 8 }}>
        STACK PRINCIPAL
      </div>

      {[
        { idx: '01', role: 'CORE', items: 'TypeScript · JavaScript · React · Node.js' },
        { idx: '02', role: 'INTERFACE', items: 'Figma · CSS · HTML · SVG · Design Systems' },
        { idx: '03', role: 'DADOS & FLUXO', items: 'MongoDB · Power BI · Automação com IA' },
      ].map((row) => (
        <div key={row.idx} style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 0',
          borderTop: '1px solid rgba(245, 245, 247, 0.12)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <span style={{ fontSize: 11, color: '#B8A1FF', letterSpacing: '1px', width: 22 }}>{row.idx}</span>
            <span style={{ fontSize: 11.5, color: '#F5F5F7', letterSpacing: '1.3px', width: 132 }}>{row.role}</span>
            <span style={{ fontSize: 13, color: '#9696A6' }}>{row.items}</span>
          </div>
          <img src="./assets/icons/arrow-tr-muted.svg" width={11} height={11} />
        </div>
      ))}
    </div>
  </div>
</div>
```

```aura width=848 height=304
<div style={{
  width: '100%',
  height: '100%',
  background: '#F5F5F7',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  padding: '28px 36px 26px 36px',
  fontFamily: 'Inter',
  borderRadius: 24,
}}>
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
    <div style={{ display: 'flex', fontSize: 32, fontWeight: 400, color: '#09090F', letterSpacing: '-1.6px', lineHeight: 1 }}>
      COMO EU FAÇO
    </div>
    <div style={{ display: 'flex', fontSize: 11, color: '#6E6E7D', letterSpacing: '1.4px' }}>
      PROCESSO · 03 ETAPAS
    </div>
  </div>

  <div style={{ display: 'flex', flexDirection: 'column' }}>
    {[
      { n: '1', title: 'Direção', desc: 'Entendimento do produto, referências reais e recorte visual antes de abrir o editor.' },
      { n: '2', title: 'Sistema', desc: 'Tipografia, ritmo, escala e componentes desenhados para sustentar consistência.' },
      { n: '3', title: 'Entrega', desc: 'Código front-end limpo, responsivo e fiel ao design — pronto para produção.' },
    ].map((step) => (
      <div key={step.n} style={{
        display: 'flex',
        alignItems: 'baseline',
        padding: '13px 0',
        borderTop: '1px solid rgba(9, 9, 15, 0.14)',
      }}>
        <div style={{ display: 'flex', width: 56, fontSize: 12, color: '#3455FF', fontWeight: 700 }}>
          {step.n}
        </div>
        <div style={{ display: 'flex', width: 220, fontSize: 28, fontWeight: 400, color: '#09090F', letterSpacing: '-1.2px', lineHeight: 1 }}>
          {step.title}
        </div>
        <div style={{ display: 'flex', flex: 1, fontSize: 13, color: 'rgba(9, 9, 15, 0.72)', lineHeight: 1.35 }}>
          {step.desc}
        </div>
      </div>
    ))}
  </div>
</div>
```

```aura width=124 height=38 link="https://github.com/polvoraa" inline align=center
<div style={{ width: '100%', height: '100%', padding: '0 4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
  <div style={{
    width: '100%', height: 36, borderRadius: 999, background: '#B8A1FF',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
    fontFamily: 'Inter', fontSize: 12, fontWeight: 700, color: '#09090F', letterSpacing: '0.6px',
  }}>
    <span>GITHUB</span>
    <img src="./assets/icons/arrow-tr-dark.svg" width={10} height={10} />
  </div>
</div>
```
```aura width=142 height=38 link="https://x.com/polvoraa" inline align=center
<div style={{ width: '100%', height: '100%', padding: '0 4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
  <div style={{
    width: '100%', height: 36, borderRadius: 999, background: '#16161E',
    border: '1px solid rgba(245, 245, 247, 0.16)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
    fontFamily: 'Inter', fontSize: 12, fontWeight: 400, color: '#F5F5F7', letterSpacing: '0.6px',
  }}>
    <span>X / TWITTER</span>
    <img src="./assets/icons/arrow-tr-muted.svg" width={10} height={10} />
  </div>
</div>
```
```aura width=134 height=38 link="https://t.me/polvoraa" inline align=center
<div style={{ width: '100%', height: '100%', padding: '0 4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
  <div style={{
    width: '100%', height: 36, borderRadius: 999, background: '#16161E',
    border: '1px solid rgba(245, 245, 247, 0.16)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
    fontFamily: 'Inter', fontSize: 12, fontWeight: 400, color: '#F5F5F7', letterSpacing: '0.6px',
  }}>
    <span>TELEGRAM</span>
    <img src="./assets/icons/arrow-tr-muted.svg" width={10} height={10} />
  </div>
</div>
```
```aura width=116 height=38 link="mailto:polvoraa@gmail.com" inline align=center
<div style={{ width: '100%', height: '100%', padding: '0 4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
  <div style={{
    width: '100%', height: 36, borderRadius: 999, background: '#16161E',
    border: '1px solid rgba(245, 245, 247, 0.16)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
    fontFamily: 'Inter', fontSize: 12, fontWeight: 400, color: '#F5F5F7', letterSpacing: '0.6px',
  }}>
    <span>EMAIL</span>
    <img src="./assets/icons/arrow-tr-muted.svg" width={10} height={10} />
  </div>
</div>
```

```aura width=848 height=56
<div style={{
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  padding: '0 8px 10px 8px',
  fontFamily: 'Inter',
  borderBottom: '1px solid rgba(245, 245, 247, 0.10)',
}}>
  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
    <div style={{ width: 6, height: 6, borderRadius: 999, background: '#B8A1FF' }} />
    <span style={{ fontSize: 12, color: '#F5F5F7', letterSpacing: '1.6px' }}>CONTRIBUIÇÕES</span>
  </div>
  <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 11, color: '#9696A6', letterSpacing: '1.3px' }}>
    <span>ATIVIDADE · 365 DIAS</span>
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      {['#16161E', '#1F2859', '#283EA8', '#3455FF', '#B8A1FF'].map((c) => (
        <div key={c} style={{ width: 8, height: 8, borderRadius: 2, background: c }} />
      ))}
    </div>
  </div>
</div>
```

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/polvoraa/polvoraa/output/github-contribution-grid-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/polvoraa/polvoraa/output/github-contribution-grid-snake.svg" />
    <img alt="Gráfico de contribuições no GitHub com animação da cobrinha" src="https://raw.githubusercontent.com/polvoraa/polvoraa/output/github-contribution-grid-snake.svg" width="100%" />
  </picture>
</p>
