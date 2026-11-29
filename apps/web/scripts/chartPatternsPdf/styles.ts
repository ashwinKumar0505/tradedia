const GREEN = '#00B386';
const GREEN_LIGHT = '#00D09C';
const INK = '#15241D';
const MUTED = '#4A5F55';
const DARK = '#0B1310';

export const PDF_CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font-family: 'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif; color: ${INK}; font-size: 9.6pt; line-height: 1.45; }
a { color: #007A5C; text-decoration: underline; text-underline-offset: 1.5px; font-weight: 700; }
.page { position: relative; width: 210mm; height: 297mm; padding: 15mm 14mm 17mm; overflow: hidden; page-break-after: always; break-after: page; background: #fff; }
.page:last-child { page-break-after: auto; break-after: auto; }
.page-foot { position: absolute; left: 14mm; right: 14mm; bottom: 7mm; display: flex; justify-content: space-between; gap: 6mm; font-size: 7.4pt; color: ${MUTED}; border-top: 0.4mm solid #D7E5DD; padding-top: 2mm; }
h2 { margin: 0 0 3mm; font-size: 15pt; line-height: 1.2; color: ${INK}; border-left: 1.6mm solid ${GREEN}; padding-left: 3mm; }
h2:not(:first-child) { margin-top: 6mm; }
h3 { margin: 0 0 1mm; font-size: 10.6pt; color: ${INK}; }
h3.section { margin-top: 4mm; font-size: 11pt; color: #007A5C; }
p { margin: 0 0 2mm; }
.intro { color: ${MUTED}; margin-bottom: 3.5mm; }
.note { margin-top: 4mm; padding: 2.5mm 3.5mm; background: #EEF7F2; border-radius: 2mm; color: ${INK}; }
.split { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; align-items: center; margin-bottom: 2mm; }
.split.two { align-items: start; }
.figure svg { display: block; width: 100%; height: auto; }
.figure.wide svg { max-height: 50mm; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3.2mm 4mm; }
.card { break-inside: avoid; border: 0.3mm solid #D7E5DD; border-radius: 2.5mm; padding: 2.4mm 2.8mm; font-size: 8.2pt; line-height: 1.3; background: #fff; }
.card .figure svg { margin-bottom: 1.8mm; }
.card:not(.horizontal) > .figure svg { width: 78%; margin: 0 auto 1.4mm; }
.card.horizontal { display: grid; grid-template-columns: 31mm 1fr; gap: 3mm; align-items: center; }
.card.horizontal .figure svg { margin: 0; }
.card h3 { display: inline; }
.card p { margin: 0 0 1.1mm; }
.badges { margin: 0.8mm 0 1.4mm !important; display: block; }
.badge { display: inline-block; margin-right: 1.4mm; padding: 0.3mm 2mm; border-radius: 4mm; font-size: 7.4pt; font-weight: 800; }
.badge-bull { background: #D5F5EA; color: #00694F; }
.badge-bear { background: #FBE0DB; color: #A52E1B; }
.badge-neutral { background: #E7ECEA; color: #36463F; }
.badge-type { background: #fff; border: 0.25mm solid #C5D6CD; color: ${MUTED}; }
.rules { list-style: none; margin: 0; padding: 0; }
.rules li { margin: 0 0 0.9mm; }
.bullets, .steps { margin: 0 0 2mm; padding-left: 5mm; }
.bullets li, .steps li { margin-bottom: 1.3mm; }
.steps.compact li { margin-bottom: 0.8mm; }
.toc { list-style: none; margin: 0 0 4mm; padding: 0; }
.toc li { display: flex; justify-content: space-between; padding: 2.1mm 0; border-bottom: 0.3mm dotted #B7CBC0; font-size: 10pt; }
.toc b { color: #007A5C; }
.legend .sw { display: inline-block; width: 6mm; height: 2.4mm; margin: 0 1.2mm 0 3mm; border-radius: 1mm; vertical-align: middle; }
.sw.up { background: ${GREEN}; } .sw.down { background: #E5533D; } .sw.dash { background: repeating-linear-gradient(90deg, ${MUTED} 0 1.5mm, transparent 1.5mm 2.6mm); height: 0.7mm; }
.table { width: 100%; border-collapse: collapse; margin-bottom: 3mm; font-size: 8.8pt; }
.table.small { font-size: 8pt; }
.table th, .table td { text-align: left; padding: 1.7mm 2.2mm; border: 0.25mm solid #D7E5DD; vertical-align: top; }
.table th { background: #EEF7F2; color: #00694F; }
.links { list-style: none; margin: 0 0 5mm; padding: 0; display: grid; gap: 2.6mm; }
.links li { border: 0.3mm solid #D7E5DD; border-radius: 2.5mm; padding: 3mm 4mm; display: grid; gap: 0.6mm; }
.links a { font-size: 11pt; }
.links span { color: ${MUTED}; font-size: 9pt; }
.disclaimer { margin-top: 4mm; padding: 4mm; border: 0.35mm solid #E3C27A; background: #FFF8E6; border-radius: 2.5mm; font-size: 8.4pt; }
.disclaimer h3 { color: #7A5300; }
.cover { background: ${DARK}; color: #fff; padding: 18mm 18mm 14mm; display: flex; flex-direction: column; }
.cover a { color: ${GREEN_LIGHT}; }
.cover-top { display: flex; align-items: center; gap: 3mm; font-size: 17pt; font-weight: 800; letter-spacing: 0.2pt; }
.cover-body { margin-top: 30mm; }
.eyebrow { color: ${GREEN_LIGHT}; font-weight: 800; letter-spacing: 0.4mm; text-transform: uppercase; font-size: 9pt; }
.cover h1 { margin: 3mm 0 5mm; font-size: 40pt; line-height: 1.05; font-weight: 800; }
.lead { max-width: 140mm; font-size: 12pt; color: #C7D8CF; }
.chips { list-style: none; display: flex; flex-wrap: wrap; gap: 2.5mm; padding: 0; margin: 7mm 0 0; }
.chips li { padding: 1.6mm 4mm; border: 0.3mm solid rgba(0,208,156,0.55); border-radius: 5mm; color: ${GREEN_LIGHT}; font-weight: 700; font-size: 9.5pt; }
.cover-art { margin-top: auto; height: 62mm; display: flex; align-items: flex-end; gap: 4mm; padding-bottom: 6mm; }
.cover-art i { flex: 1; border-radius: 1.2mm; display: block; }
.cover-art i.up { background: linear-gradient(180deg, ${GREEN_LIGHT}, ${GREEN}); }
.cover-art i.down { background: linear-gradient(180deg, #FF8A75, #E5533D); }
.cover-foot { display: flex; justify-content: space-between; border-top: 0.3mm solid rgba(255,255,255,0.18); padding-top: 4mm; font-size: 9pt; color: #9AB0A5; }
.cover .page-foot { display: none; }
@media print { .page { margin: 0; } }
`;
