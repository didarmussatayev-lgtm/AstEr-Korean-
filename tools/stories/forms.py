"""Exact forms of the words for the stories: which tense / person a French verb form is and how it is translated
(Russian is built with pymorphy3 from the infinitive in the glossary); Korean verb endings are read from the morphemes."""
import json, re, logging
logging.disable(logging.CRITICAL)
import pymorphy3
from verbecc.core import CompleteConjugator

morph = pymorphy3.MorphAnalyzer()
_cg = CompleteConjugator(lang='fr')

# first Russian word of a glossary line, when it is not what we want
RU_INF = {'быть': 'быть', 'мочь, уметь': 'мочь'}

def ru_first(gloss):
    g = re.split(r'[;,(]', gloss)[0].strip()
    return g

def parse_inf(word):
    cands = [p for p in morph.parse(word) if 'INFN' in p.tag]
    for p in cands:
        if 'impf' in p.tag: return p
    return cands[0] if cands else None


# perfective partners, used for the compound past (a bu = выпил) and the passé simple
PERF = dict(x.split('>') for x in """видеть>увидеть хотеть>захотеть пить>выпить приходить>прийти говорить>сказать улыбаться>улыбнуться давать>дать входить>войти смотреть>посмотреть думать>подумать
спрашивать>спросить забывать>забыть искать>поискать находить>найти готовить>приготовить мочь>смочь чувствовать>почувствовать колебаться>заколебаться возвращаться>вернуться прятать>спрятать
предпочитать>предпочесть брать>взять делать>сделать наполнять>наполнить обнаруживать>обнаружить трогать>тронуть заканчивать>закончить залезать>залезть возвращать>вернуть останавливать>остановить
повышать>повысить надеяться>понадеяться признаваться>признаться размышлять>поразмыслить признавать>признать упускать>упустить класть>положить подавать>подать оставаться>остаться ждать>подождать
проходить>пройти сожалеть>пожалеть освещать>осветить отвечать>ответить молчать>замолчать есть>съесть идти>пойти резать>разрезать следовать>последовать дрожать>задрожать сажать>посадить
покидать>покинуть умирать>умереть довольствоваться>удовольствоваться винить>обвинить продолжать>продолжить удаваться>удаться удаляться>удалиться протягивать>протянуть глотать>проглотить
благодарить>поблагодарить шевелить>пошевелить кусать>укусить угадывать>угадать составлять>составить упрекать>упрекнуть отказываться>отказаться ломать>сломать поглощать>поглотить скреплять>скрепить
получать>получить делить>разделить спать>поспать петь>спеть помогать>помочь падать>упасть защищать>защитить летать>полететь выходить>выйти гореть>сгореть прекращаться>прекратиться усыплять>усыпить
сиять>засиять подниматься>подняться добиваться>добиться наблюдать>понаблюдать оставлять>оставить заливать>залить спасать>спасти предлагать>предложить держать>подержать различать>различить
требовать>потребовать становиться>стать двигаться>подвигаться терять>потерять объяснять>объяснить слушать>послушать понимать>понять сжимать>сжать замечать>заметить пересекать>пересечь
мучить>измучить осмеливаться>осмелиться расспрашивать>расспросить рождаться>родиться разделять>разделить нравиться>понравиться играть>поиграть кашлять>кашлянуть покрывать>покрыть
обманывать>обмануть гладить>погладить просить>попросить захватывать>захватить лить>налить шептать>прошептать советовать>посоветовать бросать>бросить предупреждать>предупредить мешать>помешать
хранить>сохранить лишать>лишить избегать>избежать платить>заплатить приносить>принести нести>понести показывать>показать работать>поработать решать>решить расти>вырасти мочить>намочить
добавлять>добавить привязывать>привязать укладывать>уложить достигать>достичь желать>пожелать заявлять>заявить тащить>потащить собирать>собрать праздновать>отпраздновать объединять>объединить
осуществлять>осуществить казаться>показаться выигрывать>выиграть учить>выучить уступать>уступить складывать>сложить скользить>скользнуть""".split())

# glossary lines that are not a plain verb: lemma -> infinitive (or None = no Russian rendering)
RU_BY_LEMMA = {'devoir': None, 'importer': None, 'mendier': 'попрошайничать', 'fixer': None, 'avancer': 'продвигаться', 'arborer': None, 'échouer': 'терпеть неудачу',
               'perler': None, 'figer': None, 'se blottir': None, 'se réfugier': None, 'assoupir': None, 'percher': None, 'acquitter': None, 'retrouver': None, 'désaltérer': None,
               'immobiliser': None, 'égarer': None, 'adresser': None, 'terrasser': None, 'faufiler': None, 'apercevoir': 'замечать', 'envoler': None, 'élancer': None, "s'effondrer": None,
               'renchérir': None, 'enjamber': None, 'pleuvoir': 'идти', 'trôner': None, 'conclure': 'заканчивать'}

TENSES = {
    ('indicatif', 'présent'): 'pres', ('indicatif', 'imparfait'): 'imp', ('indicatif', 'futur-simple'): 'fut', ('indicatif', 'passé-simple'): 'ps',
    ('conditionnel', 'présent'): 'cond', ('subjonctif', 'présent'): 'subj', ('subjonctif', 'imparfait'): 'subjimp',
    ('imperatif', 'imperatif-présent'): 'imper', ('participe', 'participe-présent'): 'ppres', ('participe', 'participe-passé'): 'ppast',
    ('infinitif', 'infinitif-présent'): 'inf',
}
PERS = {'1s': ('1per', 'sing'), '2s': ('2per', 'sing'), '3s': ('3per', 'sing'), '1p': ('1per', 'plur'), '2p': ('2per', 'plur'), '3p': ('3per', 'plur')}
BE_FUT = {'1s': 'буду', '2s': 'будешь', '3s': 'будет', '1p': 'будем', '2p': 'будете', '3p': 'будут'}
PRON = {'1s': 'я', '2s': 'ты', '3s': 'он/она', '1p': 'мы', '2p': 'вы', '3p': 'они'}

def conj_forms(inf):
    """surface -> list of (tense, person) for the simple tenses of a French verb"""
    out = {}
    try:
        d = json.loads(_cg.conjugate(inf).to_json())
    except Exception:
        return out
    for mood, tenses in d['moods'].items():
        for tense, forms in tenses.items():
            key = TENSES.get((mood, tense))
            if not key: continue
            for f in forms:
                for c in f['c']:
                    w = re.split(r"[ ']", c.strip())[-1].lower()
                    person = f"{f['p']}{f['n']}" if 'p' in f and 'n' in f else ('' if key in ('ppres', 'ppast', 'inf') else '')
                    if key == 'ppast': person = f"{f.get('g', '')}{f.get('n', '')}"
                    out.setdefault(w, set()).add((key, person))
    return out

def ru_verb(inf_ru, tense, persons):
    """Russian rendering of a French simple-tense form; persons = set of person keys"""
    if tense in ('ps', 'ppast') and inf_ru in PERF:
        inf_ru = PERF[inf_ru]
    p = parse_inf(inf_ru)
    if not p: return None
    perf = 'perf' in p.tag
    def infl(tags):
        x = p.inflect(tags)
        return x.word if x else None
    order = ['1s', '2s', '3s', '1p', '2p', '3p']
    ps = [x for x in order if x in persons]
    if tense == 'inf': return p.word
    if tense == 'ppres':
        part = None if perf else infl({'PRTF', 'actv', 'pres', 'masc', 'sing', 'nomn'})
        ger = infl({'GRND', 'pres'}) if not perf else None
        parts = [x for x in (part, ger) if x]
        return ' / '.join(parts) or None
    if tense == 'ppast': return None
    if tense == 'pres':
        res = []
        for x in ps:
            t = infl({PERS[x][0], PERS[x][1], 'futr' if perf else 'pres'})
            if t: res.append((t, x))
        return '; '.join(f'{t} ({PRON[x]})' for t, x in res) if res else None
    if tense in ('imp', 'ps'):
        sg = [x for x in ps if x.endswith('s')]
        res = []
        if sg:
            m, f = infl({'past', 'masc', 'sing'}), infl({'past', 'femn', 'sing'})
            if m and f: res.append(f'{m} / {f}')
        if any(x.endswith('p') for x in ps):
            pl = infl({'past', 'plur'})
            if pl: res.append(pl)
        return '; '.join(res) or None
    if tense == 'fut':
        res = []
        for x in ps:
            res.append(f'{BE_FUT[x]} {inf_ru} ({PRON[x]})')
        return '; '.join(res)
    if tense == 'cond':
        sg = [x for x in ps if x.endswith('s')]
        res = []
        if sg:
            m, f = infl({'past', 'masc', 'sing'}), infl({'past', 'femn', 'sing'})
            if m and f: res.append(f'{m} бы / {f} бы')
        if any(x.endswith('p') for x in ps):
            pl = infl({'past', 'plur'})
            if pl: res.append(f'{pl} бы')
        return '; '.join(res) or None
    if tense in ('subj', 'subjimp'):
        sg = [x for x in ps if x.endswith('s')]
        res = []
        if sg:
            m, f = infl({'past', 'masc', 'sing'}), infl({'past', 'femn', 'sing'})
            if m and f: res.append(f'чтобы … {m} / {f}')
        if any(x.endswith('p') for x in ps):
            pl = infl({'past', 'plur'})
            if pl: res.append(f'чтобы … {pl}')
        return '; '.join(res) or None
    if tense == 'imper':
        res = []
        for x in ps:
            if x == '2s': r = infl({'impr', 'sing'})
            elif x == '2p': r = infl({'impr', 'plur'})
            elif x == '1p': r = f'давайте {p.word}'
            else: r = None
            if r: res.append(r)
        return ' / '.join(res) or None
    return None


def noun_adj(surface, lemma, pos, ru_gloss):
    """number / gender of a French noun or adjective that is shown in another form than the dictionary form"""
    low = surface.lower().replace('\u2019', "'")
    if low == lemma or pos not in ('nm', 'nf', 'n', 'adj'): return None
    word = ru_first(ru_gloss)
    p = morph.parse(word)[0] if word else None
    if pos == 'adj':
        plural = low.endswith(('s', 'x')) and not lemma.endswith(('s', 'x'))
        fem = (low.endswith(('e', 'es')) and not lemma.endswith('e')) or low in ('belle', 'belles', 'vieille', 'vieilles', 'nouvelle', 'nouvelles')
        if low in ('nouvel', 'vieil', 'bel'): return ['amasc', '', word]
        kind = 'afempl' if (fem and plural) else 'apl' if plural else 'afem' if fem else None
        if not kind: return None
        tags = {'plur': {'plur', 'nomn'}, 'fem': {'femn', 'sing', 'nomn'}}
        want = {'plur', 'nomn'} if plural else {'femn', 'sing', 'nomn'}
        if fem and plural: want = {'plur', 'nomn'}
        ru = None
        if p and 'ADJF' in p.tag:
            x = p.inflect(want)
            ru = x.word if x else None
        return [kind, '', ru or '']
    plural = low.endswith(('s', 'x')) and not lemma.endswith(('s', 'x'))
    if lemma == 'œil' and low == 'yeux': plural = True
    if not plural: return None
    ru = None
    if p and 'NOUN' in p.tag:
        x = p.inflect({'plur', 'nomn'})
        ru = x.word if x else None
    return ['npl', '', ru or '']


# ---------------- Korean ----------------
KO_COPULA = {
    '있다': {'pres': 'есть, находится', 'past': 'был(а) / находился(лась)', 'fut': 'будет'},
    '없다': {'pres': 'нет, отсутствует', 'past': 'не было', 'fut': 'не будет'},
    '이다': {'pres': 'является, это', 'past': 'был(а) / было', 'fut': 'будет'},
    '아니다': {'pres': 'не является, это не', 'past': 'не был(а) / не было', 'fut': 'не будет'},
}
VERBAL = ('VV', 'VA', 'VX', 'VCP', 'VCN')

def _inf(word):
    return parse_inf(word)

def _six(p, perf):
    out = []
    for per, num in (('1per', 'sing'), ('2per', 'sing'), ('3per', 'sing'), ('1per', 'plur'), ('2per', 'plur'), ('3per', 'plur')):
        x = p.inflect({per, num, 'futr' if perf else 'pres'})
        if x: out.append(x.word)
    return ' / '.join(out)

def ko_ru(key, ru_gloss, pos, tense, kind, mod=None, retro=False):
    """Russian rendering of a Korean verb / adjective form; kind: 'fin' (a sentence ending) or 'mod' (modifier before a noun)"""
    if key in KO_COPULA and kind == 'fin':
        return KO_COPULA[key].get(tense)
    word = ru_first(ru_gloss)
    if pos == 'v':
        if (tense == 'past' or mod == 'past') and not retro:
            word = PERF.get(word, word)
        p = _inf(word)
        if not p: return None
        perf = 'perf' in p.tag
        def infl(tags):
            x = p.inflect(tags)
            return x.word if x else None
        if kind == 'fin':
            if tense == 'past':
                a, b, c = infl({'past', 'masc', 'sing'}), infl({'past', 'femn', 'sing'}), infl({'past', 'plur'})
                return ' / '.join(x for x in (a, b, c) if x) or None
            if tense == 'pres':
                return _six(p, perf) or None
            if tense == 'fut':
                return f'буду / будешь / будет / будем / будете / будут {p.word}'
        else:
            if mod == 'past':
                x = infl({'PRTF', 'actv', 'past', 'masc', 'sing', 'nomn'})
                return x
            if mod == 'pres':
                return infl({'PRTF', 'actv', 'pres', 'masc', 'sing', 'nomn'}) if not perf else None
            if mod == 'fut':
                return f'который будет {p.word}'
        return None
    # adjective
    p = morph.parse(word)[0] if word else None
    if not p or 'ADJF' not in p.tag: return None
    def forms_of(tags):
        x = p.inflect(tags)
        return x.word if x else None
    if kind == 'mod':
        return forms_of({'masc', 'sing', 'nomn'})
    if tense == 'pres':
        return ' / '.join(x for x in (forms_of({'masc', 'sing', 'nomn'}), forms_of({'femn', 'sing', 'nomn'}), forms_of({'plur', 'nomn'})) if x)
    if tense == 'past':
        a, b, c = forms_of({'masc', 'sing', 'ablt'}), forms_of({'femn', 'sing', 'ablt'}), forms_of({'plur', 'ablt'})
        return f'был {a} / была {b} / были {c}' if a and b and c else None
    if tense == 'fut':
        a = forms_of({'masc', 'sing', 'ablt'})
        return f'будет {a}' if a else None
    return None

def ko_form(morphs, lex):
    """reads a Korean word: [form, tag, key] morphemes -> {head, t: tense, s: style, h: honorific, k: kind, ru}"""
    i = next((j for j, m in enumerate(morphs) if m[1] in VERBAL and m[2]), None)
    if i is None: return None
    key = morphs[i][2]
    tail = morphs[i + 1:]
    hon = any(m[0] in ('시', '으시') and m[1] == 'EP' for m in tail)
    past = any(m[0] in ('었', '았') and m[1] == 'EP' for m in tail)
    fut = any(m[0] == '겠' and m[1] == 'EP' for m in tail)
    rest = [m for m in tail if m[1] not in ('EP',)]
    fin = next((m for m in rest if m[1] in ('EF', 'EC', 'ETM', 'ETN')), None)
    if fin is None and not (past or fut or hon): return None
    pos = lex.get(key, {}).get('p', 'v')
    pos = 'adj' if pos == 'adj' else 'v'
    gloss = lex.get(key, {}).get('ru', '')
    out = {'h': 1 if hon else 0}
    if fin is None:
        out.update(k='stem', t='past' if past else 'fut' if fut else 'pres', s='')
        return out
    f, tag = fin[0], fin[1]
    if tag == 'EF':
        tense = 'past' if past else 'fut' if fut else 'pres'
        style = 'polite' if f in ('어요', '요', '예요', '에요', '여요') else 'plain' if f in ('다', 'ㄴ다', '는다', '이다') else 'other'
        out.update(k='fin', t=tense, s=style)
        if style in ('polite', 'plain'):
            r = ko_ru(key, gloss, pos, tense, 'fin')
            if r: out['ru'] = r
    elif tag == 'ETM':
        mod = 'fut' if f in ('ㄹ', '을') else 'past' if (f in ('ㄴ', '은') and pos == 'v') or past else 'pres'
        if f == '던': mod = 'past'
        if f in ('ㄴ', '은') and pos == 'adj': mod = 'pres'
        out.update(k='mod', t=mod, s=('retro' if f == '던' else ''))
        r = ko_ru(key, gloss, pos, mod, 'mod', mod, retro=(f == '던'))
        if r: out['ru'] = r
    elif tag == 'ETN':
        out.update(k='nom', t='past' if past else 'pres', s='')
    else:
        out.update(k='conn', t='past' if past else 'fut' if fut else 'pres', s='')
    return out
