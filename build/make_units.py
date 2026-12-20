"""Reads the Dashad price lists from build/src/ (not in the repo) and writes build/units.json.
src/selaron.pdf  — SELARON UPDATE 14.11.2026.pdf (Drive), src/richmond.xlsx — RICHMOND PARK PRICE LIST13.08.26.xlsx (Drive)."""
import json, os, re, subprocess, openpyxl
here = os.path.dirname(os.path.abspath(__file__))
src = lambda n: os.path.join(here, 'src', n)
ST = {'-': 'a', 'RES': 'r', 'SOLD': 's'}
# type id, rooms, location, gross, net (covered), garden/terrace, roof
SEL_T = {
 'STUDIO 0+1':       ('st', 'Студия', 'Цоколь, сад у бассейна', 57, 36, 18, None),
 '1+1 GROUND':       ('g11', '1+1', 'Цоколь, сад у бассейна', 99, 58, 35, None),
 '2+1 GROUND':       ('g21', '2+1', 'Цоколь, сад у бассейна', 110, 73, 25, None),
 '1+1 LOFT':         ('l11', '1+1', 'Лофт: этаж, мезонин и крыша', 101, 68, None, 30),
 '2+1 LOFT':         ('l21', '2+1', 'Лофт: этаж, мезонин и крыша', 163, 106, 8, 42),
 '2+1 LOFT PREMIUM': ('lp21', '2+1', 'Лофт: этаж, мезонин и крыша', 197, 132, None, 65),
 '3+1 LOFT':         ('l31', '3+1', 'Лофт: этаж, мезонин и крыша', 225, 125, 20, 66),
}
def selaron():
    txt = subprocess.run(['pdftotext', '-layout', src('selaron.pdf'), '-'], capture_output=True, text=True).stdout
    out = []
    for l in txt.splitlines():
        m = re.match(r'\s*(.+?)\s{2,}(\d+)\s+(\d+) M2\s+£ ([\d.]+)\s+([AB])\s+(\S+)', l)
        if not m: continue
        t, n, a, p, b, s = m.groups(); t = t.strip()
        tid, rooms, fl, gross, net, ter, roof = SEL_T[t]
        assert gross == int(a), (t, a)
        u = {'id': b + '-' + n.zfill(2), 'label': b + '-' + n.zfill(2), 'blk': b, 't': tid, 'rooms': rooms, 'floor': fl,
             'gross': gross, 'net': net, 'st': ST[s], 'price': int(p.replace('.', '')), 'upd': '2026-11-14'}
        if ter: u['ter'] = ter
        if roof: u['roof'] = roof
        out.append(u)
    assert len(out) == 48, len(out)
    return out
RP_T = {'3+1 Fully Detached Duplex': ('c', '3+1'), '4+1 Fully Detached Duplex': ('a', '4+1'), '3+1 Fully Detached BUNGALOW': ('b', '3+1')}
def richmond():
    ws = openpyxl.load_workbook(src('richmond.xlsx'), data_only=True).active
    out, villas = [], True
    f = lambda x: float(x) if x not in (None, '-', '') else 0
    for r in ws.iter_rows(values_only=True):
        if r[0] == 'Apt No': villas = False; continue
        if not villas or not isinstance(r[0], int): continue
        no, typ, area, cov, terr, park, plot, price, st = r[:9]
        st = str(st).strip().upper()
        tid, rooms = RP_T[typ]
        u = {'id': 'V' + str(no), 'label': 'V' + str(no), 't': tid, 'rooms': rooms, 'floor': 'Отдельный дом, участок ' + str(plot) + ' м²',
             'gross': area, 'ter': round(f(cov) + f(terr), 2), 'plot': plot, 'st': {'AVAILABLE': 'a', 'RESERVED': 'r', 'SOLD': 's'}[st], 'upd': '2026-08-13'}
        if isinstance(price, (int, float)) and u['st'] != 's': u['price'] = int(price)
        out.append(u)
    assert len(out) == 10, len(out)
    return out
gl = [{'id': 'GL-21', 'label': '2+1', 't': 'a21', 'rooms': '2+1', 'floor': 'Этажи 1–4, наличие у отдела продаж', 'gross': 95, 'st': 'a', 'upd': '2026-12-20'},
      {'id': 'GL-PH', 'label': 'PH', 't': 'ph', 'rooms': '', 'floor': 'Последний этаж, терраса', 'st': 'a', 'upd': '2026-12-20'}]
U = {'sel': selaron(), 'rp': richmond(), 'gl': gl}
json.dump(U, open(os.path.join(here, 'units.json'), 'w'), ensure_ascii=False, indent=0)
for k, v in U.items(): print(k, len(v), {s: sum(u['st'] == s for u in v) for s in 'ars'})
