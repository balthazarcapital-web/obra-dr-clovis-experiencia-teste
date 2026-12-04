# -*- coding: utf-8 -*-
"""Térreo completo: tudo do construir_proposta.py (recepção, esperas, consultório 01) + todas as demais salas reais do térreo
(ambientes-brutos.json / locais.json), acabamento da escada (pisadas, espelhos, corrimãos, guarda-corpo de vidro) e do elevador
(portal, portas de inox, indicador, botoeira, luz). Peças sobre a geometria existente; NÃO altera o GLB original.
Coordenadas da planta: X = x, Y = z da planta, Z = altura. Frente das peças = -Y (rot 0); rot 180 = frente +Y; rot 90 = frente +X; rot -90 = frente -X."""
import bpy, os, math
SRC = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'construir_proposta.py'), encoding='utf-8').read()
i_lite = SRC.index('# ---------------------------------------------------------------- versão leve')
G = globals()
exec(compile(SRC[:i_lite], 'construir_proposta.py[térreo]', 'exec'), G)

# ---------------------------------------------------------------- materiais extras
M['inox'] = mat('inox_escovado', color=srgb('#b4b8bb'), rough=0.32, metal=0.45)   # metal parcial: no WebGL sem reflexo nítido o inox 100% metálico fica preto
M['granito'] = mat('pedra_portal_clara', color=srgb('#c9c0b2'), rough=0.3)
M['vidro_guarda'] = mat('vidro_guarda_corpo', color=srgb('#dfe9ea'), rough=0.03, alpha=0.22)
M['espelho'] = mat('espelho', color=srgb('#cfd8dc'), rough=0.08, metal=0.6)
M['louca'] = mat('louca_branca', color=srgb('#f4f4f2'), rough=0.12)
M['emborrachado'] = mat('emborrachado_grafite', color=srgb('#2a2d30'), rough=0.85)
M['verde_lixo'] = mat('conteiner_verde', color=srgb('#3f6b4f'), rough=0.6)
M['cinza_lixo'] = mat('conteiner_cinza', color=srgb('#8b8f93'), rough=0.6)
M['led_ambar'] = mat('led_ambar', color=(0.02, 0.02, 0.02), emis=srgb('#ffb347'), emis_str=8.0)
M['led_branco'] = mat('led_4000k', color=(1, 1, 1), emis=srgb('#fff3e2'), emis_str=5.0)
M['tela_azul'] = mat('tela_exame', color=srgb('#0d1a22'), emis=srgb('#3e7fa0'), emis_str=1.6)
for nome_q in ('quadro_1', 'quadro_2', 'quadro_3', 'quadro_4'): assert nome_q in M

def dl(room, pts):
    for i, (xx, zz) in enumerate(pts):
        for o in downlight(f'dl_{room}_{i}', xx, zz): fin(o, 'luminaria', room)
def luz(room, x, z, k='embutido', inten=2.0, dist=4.5, cor='#ffe6c8'):
    LIGHTS.append(dict(type='point', name=f'luz_{room}_{len(LIGHTS)}', room=room, x=x, z=z, y=CEIL-0.35, color=cor, intensity=inten, distance=dist, k=k))

# ---------------------------------------------------------------- peças novas
def mesa_compacta(L=1.00, D=0.55):
    P = [box('mc_tampo', L, D, 0.03, M['carvalho'], 0, 0, 0.72, bevel=0.004, grain='x')]
    for s in (-1, 1): P.append(box(f'mc_pe{s}', 0.03, D-0.06, 0.72, M['metal_preto'], s*(L/2-0.04), 0, 0, bevel=0.002))
    P.append(box('mc_monitor', 0.50, 0.02, 0.30, M['tela_preta'], 0, 0.10, 0.92, bevel=0.003))
    P.append(box('mc_haste', 0.04, 0.04, 0.20, M['metal_preto'], 0, 0.12, 0.75, bevel=0.002))
    return P
def mocho():
    return [cyl('mocho_assento', 0.19, 0.07, M['emborrachado'], 0, 0, 0.55, verts=28), cyl('mocho_coluna', 0.03, 0.52, M['inox'], 0, 0, 0.03, verts=12),
            cyl('mocho_base', 0.24, 0.03, M['metal_preto'], 0, 0, 0.0, verts=5)]
def esteira():
    P = [box('est_base', 0.80, 1.90, 0.18, M['metal_preto'], 0, 0, 0, bevel=0.02), box('est_lona', 0.52, 1.60, 0.012, M['emborrachado'], 0, 0.05, 0.18, bevel=0.003)]
    for s in (-1, 1): P.append(box(f'est_coluna{s}', 0.05, 0.08, 1.15, M['aluminio'], s*0.36, -0.86, 0.15, bevel=0.01))
    P.append(box('est_painel', 0.78, 0.22, 0.06, M['metal_preto'], 0, -0.88, 1.28, bevel=0.01))
    P.append(box('est_visor', 0.40, 0.012, 0.12, M['tela_azul'], 0, -0.995, 1.31, bevel=0.002))
    for s in (-1, 1): P.append(box(f'est_corrimao{s}', 0.035, 0.80, 0.035, M['aluminio'], s*0.36, -0.48, 1.05, bevel=0.01))
    return P
def carrinho(L=0.55, D=0.45, H=0.95, tela=False, cor=None):
    P = [box('car_corpo', L, D, H-0.10, cor or M['laca_branca'], 0, 0, 0.10, bevel=0.01)]
    for i in range(3): P.append(box(f'car_gaveta{i}', L-0.06, 0.01, 0.005, M['metal_preto'], 0, -D/2-0.004, 0.30+i*0.22, bevel=0.0))
    for sx in (-1, 1):
        for sy in (-1, 1): P.append(cyl(f'car_roda{sx}{sy}', 0.04, 0.08, M['plastico_preto'], sx*(L/2-0.06), sy*(D/2-0.06), 0.0, verts=12))
    if tela:
        P.append(box('car_haste', 0.04, 0.04, 0.45, M['aluminio'], 0, 0.05, H, bevel=0.003))
        P.append(box('car_tela', 0.42, 0.03, 0.30, M['tela_azul'], 0, 0.04, H+0.40, bevel=0.006))
    return P
def bancada_pia(L=1.60, D=0.60):
    P = [box('bp_armario', L, D-0.04, 0.82, M['laca_branca'], 0, 0.02, 0.08, bevel=0.005), box('bp_rodape', L-0.04, D-0.10, 0.08, M['metal_preto'], 0, 0.04, 0.0, bevel=0.0),
         box('bp_tampo', L, D, 0.03, M['quartzo'], 0, 0, 0.90, bevel=0.003), box('bp_cuba', 0.45, 0.36, 0.005, M['inox'], -L/4, 0.02, 0.932, bevel=0.0),
         cyl('bp_torneira', 0.015, 0.30, M['inox'], -L/4, 0.24, 0.93, verts=12), box('bp_bica', 0.02, 0.16, 0.02, M['inox'], -L/4, 0.16, 1.21, bevel=0.004)]
    for i in range(3): P.append(box(f'bp_porta{i}', L/3-0.01, 0.012, 0.76, M['laca_branca'], -L/3+i*L/3, -D/2+0.012, 0.11, bevel=0.003))
    return P
def foco():
    return [cyl('foco_haste', 0.02, 0.75, M['laca_branca'], 0, 0, -0.75, verts=12), cyl('foco_cupula', 0.30, 0.10, M['laca_branca'], 0, 0, -0.86, verts=40, r2=0.18),
            cyl('foco_luz', 0.26, 0.005, M['led_branco'], 0, 0, -0.866, verts=40)]
def biombo():
    P = []
    for i in (-1, 0, 1):
        P.append(box(f'bio_quadro{i}', 0.50, 0.03, 1.60, M['inox'], i*0.51, 0, 0.12, bevel=0.006))
        P.append(box(f'bio_tecido{i}', 0.44, 0.032, 1.48, M['linho_aqua'], i*0.51, 0, 0.18, bevel=0.002))
        P.append(cyl(f'bio_pe{i}', 0.02, 0.12, M['inox'], i*0.51, 0, 0.0, verts=10))
    return P
def rack():
    P = [box('rack_corpo', 0.60, 0.80, 2.00, M['metal_preto'], 0, 0, 0.0, bevel=0.01), box('rack_porta', 0.54, 0.01, 1.86, M['tela_preta'], 0, -0.405, 0.07, bevel=0.002)]
    for i in range(6): P.append(box(f'rack_led{i}', 0.02, 0.005, 0.02, M['led_branco'], -0.2 + (i % 3)*0.05, -0.412, 1.2 + (i // 3)*0.25, bevel=0.0))
    return P
def tanque():
    return [box('tq_cuba', 0.45, 0.40, 0.30, M['louca'], 0, 0, 0.55, bevel=0.02), box('tq_pe', 0.12, 0.12, 0.55, M['louca'], 0, 0.08, 0.0, bevel=0.01)]
def prateleira(L=0.45, D=0.30):
    P = []
    for i in range(4): P.append(box(f'pr_{i}', L, D, 0.02, M['aluminio'], 0, 0, 0.30 + i*0.45, bevel=0.0))
    for sx in (-1, 1): P.append(box(f'pr_m{sx}', 0.02, D, 1.70, M['aluminio'], sx*(L/2-0.01), 0, 0.0, bevel=0.0))
    return P
def lockers(n=3):
    P = []
    for i in range(n):
        x = (i - (n-1)/2) * 0.40
        P.append(box(f'lk_{i}', 0.39, 0.45, 1.80, M['laca_branca'], x, 0, 0.10, bevel=0.004))
        P.append(box(f'lk_p{i}', 0.37, 0.01, 1.76, M['carvalho'], x, -0.226, 0.12, bevel=0.002))
        P.append(box(f'lk_t{i}', 0.012, 0.02, 0.12, M['inox'], x+0.14, -0.238, 1.05, bevel=0.003))
    P.append(box('lk_base', 0.40*n, 0.41, 0.10, M['metal_preto'], 0, 0.02, 0.0, bevel=0.0))
    return P
def banco(L=1.00):
    return [box('banco_assento', L, 0.35, 0.04, M['carvalho'], 0, 0, 0.42, bevel=0.006, grain='x')] + \
           [box(f'banco_pe{s}', 0.04, 0.30, 0.42, M['metal_preto'], s*(L/2-0.08), 0, 0.0, bevel=0.002) for s in (-1, 1)]
def vaso():
    return [box('vs_caixa', 0.36, 0.16, 0.38, M['louca'], 0, 0.22, 0.42, bevel=0.03), cushion('vs_bacia', 0.36, 0.50, 0.40, M['louca'], 0, -0.03, 0.0, r=0.12),
            box('vs_tampa', 0.36, 0.44, 0.02, M['louca'], 0, -0.02, 0.40, bevel=0.01)]
def lavatorio(espelho_h=0.80):
    return [box('lv_bancada', 0.50, 0.45, 0.04, M['quartzo'], 0, 0, 0.80, bevel=0.004), cushion('lv_cuba', 0.38, 0.30, 0.12, M['louca'], 0, -0.02, 0.84, r=0.05),
            cyl('lv_torneira', 0.012, 0.22, M['inox'], 0, 0.17, 0.84, verts=12), box('lv_suporte', 0.40, 0.04, 0.10, M['metal_preto'], 0, 0.19, 0.70, bevel=0.002),
            box('lv_espelho', 0.50, 0.01, espelho_h, M['espelho'], 0, 0.22, 1.05, bevel=0.002)]
def barra(L=0.80):
    return [box('barra', L, 0.035, 0.035, M['inox'], 0, 0, 0.0, bevel=0.012)] + [box(f'barra_f{s}', 0.03, 0.07, 0.03, M['inox'], s*(L/2-0.03), 0.035, 0.0, bevel=0.01) for s in (-1, 1)]
def conteiner(cor):
    return [box('ct_corpo', 0.58, 0.48, 0.92, cor, 0, 0, 0.06, bevel=0.03), box('ct_tampa', 0.62, 0.52, 0.05, cor, 0, 0, 0.98, bevel=0.02)] + \
           [cyl(f'ct_roda{s}', 0.05, 0.06, M['plastico_preto'], s*0.22, 0.18, 0.0, verts=12) for s in (-1, 1)]
def suporte_soro():
    return [cyl('ss_base', 0.26, 0.03, M['metal_preto'], 0, 0, 0.02, verts=5), cyl('ss_haste', 0.013, 1.85, M['inox'], 0, 0, 0.05, verts=10),
            box('ss_gancho', 0.30, 0.012, 0.012, M['inox'], 0, 0, 1.88, bevel=0.004), box('ss_bolsa', 0.10, 0.03, 0.18, M['papel'], 0.12, 0, 1.68, bevel=0.01)]
def poltrona_infusao():
    P = [box('pi_base', 0.70, 0.80, 0.40, M['metal_preto'], 0, 0.02, 0.0, bevel=0.02), cushion('pi_assento', 0.62, 0.70, 0.14, M['linho_aqua'], 0, -0.02, 0.40, r=0.05),
         cushion('pi_encosto', 0.62, 0.16, 0.78, M['linho_aqua'], 0, 0.36, 0.46, r=0.06, rot=(math.radians(-14), 0, 0)),
         cushion('pi_pernas', 0.62, 0.40, 0.10, M['linho_aqua'], 0, -0.52, 0.30, r=0.04, rot=(math.radians(16), 0, 0))]
    for s in (-1, 1): P.append(cushion(f'pi_braco{s}', 0.10, 0.66, 0.24, M['la_grafite'], s*0.36, 0.0, 0.45, r=0.03))
    return P

def consultorio_c(key, dx, quadro_m, ripado=True):
    """Mesmo arranjo validado do Consultório 01 (mesma planta, deslocada dx em X)."""
    R = key
    add(f'mesa_{R}', R, mesa_medico(), 18.85+dx, 15.93, 0, (1.40, 0.70), kind='mesa')
    add(f'cadeira_medico_{R}', R, cadeira_escritorio(M['la_grafite']), 18.85+dx, 16.70, 0, (0.62, 0.62), kind='cadeira_escritorio')
    for i, xx in enumerate((18.50, 19.20)):
        add(f'cadeira_paciente_{R}_{i}', R, cadeira_paciente(M['linho_areia']), xx+dx, 15.20, 180, (0.48, 0.52), kind='cadeira_paciente')
    add(f'maca_{R}', R, maca(), 20.98+dx, 16.04, 0, (0.65, 1.85), kind='maca')
    add(f'armario_{R}', R, armario(), 18.45+dx, 14.13, 180, (0.80, 0.42), kind='armario')
    add_ph(f'planta_{R}', R, 'potted_plant_01', 18.18+dx, 16.82, 0, 0.72)
    if ripado:
        add(f'painel_ripado_{R}', R, painel_ripado(f'ripado_{R}', 1.80, 3.30, M['carvalho'], None), 18.85+dx, 17.08, 0, (1.80, 0.03), collide=False, kind='painel_ripado')
    add(f'quadro_{R}', R, quadro(f'quadro_{R}', M[quadro_m], 1.20, 0.80), 21.35+dx, 16.05, -90, (1.20, 0.04), collide=False, y0=1.20, kind='quadro')
    pendente(f'pendente_{R}', R, 18.85+dx, 15.93)
    dl(R, ((18.6+dx, 14.6), (20.5+dx, 14.6), (20.5+dx, 16.5)))
    LIGHTS.append(dict(type='spot', name=f'spot_maca_{R}', room=R, x=20.5+dx, z=16.0, y=CEIL-0.02, tx=20.98+dx, tz=16.0, ty=FL+0.7, color='#fff1de', intensity=6, distance=4.5, angle=0.7, penumbra=0.85, k='embutido 4000K'))

# ================================================================ CONSULTÓRIOS 02 e 03 (mesma planta do 01)
consultorio_c('c02', 3.513, 'quadro_2')
consultorio_c('c03', 7.014, 'quadro_1')

# ================================================================ UROLOGIA / GINECOLOGIA (porta a oeste, junto ao sul)
UG = 'urologia'
add('mesa_ug', UG, mesa_medico(), 31.30, 15.93, 0, (1.40, 0.70), kind='mesa')
add('cadeira_medico_ug', UG, cadeira_escritorio(M['la_grafite']), 31.30, 16.70, 0, (0.62, 0.62), kind='cadeira_escritorio')
for i, xx in enumerate((30.95, 31.65)):
    add(f'cadeira_paciente_ug_{i}', UG, cadeira_paciente(M['linho_areia']), xx, 15.20, 180, (0.48, 0.52), kind='cadeira_paciente')
add('maca_ug', UG, maca(), 29.42, 16.62, 90, (0.65, 1.85), kind='maca_ginecologica')
add('biombo_ug', UG, biombo(), 29.42, 15.62, 0, (1.54, 0.05), kind='biombo')
add('armario_ug', UG, armario(), 32.33, 14.55, -90, (0.80, 0.42), kind='armario')
add('carrinho_ug', UG, carrinho(), 28.85, 15.20, 90, (0.55, 0.45), kind='carrinho')
add('quadro_ug', UG, quadro('quadro_ug', M['quadro_3'], 1.00, 0.70), 32.55, 16.20, -90, (1.00, 0.04), collide=False, y0=1.30, kind='quadro')
pendente('pendente_ug', UG, 31.30, 15.93)
dl(UG, ((29.4, 14.6), (31.3, 14.6), (29.4, 16.4)))
luz(UG, 29.6, 15.6)

# ================================================================ TESTE ERGOMÉTRICO (porta ao norte, janela a oeste)
TE = 'ergometrico'
add('esteira_te', TE, esteira(), 18.55, 9.45, 180, (0.80, 1.90), kind='esteira')
add('maca_te', TE, maca(), 19.95, 8.52, 90, (0.65, 1.85), kind='maca')
add('mesa_te', TE, mesa_compacta(), 18.25, 11.05, 90, (1.00, 0.55), kind='mesa_ecg')
add('cadeira_te', TE, cadeira_escritorio(M['la_grafite']), 18.95, 11.05, -90, (0.62, 0.62), kind='cadeira_escritorio')
add('carrinho_ecg_te', TE, carrinho(tela=True), 19.65, 10.05, -90, (0.55, 0.45), kind='carrinho_ecg')
dl(TE, ((18.6, 9.0), (20.2, 9.0), (18.6, 11.2), (20.2, 11.2)))
luz(TE, 19.4, 10.0, cor='#fff1de')

# ================================================================ ULTRASSONOGRAFIA (porta ao norte)
US = 'ultrassom'
add('maca_us', US, maca(), 24.66, 9.45, 0, (0.65, 1.85), kind='maca')
add('aparelho_us', US, carrinho(0.55, 0.60, 0.95, tela=True, cor=M['laca_branca']), 23.85, 8.95, -90, (0.55, 0.60), kind='ultrassom')
add('mocho_us', US, mocho(), 23.95, 9.85, 0, (0.48, 0.48), kind='mocho')
add('cadeira_acomp_us', US, cadeira_paciente(M['linho_areia']), 22.95, 9.75, 90, (0.48, 0.52), kind='cadeira_paciente')
add('armario_us', US, armario(), 23.40, 8.33, 180, (0.80, 0.42), kind='armario')
dl(US, ((23.4, 9.3), (24.4, 11.0)))
luz(US, 23.9, 10.2, inten=1.4)   # luz baixa (exame com tela)

# ================================================================ SALA DE PROCEDIMENTOS (porta ao norte)
PR = 'procedimentos'
add('maca_pr', PR, maca(), 26.20, 9.90, 0, (0.65, 1.85), kind='maca')
add('foco_pr', PR, foco(), 26.20, 9.90, 0, (0.60, 0.60), collide=False, y0=CEIL-FL, kind='foco')
add('bancada_pr', PR, bancada_pia(), 27.74, 9.20, -90, (1.60, 0.60), kind='bancada_pia')
add('carrinho_pr', PR, carrinho(), 27.00, 8.55, 0, (0.55, 0.45), kind='carrinho')
add('mocho_pr', PR, mocho(), 26.95, 10.45, 0, (0.48, 0.48), kind='mocho')
add('armario_pr', PR, armario(), 25.70, 8.33, 180, (0.80, 0.42), kind='armario')
dl(PR, ((25.8, 8.9), (27.4, 8.9), (25.8, 11.3), (27.4, 11.3)))
luz(PR, 26.6, 10.0, cor='#fff4e6', inten=2.4)

# ================================================================ CONSULTÓRIOS 04 e 05 (compactos)
C4 = 'c04'
add('mesa_c04', C4, mesa_compacta(), 31.65, 11.00, 180, (1.00, 0.55), kind='mesa')
add('cadeira_medico_c04', C4, cadeira_escritorio(M['la_grafite']), 31.65, 11.72, 0, (0.62, 0.62), kind='cadeira_escritorio')
add('cadeira_paciente_c04', C4, cadeira_paciente(M['linho_areia']), 31.65, 10.33, 180, (0.48, 0.52), kind='cadeira_paciente')
dl(C4, ((31.65, 11.0),)); luz(C4, 31.65, 11.0, inten=1.4)
C5 = 'c05'
add('mesa_c05', C5, mesa_compacta(), 31.68, 4.50, 0, (1.00, 0.55), kind='mesa')
add('cadeira_medico_c05', C5, cadeira_escritorio(M['la_grafite']), 31.68, 3.86, 180, (0.62, 0.62), kind='cadeira_escritorio')
add('cadeira_paciente_c05', C5, cadeira_paciente(M['linho_areia']), 31.68, 5.18, 0, (0.48, 0.52), kind='cadeira_paciente')
dl(C5, ((31.68, 4.5),)); luz(C5, 31.68, 4.5, inten=1.4)

# ================================================================ INFUSÃO
IN = 'infusao'
for i, zz in enumerate((1.32, 2.45)):
    add(f'poltrona_infusao_{i}', IN, poltrona_infusao(), 30.12, zz, -90, (0.70, 0.86), kind='poltrona_infusao')
    add(f'suporte_soro_{i}', IN, suporte_soro(), 29.55, zz - 0.42, 0, (0.30, 0.30), collide=False, kind='suporte_soro')
add_ph('mesa_lateral_infusao', IN, 'side_table_01', 30.30, 1.88, 90, 0.8, kind='mesa_lateral')
dl(IN, ((29.4, 1.5), (29.4, 2.6))); luz(IN, 29.6, 2.0)

# ================================================================ SALA DE UTILIDADES, T.I., DML, VESTIÁRIO
UT = 'utilidades'
add('bancada_ut', UT, bancada_pia(), 32.25, 6.80, -90, (1.60, 0.60), kind='bancada_expurgo')
add('armario_ut', UT, armario(), 30.90, 7.61, 0, (0.80, 0.42), kind='armario')
dl(UT, ((31.0, 6.8),)); luz(UT, 31.2, 6.8, inten=1.4)
add('rack_ti', 'ti', rack(), 23.95, 7.58, 0, (0.60, 0.80), kind='rack')
dl('ti', ((23.95, 6.6),))
add('prateleira_dml', 'dml', prateleira(), 25.40, 7.83, 0, (0.45, 0.30), kind='prateleira')
add('tanque_dml', 'dml', tanque(), 25.40, 7.25, 0, (0.45, 0.40), kind='tanque')
dl('dml', ((25.40, 6.6),))
VE = 'vestiario'
add('lockers_ve', VE, lockers(3), 22.33, 9.00, -90, (1.20, 0.45), kind='armario_vestiario')
add('banco_ve', VE, banco(), 21.48, 9.00, 90, (1.00, 0.35), kind='banco')
dl(VE, ((21.8, 8.6), (21.8, 9.5)))

# ================================================================ SANITÁRIOS (I.S.) e abrigos de resíduos
def sanitario(key, vaso_xz, vaso_rot, lav_xz, lav_rot, pcd=False):
    add(f'vaso_{key}', key, vaso(), vaso_xz[0], vaso_xz[1], vaso_rot, (0.40, 0.66), kind='vaso')
    add(f'lavatorio_{key}', key, lavatorio(), lav_xz[0], lav_xz[1], lav_rot, (0.50, 0.45), kind='lavatorio')
    if pcd:
        add(f'barra_{key}_0', key, barra(0.80), 24.40, vaso_xz[1] + 0.25, -90, (0.80, 0.07), collide=False, y0=0.75, kind='barra_apoio')
    dl(key, ((vaso_xz[0], vaso_xz[1]),))
sanitario('is_norte', (32.22, 13.20), -90, (32.32, 12.55), -90)
sanitario('is_centro', (21.40, 11.78), 0, (22.15, 11.88), 0)
sanitario('ism_func', (26.00, 7.67), 0, (26.55, 7.77), 0)
sanitario('isf_func', (27.20, 7.67), 0, (27.75, 7.77), 0)
sanitario('is_pcd', (24.10, 0.55), 180, (23.40, 0.45), 180, pcd=True)   # no modelo a área do I.S. PCD não tem paredes a oeste/norte: louças no canto sul-leste (paredes reais)
sanitario('isf_pac', (25.90, 1.15), 180, (24.80, 3.20), 90)
sanitario('ism_pac', (27.65, 3.93), 0, (28.10, 4.03), 0)
add('conteiner_gra_0', 'gr_ae', conteiner(M['cinza_lixo']), 17.40, 8.55, -90, (0.48, 0.58), kind='conteiner')
add('conteiner_gra_1', 'gr_ae', conteiner(M['verde_lixo']), 17.40, 9.08, -90, (0.48, 0.58), kind='conteiner')
add('conteiner_grb_0', 'gr_b', conteiner(M['cinza_lixo']), 17.40, 10.20, -90, (0.48, 0.58), kind='conteiner')

# ================================================================ ESCADA (acabamento sobre a escada existente; mesma geometria)
# Lances medidos no GLB (planejar-percurso-interiores.mjs perfil): espelho 0,1755 m; lance 1 x 17,90–19,19 subindo para o norte (pisadas de 0,28 m
# a partir de z 0,32); patamar em +1,752 (z 2,84–4,32); lance 2 x 19,20–20,54 subindo para o sul até +3,154 (z 0,82). Divisória central de inox existente em x 19,2.
ES = 'escada'; R_ = 0.1755
P = []
def pisada(nm, x0, x1, z0, z1, h, nosing_lado):
    zc = (z0+z1)/2 + (0.015 * nosing_lado)
    P.append(box(nm, x1-x0-0.01, (z1-z0)+0.03, 0.03, M['carvalho'], (x0+x1)/2, zc, h, bevel=0.004, grain='x'))
def espelho(nm, x0, x1, zf, h0, h1, lado):
    P.append(box(nm, x1-x0-0.01, 0.012, h1-h0, M['laca_branca'], (x0+x1)/2, zf + lado*0.007, h0, bevel=0.0))
for k in range(1, 10):
    z0, z1 = 0.32 + 0.28*(k-1), 0.32 + 0.28*k
    pisada(f'esc1_pisada_{k}', 17.90, 19.19, z0, z1, R_*k, -1)
    espelho(f'esc1_espelho_{k}', 17.90, 19.19, z0, R_*(k-1) + (0.03 if k > 1 else 0), R_*k, -1)
espelho('esc1_espelho_10', 17.90, 19.19, 2.84, R_*9 + 0.03, R_*10, -1)
P.append(box('patamar_1', 19.19-17.90-0.01, 4.32-2.84, 0.03, M['carvalho'], (17.90+19.19)/2, (2.84+4.32)/2, R_*10, bevel=0.004, grain='x'))
P.append(box('patamar_2', 20.54-19.20-0.01, 4.32-3.12, 0.03, M['carvalho'], (19.20+20.54)/2, (3.12+4.32)/2, R_*10, bevel=0.004, grain='x'))
L2 = [(2.86, 3.12), (2.60, 2.86), (2.36, 2.60), (2.10, 2.36), (1.84, 2.10), (1.58, 1.84), (1.34, 1.58), (0.82, 1.34)]
for j, (z0, z1) in enumerate(L2, start=1):
    pisada(f'esc2_pisada_{j}', 19.20, 20.54, z0, z1, R_*(10+j), +1)
    espelho(f'esc2_espelho_{j}', 19.20, 20.54, z1, R_*(9+j) + 0.03, R_*(10+j), +1)
# frente do patamar voltada para o hall (z 4,32): painel ripado de carvalho do piso até o patamar + guarda-corpo de vidro com corrimão de inox
for o in painel_ripado('ripado_patamar', 20.54-17.90, R_*10, M['carvalho'], M['nogueira']):
    o.location = (o.location.x + (17.90+20.54)/2, 4.333, o.location.z)
    o.rotation_euler = (0, 0, math.radians(180))
    P.append(o)
hg = R_*10 + 0.03
P.append(box('guarda_vidro', 20.54-17.90-0.04, 0.012, 1.00, M['vidro_guarda'], (17.90+20.54)/2, 4.30, hg + 0.03, bevel=0.0))
P.append(box('guarda_perfil_base', 20.54-17.90, 0.05, 0.06, M['inox'], (17.90+20.54)/2, 4.30, hg, bevel=0.004))
P.append(box('guarda_corrimao', 20.54-17.90, 0.05, 0.04, M['inox'], (17.90+20.54)/2, 4.30, hg + 1.03, bevel=0.012))
# corrimãos de parede (madeira com suportes de inox), paralelos à inclinação dos lances
ang = math.atan2(R_, 0.28)
Lr1 = math.hypot(2.52, 2.52*R_/0.28)
P.append(box('corrimao_lance1', 0.045, Lr1, 0.045, M['carvalho'], 17.95, 0.32 + 1.26, 0.90 + R_*0.5 + 1.26*R_/0.28, bevel=0.015, grain='y', rot=(ang, 0, 0)))
# lance 2: o topo fica sob a laje contínua do 2º pav. (face inferior ~+3,33 m); o corrimão para em z 2,25 (topo +3,20 m) para não atravessar a laje
L2c = 3.12 - 2.25
Lr2 = math.hypot(L2c, L2c*R_/0.28)
P.append(box('corrimao_lance2', 0.045, Lr2, 0.045, M['carvalho'], 20.49, 3.12 - L2c/2, R_*10 + 0.90 + (L2c/2)*R_/0.28, bevel=0.015, grain='y', rot=(-ang, 0, 0)))
for i, t in enumerate((0.15, 0.5, 0.85)):
    zz = 0.32 + 2.52*t; P.append(box(f'corr1_suporte{i}', 0.05, 0.02, 0.05, M['inox'], 17.925, zz, 0.86 + R_*0.5 + (zz-0.32)*R_/0.28, bevel=0.005))
for i, t in enumerate((0.15, 0.85)):
    zz2 = 3.12 - L2c*t; P.append(box(f'corr2_suporte{i}', 0.05, 0.02, 0.05, M['inox'], 20.515, zz2, R_*10 + 0.86 + (3.12-zz2)*R_/0.28, bevel=0.005))
# balizadores de LED nos degraus (parede oeste do lance 1)
for k in range(2, 10, 2):
    P.append(box(f'esc_led_{k}', 0.01, 0.16, 0.03, M['led_quente'], 17.905, 0.32 + 0.28*(k-1) + 0.14, R_*k + 0.25, bevel=0.0))
add('escada_acabamento', ES, P, 0.0, 0.0, 0, (0.01, 0.01), collide=True, kind='escada')
LIGHTS.append(dict(type='spot', name='spot_escada', room=ES, x=19.2, z=4.0, y=CEIL-0.02, tx=19.2, tz=3.0, ty=FL+1.75, color='#ffe6c8', intensity=5, distance=6, angle=0.7, penumbra=0.9, k='destaque'))

# ================================================================ ELEVADOR (portal sobre a face existente em z 1,875; portas de inox, indicador e botoeira)
EL = 'elevador'
xe0, xe1, zf = 20.70, 22.20, 1.876
xc = 21.45
E_ = [box('portal_pedra', xe1-xe0, 0.02, 3.28, M['granito'], xc, zf + 0.012, 0.0, bevel=0.0)]
E_.append(box('porta_inox_e', 0.45, 0.02, 2.10, M['inox'], xc - 0.228, zf + 0.03, 0.0, bevel=0.003, grain='z'))
E_.append(box('porta_inox_d', 0.45, 0.02, 2.10, M['inox'], xc + 0.228, zf + 0.03, 0.0, bevel=0.003, grain='z'))
E_.append(box('porta_junta', 0.006, 0.022, 2.10, M['metal_preto'], xc, zf + 0.031, 0.0, bevel=0.0))
for s in (-1, 1): E_.append(box(f'batente_{s}', 0.05, 0.05, 2.18, M['inox'], xc + s*0.485, zf + 0.035, 0.0, bevel=0.004))
E_.append(box('verga', 1.02, 0.05, 0.08, M['inox'], xc, zf + 0.035, 2.10, bevel=0.004))
E_.append(box('soleira', 1.02, 0.12, 0.006, M['inox'], xc, zf + 0.07, 0.0, bevel=0.0))
E_.append(box('indicador', 0.34, 0.015, 0.10, M['tela_preta'], xc, zf + 0.03, 2.30, bevel=0.003))
E_.append(box('indicador_led', 0.06, 0.016, 0.05, M['led_ambar'], xc, zf + 0.031, 2.325, bevel=0.0))
E_.append(box('botoeira', 0.09, 0.015, 0.22, M['inox'], xc + 0.62, zf + 0.03, 1.02, bevel=0.004))
for i, hz in enumerate((1.16, 1.07)): E_.append(cyl(f'botao_{i}', 0.018, 0.012, M['led_branco'], xc + 0.62, zf + 0.04, 1.0 + hz - 1.0, verts=16, rot=(math.radians(90), 0, 0)))
E_.append(box('placa_pav', 0.20, 0.01, 0.08, M['latao'], xc - 0.62, zf + 0.03, 1.45, bevel=0.002))
add('elevador_portal', EL, E_, 0.0, 0.0, 0, (0.01, 0.01), collide=True, kind='elevador')
forro('forro_hall_elevador', 20.54, 22.20, 1.876, 4.32, 'terreo')
for o in downlight('dl_elevador', xc, 2.6): fin(o, 'luminaria', EL)
LIGHTS.append(dict(type='spot', name='spot_elevador', room=EL, x=xc, z=2.7, y=CEIL-0.02, tx=xc, tz=1.9, ty=FL+1.2, color='#fff0dc', intensity=7, distance=5, angle=0.6, penumbra=0.85, k='destaque'))

ROOMS.update({k: dict(nome=k) for k in ('c02', 'c03', 'urologia', 'ergometrico', 'ultrassom', 'procedimentos', 'c04', 'c05', 'infusao', 'utilidades', 'ti', 'dml', 'vestiario', 'is_norte', 'is_centro', 'ism_func', 'isf_func', 'is_pcd', 'isf_pac', 'ism_pac', 'gr_ae', 'gr_b', 'escada', 'elevador')})
OUT_GLB = os.environ['OUT_GLB']; OUT_JSON = os.environ['OUT_JSON']
exec(compile(SRC[i_lite:], 'construir_proposta.py[export]', 'exec'), G)
