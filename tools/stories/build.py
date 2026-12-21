#!/usr/bin/env python3
"""Builds src/data/stories/{fr,ko}.json from the story texts (src/), the meta file and the glossaries (lex/).
French: lemmas by simplemma; Korean: morphemes by kiwipiepy. Prints every lemma / grammar form that has no gloss yet.
Usage: python3 tools/stories/build.py
"""
import json, re, sys, os, glob
import simplemma
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import forms as F
from kiwipiepy import Kiwi

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'src', 'data', 'stories')
LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1']

def read_table(path, n):
    rows = {}
    if not os.path.exists(path): return rows
    for line in open(path, encoding='utf8'):
        line = line.rstrip('\n')
        if not line.strip() or line.startswith('#'): continue
        f = [x.strip() for x in line.split('|')]
        if len(f) < n: print('BAD LINE', path, line); continue
        rows[f[0]] = f[1:]
    return rows

def read_meta():
    titles, morals = {}, {}
    for line in open(os.path.join(HERE, 'src', 'meta.txt'), encoding='utf8'):
        line = line.rstrip('\n')
        if not line.strip() or line.startswith('#'): continue
        f = [x.strip() for x in line.split('|')]
        if f[0].startswith('M'): morals[int(f[0][1:])] = {'ru': f[1], 'en': f[2], 'tr': f[3]}
        else: titles[int(f[0])] = {'fr': f[1], 'ko': f[2], 'ru': f[3], 'en': f[4], 'tr': f[5]}
    return titles, morals

def read_story(path):
    out, cur = {}, None
    for line in open(path, encoding='utf8'):
        line = line.rstrip('\n')
        if line.startswith('## '): cur = line[3:].strip(); out[cur] = []; continue
        if line.strip(): out[cur].append(line.strip())
    return out

# ---------------- French ----------------
FR_NAMES = {'Mimi', 'Léo'}
FR_FIX = {'figée': 'figer', 'basse': 'bas', 'muette': 'muet', 'chaude': 'chaud', 'nœuds': 'nœud', 'quitte': 'quitter', 'mise': 'mettre', 'hélas': 'hélas', 'sépare': 'séparer', 'vue': 'voir', 'né': 'naître', 'souciait': 'se soucier', 'donne': 'donner', 'entrée': 'entrer', 'revenu': 'revenir', 'revenue': 'revenir', 'préféré': 'préférer', 'fouillé': 'fouiller', 'avoué': 'avouer', 'réfléchi': 'réfléchir',
          'omis': 'omettre', 'figé': 'figer', 'éclairé': 'éclairer', 'aperçu': 'apercevoir', 'avalé': 'avaler', 'rompu': 'rompre', 'assis': 'asseoir', 'couvert': 'couvrir', 'coupé': 'couper',
          'fini': 'finir', 'rentrée': 'rentrer', 'seconde': 'seconde', 'secondes': 'seconde', 'distingué': 'distinguer', 'élancé': 'élancer', 'garni': 'garnir', 'jeté': 'jeter',
          'assemblé': 'assembler', 'résolu': 'résoudre', 'ployant': 'ployer', 'croulant': 'crouler', 'effondré': 's\'effondrer', 'passe': 'passer', 'tombe': 'tomber', 'écoute': 'écouter',
          'verse': 'verser', 'prie': 'prier', 'entre': 'entrer', 'rempli': 'remplir', 'remplie': 'remplir', 'réfugié': 'se réfugier', 'blotti': 'se blottir', 'chatte': 'chat', 'fâché': 'fâché',
          'perché': 'percher', 'assoupi': 'assoupir', 'endormi': 'endormir', 'cassé': 'casser', 'accroupi': 'accroupi', 'avalé': 'avaler', 'vu': 'voir', 'tenu': 'tenir', 'pris': 'prendre', 'dit': 'dire',
          'mis': 'mettre', 'su': 'savoir', 'pu': 'pouvoir', 'voulu': 'vouloir', 'fait': 'faire', 'venu': 'venir', 'parti': 'partir', 'sorti': 'sortir', 'allé': 'aller', 'eu': 'avoir', 'été': 'être',
          'compris': 'comprendre', 'appris': 'apprendre', 'ouvert': 'ouvrir', 'serré': 'serrer', 'arrêté': 'arrêter', 'tremblé': 'trembler', 'quitté': 'quitter', 'couché': 'coucher', 'prêt': 'prêt',
          'mouillé': 'mouillé', 'trempé': 'trempé', 'rouge': 'rouge', 'emplir': 'emplir', 'remplier': 'remplir', 'déposer': 'déposer', 'séparer': 'séparer', 'immobiliser': 'immobiliser',
          'regardé': 'regarder', 'avancé': 'avancer', 'arrivée': 'arriver', 'trouvé': 'trouver', 'bu': 'boire', 'pensé': 'penser', 'donné': 'donner', 'souri': 'sourire', 'caressé': 'caresser',
          'haussé': 'hausser', 'terrassé': 'terrasser', 'privé': 'priver', 'envahi': 'envahir', 'recouvert': 'recouvrir', 'parvenu': 'parvenir', 'blâmer': 'blâmer', 'tourmenté': 'tourmenter',
          'chéri': 'chérir', 'mangé': 'manger', 'partagé': 'partager', 'reçu': 'recevoir', 'attendu': 'attendre', 'perdu': 'perdre', 'retrouvé': 'retrouver', 'expliqué': 'expliquer'}
FR_KEEP = {'quelques-unes', 'quelques-uns', 'peut-être', 'sur-le-champ', "aujourd'hui", 'a-t-il', 'a-t-elle'}
FR_LEMMA = {'a': 'avoir', 'à': 'à', 'est': 'être', 'ai': 'avoir', 'as': 'avoir', 'es': 'être', 'sont': 'être', 'était': 'être', 'étaient': 'être', 'va': 'aller', 'vit': 'vivre', 'fait': 'faire', 'sort': 'sortir', 'tout': 'tout', 'toute': 'tout', 'tous': 'tout', 'toutes': 'tout', 'sa': 'son', 'ses': 'son', 'ton': 'ton', 'ta': 'ton', 'tes': 'ton', 'leur': 'leur', 'leurs': 'leur', 'mes': 'mon', 'ma': 'mon', 'mon': 'mon', 'un': 'un', 'une': 'un', 'des': 'un', 'du': 'du', 'au': 'à', 'aux': 'à', 'les': 'le', 'la': 'le', 'l\'': 'le', 'le': 'le', 'elle': 'elle', 'elles': 'elle', 'ils': 'il', 'il': 'il', 'lui': 'lui', 'me': 'me', 'm\'': 'me', 'te': 'te', 'se': 'se', 's\'': 'se', 'j\'': 'je', 'je': 'je', 'n\'': 'ne', 'ne': 'ne', 'd\'': 'de', 'de': 'de', 'qu\'': 'que', 'que': 'que', 'c\'': 'ce', 'ce': 'ce', 'cet': 'ce', 'cette': 'ce', 'ces': 'ce', 't\'': 'te', 'y': 'y', 'en': 'en', 'dans': 'dans', 'puis': 'puis', 'plus': 'plus', 'sous': 'sous', 'vers': 'vers', 'pour': 'pour', 'sans': 'sans', 'mais': 'mais', 'ou': 'ou', 'où': 'où', 'et': 'et', 'si': 'si', 'ni': 'ni'}
FR_TOK = re.compile(r"[A-Za-zÀ-ÿŒœ]+(?:-[A-Za-zÀ-ÿŒœ]+)*['’]?|[^A-Za-zÀ-ÿŒœ]+")

def fr_tokens(par, lex, missing):
    out = []
    for m in FR_TOK.finditer(par):
        w = m.group(0)
        if not re.match(r"[A-Za-zÀ-ÿŒœ]", w):
            out.append(w); continue
        low = w.lower().replace('’', "'")
        parts = [w]
        if '-' in w and low not in FR_KEEP:
            pieces = re.split(r'(-)', w)
            parts = [p for p in pieces if p]
        for p in parts:
            if p == '-': out.append('-'); continue
            if p == 't' and out and out[-1] == '-': out.append(p); continue
            if p in FR_NAMES: out.append(p); continue
            pl = p.lower().replace('’', "'")
            lemma = FR_LEMMA.get(pl) or FR_FIX.get(pl) or simplemma.lemmatize(pl, lang='fr')
            if pl == "t'" : lemma = 'te'
            if pl == 'a-t-elle': lemma = 'avoir'
            if lemma not in lex:
                missing.setdefault(lemma, pl)
            out.append([p, lemma])
    # merge adjacent plain strings
    merged = []
    for t in out:
        if isinstance(t, str) and merged and isinstance(merged[-1], str): merged[-1] += t
        else: merged.append(t)
    return merged

# ---------------- Korean ----------------
kiwi = None
KO_NAMES = {'미미', '민수'}
JAMO = {'\u11ab': 'ㄴ', '\u11af': 'ㄹ', '\u11b8': 'ㅂ', '\u11a8': 'ㄱ', '\u11b7': 'ㅁ', '\u11bc': 'ㅇ'}
CONTENT = {'NNG', 'NNP', 'NNB', 'NP', 'NR', 'VV', 'VA', 'VX', 'VCP', 'VCN', 'MAG', 'MAJ', 'MM', 'IC', 'XR'}
VERBAL = {'VV', 'VA', 'VX', 'VCP', 'VCN'}

def ko_tokens(par, lex, gram, missing, missing_g):
    global kiwi
    if kiwi is None: kiwi = Kiwi()
    toks = kiwi.tokenize(par)
    out = []
    for m in re.finditer(r'\S+|\s+', par):
        seg = m.group(0)
        if seg.isspace(): out.append(seg); continue
        a, b = m.start(), m.end()
        morphs = [t for t in toks if a <= t.start < b]
        # leading / trailing punctuation of the eojeol
        lead = re.match(r'^[^\w가-힣]*', seg).group(0)
        trail = re.search(r'[^\w가-힣]*$', seg).group(0)
        core = seg[len(lead): len(seg) - len(trail)] if trail else seg[len(lead):]
        if lead: out.append(lead)
        if core:
            if core in KO_NAMES or core.rstrip('가는은를을도의와') in KO_NAMES and False:
                out.append(core)
            else:
                ms = []
                for i, t in enumerate(morphs):
                    if t.tag.startswith('S') and not t.tag.startswith('SL'): continue
                    form, tag = ''.join(JAMO.get(c, c) for c in t.form), t.tag.split('-')[0]
                    nxt = morphs[i + 1] if i + 1 < len(morphs) else None
                    key = None
                    if form in KO_NAMES:
                        ms.append([form, tag, '']); continue
                    if tag == 'XR' and nxt is not None and nxt.tag.split('-')[0] in ('XSA', 'XSV') and nxt.form == '하':
                        key = form + '하다'
                    elif tag in CONTENT:
                        key = form + '다' if tag in VERBAL or tag == 'XR' and False else form
                    elif tag in ('XSV', 'XSA') and form == '하' and i > 0 and morphs[i - 1].tag.split('-')[0] == 'XR':
                        key = None
                    if key is not None:
                        if key not in lex: missing.setdefault(key, core)
                        ms.append([form, tag, key])
                    else:
                        g = form
                        if tag not in ('XSV', 'XSA') or form != '하':
                            if g + '/' + tag not in gram: missing_g.setdefault(g + '/' + tag, core)
                        ms.append([form, tag, ''])
                out.append([core, ms])
        if trail: out.append(trail)
    merged = []
    for t in out:
        if isinstance(t, str) and merged and isinstance(merged[-1], str): merged[-1] += t
        else: merged.append(t)
    return merged

def main():
    titles, morals = read_meta()
    os.makedirs(OUT, exist_ok=True)
    report = {}
    for lang in ('fr', 'ko'):
        lexrows = read_table(os.path.join(HERE, 'lex', f'{lang}.txt'), 4)
        lex = {k: {'p': v[0], 'ru': v[1], 'en': v[2], 'tr': v[3] if len(v) > 3 else ''} for k, v in lexrows.items()}
        gram = {}
        if lang == 'ko':
            for k, v in read_table(os.path.join(HERE, 'lex', 'ko-gram.txt'), 3).items():
                gram[k] = {'ru': v[0], 'en': v[1], 'tr': v[2] if len(v) > 2 else ''}
        missing, missing_g = {}, {}
        stories = []
        used = set()
        for path in sorted(glob.glob(os.path.join(HERE, 'src', lang, '*.txt'))):
            sid = int(os.path.basename(path)[:2])
            texts = read_story(path)
            lv = {}
            for level in LEVELS:
                pars = texts.get(level, [])
                if lang == 'fr': lv[level] = [fr_tokens(p, lex, missing) for p in pars]
                else: lv[level] = [ko_tokens(p, lex, gram, missing, missing_g) for p in pars]
            stories.append({'id': sid, 'title': titles[sid][lang], 'tr': {k: titles[sid][k] for k in ('ru', 'en', 'tr')}, 'moral': morals[sid], 'levels': lv})
        # keep only the glossary entries that are used
        def walk(tokens):
            for par in tokens:
                for t in par:
                    if isinstance(t, list):
                        if lang == 'fr': used.add(t[1])
                        else:
                            for m in t[1]:
                                if m[2]: used.add(m[2])
        for s in stories:
            for level in LEVELS: walk(s['levels'][level])
        fforms = {}
        if lang == 'fr':
            cache = {}
            seen = set()
            for s in stories:
                for level in LEVELS:
                    for par in s['levels'][level]:
                        for t in par:
                            if isinstance(t, list): seen.add((t[0], t[1]))
            for surface, lemma in sorted(seen):
                e = lex.get(lemma)
                if not e: continue
                low = surface.lower().replace('’', "'")
                key = f'{low}|{lemma}'
                if e['p'] == 'v':
                    inf = lemma[3:] if lemma.startswith('se ') else lemma[2:] if lemma.startswith("s'") else lemma
                    if inf not in cache: cache[inf] = F.conj_forms(inf)
                    an = cache[inf].get(low.split('-')[-1] if False else low)
                    if not an: continue
                    ru_inf = F.RU_BY_LEMMA[lemma] if lemma in F.RU_BY_LEMMA else F.ru_first(e['ru'])
                    by = {}
                    for tense, person in an: by.setdefault(tense, set()).add(person)
                    rows = []
                    for tense in ('pres', 'imp', 'fut', 'ps', 'cond', 'subj', 'subjimp', 'imper', 'ppres', 'ppast', 'inf'):
                        if tense in by:
                            persons = sorted(by[tense])
                            ru_ = (F.ru_verb(ru_inf, 'ps', {'3s', '3p'}) if tense == 'ppast' else F.ru_verb(ru_inf, tense, by[tense])) if ru_inf else None
                            rows.append([tense, '/'.join(persons), ru_ or ''])
                    # the most common readings first, at most 3
                    fforms[key] = rows[:3]
                else:
                    r = F.noun_adj(surface, lemma, e['p'], e['ru'])
                    if r: fforms[key] = [r]
        data = {'lang': lang, 'stories': stories, 'lex': {k: v for k, v in lex.items() if k in used}}
        if lang == 'fr': data['forms'] = fforms
        if lang == 'ko':
            kforms = {}
            for s_ in stories:
                for level in LEVELS:
                    for par in s_['levels'][level]:
                        for t in par:
                            if isinstance(t, list):
                                r = F.ko_form(t[1], lex)
                                if r:
                                    head = next(m[2] for m in t[1] if m[1] in F.VERBAL and m[2])
                                    kforms[f'{t[0]}|{head}'] = r
            data['forms'] = kforms
        if lang == 'ko': data['gram'] = gram
        json.dump(data, open(os.path.join(OUT, f'{lang}.json'), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
        report[lang] = (missing, missing_g)
    for lang, (missing, missing_g) in report.items():
        print(f'== {lang}: {len(missing)} lemmas without a gloss')
        if missing: print('\n'.join(f'{k}  <- {v}' for k, v in missing.items()))
        if missing_g:
            print(f'== {lang}: {len(missing_g)} grammar forms without a label')
            print('\n'.join(f'{k}  <- {v}' for k, v in missing_g.items()))

if __name__ == '__main__': main()
