import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Easing, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { blend, blendQuad, project, type Quad } from './projection';

const ease = Easing.inOut(Easing.cubic);
const out = Easing.out(Easing.cubic);

function progress(time: number, start: number, end: number, easing = ease) {
  return interpolate(time, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
}

function range(time: number, inStart: number, inEnd: number, outStart: number, outEnd: number) {
  return progress(time, inStart, inEnd, out) * (1 - progress(time, outStart, outEnd));
}

function Plane({ quad, width, height, className = '', opacity = 1, children }: {
  quad: Quad;
  width: number;
  height: number;
  className?: string;
  opacity?: number;
  children?: ReactNode;
}) {
  return <div className={`plane ${className}`} style={{ width, height, opacity, transform: project(width, height, quad) }}>
    {children}
  </div>;
}

const captions = [
  [0, '我通常不会给 Omni 模型直接写提示词'],
  [3.72, '而是反复和 Gemini 对话'],
  [5.50, '产生一套视频生成提示词'],
  [9.05, '例如我会从不同的角度进行约束'],
  [12.15, '例如世界观和故事背景层面'],
  [14.43, '这条片子的时间跨度'],
  [17.20, '每个镜头里有哪些特殊的时代背景'],
  [20.65, '不同的镜头分别应用什么样的画面风格'],
  [23.38, '同时剪辑节奏和声音'],
  [24.83, '设计也会一同定义'],
  [26.46, '跨模态的约束往往能让 AI'],
  [28.64, '产出不同于平均水平的内容'],
  [31.15, '在内容不再稀缺的今天'],
  [33.55, '足够多的约束意味着独特性'],
  [36, '也能让一条视频脱颖而出'],
] as const;

const tabs = [
  { label: '世界观故事', mark: '◎', ink: '#38664f', x: 280, y: 800, turn: 11 },
  { label: '时间跨度', mark: '⌛', ink: '#99732e', x: 557, y: 815, turn: 6 },
  { label: '时代背景', mark: '▦', ink: '#9d3b2e', x: 854, y: 823, turn: 1 },
  { label: '画面风格', mark: '✎', ink: '#2e5577', x: 1144, y: 821, turn: -5 },
  { label: '节奏与声音', mark: '♪', ink: '#80517f', x: 1420, y: 805, turn: -10 },
];

const flatBack: Quad = [[561, 371], [1350, 371], [1418, 558], [494, 558]];
const chatFloor: Quad = [[494, 559], [1418, 559], [1515, 825], [399, 825]];
const base: Quad = [[426, 619], [1495, 619], [1654, 855], [297, 855]];
const lidClosed: Quad = [[432, 610], [1489, 610], [1651, 840], [302, 840]];
const lidOpen: Quad = [[368, 142], [1542, 142], [1495, 622], [426, 622]];
const hinge = (opening: number, openingTop: Quad, closedTop: Quad) =>
  blendQuad(closedTop, openingTop, opening);

function Ribbons() {
  return <>{['#24795d', '#dda52b', '#a63224', '#305c87', '#7b3474'].map((color, i) =>
    <div key={color} className="ribbon" style={{ left: 95 + i * 224, background: color }} />)}</>;
}

function CoverText() {
  return <div className="cover paper">
    <Ribbons />
    <span className="cover-title">视频生成提示词</span>
  </div>;
}

function Machine({ time, x, y, scale, opacity, average }: {
  time: number; x: number; y: number; scale: number; opacity: number; average: boolean;
}) {
  const slip = progress(time, 0.12, 1.38, out);
  const fed = progress(time, 1.38, 2.15);
  const printed = average ? 1 : progress(time, 2.08, 2.72, out);
  const stamped = average ? 1 : progress(time, 2.65, 3.12, out);
  return <div className="scene-layer" style={{ transform: `translate(${x}px,${y}px) scale(${scale})`, opacity, width: 635, height: 730, transformOrigin: '0 0' }}>
    <div style={{ position: 'absolute', inset: 0, background: '#1d110795', clipPath: 'polygon(2% 50%, 92% 37%, 99% 75%, 43% 81%)' }} />
    <Plane quad={[[85, 25], [583, 60], [453, 168], [0, 134]]} width={520} height={138} className="paper machine-top">
      <div className="slot" />
    </Plane>
    <Plane quad={[[453, 168], [583, 60], [551, 517], [455, 579]]} width={134} height={402} className="paper machine-side">
      {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 62, top: 149 + i * 66, width: 45, height: 20, borderRadius: 5, background: ['#ac4734', '#be9b34', '#654d2e'][i], boxShadow: '4px 5px #3c2e22' }} />)}
    </Plane>
    <Plane quad={[[0, 134], [453, 168], [455, 579], [4, 497]]} width={465} height={375} className="paper machine-front">
      <span className="brand">OMNI</span>
      <span className="sub">AI VIDEO MODEL</span>
      <div className="slot" />
      {[ [12, 13], [442, 13], [12, 350], [442, 350] ].map(([left, top]) => <i key={`${left}-${top}`} className="screw" style={{ left, top }} />)}
    </Plane>
    {!average && <div className="paper prompt-slip" style={{ left: blend(650, 230, slip) - 115 * fed, top: blend(554, 428, slip) - 293 * fed, transform: `rotate(${blend(9, -6, fed)}deg) scale(${1 - 0.4 * fed})`, opacity: slip * (1 - fed) }}>
      <p className="eyebrow">一句视频提示词</p><div className="line">海边，女孩，电影感</div>
    </div>}
    <div className="paper printer-sheet" style={{ left: 72, top: blend(474, 605, printed), opacity: printed, transform: 'rotate(10deg) skew(-20deg) scaleY(.7)' }}>
      <i />
      <b style={{ position: 'absolute', right: 46, bottom: 18, color: '#983529', fontSize: 61, opacity: stamped }}>⊘</b>
    </div>
    {!average && <div style={{ position: 'absolute', top: blend(300, 565, progress(time, 2.4, 2.77)) - 235 * progress(time, 2.86, 3.34), left: 255, width: 92, height: 41, background: '#95672c', borderBottom: '10px solid #8d3a23', borderRadius: 5, opacity: range(time, 2.25, 2.52, 3.04, 3.42), boxShadow: '12px 15px #170f05a0' }}>
      <div style={{ position: 'absolute', left: 28, top: -48, width: 33, height: 51, background: '#c28e42', borderRadius: '45% 45% 14% 14%' }} />
    </div>}
    {average && <div className="paper prompt-slip" style={{ left: 64, top: 385, width: 296, height: 106, fontSize: 46, fontWeight: 900, padding: '16px 29px', transform: 'rotate(-4deg)' }}>平均水平</div>}
  </div>;
}

const bubbles = [
  { x: 131, y: 430, start: 4.18, ink: '#2b745e', mark: '◎', tilt: -9 },
  { x: 1470, y: 397, start: 4.71, ink: '#a47928', mark: '⌛', tilt: 13 },
  { x: 175, y: 362, start: 5.34, ink: '#a74a37', mark: '▦', tilt: 11 },
  { x: 1530, y: 323, start: 5.83, ink: '#2d5b85', mark: '✎', tilt: -11 },
  { x: 115, y: 257, start: 6.36, ink: '#813763', mark: '♪', tilt: -12 },
];

function Conversation({ time }: { time: number }) {
  const alpha = range(time, 3.24, 3.70, 8.08, 8.51);
  const opening = progress(time, 6.70, 7.38);
  const closing = progress(time, 7.73, 8.32);
  const midBack: Quad = [[536, 228], [1378, 228], [1418, 559], [494, 559]];
  const back = blendQuad(blendQuad(flatBack, midBack, opening), chatFloor, closing);
  const paperLift = progress(time, 5.67, 7.75);
  return <AbsoluteFill style={{ opacity: alpha }}>
    <Plane quad={chatFloor} width={1250} height={500} className="book-edge">
      <div className="page paper">
        <div className="folio-stack">
          {tabs.map(({ ink, label }, i) => {
            const landed = progress(time, 5.58 + i * 0.32, 6.60 + i * 0.25, out);
            return <i key={label} style={{ background: ink, opacity: landed, top: i * -10, transform: `translateY(${(1 - landed) * -370 + 10 * paperLift}px) rotate(${12 * (1 - landed)}deg)` }} />;
          })}
        </div>
      </div>
    </Plane>
    <Plane quad={back} width={1250} height={500} className="book-edge">
      {closing > 0.84 ? <CoverText /> : <div className="page paper" />}
    </Plane>
    {[{ x: 118, label: '我', rotate: -8 }, { x: 1515, label: '+Gemini', rotate: 10 }].map(({ x, label, rotate }) =>
      <div key={label} className="paper paper-name" style={{ left: x, top: 696, transform: `rotate(${rotate}deg)`, opacity: 1 - closing }}>{label}</div>)}
    {bubbles.map(({ x, y, start, ink, mark, tilt }) => {
      const appear = progress(time, start, start + 0.34, out);
      const shrink = progress(time, 7.07, 7.85);
      return <div key={mark} className="bubble" style={{ left: x, top: y, background: ink, opacity: appear * (1 - shrink), transform: `translateY(${(1 - appear) * 76 + Math.sin(time * 5 + x) * 4}px) rotate(${tilt}deg) scale(${0.68 + 0.32 * appear})` }}>{mark}</div>;
    })}
  </AbsoluteFill>;
}

function Scenery({ time }: { time: number }) {
  return <div className="scenery">
    <div className="stars" />
    <div className="paper moon" />
    <div className="mountain far" />
    <div className="mountain near" />
    <div className="sea" />
    <div className="ripples" style={{ transform: `translateX(${Math.sin(time * 2.4) * 15}px)` }} />
    <div className="shore" />
    <div className="houses">
      {['#ad4b33', '#b99245', '#267368', '#87526a', '#bab056', '#416f7a'].map((roof, index) =>
        <i className="house" key={roof} style={{ width: 33 + index % 3 * 12, height: 46 + (index + 2) % 3 * 9, '--roof': roof } as CSSProperties} />)}
    </div>
    <div className="paper tower" />
    <div className="lantern" />
    <div className="beam" style={{ transform: `scaleX(${Math.sin((time - 12) * 1.55)}) rotate(${Math.sin(time * 1.2) * 8}deg)` }} />
    <div className="waves" style={{ transform: `translateX(${Math.sin(time * 2.1) * 15}px)` }}>
      {Array.from({ length: 13 }, (_, i) => <div className="wave" key={i} style={{ opacity: 0.75 + i % 3 * 0.09, transform: `translateY(${7 * Math.sin(i + time * 3)}px)` }} />)}
    </div>
  </div>;
}

const eras = [
  { year: '1925', type: '剪影', sky: 'linear-gradient(#b95524, #f1a852)', depth: '#412623', glyph: '♟', sun: '#eac587' },
  { year: '1965', type: '网点', sky: 'linear-gradient(#2b6c89, #63b0a2)', depth: '#194963', glyph: '◂', sun: '#e05b40' },
  { year: '1995', type: '像素', sky: 'linear-gradient(#3267ad, #79b7ed)', depth: '#d3a455', glyph: '▥', sun: '#e3d286' },
  { year: '2035', type: '夜航', sky: 'linear-gradient(#181330, #2d2051)', depth: '#15404a', glyph: '╫╫', sun: '#ca6890' },
];

function FilmStrip({ time, open }: { time: number; open: number }) {
  return <div className="film" style={{ opacity: open, transform: `translateY(${(1 - open) * 89}px) scaleX(${0.28 + 0.72 * open}) scaleY(${0.65 + 0.35 * open})` }}>
    {eras.map(({ year, type, sky, depth, glyph, sun }, i) => {
      const panel = progress(time, 15.17 + i * 0.36, 16.35 + i * 0.44);
      const ink = progress(time, 20.0 + i * 0.26, 20.8 + i * 0.34, out);
      return <div className="film-frame paper" key={year} style={{ transform: `translateY(${[1, -3, 9, 4][i]}px) skewY(${(i % 2 === 0 ? -1 : 1) * blend(22, 4, panel)}deg)` }}>
        <div className="film-label"><span>镜头 {i + 1} · {type}</span><b>{year}</b></div>
        <div className="mini-poster sketch" />
        <div className="mini-poster" style={{ opacity: ink, background: sky, '--ground': depth, '--sun': sun, '--ink': i < 2 ? '#362923' : '#f1cd91' } as CSSProperties}>
          <div className="mini-sun" /><div className="mini-silhouette" /><div className="mini-ink">{glyph}</div>
        </div>
      </div>;
    })}
  </div>;
}

function PropsOnPage({ time, amount }: { time: number; amount: number }) {
  const props = [
    { name: 'train', x: 487, y: 679, start: 16.72 },
    { name: 'rocket', x: 744, y: 635, start: 17.45 },
    { name: 'terminal', x: 1020, y: 669, start: 18.40 },
    { name: 'flag', x: 1288, y: 653, start: 19.22 },
    { name: 'person', x: 1443, y: 587, start: 13.04 },
    { name: 'megaphone', x: 371, y: 659, start: 22.42 },
  ];
  return <>{props.map(({ name, x, y, start }) => {
    const rise = amount * progress(time, start, start + 0.68, out);
    return <div className={`prop ${name}`} key={name} style={{ left: x, top: y, opacity: rise, transform: `translateY(${(1 - rise) * 76}px) scaleY(${0.12 + 0.88 * rise})`, transformOrigin: '50% 100%' }}>
      <div className="shadow" />
      {name === 'train' && <><i className="body" /><i className="cab" /><i className="chimney" />{[10, 43, 76, 108].map(left => <i key={left} className="wheel" style={{ left }} />)}</>}
      {name === 'rocket' && <><i className="fins" /><i className="body" /><i className="nose" /><i className="port" /></>}
      {name === 'terminal' && <><i className="body" /><i className="screen" /><i className="foot" /></>}
      {name === 'person' && <><i className="hair" /><i className="face" /><i className="boots" /><i className="coat" /></>}
      {name === 'megaphone' && <><i className="handle" /><i className="horn" /></>}
    </div>;
  })}</>;
}

function Book({ time }: { time: number }) {
  const opacity = progress(time, 7.82, 8.26);
  const opensFirst = progress(time, 9.25, 10.22);
  const closes = progress(time, 30.62, 31.76);
  const opensLast = progress(time, 34.95, 36.25, out);
  const openness = Math.max(opensFirst * (1 - closes), opensLast);
  const reveal = progress(time, 11.42, 12.39) * openness;
  const zoom = 0.82 + 0.18 * progress(time, 8.96, 11.24) + 0.08 * range(time, 14.7, 16.8, 22.3, 25.8);
  const split = range(time, 25.86, 27.08, 30.2, 32.08);
  const moveRight = 498 * split + 390 * range(time, 30.19, 31.52, 32.21, 34.12);
  const scale = zoom - 0.31 * split - 0.18 * range(time, 30.26, 31.64, 32.50, 34.25);
  const stageTop = -80 * progress(time, 9.2, 11.3) + 105 * range(time, 25.7, 27, 30.44, 32.15);
  return <AbsoluteFill style={{ opacity, transformOrigin: '960px 660px', transform: `translate(${moveRight}px,${stageTop}px) scale(${scale})` }}>
    <div className="book-shadow" style={{ opacity: 0.45 + 0.55 * openness }} />
    <Plane quad={base} width={1300} height={510} className="book-edge">
      <div className="page paper"><div className="grassy-edge" style={{ top: 0, opacity: reveal }} /></div>
    </Plane>
    <Plane quad={hinge(Math.max(0.001, openness), lidOpen, lidClosed)} width={1300} height={510} className="book-edge">
      {openness < 0.42 ? <CoverText /> : <div className="page paper">
        <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - reveal) * 100}%)`, opacity: reveal }}>
          <Scenery time={time} />
        </div>
      </div>}
    </Plane>
    <FilmStrip time={time} open={openness * progress(time, 14.24, 16.27, out)} />
    <PropsOnPage time={time} amount={openness} />
    {tabs.map(({ x, y, label, mark, ink, turn }, i) => {
      const rise = Math.max(openness, progress(time, 32.66, 33.9)) * progress(time, 9.91 + i * 0.27, 10.73 + i * 0.28, out);
      return <div key={label} className="tag-card paper" style={{
        left: x, top: y, opacity: rise, transform: `translateY(${(1 - rise) * 38}px) rotate(${turn}deg) scaleY(${0.25 + 0.75 * rise})`,
        '--ink': ink,
      } as CSSProperties}>
        <span>{mark}</span>{label}
        <b style={{ opacity: progress(time, 24.28 + i * .23, 24.60 + i * .23, out) }}>✓</b>
      </div>;
    })}
  </AbsoluteFill>;
}

const sheets = Array.from({ length: 30 }, (_, i) => {
  const side = i < 12 ? -1 : i < 24 ? 1 : 0;
  return {
    x: side === -1 ? -160 + 670 * random(`left-${i}`) : side === 1 ? 1280 + 660 * random(`right-${i}`) : 280 + 1370 * random(`front-${i}`),
    y: side === 0 ? 783 + 200 * random(`low-${i}`) : 543 + 390 * random(`y-${i}`),
    tilt: -45 + 90 * random(`angle-${i}`),
    scale: 0.71 + 0.66 * random(`size-${i}`),
    delay: 2.46 * random(`drop-${i}`),
  };
});

function ScatteredPages({ time, foreground }: { time: number; foreground: boolean }) {
  return <AbsoluteFill>{sheets.map(({ x, y, tilt, scale, delay }, i) => {
    if ((i >= 24) !== foreground) return null;
    const flight = progress(time, 30.36 + delay, 31.23 + delay, out);
    const z = (1 - flight) * (445 + 130 * random(`height-${i}`));
    return <div className="paper scattered" key={i} style={{ left: x, top: y - z, opacity: flight,
      transform: `rotate(${tilt + (1 - flight) * 160}deg) scale(${scale}) skewX(-11deg) scaleY(${blend(0.96, 0.63, flight)})`,
    }}><i /></div>;
  })}</AbsoluteFill>;
}

export function PopUpBook() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const text = (captions.findLast(([start]) => time >= start) ?? captions[0])[1];
  const compare = range(time, 25.87, 27.06, 31.93, 34.45);
  const sticker = range(time, 28.3, 28.76, 30.80, 31.57);
  return <AbsoluteFill className="desk" style={{ '--grain': `url(${staticFile('paper-grain.png')})` } as CSSProperties}>
    <div className="desk-grain" />
    <ScatteredPages time={time} foreground={false} />
    <Machine time={time} x={645} y={167} scale={1} opacity={1 - progress(time, 3.25, 3.67)} average={false} />
    <Conversation time={time} />
    <Machine time={time} x={215} y={338} scale={0.69} opacity={compare} average />
    <Book time={time} />
    <div style={{ position: 'absolute', top: 522, left: 740, opacity: sticker, color: '#b72f23', WebkitTextStroke: '3px #e4c9a2', font: 'bold 133px Georgia, serif', transform: `rotate(-9deg) scale(${0.7 + 0.3 * sticker})`, textShadow: '7px 8px #2d180f' }}>≠</div>
    <ScatteredPages time={time} foreground />
    <div className="vignette" style={{ opacity: 0.76 + 0.24 * progress(time, 35.8, 37.8) }} />
    <div className="caption-paper"><div className="caption paper">{text}</div></div>
  </AbsoluteFill>;
}
