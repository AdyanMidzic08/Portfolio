// A small board that loops a back-rank mate (1. Ra8#), the same one as on the GitHub profile README.
// Hidden steps start at opacity 0, so without animation the board just shows the starting position.
const SQ = 28
const at = (sq: string) => ['abcdefgh'.indexOf(sq[0]) * SQ, (8 - Number(sq[1])) * SQ]
const DARK = '#efe9f7', RED = '#e0173c', GOLD = '#d4af37'

function Glyph({ sq, g, fill, className }: { sq: string; g: string; fill: string; className?: string }) {
  const [x, y] = at(sq)
  return <text className={className} x={x + SQ / 2} y={y + 24} textAnchor="middle" fontSize="27" fill={fill}>{g}</text>
}

function Pawn({ sq, fill }: { sq: string; fill: string }) {
  const [x, y] = at(sq), cx = x + SQ / 2
  return <><circle cx={cx} cy={y + 11} r="5" fill={fill} /><path d={`M${cx - 8} ${y + 23}h16l-4.5 -8h-7z`} fill={fill} /></>
}

export default function ChessMate({ className = '' }: { className?: string }) {
  const [kx, ky] = at('g8')
  return (
    <svg className={`chessmate ${className}`} viewBox="-1 -1 226 226" aria-hidden>
      {Array.from({ length: 64 }, (_, i) => (
        <rect key={i} x={(i % 8) * SQ} y={Math.floor(i / 8) * SQ} width={SQ} height={SQ} fill={(i % 8 + Math.floor(i / 8)) % 2 ? '#1a1228' : '#3a2a5a'} />
      ))}
      <rect width={8 * SQ} height={8 * SQ} fill="none" stroke={GOLD} strokeWidth="1.5" />
      <rect className="cm-flash" opacity="0" x={kx} y={ky} width={SQ} height={SQ} fill={RED} />
      <Pawn sq="f7" fill={DARK} /><Pawn sq="g7" fill={DARK} /><Pawn sq="h7" fill={DARK} />
      <Glyph className="cm-tip" sq="g8" g="♚" fill={DARK} />
      <Pawn sq="f2" fill={RED} /><Pawn sq="g2" fill={RED} /><Pawn sq="h2" fill={RED} />
      <Glyph sq="g1" g="♚" fill={RED} />
      <g className="cm-rook"><Glyph sq="a1" g="♜" fill={RED} /></g>
      <g className="cm-mate" opacity="0">
        <rect x="30" y={3 * SQ + 6} width={8 * SQ - 60} height="40" fill="#0c0912" fillOpacity=".9" stroke={GOLD} />
        <text x={4 * SQ} y={3 * SQ + 32} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="15" fontWeight="700" letterSpacing="4" fill={GOLD}>CHECKMATE</text>
      </g>
    </svg>
  )
}
