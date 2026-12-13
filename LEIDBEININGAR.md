# Leiðbeiningar: að vinna í síðunni á Makkanum

Þetta þarf bara að gera einu sinni. Eftir það opnarðu VS Code og talar við Claude.

## 1. Setja upp forritin

1. **Visual Studio Code**: sæktu af https://code.visualstudio.com, opnaðu .zip skrána
   og dragðu „Visual Studio Code“ yfir í **Applications** möppuna.
2. **Git**: opnaðu forritið **Terminal** (Cmd + bil, skrifaðu „Terminal“) og skrifaðu:
   ```
   git --version
   ```
   Ef Makkinn býðst til að setja upp „Command Line Developer Tools“, smelltu á **Install**
   og bíddu þar til það klárast.
3. **Claude í VS Code**: opnaðu VS Code, smelltu á kubbatáknið vinstra megin (Extensions),
   leitaðu að **Claude Code** (frá Anthropic) og smelltu á **Install**. Skráðu þig svo inn
   með Claude aðganginum þínum þegar það biður um það.

## 2. Tengja Git við GitHub og sækja síðuna

Í Terminal, skrifaðu (eina línu í einu):

```
git config --global user.name "Þórunn Dís Halldórsdóttir"
git config --global user.email "thorunndish@gmail.com"
mkdir -p ~/projects
cd ~/projects
git clone https://github.com/froskastelpa/thorunndis.git
```

Þegar þú pushar í fyrsta skipti biður Makkinn um innskráningu á GitHub.
Auðveldast er að biðja Claude um hjálp við það – segðu bara:
*„Hjálpaðu mér að tengjast GitHub svo ég geti pushað“*.
(Claude getur t.d. sett upp `gh` tólið og keyrt `gh auth login`, sem opnar vafrann.)

## 3. Opna síðuna í VS Code

1. Opnaðu VS Code → **File → Open Folder…** → veldu `projects/thorunndis` í heimamöppunni.
2. Opnaðu Claude (Claude táknið efst til hægri eða í hliðarstikunni).
3. Byrjaðu að spjalla! Dæmi:
   - *„Bættu við nýju verki: Blátt fjall, 2025, olía á striga, 120 x 90 cm. Myndin er á skjáborðinu.“*
   - *„Bættu við einkasýningu í Hafnarborg 2024.“*
   - *„Skiptu um mynd á forsíðunni.“*
   - *„Búðu til síðu með ferilskránni minni.“*
   - *„Sýndu mér síðuna í vafranum áður en við birtum.“*
   - *„Birtu breytingarnar.“* (þá commitar Claude og pushar – síðan uppfærist eftir 1–2 mín.)

Claude les skrána `CLAUDE.md` sjálft og veit þannig hvernig síðan er byggð.

## Gott að vita

- **Ekkert fer í loftið fyrr en þú pushar.** Þú getur prófað eins og þú vilt.
- Allt sem hefur verið pushað er geymt í sögunni á GitHub, svo það er alltaf hægt að fara til baka.
- Síðan er á **https://thorunndis.is** og kóðinn á **https://github.com/froskastelpa/thorunndis**.
- Síðan er núna merkt „Í vinnslu“ og falin fyrir leitarvélum. Þegar þú ert tilbúin, segðu
  Claude: *„Síðan er tilbúin, taktu í-vinnslu borðann og noindex af.“*
