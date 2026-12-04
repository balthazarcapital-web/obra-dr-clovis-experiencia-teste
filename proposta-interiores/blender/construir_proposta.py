# -*- coding: utf-8 -*-
"""Proposta de interiores — Clínica Dr. Clóvis (recepção, esperas e consultório 01).
Monta móveis e acabamentos em coordenadas do modelo (X = x da planta, Y = z da planta, Z = altura)
e exporta modelo/proposta-interiores.glb + dados/proposta-layout.json. Não altera o GLB original."""
import bpy, bmesh, math, json, os, sys
from mathutils import Vector, Matrix

R = '/workspace/experiencia-clovis/proposta-interiores/'
PH = R + '_ref/ph/'
TX = R + 'tex/'
PHT = R + '_ref/tex/'
OUT_GLB = R + 'site/modelo/proposta-interiores.glb'
OUT_JSON = R + 'site/dados/proposta-layout.json'
FL = 1.48            # piso acabado do térreo (modelo)
CEIL = FL + 3.30     # forro (laje em 4,81)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# ---------------------------------------------------------------- materiais
_imgs = {}
def img(path):
    if path not in _imgs:
        _imgs[path] = bpy.data.images.load(path, check_existing=True)
    return _imgs[path]

def mat(name, color=(0.8,0.8,0.8), rough=0.5, metal=0.0, diff=None, nor=None, rgh=None, emis=None, emis_str=0.0, alpha=None, nor_str=1.0):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if diff:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = img(diff)
        nt.links.new(t.outputs['Color'], b.inputs['Base Color'])
    if rgh:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = img(rgh); t.image.colorspace_settings.name = 'Non-Color'
        nt.links.new(t.outputs['Color'], b.inputs['Roughness'])
    if nor:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = img(nor); t.image.colorspace_settings.name = 'Non-Color'
        nm = nt.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = nor_str
        nt.links.new(t.outputs['Color'], nm.inputs['Color']); nt.links.new(nm.outputs['Normal'], b.inputs['Normal'])
    if emis:
        b.inputs['Emission Color'].default_value = (*emis, 1)
        b.inputs['Emission Strength'].default_value = emis_str
    if alpha is not None:
        b.inputs['Alpha'].default_value = alpha; m.blend_method = 'BLEND'
    return m

def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return tuple((x/12.92) if x <= 0.04045 else ((x+0.055)/1.055)**2.4 for x in c)

M = {}
M['carvalho'] = mat('carvalho', diff=PHT+'oak_veneer_01_diff.jpg', nor=PHT+'oak_veneer_01_nor.jpg', rgh=PHT+'oak_veneer_01_rough.jpg', nor_str=0.6)
M['nogueira'] = mat('nogueira', diff=PHT+'natural_walnut_veneer_diff.jpg', nor=PHT+'natural_walnut_veneer_nor.jpg', rgh=PHT+'natural_walnut_veneer_rough.jpg', nor_str=0.6)
M['linho_areia'] = mat('linho_areia', diff=TX+'linho_areia_diff.jpg', nor=PHT+'rough_linen_nor.jpg', rough=0.9)
M['linho_aqua'] = mat('linho_aqua', diff=TX+'linho_aqua_diff.jpg', nor=PHT+'rough_linen_nor.jpg', rough=0.9)
M['veludo_petroleo'] = mat('veludo_petroleo', diff=TX+'veludo_petroleo_diff.jpg', nor=PHT+'velour_velvet_nor.jpg', rough=0.75)
M['veludo_terracota'] = mat('veludo_terracota', diff=TX+'veludo_terracota_diff.jpg', nor=PHT+'velour_velvet_nor.jpg', rough=0.75)
M['la_grafite'] = mat('la_grafite', diff=TX+'la_grafite_diff.jpg', nor=PHT+'poly_wool_herringbone_nor.jpg', rough=0.9)
M['la_areia'] = mat('la_areia', diff=TX+'la_areia_diff.jpg', nor=PHT+'poly_wool_herringbone_nor.jpg', rough=0.9)
M['quartzo'] = mat('quartzo_branco', color=srgb('#f1eee8'), rough=0.18)
M['laca_branca'] = mat('laca_branca', color=srgb('#eeebe5'), rough=0.35)
M['metal_preto'] = mat('metal_preto', color=srgb('#1d1d1f'), rough=0.38, metal=0.85)
M['aluminio'] = mat('aluminio_escovado', color=srgb('#b9bcbf'), rough=0.3, metal=1.0)
M['latao'] = mat('latao_escovado', color=srgb('#c4a06a'), rough=0.28, metal=1.0)
M['vinil_maca'] = mat('vinil_maca', color=srgb('#6fa29c'), rough=0.42)
M['papel'] = mat('papel_maca', color=srgb('#f6f6f2'), rough=0.85)
M['tela_preta'] = mat('tela_monitor', color=srgb('#0d0f12'), rough=0.12, metal=0.2)
M['plastico_preto'] = mat('plastico_preto', color=srgb('#1a1a1a'), rough=0.6)
M['led_quente'] = mat('led_2700k', color=(1,1,1), emis=srgb('#ffc98f'), emis_str=6.0)
M['led_difusor'] = mat('difusor_3000k', color=(1,1,1), emis=srgb('#ffe2bf'), emis_str=4.0)
M['tapete'] = mat('tapete_la', diff=TX+'tapete_diff.jpg', rough=0.95)
M['porcelanato'] = mat('porcelanato_polido', diff=TX+'porcelanato_diff.jpg', rgh=TX+'porcelanato_rough.jpg', rough=0.15)
M['piso_madeira'] = mat('piso_carvalho', diff=TX+'piso_carvalho_diff.jpg', nor=PHT+'oak_veneer_01_nor.jpg', rough=0.45, nor_str=0.4)
M['forro'] = mat('forro_gesso', color=srgb('#f4f3f0'), rough=0.92)
M['rodape'] = mat('rodape_branco', color=srgb('#f2f0ec'), rough=0.45)
M['livro1'] = mat('livro_a', color=srgb('#2e6763'), rough=0.7)
M['livro2'] = mat('livro_b', color=srgb('#d9cbb5'), rough=0.7)
M['livro3'] = mat('livro_c', color=srgb('#b8664a'), rough=0.7)
M['ceramica'] = mat('ceramica_fosca', color=srgb('#e9e4dc'), rough=0.55)
TINTAS = {
    'tinta_petroleo': '#4e8a86',   # parede de destaque da recepção (mesma cor da a4)
    'tinta_areia': '#eadfce',
    'tinta_aqua': '#d5ebe6',
    'tinta_azul_claro': '#d6e4ee',
}
for k, v in TINTAS.items():
    M[k] = mat(k, color=srgb(v), rough=0.88)
for i in range(1, 5):
    M[f'quadro_{i}'] = mat(f'quadro_{i}', diff=TX+f'quadro_{i}.jpg', rough=0.8)

# ---------------------------------------------------------------- utilidades de malha
def uv_box(obj, tile=1.0, grain='z', fixed=False):
    """Projeção em caixa com escala em metros; 'grain' = eixo (local) do veio da madeira."""
    me = obj.data; bm = bmesh.new(); bm.from_mesh(me)
    uvl = bm.loops.layers.uv.verify()
    ax = {'x': 0, 'y': 1, 'z': 2}[grain]
    for f in bm.faces:
        n = f.normal; a = max(range(3), key=lambda i: abs(n[i]))
        others = [i for i in range(3) if i != a]
        if ax in others:
            v_ax = ax; u_ax = [i for i in others if i != ax][0]
        else:
            u_ax, v_ax = others
        for l in f.loops:
            co = l.vert.co
            l[uvl].uv = (co[u_ax]/tile, co[v_ax]/tile)
    bm.to_mesh(me); bm.free()

def new_obj(name, me):
    o = bpy.data.objects.new(name, me); scene.collection.objects.link(o); return o

def box(name, sx, sy, sz, m, x=0, y=0, z=0, bevel=0.004, seg=2, tile=0.9, grain='z', rot=None):
    """Caixa com base em z (de z a z+sz), centrada em x,y."""
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co.x *= sx; v.co.y *= sy; v.co.z = v.co.z*sz + sz/2
    bm.to_mesh(me); bm.free()
    o = new_obj(name, me); o.data.materials.append(m)
    uv_box(o, tile, grain)
    if bevel > 0:
        md = o.modifiers.new('bv', 'BEVEL'); md.width = min(bevel, min(sx, sy, sz)/2.2); md.segments = seg
        md.limit_method = 'NONE'; md.harden_normals = False
    o.location = (x, y, z)
    if rot: o.rotation_euler = rot
    smooth(o)
    return o

def smooth(o):
    for p in o.data.polygons: p.use_smooth = True
    try:
        o.data.set_sharp_from_angle(angle=math.radians(35))
    except Exception:
        pass

def cushion(name, sx, sy, sz, m, x=0, y=0, z=0, r=0.04, rot=None, tile=0.5):
    o = box(name, sx, sy, sz, m, x, y, z, bevel=r, seg=6, tile=tile)
    o.modifiers['bv'].profile = 0.6
    if rot: o.rotation_euler = rot
    return o

def cyl(name, r, h, m, x=0, y=0, z=0, verts=24, r2=None, rot=None, tile=0.5, grain='z'):
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=verts, radius1=r, radius2=(r if r2 is None else r2), depth=h)
    for v in bm.verts: v.co.z += h/2
    bm.to_mesh(me); bm.free()
    o = new_obj(name, me); o.data.materials.append(m)
    uv_box(o, tile, grain)
    o.location = (x, y, z)
    if rot: o.rotation_euler = rot
    smooth(o)
    return o

def group(name, children, x, y, z, rot_deg, props):
    """Agrupa peças (coordenadas locais; frente = -Y) e posiciona: rot 0 = frente para -Y (sul da planta)."""
    e = bpy.data.objects.new(name, None); scene.collection.objects.link(e)
    for c in children:
        c.parent = e
    e.location = (x, y, z)
    e.rotation_euler = (0, 0, math.radians(rot_deg))
    for k, v in props.items(): e[k] = v
    return e

_PH_CACHE = {}
def import_ph(asset, scale=1.0):
    """Importa o asset Poly Haven uma vez e cria instâncias que compartilham malha/materiais."""
    if asset not in _PH_CACHE:
        path = PH + f'{asset}/{asset}_1k.gltf'
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=path)
        new = [o for o in bpy.data.objects if o not in before]
        bpy.context.view_layer.update()
        tm = [(o.data, o.matrix_world.copy(), o.name) for o in new if o.type == 'MESH']
        for o in new:
            bpy.data.objects.remove(o)
        for d, _, _ in tm: d.use_fake_user = True
        _PH_CACHE[asset] = tm
    e = bpy.data.objects.new(asset + '_src', None); scene.collection.objects.link(e)
    objs = []
    for d, mw, nm in _PH_CACHE[asset]:
        o = bpy.data.objects.new(nm, d); scene.collection.objects.link(o)
        o.parent = e; o.matrix_parent_inverse = Matrix.Identity(4); o.matrix_basis = mw
        objs.append(o)
    e.scale = (scale, scale, scale)
    bpy.context.view_layer.update()
    return e, objs

# ---------------------------------------------------------------- peças customizadas
def balcao():
    P = []
    L, D, H = 2.40, 0.75, 1.10
    Lm = 1.50   # trecho alto (público em pé); trecho baixo acessível (0,90 m, NBR 9050) a leste
    x_split = -L/2 + Lm
    # rodapé recuado
    P.append(box('balcao_rodape', L-0.08, D-0.14, 0.10, M['metal_preto'], 0, 0.04, 0, bevel=0.002))
    # painel ripado (frisos verticais em carvalho) — trecho alto
    pitch = 0.034; r = 0.0165
    n = int(Lm/pitch)
    for i in range(n):
        xx = -L/2 + pitch/2 + i*pitch
        P.append(cyl(f'friso_a{i}', r, H-0.12, M['carvalho'], xx, -D/2+0.035, 0.10, verts=14, tile=0.9))
    n2 = int((L-Lm)/pitch)
    for i in range(n2):
        xx = x_split + pitch/2 + i*pitch
        P.append(cyl(f'friso_b{i}', r, 0.68, M['carvalho'], xx, -D/2+0.035, 0.10, verts=14, tile=0.9))
    P.append(box('balcao_fundo_frisos', L, 0.03, H-0.12, M['nogueira'], 0, -D/2+0.055, 0.10, bevel=0.002))
    # laterais e corpo
    P.append(box('balcao_lat_o', 0.04, D, H, M['carvalho'], -L/2+0.02, 0, 0, bevel=0.004, grain='z'))
    P.append(box('balcao_lat_l', 0.04, D, 0.80, M['carvalho'], L/2-0.02, 0, 0, bevel=0.004, grain='z'))
    P.append(box('balcao_div', 0.04, 0.30, H, M['carvalho'], x_split, -D/2+0.18, 0, bevel=0.004))
    # tampos em quartzo
    P.append(box('balcao_tampo_alto', Lm+0.04, 0.34, 0.03, M['quartzo'], -L/2+Lm/2, -D/2+0.13, H, bevel=0.006))
    P.append(box('balcao_tampo_baixo', L-Lm, D, 0.03, M['quartzo'], x_split+(L-Lm)/2, 0, 0.78, bevel=0.006))
    # superfície de trabalho (lado da recepcionista)
    P.append(box('balcao_trabalho', Lm-0.04, 0.48, 0.03, M['carvalho'], -L/2+Lm/2, 0.12, 0.72, bevel=0.004, grain='x'))
    P.append(box('balcao_costas_painel', Lm, 0.02, 0.62, M['laca_branca'], -L/2+Lm/2, -D/2+0.30, 0.10, bevel=0.002))
    # fita de LED sob a bancada alta (luz rasante nos frisos)
    P.append(box('balcao_led', Lm-0.06, 0.012, 0.008, M['led_quente'], -L/2+Lm/2, -D/2+0.02, H-0.012, bevel=0))
    # equipamentos
    for k, xm in enumerate((-0.75, 0.05)):
        P.append(box(f'monitor_{k}', 0.54, 0.02, 0.32, M['tela_preta'], xm, 0.05, 0.86, bevel=0.003))
        P.append(box(f'monitor_pe_{k}', 0.05, 0.03, 0.12, M['aluminio'], xm, 0.08, 0.75, bevel=0.003))
        P.append(box(f'monitor_base_{k}', 0.20, 0.16, 0.01, M['aluminio'], xm, 0.10, 0.75, bevel=0.003))
        P.append(box(f'teclado_{k}', 0.42, 0.13, 0.015, M['plastico_preto'], xm, 0.26, 0.75, bevel=0.004))
    return P

def cadeira_escritorio(fabric):
    P = []
    for i in range(5):
        a = math.radians(90 + i*72)
        L = 0.30
        b = box(f'base_braco{i}', 0.045, L, 0.03, M['aluminio'], 0, 0, 0.055, bevel=0.01)
        b.data.transform(Matrix.Translation((0, L/2, 0)))
        b.rotation_euler = (0, 0, a - math.pi/2)
        P.append(b)
        rx, ry = math.cos(a)*L, math.sin(a)*L
        P.append(cyl(f'rodizio{i}', 0.028, 0.045, M['plastico_preto'], rx, ry, 0.005, verts=14, rot=(math.pi/2, 0, a)))
    P.append(cyl('cubo', 0.045, 0.06, M['aluminio'], 0, 0, 0.05, verts=20))
    P.append(cyl('pistao', 0.024, 0.32, M['metal_preto'], 0, 0, 0.10, verts=16))
    P.append(box('assento_base', 0.46, 0.44, 0.03, M['plastico_preto'], 0, 0, 0.41, bevel=0.01))
    P.append(cushion('assento', 0.50, 0.48, 0.075, fabric, 0, -0.01, 0.43, r=0.03))
    P.append(box('espinha', 0.06, 0.03, 0.40, M['plastico_preto'], 0, 0.24, 0.42, bevel=0.01, rot=(math.radians(-8), 0, 0)))
    P.append(cushion('encosto', 0.47, 0.065, 0.50, fabric, 0, 0.27, 0.58, r=0.03, rot=(math.radians(-8), 0, 0)))
    for s in (-1, 1):
        P.append(box(f'braco_sup{s}', 0.025, 0.04, 0.20, M['metal_preto'], s*0.25, 0.04, 0.44, bevel=0.006))
        P.append(cushion(f'braco{s}', 0.055, 0.26, 0.03, M['plastico_preto'], s*0.25, 0.02, 0.64, r=0.012))
    return P

def cadeira_paciente(fabric):
    P = []
    h_seat = 0.45
    for sx in (-1, 1):
        for sy in (-1, 1):
            lx, ly = sx*0.19, sy*0.18
            leg = cyl(f'perna{sx}{sy}', 0.017, h_seat-0.02, M['carvalho'], lx, ly, 0, verts=14, r2=0.013, tile=0.6)
            leg.rotation_euler = (math.radians(4)*sy*-1, math.radians(4)*sx, 0)
            P.append(leg)
    P.append(box('quadro_assento', 0.44, 0.42, 0.04, M['carvalho'], 0, 0, h_seat-0.06, bevel=0.006, grain='x'))
    P.append(cushion('assento', 0.48, 0.46, 0.07, fabric, 0, -0.01, h_seat-0.03, r=0.03))
    for sx in (-1, 1):
        P.append(cyl(f'montante{sx}', 0.014, 0.46, M['carvalho'], sx*0.19, 0.20, h_seat-0.02, verts=12, rot=(math.radians(-10), 0, 0)))
    P.append(cushion('encosto', 0.46, 0.06, 0.28, fabric, 0, 0.25, h_seat+0.17, r=0.028, rot=(math.radians(-10), 0, 0)))
    return P

def sofa(fabric, pillows):
    P = []
    L, D = 2.20, 0.90
    for sx in (-1, 1):
        for sy in (-1, 1):
            P.append(cyl(f'pe{sx}{sy}', 0.022, 0.12, M['nogueira'], sx*(L/2-0.10), sy*(D/2-0.10), 0, verts=14, r2=0.016))
    P.append(cushion('base', L, D, 0.24, fabric, 0, 0, 0.12, r=0.03))
    for s in (-1, 1):
        P.append(cushion(f'braco{s}', 0.20, D, 0.30, fabric, s*(L/2-0.10), 0, 0.33, r=0.07))
    P.append(cushion('encosto_fixo', L-0.36, 0.20, 0.42, fabric, 0, D/2-0.10, 0.33, r=0.07))
    w = (L-0.40)/2
    for i, s in enumerate((-1, 1)):
        P.append(cushion(f'almofada_assento{i}', w-0.01, D-0.24, 0.15, fabric, s*w/2, -0.11, 0.35, r=0.055))
        P.append(cushion(f'almofada_encosto{i}', w-0.02, 0.18, 0.40, fabric, s*w/2, D/2-0.26, 0.48, r=0.07, rot=(math.radians(-12), 0, 0)))
    for i, (pm, xx, rz) in enumerate(pillows):
        P.append(cushion(f'almofada_dec{i}', 0.44, 0.13, 0.42, pm, xx, D/2-0.38, 0.52, r=0.06, rot=(math.radians(-14), 0, math.radians(rz))))
    return P

def mesa_medico():
    P = []
    L, D, H = 1.40, 0.70, 0.75
    P.append(box('tampo', L, D, 0.03, M['carvalho'], 0, 0, H-0.03, bevel=0.005, grain='x'))
    for s in (-1, 1):
        xx = s*(L/2-0.06)
        P.append(box(f'pe_v1{s}', 0.04, 0.04, H-0.03, M['metal_preto'], xx, -D/2+0.06, 0, bevel=0.004))
        P.append(box(f'pe_v2{s}', 0.04, 0.04, H-0.03, M['metal_preto'], xx, D/2-0.06, 0, bevel=0.004))
        P.append(box(f'pe_h{s}', 0.04, D-0.08, 0.04, M['metal_preto'], xx, 0, H-0.07, bevel=0.004))
        P.append(box(f'pe_b{s}', 0.04, D-0.08, 0.02, M['metal_preto'], xx, 0, 0, bevel=0.004))
    P.append(box('painel_frontal', L-0.20, 0.018, 0.32, M['carvalho'], 0, -D/2+0.08, H-0.38, bevel=0.003, grain='x'))
    # gaveteiro suspenso
    P.append(box('gaveteiro', 0.40, 0.50, 0.14, M['laca_branca'], 0.40, 0.05, H-0.17, bevel=0.004))
    # itens sobre a mesa (monitor voltado ao médico, que senta no lado +Y)
    mon = box('monitor', 0.56, 0.02, 0.33, M['tela_preta'], -0.30, 0.12, H+0.10, bevel=0.003)
    P.append(mon)
    P.append(box('monitor_pe', 0.05, 0.03, 0.10, M['aluminio'], -0.30, 0.15, H, bevel=0.003))
    P.append(box('monitor_base', 0.20, 0.16, 0.01, M['aluminio'], -0.30, 0.17, H, bevel=0.003))
    P.append(box('teclado', 0.42, 0.13, 0.015, M['aluminio'], -0.25, 0.25, H, bevel=0.004))
    P.append(box('livro1', 0.16, 0.24, 0.03, M['livro1'], 0.48, 0.10, H, bevel=0.003))
    P.append(box('livro2', 0.15, 0.22, 0.025, M['livro2'], 0.48, 0.10, H+0.03, bevel=0.003))
    P.append(box('livro3', 0.17, 0.23, 0.02, M['livro3'], 0.48, 0.10, H+0.055, bevel=0.003))
    P.append(box('prancheta', 0.23, 0.31, 0.008, M['nogueira'], 0.15, -0.12, H, bevel=0.002))
    P.append(box('folha', 0.21, 0.27, 0.002, M['papel'], 0.15, -0.12, H+0.008, bevel=0))
    return P

def maca():
    P = []
    L, W = 1.85, 0.65
    # base-armário branca (comprimento ao longo de Y local; cabeceira em +Y)
    P.append(box('maca_rodape', W-0.10, L-0.40, 0.08, M['metal_preto'], 0, 0, 0, bevel=0.002))
    P.append(box('maca_base', W-0.04, L-0.30, 0.55, M['laca_branca'], 0, 0, 0.08, bevel=0.008))
    for k in range(3):
        yy = -0.55 + k*0.55
        P.append(box(f'maca_friso{k}', W-0.035, 0.004, 0.45, M['metal_preto'], 0, yy, 0.13, bevel=0))
    P.append(box('maca_puxador', 0.30, 0.02, 0.012, M['aluminio'], 0, -(L-0.30)/2-0.005, 0.55, bevel=0.003, rot=None))
    # estofado: corpo plano + cabeceira inclinada
    body_L = 1.25
    P.append(cushion('maca_estofado', W, body_L, 0.10, M['vinil_maca'], 0, -L/2+body_L/2, 0.64, r=0.035))
    head = cushion('maca_cabeceira', W, 0.60, 0.10, M['vinil_maca'], 0, 0, 0, r=0.035)
    head.data.transform(Matrix.Translation((0, 0.30, 0)))
    head.location = (0, -L/2+body_L, 0.64); head.rotation_euler = (math.radians(18), 0, 0)
    P.append(head)
    P.append(box('papel_lencol', 0.50, body_L-0.05, 0.002, M['papel'], 0, -L/2+body_L/2, 0.741, bevel=0))
    P.append(cyl('rolo_papel', 0.055, 0.52, M['papel'], -0.26, -L/2-0.02, 0.56, verts=20, rot=(0, math.pi/2, 0)))
    P.append(cyl('rolo_eixo', 0.012, 0.60, M['aluminio'], -0.30, -L/2-0.02, 0.56, verts=10, rot=(0, math.pi/2, 0)))
    return P

def armario():
    P = []
    W, D, H = 0.80, 0.42, 1.95
    P.append(box('arm_rodape', W-0.06, D-0.06, 0.08, M['metal_preto'], 0, 0.01, 0, bevel=0.002))
    P.append(box('arm_corpo', W, D-0.02, H-0.08, M['carvalho'], 0, 0.01, 0.08, bevel=0.005, grain='z'))
    for s in (-1, 1):
        P.append(box(f'arm_porta{s}', W/2-0.006, 0.02, H-0.10, M['laca_branca'], s*(W/4), -D/2+0.002, 0.09, bevel=0.004))
        P.append(box(f'arm_puxador{s}', 0.012, 0.02, 0.45, M['latao'], s*0.03, -D/2-0.012, 0.85, bevel=0.003))
    return P

def painel_ripado(name, W, H, mat_slat, mat_back, pitch=0.075, slat=0.04, depth=0.022):
    P = []
    if mat_back:
        P.append(box(name+'_fundo', W, 0.012, H, mat_back, 0, 0.006, 0, bevel=0.001))
    n = int(W/pitch)
    off = (W - (n-1)*pitch)/2
    for i in range(n):
        xx = -W/2 + off + i*pitch
        P.append(box(f'{name}_ripa{i}', slat, depth, H, mat_slat, xx, -depth/2-0.001, 0, bevel=0.003, grain='z', tile=0.9))
    return P

def quadro(name, mart, W, H, frame=M['carvalho']):
    P = []
    t = 0.025; d = 0.035
    P.append(box(name+'_moldura_s', W, d, t, frame, 0, 0, H-t, bevel=0.002, grain='x'))
    P.append(box(name+'_moldura_i', W, d, t, frame, 0, 0, 0, bevel=0.002, grain='x'))
    P.append(box(name+'_moldura_e', t, d, H, frame, -W/2+t/2, 0, 0, bevel=0.002))
    P.append(box(name+'_moldura_d', t, d, H, frame, W/2-t/2, 0, 0, bevel=0.002))
    me = bpy.data.meshes.new(name+'_tela'); bm = bmesh.new()
    w2, h2 = W/2 - t - 0.01, H - 2*t - 0.02
    vs = [bm.verts.new(v) for v in ((-w2, -0.005, t+0.01), (w2, -0.005, t+0.01), (w2, -0.005, t+0.01+h2), (-w2, -0.005, t+0.01+h2))]
    f = bm.faces.new(vs); uvl = bm.loops.layers.uv.verify()
    for l, uv in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))): l[uvl].uv = uv
    f.normal_update()
    if f.normal.y > 0: f.normal_flip()
    bm.to_mesh(me); bm.free()
    o = new_obj(name+'_tela', me); o.data.materials.append(mart)
    P.append(o)
    P.append(box(name+'_fundo', W-0.01, 0.01, H-0.01, M['laca_branca'], 0, 0.012, 0.005, bevel=0))
    return P

def tapete(W, D):
    o = box('tapete', W, D, 0.012, M['tapete'], 0, 0, 0, bevel=0.006, tile=W)
    me = o.data; uvl = me.uv_layers.active.data
    for poly in me.polygons:
        for li in poly.loop_indices:
            v = me.vertices[me.loops[li].vertex_index].co
            uvl[li].uv = (v.x/W + 0.5, v.y/D + 0.5)
    return [o]

def downlight(name, x, y):
    o1 = cyl(name+'_aro', 0.06, 0.006, M['laca_branca'], x, y, CEIL-0.006, verts=24)
    o2 = cyl(name+'_luz', 0.045, 0.004, M['led_difusor'], x, y, CEIL-0.008, verts=24)
    return [o1, o2]

def letreiro(text, size=0.30, depth=0.012):
    font_path = '/usr/share/fonts/truetype/sand-box/google/Playfair Display/PlayfairDisplay-VariableFont_wght.ttf'
    cu = bpy.data.curves.new('letreiro', 'FONT'); cu.body = text
    try:
        cu.font = bpy.data.fonts.load(font_path)
    except Exception as e:
        print('fonte padrão', e)
    cu.size = size; cu.extrude = depth/2; cu.bevel_depth = 0.0; cu.resolution_u = 4; cu.align_x = 'CENTER'
    o = bpy.data.objects.new('letreiro', cu); scene.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.convert(target='MESH')
    o = bpy.context.view_layer.objects.active
    o.data.materials.clear(); o.data.materials.append(M['latao'])
    # texto no plano XY -> girar para ficar de pé, olhando para -Y
    o.rotation_euler = (math.pi/2, 0, 0)
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
    o.select_set(False)
    return o

# ---------------------------------------------------------------- layout (coordenadas da planta)
# Retângulos internos reais (faces das paredes medidas no GLB por fatias horizontais):
ROOMS = {
    'recepcao':     dict(nome='Recepção', x0=14.55, x1=23.35, z0=4.16, z1=8.00),
    'espera_sul':   dict(nome='Espera (sul)', x0=14.55, x1=17.74, z0=0.21, z1=4.16),
    'consultorio':  dict(nome='Consultório Indif. 01', x0=17.95, x1=21.35, z0=13.88, z1=17.08),
}
DOORS = [  # zonas que devem ficar livres (porta + giro/aproximação)
    dict(nome='porta de entrada (fachada oeste)', x0=14.55, x1=15.80, z0=3.70, z1=5.50),
    dict(nome='porta T.I. (parede x=23,35)', x0=22.35, x1=23.35, z0=5.90, z1=6.90),
    dict(nome='porta consultório 01', x0=20.10, x1=21.35, z0=13.88, z1=14.95),
]
PIECES = []   # registro para validação: footprint em planta e flags

def add(name, room, parts, x, z, rot, fp, collide=True, h=None, kind=None, y0=0.0):
    """fp = (largura ao longo de X local, profundidade ao longo de Y local) para o footprint."""
    g = group('prop__' + name, parts, x, z, FL + y0, rot, dict(collide=1 if collide else 0, room=room, kind=kind or name))
    w, d = fp
    if rot % 180 != 0: w, d = d, w
    PIECES.append(dict(name=name, room=room, kind=kind or name, x=x, z=z, rot=rot, x0=round(x-w/2, 3), x1=round(x+w/2, 3), z0=round(z-d/2, 3), z1=round(z+d/2, 3), collide=collide))
    return g

def add_ph(name, room, asset, x, z, rot, scale=1.0, collide=True, fp=None, mat_swap=None, y0=0.0, kind=None):
    e, objs = import_ph(asset, scale)
    for o in objs:
        if o.type == 'MESH' and mat_swap:
            for i, m in enumerate(o.data.materials):
                base = m.name.split('.')[0] if m else None
                if base in mat_swap:
                    o.data.materials[i] = mat_swap[base]
    # recentra o footprint no (0,0)
    mn = Vector((1e9, 1e9, 1e9)); mx = Vector((-1e9, -1e9, -1e9))
    bpy.context.view_layer.update()
    for o in objs:
        if o.type != 'MESH': continue
        for c in o.bound_box:
            v = o.matrix_world @ Vector(c)
            mn = Vector(map(min, mn, v)); mx = Vector(map(max, mx, v))
    e.location = (-(mn.x+mx.x)/2, -(mn.y+mx.y)/2, -mn.z)
    w, d = (mx.x-mn.x), (mx.y-mn.y)
    g = add(name, room, [e], x, z, rot, (w, d), collide=collide, kind=kind or asset, y0=y0)
    return g, (w, d, mx.z-mn.z)

def pendente(name, room, x, z):
    e, objs = import_ph('modern_ceiling_lamp_01', 1.0)
    bpy.context.view_layer.update()
    top = max((o.matrix_world @ Vector(c)).z for o in objs if o.type == 'MESH' for c in o.bound_box)
    bot = min((o.matrix_world @ Vector(c)).z for o in objs if o.type == 'MESH' for c in o.bound_box)
    e.location = (0, 0, -top)
    disc = cyl(name+'_difusor', 0.15, 0.004, M['led_quente'], 0, 0, bot-top+0.035, verts=32)
    g = group('prop__' + name, [e, disc], x, z, CEIL, 0, dict(collide=0, room=room, kind='pendente'))
    LIGHTS.append(dict(type='point', name=name, room=room, x=x, z=z, y=CEIL-(top-bot)+0.02, color='#ffbf80', intensity=2.2, distance=4.5, k='pendente'))
    return g

LIGHTS = []
FINISH = []   # pisos, pinturas, forro (sem colisão)

def fin(o, kind, room):
    o['collide'] = 0; o['room'] = room; o['kind'] = kind
    FINISH.append(o.name)
    return o

# ---- pisos (substituem os pisos ilustrativos da a4 nestas áreas)
def piso(name, x0, x1, z0, z1, m, tile=2.4, room=''):
    o = box(name, x1-x0, z1-z0, 0.006, m, (x0+x1)/2, (z0+z1)/2, FL, bevel=0, tile=tile)
    # UV em coordenadas absolutas (continuidade das placas)
    me = o.data
    for loop in me.loops:
        pass
    uvl = me.uv_layers.active.data
    for poly in me.polygons:
        for li in poly.loop_indices:
            v = me.vertices[me.loops[li].vertex_index].co
            uvl[li].uv = ((v.x + (x0+x1)/2)/tile, (v.y + (z0+z1)/2)/tile)
    return fin(o, 'piso', room)

piso('piso_recepcao', 14.55, 23.35, 4.16, 8.00, M['porcelanato'], room='recepcao')
piso('piso_espera_sul', 14.55, 17.74, 0.21, 4.16, M['piso_madeira'], room='espera_sul')
piso('piso_consultorio', 17.95, 21.35, 13.80, 17.08, M['piso_madeira'], room='consultorio')

# ---- forro de gesso liso (acabamento, logo abaixo da laje existente)
def forro(name, x0, x1, z0, z1, room):
    o = box(name, x1-x0, z1-z0, 0.02, M['forro'], (x0+x1)/2, (z0+z1)/2, CEIL, bevel=0)
    return fin(o, 'forro', room)
# forro em todo o térreo, deixando livre o vão da escada e do elevador (x 17,74–22,20; z 0,21–4,32)
forro('forro_oeste', 14.45, 17.74, 0.21, 17.20, 'terreo')
forro('forro_norte', 17.74, 32.70, 4.32, 17.20, 'terreo')
forro('forro_sul_leste', 22.20, 32.70, 0.21, 4.32, 'terreo')

# ---- pintura nas faces reais das paredes (+ rodapé)
def pintura(name, room, ax, pos, a0, a1, tinta, y0=0.0, y1=3.30, normal=+1, rodape=True):
    """ax='z': parede paralela a X na cota z=pos (normal ±Y); ax='x': parede paralela a Y em x=pos."""
    t = 0.003; L = a1-a0; c = (a0+a1)/2; off = normal*(t/2+0.002)
    if ax == 'z':
        o = box(name, L, t, y1-y0, M[tinta], c, pos+off, FL+y0, bevel=0)
    else:
        o = box(name, t, L, y1-y0, M[tinta], pos+off, c, FL+y0, bevel=0)
    fin(o, 'pintura', room)
    if rodape and y0 == 0:
        if ax == 'z':
            r = box(name+'_rodape', L, 0.014, 0.07, M['rodape'], c, pos+normal*0.009, FL, bevel=0.002)
        else:
            r = box(name+'_rodape', 0.014, L, 0.07, M['rodape'], pos+normal*0.009, c, FL, bevel=0.002)
        fin(r, 'rodape', room)
    return o

# Recepção: parede norte (z=8,00, normal -Y) — destaque petróleo atrás do balcão, areia na espera norte
pintura('pint_rec_n_destaque', 'recepcao', 'z', 8.00, 14.55, 19.70, 'tinta_petroleo', normal=-1)
pintura('pint_rec_n_espera', 'recepcao', 'z', 8.00, 19.70, 23.35, 'tinta_areia', normal=-1)
# Espera sul: parede leste (x=17,74, normal -X) e parede sul (z=0,21, normal +Y)
pintura('pint_esp_l', 'espera_sul', 'x', 17.74, 0.21, 4.16, 'tinta_aqua', normal=-1)
pintura('pint_esp_s', 'espera_sul', 'z', 0.21, 14.55, 17.74, 'tinta_areia', normal=+1)
# Consultório 01
pintura('pint_c01_s', 'consultorio', 'z', 13.88, 17.95, 20.15, 'tinta_aqua', normal=+1)
pintura('pint_c01_s_verga', 'consultorio', 'z', 13.88, 20.15, 21.35, 'tinta_aqua', y0=2.10, normal=+1)
pintura('pint_c01_l', 'consultorio', 'x', 21.35, 13.88, 17.08, 'tinta_aqua', normal=-1)
pintura('pint_c01_o1', 'consultorio', 'x', 17.95, 13.88, 14.36, 'tinta_aqua', normal=+1)
pintura('pint_c01_o2', 'consultorio', 'x', 17.95, 16.76, 17.08, 'tinta_aqua', normal=+1)

# ================================================================ RECEPÇÃO
REC = 'recepcao'
add('balcao_recepcao', REC, balcao(), 17.45, 6.72, 0, (2.40, 0.75), kind='balcao')
add('cadeira_recepcionista', REC, cadeira_escritorio(M['la_grafite']), 17.00, 7.52, 0, (0.62, 0.62), kind='cadeira_escritorio')
# painel ripado de carvalho com letreiro "Dr. Clóvis" na parede de destaque (norte)
pr = painel_ripado('ripado_rec', 3.20, 3.30, M['carvalho'], None)
let = letreiro('Dr. Clóvis', size=0.44)
let.location = (0, -0.05, 1.98)
add('painel_ripado_letreiro', REC, pr + [let], 17.45, 7.995, 0, (3.20, 0.03), collide=False, kind='painel_ripado')
LIGHTS.append(dict(type='spot', name='spot_letreiro', room=REC, x=17.45, z=7.35, y=FL+3.25, tx=17.45, tz=7.98, ty=FL+2.1, color='#ffd2a1', intensity=6, distance=5, angle=0.55, penumbra=0.8, k='destaque'))
for i, xx in enumerate((16.75, 17.45, 18.15)):
    pendente(f'pendente_balcao_{i}', REC, xx, 6.72)
add_ph('planta_rec_1', REC, 'potted_plant_01', 15.25, 7.55, 0, 1.0)
add_ph('planta_rec_2', REC, 'potted_plant_02', 19.32, 7.55, 0, 0.95)
# Espera norte (junto à parede norte, de frente para o hall)
poltrona_swap = {'modern_arm_chair_01_pillow': None}
couro = mat('couro_caramelo', diff=TX+'poltrona_couro_caramelo_diff.jpg', nor=PH+'modern_arm_chair_01/textures/modern_arm_chair_01_pillow_nor_gl_1k.jpg', rough=0.5)
poltrona_swap = {'modern_arm_chair_01_pillow': couro}
for i, xx in enumerate((20.10, 21.40, 22.70)):
    add_ph(f'poltrona_norte_{i}', REC, 'modern_arm_chair_01', xx, 7.50, 0, 0.88, mat_swap=poltrona_swap, kind='poltrona')
for i, xx in enumerate((20.75, 22.05)):
    add_ph(f'mesa_lateral_norte_{i}', REC, 'side_table_01', xx, 7.70, 90, 1.0, kind='mesa_lateral')
q = quadro('quadro_norte', M['quadro_4'], 1.40, 0.70)
add('quadro_espera_norte', REC, q, 21.40, 7.995, 0, (1.40, 0.04), collide=False, y0=1.30, kind='quadro')
for i, (xx, zz) in enumerate(((15.6, 5.1), (17.45, 5.1), (19.3, 5.1), (21.2, 5.1), (15.6, 7.2), (20.75, 7.0), (22.05, 7.0))):
    for o in downlight(f'dl_rec_{i}', xx, zz): fin(o, 'luminaria', REC)
LIGHTS += [dict(type='spot', name=f'spot_rec_{i}', room=REC, x=xx, z=zz, y=CEIL-0.02, tx=xx, tz=zz+0.001, ty=FL, color='#ffd9ad', intensity=7, distance=5.5, angle=0.85, penumbra=0.9, k='embutido')
           for i, (xx, zz) in enumerate(((15.6, 5.1), (19.3, 5.1), (21.4, 7.0)))]

# ================================================================ ESPERA SUL
ES = 'espera_sul'
add('tapete_espera', ES, tapete(2.00, 2.60), 16.05, 2.05, 0, (2.00, 2.60), collide=False, kind='tapete')
add('sofa_espera', ES, sofa(M['linho_areia'], [(M['veludo_petroleo'], -0.70, 8), (M['veludo_terracota'], 0.72, -10)]), 17.28, 2.00, -90, (2.20, 0.90), kind='sofa')
for i, zz in enumerate((1.45, 2.65)):
    add_ph(f'poltrona_sul_{i}', ES, 'modern_arm_chair_01', 15.04, zz, 90, 0.88, mat_swap=poltrona_swap, kind='poltrona')
add_ph('mesa_centro', ES, 'modern_coffee_table_01', 16.15, 2.05, 0, 0.92, kind='mesa_centro')
add_ph('mesa_lateral_sul', ES, 'side_table_01', 17.25, 0.60, 90, 1.0, kind='mesa_lateral')
add_ph('planta_mesa_lateral', ES, 'potted_plant_04', 17.25, 0.60, 0, 1.0, collide=False, y0=0.548, kind='planta_pequena')
add_ph('planta_mesa_centro', ES, 'potted_plant_04', 16.15, 2.40, 0, 0.9, collide=False, y0=0.36, kind='planta_pequena')
add_ph('planta_sul_alta', ES, 'potted_plant_01', 14.95, 0.60, 0, 1.0)
add_ph('planta_sul_2', ES, 'potted_plant_02', 17.35, 3.52, 0, 0.92)
for i, zz in enumerate((1.60, 2.50)):
    pendente(f'pendente_espera_{i}', ES, 16.15, zz)
q = quadro('quadro_sofa', M['quadro_1'], 1.60, 1.20)
add('quadro_sofa', ES, q, 17.74, 2.00, -90, (1.60, 0.04), collide=False, y0=1.05, kind='quadro')
q = quadro('quadro_sul', M['quadro_2'], 0.60, 0.80)
add('quadro_parede_sul', ES, q, 16.10, 0.21, 180, (0.60, 0.04), collide=False, y0=1.10, kind='quadro')
for i, (xx, zz) in enumerate(((15.2, 0.9), (15.2, 3.3), (17.1, 1.0), (17.1, 3.0))):
    for o in downlight(f'dl_esp_{i}', xx, zz): fin(o, 'luminaria', ES)
LIGHTS.append(dict(type='spot', name='spot_quadro_sofa', room=ES, x=17.0, z=2.0, y=CEIL-0.02, tx=17.74, tz=2.0, ty=FL+1.6, color='#ffd9ad', intensity=5, distance=4, angle=0.5, penumbra=0.85, k='destaque'))

# ================================================================ CONSULTÓRIO 01
CO = 'consultorio'
add('mesa_medico', CO, mesa_medico(), 18.85, 15.93, 0, (1.40, 0.70), kind='mesa')
add('cadeira_medico', CO, cadeira_escritorio(M['la_grafite']), 18.85, 16.70, 0, (0.62, 0.62), kind='cadeira_escritorio')
for i, xx in enumerate((18.50, 19.20)):
    add(f'cadeira_paciente_{i}', CO, cadeira_paciente(M['linho_areia']), xx, 15.20, 180, (0.48, 0.52), kind='cadeira_paciente')
add('maca', CO, maca(), 20.98, 16.04, 0, (0.65, 1.85), kind='maca')
add('armario', CO, armario(), 18.45, 14.13, 180, (0.80, 0.42), kind='armario')
add_ph('planta_consultorio', CO, 'potted_plant_01', 18.18, 16.82, 0, 0.72)
add_ph('planta_mesa_medico', CO, 'potted_plant_04', 19.40, 15.80, 0, 0.8, collide=False, y0=0.75, kind='planta_pequena')
pr = painel_ripado('ripado_c01', 1.80, 3.30, M['carvalho'], None)
add('painel_ripado_consultorio', CO, pr, 18.85, 17.08, 0, (1.80, 0.03), collide=False, kind='painel_ripado')
q = quadro('quadro_c01', M['quadro_3'], 1.20, 0.80)
add('quadro_consultorio', CO, q, 21.35, 16.05, -90, (1.20, 0.04), collide=False, y0=1.20, kind='quadro')
pendente('pendente_mesa', CO, 18.85, 15.93)
for i, (xx, zz) in enumerate(((18.6, 14.6), (20.5, 14.6), (20.5, 16.5), (19.6, 15.5))):
    for o in downlight(f'dl_c01_{i}', xx, zz): fin(o, 'luminaria', CO)
LIGHTS.append(dict(type='spot', name='spot_maca', room=CO, x=20.5, z=16.0, y=CEIL-0.02, tx=20.98, tz=16.0, ty=FL+0.7, color='#fff1de', intensity=7, distance=4.5, angle=0.7, penumbra=0.85, k='embutido 4000K'))
LIGHTS.append(dict(type='spot', name='spot_c01_porta', room=CO, x=19.6, z=14.6, y=CEIL-0.02, tx=19.6, tz=14.601, ty=FL, color='#ffe2c0', intensity=5, distance=4.5, angle=0.9, penumbra=0.9, k='embutido'))

# ---------------------------------------------------------------- versão leve para a web (texturas menores, plantas simplificadas)
LITE = os.environ.get('LITE') == '1'
if LITE:
    OUT_GLB = os.environ.get('OUT_GLB', OUT_GLB)
    OUT_JSON = os.environ.get('OUT_JSON', OUT_JSON)
    for im in bpy.data.images:
        if im.size[0] == 0: continue
        big = any(k in (im.filepath or im.name) for k in ('porcelanato', 'piso_carvalho'))
        lim = 1024 if big else 512
        if 'quadro' in (im.filepath or im.name): lim = 1024
        if max(im.size) > lim:
            f = lim / max(im.size)
            im.scale(max(4, int(im.size[0]*f)), max(4, int(im.size[1]*f)))
    seen = set()
    for o in bpy.data.objects:
        if o.type == 'MESH' and o.data.name not in seen and o.name.startswith('potted_plant') and o.data.users > 0:
            seen.add(o.data.name)
            if len(o.data.polygons) > 3000:
                old_me = o.data; newme = old_me.copy()
                tmp = bpy.data.objects.new('tmp_dec', newme); scene.collection.objects.link(tmp)
                md = tmp.modifiers.new('dec', 'DECIMATE'); md.ratio = 0.25
                bpy.context.view_layer.objects.active = tmp
                for x in bpy.context.selected_objects: x.select_set(False)
                tmp.select_set(True)
                try:
                    bpy.ops.object.modifier_apply(modifier='dec')
                    old_me.user_remap(newme)
                except Exception as e:
                    print('decimate falhou', e)
                bpy.data.objects.remove(tmp)
# ---------------------------------------------------------------- junta as peças modeladas (menos chamadas de desenho)
def juntar_grupos():
    for e in [o for o in bpy.data.objects if o.name.startswith('prop__')]:
        kids = [c for c in e.children if c.type == 'MESH' and c.data.users == 1]
        if len(kids) < 2: continue
        for x in bpy.context.selected_objects: x.select_set(False)
        for c in kids:
            bpy.context.view_layer.objects.active = c
            for md in list(c.modifiers):
                try: bpy.ops.object.modifier_apply(modifier=md.name)
                except Exception as ex: print('apply falhou', c.name, ex)
        for c in kids: c.select_set(True)
        bpy.context.view_layer.objects.active = kids[0]
        bpy.ops.object.join()
        kids[0].name = e.name[6:] + '_malha'
        for x in bpy.context.selected_objects: x.select_set(False)
if os.environ.get('LITE') == '1':
    juntar_grupos()
# ---------------------------------------------------------------- remove fontes (_src vazios ficam como pais) e exporta
bpy.context.view_layer.update()
for o in bpy.data.objects:
    o.select_set(True)
os.makedirs(os.path.dirname(OUT_GLB), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=OUT_GLB, export_format='GLB', use_selection=False, export_apply=True,
                          export_extras=True, export_lights=False, export_cameras=False,
                          export_image_format='JPEG', export_jpeg_quality=(80 if os.environ.get('LITE') == '1' else 88))
json.dump(dict(rooms=ROOMS, doors=DOORS, pieces=PIECES, lights=LIGHTS, floor_y=FL, ceil_y=CEIL,
               credits=[
                   dict(item='Poltronas (modern_arm_chair_01, couro recolorido), mesa de centro (modern_coffee_table_01), mesas laterais (side_table_01), plantas (potted_plant_01/02/04), pendentes (modern_ceiling_lamp_01)', license='CC0', source='https://polyhaven.com'),
                   dict(item='Texturas oak_veneer_01, natural_walnut_veneer, rough_linen, velour_velvet, poly_wool_herringbone', license='CC0', source='https://polyhaven.com'),
                   dict(item='Balcão, sofá, mesa, cadeiras, maca, armário, painéis ripados, quadros, tapete, pisos', license='modelados para esta proposta', source='Blender 4.2'),
               ]), open(OUT_JSON, 'w'), ensure_ascii=False, indent=1)
print('EXPORT_OK', OUT_GLB, len(PIECES), 'peças', len(LIGHTS), 'luzes')
