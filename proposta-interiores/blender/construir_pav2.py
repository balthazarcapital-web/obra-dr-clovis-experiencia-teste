# -*- coding: utf-8 -*-
"""Interiores do 2º pavimento (ambientes reais: Consult. Pediatria 01/02/03, Consult. Indif. 06, Espera, Espaço Kids).
Reaproveita materiais e peças do construir_proposta.py (executa só as partes de utilidades e de exportação, sem o layout do térreo).
Coordenadas da planta (X = x, Y = z da planta, Z = altura). Exporta OUT_GLB + OUT_JSON. Não altera o GLB original."""
import bpy, os
SRC = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'construir_proposta.py'), encoding='utf-8').read()
i_lay = SRC.index('# ---- pisos (substituem')
i_lite = SRC.index('# ---------------------------------------------------------------- versão leve')
G = globals()
exec(compile(SRC[:i_lay], 'construir_proposta.py[base]', 'exec'), G)
FL = 5.16              # piso do 2º pavimento (mesmo y do locais.json)
CEIL = FL + 2.70       # forro (cobertura em 7,98)
ROOMS = {
    'ped01': dict(nome='Consult. Pediatria 01', x0=14.6, x1=18.1, z0=6.1, z1=9.75),
    'ped02': dict(nome='Consult. Pediatria 02', x0=18.45, x1=22.0, z0=6.1, z1=9.75),
    'ci06':  dict(nome='Consult. Indif. 06', x0=22.3, x1=25.1, z0=6.2, z1=9.75),
    'ped03': dict(nome='Consult. Pediatria 03', x0=14.6, x1=17.75, z0=0.3, z1=4.0),
    'espera_pav2': dict(nome='Espera', x0=20.2, x1=24.0, z0=4.2, z1=5.9),
    'kids':  dict(nome='Espaço Kids', x0=22.9, x1=25.1, z0=0.3, z1=4.2),
}
DOORS = []
PIECES.clear(); LIGHTS.clear(); FINISH.clear()

def forro(name, x0, x1, z0, z1, room):
    o = box(name, x1-x0, z1-z0, 0.02, M['forro'], (x0+x1)/2, (z0+z1)/2, CEIL, bevel=0)
    return fin(o, 'forro', room)
# forro no pavimento todo, deixando livre a escada e o elevador (x 18,1–22,9; z 0,3–4,2)
forro('forro_p2_oeste', 14.6, 18.1, 0.3, 9.75, 'pav2')
forro('forro_p2_norte', 18.1, 25.1, 4.2, 9.75, 'pav2')
forro('forro_p2_kids', 22.9, 25.1, 0.3, 4.2, 'pav2')

poltrona_swap = {'modern_arm_chair_01_pillow': mat('couro_caramelo', diff=TX+'poltrona_couro_caramelo_diff.jpg', nor=PH+'modern_arm_chair_01/textures/modern_arm_chair_01_pillow_nor_gl_1k.jpg', rough=0.5)}

def consultorio(key, mesa, rot_mesa, maca_xz, arm, planta, quadro_m, quadro_pos, extra_dl):
    R = key; mx, mz = mesa
    s = 1 if rot_mesa == 0 else -1     # 0: médico ao norte (encostado na parede norte); 180: médico ao sul
    add(f'mesa_{R}', R, mesa_medico(), mx, mz, rot_mesa, (1.40, 0.70), kind='mesa')
    add(f'cadeira_medico_{R}', R, cadeira_escritorio(M['la_grafite']), mx, mz + s*0.70, rot_mesa, (0.62, 0.62), kind='cadeira_escritorio')
    for i, dx in enumerate((-0.35, 0.35)):
        add(f'cadeira_paciente_{R}_{i}', R, cadeira_paciente(M['linho_aqua'] if 'ped' in R else M['linho_areia']), mx + dx, mz - s*0.75, (rot_mesa + 180) % 360, (0.48, 0.52), kind='cadeira_paciente')
    add(f'maca_{R}', R, maca(), maca_xz[0], maca_xz[1], 0, (0.65, 1.85), kind='maca')
    add(f'armario_{R}', R, armario(), arm[0], arm[1], arm[2], (0.80, 0.42), kind='armario')
    add_ph(f'planta_{R}', R, 'potted_plant_01', planta[0], planta[1], 0, 0.72)
    q = quadro(f'quadro_{R}', M[quadro_m], 1.00, 0.70)
    add(f'quadro_{R}', R, q, quadro_pos[0], quadro_pos[1], quadro_pos[2], (1.00, 0.04), collide=False, y0=1.25, kind='quadro')
    pendente(f'pendente_{R}', R, mx, mz)
    for i, (xx, zz) in enumerate(extra_dl):
        for o in downlight(f'dl_{R}_{i}', xx, zz): fin(o, 'luminaria', R)
    LIGHTS.append(dict(type='spot', name=f'spot_maca_{R}', room=R, x=maca_xz[0]-0.3, z=maca_xz[1], y=CEIL-0.02, tx=maca_xz[0], tz=maca_xz[1], ty=FL+0.7, color='#fff1de', intensity=6, distance=4.0, angle=0.7, penumbra=0.85, k='embutido 4000K'))

# paredes: norte z 9,75 (normal -Y); sul z 6,1/6,2; consultório 03: sul z 0,3
consultorio('ped01', (15.95, 8.65), 0, (17.70, 8.45), (15.20, 6.33, 180), (14.90, 9.45), 'quadro_2', (15.95, 9.75, 0), ((15.4, 7.0), (16.9, 7.0)))
consultorio('ped02', (20.60, 8.65), 0, (18.85, 8.50), (21.50, 6.33, 180), (21.75, 9.45), 'quadro_3', (20.60, 9.75, 0), ((19.6, 7.0), (21.2, 7.0)))
consultorio('ci06',  (23.40, 8.65), 0, (24.75, 8.50), (22.55, 6.90, 90), (22.60, 9.45), 'quadro_1', (23.40, 9.75, 0), ((23.0, 7.2), (24.4, 7.2)))
consultorio('ped03', (16.00, 1.35), 180, (17.35, 2.30), (14.82, 3.30, 90), (14.90, 0.60), 'quadro_4', (16.00, 0.30, 180), ((15.4, 3.2), (16.6, 3.2)))

# ---- Espera (corredor junto ao hall): poltronas de couro encostadas na parede sul dos consultórios, de frente para o hall
EP = 'espera_pav2'
for i, xx in enumerate((21.05, 22.05, 23.05)):
    add_ph(f'poltrona_p2_{i}', EP, 'modern_arm_chair_01', xx, 5.42, 0, 0.84, mat_swap=poltrona_swap, kind='poltrona')
for i, xx in enumerate((21.55, 22.55)):
    add_ph(f'mesa_lateral_p2_{i}', EP, 'side_table_01', xx, 5.62, 90, 0.9, kind='mesa_lateral')
add_ph('planta_espera_p2', EP, 'potted_plant_02', 23.70, 5.55, 0, 0.9)
q = quadro('quadro_espera_p2', M['quadro_4'], 1.30, 0.65)
add('quadro_espera_p2', EP, q, 22.05, 5.90, 0, (1.30, 0.04), collide=False, y0=1.35, kind='quadro')
for i, xx in enumerate((21.0, 22.5, 24.0)):
    for o in downlight(f'dl_esp_p2_{i}', xx, 4.9): fin(o, 'luminaria', EP)
LIGHTS.append(dict(type='spot', name='spot_quadro_p2', room=EP, x=22.05, z=5.2, y=CEIL-0.02, tx=22.05, tz=5.9, ty=FL+1.6, color='#ffe0b8', intensity=5, distance=4, angle=0.5, penumbra=0.85, k='destaque'))
LIGHTS.append(dict(type='point', name='luz_espera_p2', room=EP, x=22.5, z=4.9, y=CEIL-0.3, color='#ffe6c8', intensity=2.0, distance=5, k='embutido'))

# ---- Espaço Kids: tapete, mesinha com banquinhos coloridos, estante baixa e pufes
KD = 'kids'
cores = [mat('kids_verde', color=srgb('#8fb9a8'), rough=0.6), mat('kids_mostarda', color=srgb('#e0b45a'), rough=0.6),
         mat('kids_coral', color=srgb('#e28b72'), rough=0.6), mat('kids_azul', color=srgb('#7fa6c9'), rough=0.6)]
add('tapete_kids', KD, tapete(2.00, 1.80), 24.00, 1.45, 0, (2.00, 1.80), collide=False, kind='tapete')
mesinha = [box('mesinha_tampo', 0.80, 0.60, 0.03, M['laca_branca'], 0, 0, 0.42, bevel=0.01)] + \
          [cyl(f'mesinha_pe{i}', 0.022, 0.42, M['carvalho'], sx*0.34, sy*0.24, 0, verts=12) for i, (sx, sy) in enumerate(((-1,-1),(1,-1),(-1,1),(1,1)))]
add('mesinha_kids', KD, mesinha, 24.00, 1.45, 0, (0.80, 0.60), kind='mesa_infantil')
for i, (xx, zz) in enumerate(((23.42, 1.45), (24.58, 1.45), (24.00, 0.95), (24.00, 1.95))):
    add(f'banquinho_kids_{i}', KD, [cyl(f'banq_{i}', 0.14, 0.28, cores[i], 0, 0, 0, verts=20)], xx, zz, 0, (0.28, 0.28), kind='banquinho')
est = [box('estante_corpo', 1.20, 0.34, 0.90, M['laca_branca'], 0, 0, 0, bevel=0.006)]
for j, zz in enumerate((0.30, 0.60)):
    est.append(box(f'estante_prat{j}', 1.14, 0.30, 0.02, M['carvalho'], 0, 0.0, zz, bevel=0.002))
for j in range(5):
    est.append(box(f'brinquedo_{j}', 0.14, 0.14, 0.14, cores[j % 4], -0.45 + j*0.22, 0.0, 0.32 + (j % 2)*0.30, bevel=0.02))
add('estante_kids', KD, est, 24.90, 2.70, -90, (1.20, 0.34), kind='estante')
for i, (xx, zz) in enumerate(((23.30, 3.10), (23.80, 3.40))):
    add(f'pufe_kids_{i}', KD, [cushion(f'pufe_{i}', 0.50, 0.50, 0.34, cores[(i+2) % 4], 0, 0, 0, r=0.08)], xx, zz, 0, (0.50, 0.50), kind='pufe')
for i, (xx, zz) in enumerate(((23.5, 1.0), (24.5, 1.0), (23.5, 2.6), (24.5, 2.6))):
    for o in downlight(f'dl_kids_{i}', xx, zz): fin(o, 'luminaria', KD)
LIGHTS.append(dict(type='point', name='luz_kids', room=KD, x=24.0, z=1.8, y=CEIL-0.3, color='#ffe9cf', intensity=2.4, distance=5, k='destaque'))

OUT_GLB = os.environ['OUT_GLB']; OUT_JSON = os.environ['OUT_JSON']
exec(compile(SRC[i_lite:], 'construir_proposta.py[export]', 'exec'), G)
