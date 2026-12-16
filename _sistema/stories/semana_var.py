"""Stories variados: 3 por conta por dia (manhã / tarde / noite), textos e fotos em rodízio.

Uso: python semana_var.py AAAA-MM-DD DIAS conta1,conta2,...
Saída: Stories/<conta>/story AAAA-MM-DD HHMM.mp4 e Stories/plano_stories_var.json
"""
import datetime, json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from opcoes import BASE, TEXTOS, render
from semana import musicas, story

SLOTS = ["0800", "1330", "2030"]
TARDE = [
    ("chegou mais um pedido de teste agora há pouco 👀", "quer o seu também? me chama no link da bio"),
    ("tô respondendo os directs aos poucos, calma que eu chego em todo mundo", "qualquer coisa, me chama no link da bio"),
    ("pergunta pra vocês: já desconfiaram do parceiro alguma vez? 👀", "me conta no direct, eu leio tudo"),
    ("lembrete: o teste é sigiloso, ninguém fica sabendo de nada", "quer fazer o seu? link da bio"),
    ("fim de tarde de testes por aqui, quem vai ser o próximo?", "me chama no link da bio"),
    ("ainda dá tempo de pedir o seu teste hoje", "é só me chamar no link da bio"),
    ("tem gente me mandando print de conversa, calma que eu vejo todos", "pra fazer o teste é pelo link da bio"),
    ("vocês não têm noção do que aparece nos testes 🙈", "quer saber do seu? link da bio"),
    ("hoje o direct tá lotado, mas eu respondo todo mundo", "me chama pelo link da bio"),
    ("dúvida batendo no peito? tira ela de dentro com um teste", "me chama no link da bio"),
    ("segredo: quem desconfia quase sempre tem motivo 👀", "faz o seu teste pelo link da bio"),
    ("passando pra lembrar que eu faço o teste do seu parceiro(a)", "me chama no link da bio"),
]
NOITE = [
    ("boa noite amores, hoje foi corrido de testes", "amanhã eu volto, me chama no link da bio"),
    ("última chamada do dia pra quem quer fazer o teste", "me chama no link da bio"),
    ("boa noite meus amoresss, vou responder o direct antes de dormir", "quem quiser o teste, link da bio"),
    ("de noite é quando a desconfiança bate mais forte, né? 🌙", "me chama no link da bio"),
    ("encerrando por hoje, amanhã tem mais teste", "quem ficou sem resposta, me chama no link da bio"),
    ("boa noite, quem vai dormir com a dúvida hoje? 👀", "faz o teste pelo link da bio"),
    ("fechando o dia aqui, obrigada por confiarem em mim 🤍", "pedidos de teste no link da bio"),
    ("boa noite amores, amanhã cedo eu retomo os testes", "me chama no link da bio"),
    ("não dorme com a dúvida não, amor", "me chama no link da bio e eu faço o teste"),
    ("hoje teve teste que me deixou de boca aberta 🙊", "quer o seu? link da bio"),
    ("passei a noite respondendo direct, amanhã tem mais", "link da bio pra pedir o seu teste"),
    ("boa noite meus amores, descansem que amanhã eu volto", "me chama no link da bio"),
]
BANCOS = [TEXTOS, TARDE, NOITE]

if __name__ == "__main__":
    inicio = datetime.date.fromisoformat(sys.argv[1])
    dias = int(sys.argv[2])
    contas = sys.argv[3].split(",")
    esc = json.load(open(os.path.join(BASE, "Stories", "escolha_referencias.json"), encoding="utf-8"))
    ms = musicas()
    plano = []
    for k, conta in enumerate(contas):
        refs = esc.get(conta) or next(iter(esc.values()))
        os.makedirs(os.path.join(BASE, "Stories", conta), exist_ok=True)
        for d in range(dias):
            data = (inicio + datetime.timedelta(d)).isoformat()
            for s, slot in enumerate(SLOTS):
                n = d * 3 + s
                ref = refs[(n + k) % len(refs)]
                t1, t2 = BANCOS[s][(d + k * 3) % len(BANCOS[s])]
                musica = ms[(n + k * 2) % len(ms)]
                saida = os.path.join(BASE, "Stories", conta, f"story {data} {slot}.mp4")
                if not os.path.exists(saida):
                    story(os.path.join(BASE, "Stories", "referencias", ref + ".jpg"), t1, t2, musica, saida)
                plano.append({"conta": conta, "data": data, "hora": slot[:2] + ":" + slot[2:], "ref": ref,
                              "texto1": t1, "texto2": t2, "arquivo": os.path.relpath(saida, BASE)})
                print(conta, data, slot, flush=True)
    json.dump(plano, open(os.path.join(BASE, "Stories", "plano_stories_var.json"), "w", encoding="utf-8"),
              ensure_ascii=False, indent=1)
