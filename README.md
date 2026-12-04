# Clínica Dr. Clóvis — experiência web (SITE DE TESTE)

Prévia não listada (noindex) para avaliação do General. **Não é produção.**
Não altera o site original (`obra-dr-clovis-passeio`), o protótipo (`obra-dr-clovis-prototipo`), a planta 2D nem o modelo original.

## O que é
1. **Capa editorial**: fachada oeste do modelo, palavra "CLÓVIS" atrás do prédio no mesmo render 3D (o prédio esconde parte das letras por profundidade).
2. **Entrada pela porta real**: ponto de luz no vão de vidro da porta da planta (fachada oeste, x 14,44, z −3,90 a −5,16). Toque → câmera aproxima em 1,2 s (ease in/out) até a altura dos olhos, alinhada com o início do passeio.
3. **Passeio por rolagem** (Three.js ao vivo): entrada → recepção → espera → consultório indiferenciado 05. 70% de cada trecho = deslocamento, 30% = repouso com o nome do ambiente. Rolagem para cima volta. Linha de progresso no rodapé e "Voltar à fachada".
4. **Celular**: qualidade adaptativa (desliga AO e sombras antes de baixar a resolução), respeita `prefers-reduced-motion`, aviso claro + link para a planta 2D se não houver WebGL.

## Versão do modelo e acabamentos
- Modelo: cópia de `modelo/obra-dr-clovis.glb` (3.554.996 bytes, md5 9c0956f857853b6e57e6a177144f31cb, commit 544b992 do passeio; mesmo arquivo do protótipo a04d323). Só foi removida a compressão Draco (`ferramentas/descomprimir-glb.mjs`), sem mudar geometria nem materiais → `docs/modelo/obra-dr-clovis-sem-draco.glb`.
- Estado mostrado: obra concluída (t = 1 do visualizador original): sem tapume, terra, casa antiga e rótulos.
- Acabamentos: versão a4 (commit 0f9a7b0): paredes pintadas em tons claros e parede de destaque na recepção, pisos por ambiente. **Sem móveis** (a2 e a3 foram reprovadas).
- 2º pavimento: fora do percurso (a troca de andar exigiria atravessar a escada/laje do modelo simplificado).

## Percurso validado
`ferramentas/planejar-percurso.mjs` usa a mesma regra de colisão do passeio (raios a 3 alturas, raio 0,30 m, piso abaixo) sobre o GLB e testa as curvas finais a cada 5 cm (361 passos, 0 colisões). A única travessia é o vidro da porta de entrada (o modelo não tem folha de porta separada).

## Build
`npm i` e `./ferramentas/build.sh` → `docs/app.js` (script clássico IIFE com three.js 0.160 embutido; sem módulos ES, import maps, workers ou wasm).

## Testes
`ferramentas/qa-fluxo.mjs` (Chrome headless + SwiftShader: desktop, Android emulado, WebView emulado, movimento reduzido, sem WebGL) e `ferramentas/qa-comparativo.mjs` (lado a lado com o visualizador original, mesma câmera).
