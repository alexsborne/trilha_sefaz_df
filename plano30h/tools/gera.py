# Gera as páginas HTML finas de cada bloco a partir da lista abaixo.
import os, sys
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BLOCOS = [  # (id, arquivo html, arquivo de dados)
 ("s01-seg-contab","s01/seg-contabilidade.html","seg-contab"),
 ("s01-seg-dirtrib","s01/seg-direito-tributario.html","seg-dirtrib"),
 ("s01-seg-port","s01/seg-portugues.html","seg-port"),
 ("s01-ter-ltc","s01/ter-ltc-reforma.html","ter-ltc"),
 ("s01-ter-aud","s01/ter-auditoria.html","ter-aud"),
 ("s01-qua-contab","s01/qua-contabilidade.html","qua-contab"),
 ("s01-qua-dirtrib","s01/qua-direito-tributario.html","qua-dirtrib"),
 ("s01-qua-port","s01/qua-portugues.html","qua-port"),
 ("s01-qui-icms","s01/qui-icms.html","qui-icms"),
 ("s01-qui-aud","s01/qui-auditoria.html","qui-aud"),
 ("s01-sex-contab","s01/sex-contabilidade.html","sex-contab"),
 ("s01-sex-ltc","s01/sex-ltc-lei-seca.html","sex-ltc"),
 ("s01-sex-port","s01/sex-portugues.html","sex-port"),
]
PAG = """<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Plano 30h · SEFAZ-DF</title>
<link rel="stylesheet" href="../assets/app.css">
</head><body><div class="wrap" id="app"></div>
<script src="../assets/app.js"></script>
<script src="../assets/nuvem.js"></script>
<script src="data/{dados}.js"></script>
<script>SEFAZ.renderBloco("{id}", "../");</script>
</body></html>
"""
prontos = []
for bid, arq, dados in BLOCOS:
    if not os.path.exists(os.path.join(BASE, "s01/data", dados + ".js")):
        continue
    with open(os.path.join(BASE, arq), "w", encoding="utf-8") as f:
        f.write(PAG.format(id=bid, dados=dados))
    prontos.append(dados)
prontos.append("baterias")
scripts = "\n".join('<script src="s01/data/%s.js"></script>' % d for d in prontos)
for nome, chave in (("s01/sabado.html", "sab"), ("s01/domingo.html", "dom")):
    with open(os.path.join(BASE, nome), "w", encoding="utf-8") as f:
        f.write(PAG.split("<script src=\"data/")[0] + "\n".join('<script src="data/%s.js"></script>' % d for d in prontos) + '\n<script>SEFAZ.renderBateria(SEFAZ.baterias.%s, "../");</script>\n</body></html>\n' % chave)
for nome, chamada in (("index.html", 'SEFAZ.renderSemana("s01");'), ("erros.html", "SEFAZ.renderErros();")):
    with open(os.path.join(BASE, nome), "w", encoding="utf-8") as f:
        f.write("""<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Plano 30h · SEFAZ-DF</title>
<link rel="stylesheet" href="assets/app.css">
</head><body><div class="wrap" id="app"></div>
<script src="assets/app.js"></script>
<script src="assets/nuvem.js"></script>
<script src="s01/data/semana.js"></script>
%s
<script>%s</script>
</body></html>
""" % (scripts, chamada))
print("páginas:", prontos)
