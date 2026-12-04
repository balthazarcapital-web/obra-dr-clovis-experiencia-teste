# -*- coding: utf-8 -*-
"""Subsolos 1 e 2 (garagens): sinalização e acabamentos sobre a geometria existente (NÃO altera o GLB original).
Só elementos reais do modelo: vagas 1–16 (SS2) e 17–25 (SS1) com a numeração do GLB, motos, ELEVADOR, ESCADA, GERADOR (SS1),
"SOBE → SUBSOLO 1", "DESCE → SUBSOLO 2", "ENTRADA · SUBSOLO 1", "SUBSOLO 1/2" (rótulos do GLB).
Medidas: pilares, núcleo da escada/elevador, faces das paredes e teto (laje a +2,27 m no SS1 e +2,30 m no SS2) medidos por raios no GLB.
Uso: ANDAR=ss1|ss2 LITE=1 OUT_GLB=... OUT_JSON=... blender -b -P construir_subsolos.py"""
import bpy, os, math
SRC = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'construir_proposta.py'), encoding='utf-8').read()
i_lay = SRC.index('# ---- pisos (substituem')
i_lite = SRC.index('# ---------------------------------------------------------------- versão leve')
G = globals()
exec(compile(SRC[:i_lay], 'construir_proposta.py[base]', 'exec'), G)
AND = os.environ.get('ANDAR', 'ss1')
FL = {'ss1': -1.12, 'ss2': -3.72}[AND]
CEIL = FL + {'ss1': 2.27, 'ss2': 2.30}[AND]
H = CEIL - FL
ROOMS = {'garagem': dict(nome='Estacionamento coberto'), 'elevador': dict(nome='Elevador'), 'escada': dict(nome='Escada')}
if AND == 'ss1': ROOMS['gerador'] = dict(nome='Gerador')
DOORS = []
PIECES.clear(); LIGHTS.clear(); FINISH.clear()

M['tinta_piso'] = mat('tinta_piso_branca', color=srgb('#eeeeea'), rough=0.6)
M['amarelo'] = mat('amarelo_seguranca', color=srgb('#e8b21c'), rough=0.55)
M['preto_faixa'] = mat('preto_seguranca', color=srgb('#1d1e20'), rough=0.6)
M['concreto_bat'] = mat('batente_concreto', color=srgb('#e0b52a'), rough=0.8)
M['placa'] = mat('placa_branca', color=srgb('#f3f3f0'), rough=0.4)
M['placa_verde'] = mat('placa_verde_saida', color=srgb('#1f7a4d'), rough=0.45)
M['texto_preto'] = mat('texto_preto', color=srgb('#1b1c1e'), rough=0.5)
M['texto_branco'] = mat('texto_branco', color=srgb('#ffffff'), rough=0.4, emis=srgb('#ffffff'), emis_str=0.4)
M['extintor'] = mat('extintor_vermelho', color=srgb('#b3191c'), rough=0.35)
M['inox'] = mat('inox_escovado', color=srgb('#b4b8bb'), rough=0.32, metal=0.45)
M['pedra'] = mat('pedra_portal_clara', color=srgb('#c9c0b2'), rough=0.3)
M['led_ambar'] = mat('led_ambar', color=(0.02, 0.02, 0.02), emis=srgb('#ffb347'), emis_str=8.0)
M['led_branco'] = mat('led_4000k', color=(1, 1, 1), emis=srgb('#fff3e2'), emis_str=5.0)
M['luminaria_tubo'] = mat('luminaria_tubular', color=(1, 1, 1), emis=srgb('#f6f4ee'), emis_str=4.0)

FONTE = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
_fonte = None
def texto(name, txt, size, m, depth=0.004):
    """Texto em pé no plano XZ, olhando para -Y, centrado em X, base em z=0."""
    global _fonte
    cu = bpy.data.curves.new(name, 'FONT'); cu.body = txt
    if _fonte is None: _fonte = bpy.data.fonts.load(FONTE)
    cu.font = _fonte; cu.size = size; cu.extrude = depth/2; cu.resolution_u = 3; cu.align_x = 'CENTER'
    o = bpy.data.objects.new(name, cu); scene.collection.objects.link(o)
    for x in bpy.context.selected_objects: x.select_set(False)
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.convert(target='MESH'); o = bpy.context.view_layer.objects.active
    o.data.materials.clear(); o.data.materials.append(m)
    o.rotation_euler = (math.pi/2, 0, 0); bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
    o.select_set(False)
    return o
def texto_piso(name, txt, size, m):
    """Texto pintado no piso: deitado, topo do texto para +Y local."""
    o = texto(name, txt, size, m, depth=0.002)
    o.rotation_euler = (-math.pi/2, 0, 0)
    return o

# ---------------------------------------------------------------- vagas (limites e números do GLB)
VAGAS = {
 'ss2': [(11, 0.00, 2.56, 0, 5), (10, 2.67, 5.21, 0, 5), (9, 5.32, 7.82, 0, 5), (8, 7.92, 10.26, 0, 5), (7, 10.36, 12.88, 0, 5), (6, 12.98, 15.29, 0, 5),
         (5, 15.40, 17.71, 0, 5), (4, 22.36, 24.98, 0, 5), (3, 25.08, 27.66, 0, 5), (2, 27.76, 30.16, 0, 5), (1, 30.27, 32.75, 0, 5),
         (12, 0.00, 3.51, 12.28, 17.28), (13, 3.55, 5.95, 12.28, 17.28), (14, 6.05, 8.55, 12.28, 17.28), (15, 27.81, 30.20, 12.28, 17.28), (16, 30.31, 32.75, 12.28, 17.28)],
 'ss1': [(17, 6.89, 9.20, 12.28, 17.28), (18, 9.30, 11.63, 12.28, 17.28), (19, 11.72, 14.10, 12.28, 17.28),
         (20, 7.04, 9.44, 0, 5), (21, 11.85, 14.19, 0, 5), (22, 14.30, 17.71, 0, 5), (23, 22.35, 24.97, 0, 5), (24, 25.07, 27.76, 0, 5), (25, 27.86, 32.51, 0, 5)],
}[AND]
GA = 'garagem'
for (n, x0, x1, z0, z1) in VAGAS:
    cx = (x0 + x1) / 2; sul = z1 <= 5.01
    # número pintado no piso, legível de quem está no corredor
    add(f'vaga_num_{n}', GA, [texto_piso(f'num_piso_{n}', str(n), 0.55, M['tinta_piso'])], cx, (4.05 if sul else 13.25), (180 if sul else 0), (0.6, 0.5), collide=False, y0=0.004, kind='vaga_numero')
    # batente de roda (concreto pintado) no fundo da vaga
    bz = 0.85 if sul else 16.45
    if not (AND == 'ss1' and n == 20):   # vaga 20: fundo junto ao gerador (sem batente)
        add(f'batente_{n}', GA, [box(f'bat_{n}', 1.40, 0.15, 0.10, M['concreto_bat'], 0, 0, 0, bevel=0.02)], cx, bz, 0, (1.40, 0.15), collide=False, kind='batente')
    # placa com o número na parede do fundo
    wz = 0.012 if sul else 17.258
    P = [box(f'placa_vaga_{n}', 0.42, 0.012, 0.30, M['placa'], 0, 0, 0, bevel=0.004), texto(f'placa_num_{n}', str(n), 0.20, M['texto_preto'])]
    P[1].location = (0, -0.009, 0.05)
    if not (sul and 17.70 < cx < 22.40):
        add(f'placa_vaga_{n}', GA, P, cx, wz, (180 if sul else 0), (0.42, 0.02), collide=False, y0=1.45, kind='placa_vaga')

# ---------------------------------------------------------------- pilares: faixas zebradas amarelo/preto até 1,20 m
PIL = [(5.21, 5.46, 4.00, 4.50), (10.26, 10.51, 4.00, 4.50), (27.62, 27.87, 4.10, 4.70), (17.33, 17.58, 10.79, 11.40), (24.97, 25.22, 10.87, 11.48)]
for i, (x0, x1, z0, z1) in enumerate(PIL):
    if AND == 'ss1' and i == 1: continue      # pilar do gerador (embutido na parede do abrigo)
    P = []
    for k in range(6):
        P.append(box(f'zebra_{i}_{k}', x1-x0+0.02, z1-z0+0.02, 0.20, M['amarelo'] if k % 2 == 0 else M['preto_faixa'], 0, 0, 0.20*k, bevel=0.0))
    add(f'pilar_faixa_{i}', GA, P, (x0+x1)/2, (z0+z1)/2, 0, (x1-x0+0.02, z1-z0+0.02), collide=False, kind='protecao_pilar')

# ---------------------------------------------------------------- setas de circulação pintadas no corredor
def seta(nm):
    return [box(nm+'_haste', 0.80, 0.16, 0.003, M['tinta_piso'], -0.25, 0, 0, bevel=0.0), cyl(nm+'_ponta', 0.30, 0.003, M['tinta_piso'], 0.25, 0, 0, verts=3)]
SETAS = {'ss1': [(13.0, 7.0, 180), (22.0, 8.6, 0), (29.8, 10.2, 90)], 'ss2': [(24.0, 8.6, 180), (13.0, 8.6, 180), (10.2, 10.6, 90)]}[AND]
for i, (x, z, ang) in enumerate(SETAS):
    g = add(f'seta_{i}', GA, seta(f'seta_{i}'), x, z, 0, (1.1, 0.6), collide=False, y0=0.004, kind='seta_piso')
    g.rotation_euler = (0, 0, math.radians(ang))

# ---------------------------------------------------------------- placas suspensas com os rótulos reais do GLB
def placa_suspensa(nm, txt, L, verde=False):
    P = [box(nm+'_placa', L, 0.03, 0.24, M['placa_verde'] if verde else M['preto_faixa'], 0, 0, 0, bevel=0.006)]
    for s in (-1, 1): P.append(box(f'{nm}_tirante{s}', 0.012, 0.012, H - 0.24 - 1.98 + 0.02, M['aluminio'], s*(L/2-0.08), 0, 0.24, bevel=0.0))
    t1 = texto(nm+'_txt', txt, 0.13, M['texto_branco']); t1.location = (0, -0.017, 0.06); P.append(t1)
    t2 = texto(nm+'_txt_v', txt, 0.13, M['texto_branco']); t2.rotation_euler = (0, 0, math.pi); t2.location = (0, 0.017, 0.06); P.append(t2)
    return P
SUSP = {'ss1': [('placa_desce', 'DESCE  →  SUBSOLO 2', 26.2, 8.6, -90, 2.6, False), ('placa_entrada', 'ENTRADA  ·  SUBSOLO 1', 9.2, 7.3, 90, 2.6, True),
                ('placa_elevador', 'ELEVADOR  ·  ESCADA', 20.2, 5.0, 180, 2.0, False)],
        'ss2': [('placa_sobe', 'SOBE  →  SUBSOLO 1', 13.0, 10.4, 90, 2.4, True), ('placa_elevador', 'ELEVADOR  ·  ESCADA', 20.2, 5.0, 180, 2.0, False)]}[AND]
for (nm, txt, x, z, rot, L, verde) in SUSP:
    add(nm, GA, placa_suspensa(nm, txt, L, verde), x, z, rot, (L, 0.04), collide=False, y0=1.98, kind='placa_suspensa')
# nome do pavimento em letras grandes na face oeste do núcleo (x 17,70), visível do corredor
nome_pav = {'ss1': 'SUBSOLO 1', 'ss2': 'SUBSOLO 2'}[AND]
add('nome_pavimento', GA, [texto('nome_pav_txt', nome_pav, 0.32, M['preto_faixa'], depth=0.01)], 17.69, 2.4, -90, (2.4, 0.02), collide=False, y0=1.15, kind='letreiro_pavimento')
add('faixa_nucleo', GA, [box('faixa_nucleo_am', 0.006, 3.6, 0.10, M['amarelo'], 0, 0, 0, bevel=0.0)], 17.695, 2.3, 0, (0.01, 3.6), collide=False, y0=0.98, kind='faixa')

# extintores (parede do núcleo e pilares)
def extintor():
    return [cyl('ext_corpo', 0.08, 0.52, M['extintor'], 0, 0, 0.0, verts=20), cyl('ext_valv', 0.025, 0.08, M['preto_faixa'], 0, 0, 0.52, verts=12),
            box('ext_placa', 0.20, 0.006, 0.20, M['extintor'], 0, 0.09, 0.80, bevel=0.002), box('ext_suporte', 0.06, 0.03, 0.10, M['preto_faixa'], 0, 0.07, 0.40, bevel=0.0)]
add('extintor_nucleo', GA, extintor(), 17.60, 0.9, -90, (0.2, 0.2), collide=False, y0=0.60, kind='extintor')
add('extintor_pilar', GA, extintor(), 17.455, 11.50, 180, (0.2, 0.2), collide=False, y0=0.60, kind='extintor')

# ---------------------------------------------------------------- hall do elevador (frente em z 1,95) e escada
EL = 'elevador'; xc, zf = 21.45, 1.952
E_ = [box('portal_pedra', 1.50, 0.02, H - 0.01, M['pedra'], xc, zf + 0.012, 0.0, bevel=0.0)]
for s in (-1, 1): E_.append(box(f'porta_inox{s}', 0.45, 0.02, 2.00, M['inox'], xc + s*0.228, zf + 0.03, 0.0, bevel=0.003, grain='z'))
E_.append(box('porta_junta', 0.006, 0.022, 2.00, M['preto_faixa'], xc, zf + 0.031, 0.0, bevel=0.0))
for s in (-1, 1): E_.append(box(f'batente{s}', 0.05, 0.05, 2.06, M['inox'], xc + s*0.485, zf + 0.035, 0.0, bevel=0.004))
E_.append(box('verga', 1.02, 0.05, 0.06, M['inox'], xc, zf + 0.035, 2.00, bevel=0.004))
E_.append(box('soleira', 1.02, 0.12, 0.006, M['inox'], xc, zf + 0.07, 0.0, bevel=0.0))
E_.append(box('indicador', 0.30, 0.015, 0.09, M['preto_faixa'], xc, zf + 0.03, 2.10, bevel=0.003))
E_.append(box('indicador_led', 0.06, 0.016, 0.05, M['led_ambar'], xc, zf + 0.031, 2.12, bevel=0.0))
E_.append(box('botoeira', 0.09, 0.015, 0.22, M['inox'], xc + 0.62, zf + 0.03, 1.02, bevel=0.004))
for i, hz in enumerate((1.16, 1.07)): E_.append(cyl(f'botao_{i}', 0.018, 0.012, M['led_branco'], xc + 0.62, zf + 0.04, hz, verts=16, rot=(math.radians(90), 0, 0)))
pl = box('placa_andar', 0.34, 0.01, 0.12, M['placa'], xc - 0.64, zf + 0.03, 1.40, bevel=0.002); E_.append(pl)
tp = texto('placa_andar_txt', nome_pav, 0.05, M['texto_preto']); tp.rotation_euler = (0, 0, math.pi); tp.location = (xc - 0.64, zf + 0.037, 1.435); E_.append(tp)
add('elevador_portal', EL, E_, 0.0, 0.0, 0, (0.01, 0.01), collide=True, kind='elevador')
# piso de porcelanato no hall do elevador (x 20,70–22,35; z 1,95–4,32) e luminária de sobrepor
o = box('piso_hall_elev', 22.35-20.70, 4.32-1.95, 0.006, M['porcelanato'], (20.70+22.35)/2, (1.95+4.32)/2, FL, bevel=0, tile=2.4); fin(o, 'piso', EL)
for i, zz in enumerate((2.6, 3.7)):
    o = box(f'lum_hall_{i}', 0.60, 0.60, 0.04, M['led_difusor'], xc, zz, CEIL - 0.04, bevel=0.004); fin(o, 'luminaria', EL)
LIGHTS.append(dict(type='spot', name='spot_elevador', room=EL, x=xc, z=3.0, y=CEIL-0.05, tx=xc, tz=1.95, ty=FL+1.1, color='#fff0dc', intensity=6, distance=4.5, angle=0.7, penumbra=0.85, k='destaque'))
LIGHTS.append(dict(type='point', name='luz_hall', room=EL, x=21.4, z=3.4, y=CEIL-0.15, color='#fff4e6', intensity=1.8, distance=5, k='embutido'))
# escada: faixa antiderrapante amarela no primeiro degrau visível, placa e luz
t_esc = texto('pl_esc_txt', 'ESCADA', 0.08, M['texto_branco']); t_esc.location = (0, -0.009, 0.045)
add('placa_escada', 'escada', [box('pl_esc', 0.50, 0.012, 0.16, M['placa_verde'], 0, 0, 0, bevel=0.003), t_esc], 19.22, 4.17, 180, (0.5, 0.02), collide=False, y0=1.85, kind='placa')
LIGHTS.append(dict(type='point', name='luz_escada', room='escada', x=19.2, z=3.6, y=CEIL-0.25, color='#fff4e6', intensity=1.6, distance=4.5, k='embutido'))

# ---------------------------------------------------------------- gerador (SS1): placa no abrigo, faixa zebrada no piso em frente
if AND == 'ss1':
    GR = 'gerador'
    t_ger = texto('pl_ger_txt', 'GERADOR', 0.09, M['texto_preto']); t_ger.location = (0, -0.009, 0.05)
    add('placa_gerador', GR, [box('pl_ger', 0.60, 0.012, 0.18, M['amarelo'], 0, 0, 0, bevel=0.003), t_ger], 11.14, 4.665, 180, (0.6, 0.02), collide=False, y0=1.60, kind='placa')
    P = []
    for k in range(8): P.append(box(f'zebra_ger_{k}', 0.10, 0.70, 0.003, M['amarelo'] if k % 2 == 0 else M['preto_faixa'], -0.35 + k*0.10, 0, 0, bevel=0.0))
    add('faixa_gerador', GR, P, 9.93, 4.95, 0, (0.8, 0.7), collide=False, y0=0.003, kind='faixa_piso')
    add('extintor_gerador', GR, extintor(), 11.30, 4.68, 180, (0.2, 0.2), collide=False, y0=0.60, kind='extintor')

# luzes do pool (luminárias tubulares existentes no GLB): pontos frios ao longo do corredor
for i, (x, z) in enumerate({'ss1': [(9.0, 7.6), (14.5, 7.6), (20.0, 7.6), (25.5, 7.6), (30.5, 8.6)], 'ss2': [(4.0, 7.6), (9.5, 7.6), (15.0, 7.6), (20.5, 7.6), (26.0, 7.6), (30.5, 8.6)]}[AND]):
    LIGHTS.append(dict(type='point', name=f'luz_garagem_{i}', room=GA, x=x, z=z, y=CEIL-0.2, color='#f6f1e8', intensity=1.6, distance=7, k='embutido'))

OUT_GLB = os.environ['OUT_GLB']; OUT_JSON = os.environ['OUT_JSON']
exec(compile(SRC[i_lite:], 'construir_proposta.py[export]', 'exec'), G)
