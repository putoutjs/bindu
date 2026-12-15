# Bindu [![License][LicenseIMGURL]][LicenseURL] [![NPM version][NPMIMGURL]][NPMURL] [![Build Status][BuildStatusIMGURL]][BuildStatusURL] [![Coverage Status][CoverageIMGURL]][CoverageURL]

[NPMURL]: https://npmjs.org/package/bindu "npm"
[NPMIMGURL]: https://img.shields.io/npm/v/bindu.svg?style=flat
[BuildStatusURL]: https://github.com/putoutjs/bindu/actions/workflows/nodejs.yml "Build Status"
[BuildStatusIMGURL]: https://github.com/putoutjs/bindu/actions/workflows/nodejs.yml/badge.svg
[LicenseURL]: https://tldrlegal.com/license/mit-license "MIT License"
[LicenseIMGURL]: https://img.shields.io/badge/license-MIT-317BF9.svg?style=flat
[CoverageURL]: https://coveralls.io/github/putoutjs/bindu?branch=master
[CoverageIMGURL]: https://coveralls.io/repos/putoutjs/bindu/badge.svg?branch=master&service=github

<img width="314" height="235" alt="image" src="https://github.com/user-attachments/assets/ac0247ca-b8ae-4c48-bc67-3422b6b04926" />

> Bindu (Sanskrit: बिंदु) is a Sanskrit word meaning "point", "drop" or "dot".

[Pāṇini](https://en.wikipedia.org/wiki/P%C4%81%E1%B9%87ini) [Aṣṭādhyāyī](https://en.wikipedia.org/wiki/A%E1%B9%A3%E1%B9%AD%C4%81dhy%C4%81y%C4%AB) set of sanscrit grammar rules.

## Install

```
npm i bindu -g
```

## Input

The input script is detected automatically: any Devanāgarī character means
Devanāgarī, any IAST diacritic (`ā`, `ṣ`, `ḥ`, combining marks too) means IAST,
anything else is SLP1. Override it with the `from` option (`'devanagari'`,
`'iast'`, `'slp1'`). The `type` option sets the script of the output, the same
three values, Devanāgarī by default. A space stays a pada boundary.

Plain ASCII IAST without diacritics (`rama eza`) reads as SLP1, so pass
`from: 'iast'` if you need it read otherwise.

```js
import {bindu} from 'bindu';

bindu('प्रतिएक');

// returns {code: 'प्रत्येक'}
bindu('द्रौपदी अश्वम्', {
    type: 'iast',
});

// returns {code: 'draupadyaśvam'}
const {places} = bindu('प्रतिएक', {
    fix: false,
});

places[0].message;

// vṛddhirādaic: ie -> ye
bindu('rāma eṣa', {
    from: 'iast',
    type: 'iast',
});
// returns {code: 'rāmaiṣa'}
```

## Text

Sandhi is applied between words separated by one space. Everything else stays
as written: punctuation, danda, digits, quotes, line breaks and extra spaces.
A line break, a punctuation mark or a digit ends the sandhi: the words around
it do not meet. A punctuation mark (`. , ; : ! ? | । ॥`) is also a pause: a
final `s` or `r` before it becomes a visarga, and the final stop before it is
kept as written.

```
रामः अत्र। हरिः अत्र → रामोऽत्र। हरिरत्र
rAmaH atra. hariH atra → rAmo'tra. hariratra
rāmaḥ atra. hariḥ atra → rāmo'tra. hariratra
```

With `fix: false` the result has the text unchanged, and `places` tells what
would change. `position.line` is the number of the group of words, counted from
one.

## Options

| option  | default        | what it does                                             |
|---------|----------------|----------------------------------------------------------|
| `type`  | `'devanagari'` | script of the result: `'devanagari'`, `'iast'`, `'slp1'` |
| `from`  | detected       | script of the input, same values                         |
| `fix`   | `true`         | `false` only reports what would change, in `places`      |
| `rules` | `{}`           | switch rules on or off by name                           |

Every rule has a name: its group and its folder, like `sandhi/hal/apply-shtutva`.
Switch one rule off, a whole group off, or an optional rule on:

```js
bindu('tat wIkA', {
    type: 'slp1',
    rules: {
        'sandhi/hal/apply-shtutva': 'off',
    },
});
// returns {code: 'tat wIkA'}
```

Some sūtras allow two correct forms. The rule list marks them "optional"
and says which form you get by default; switch the rule to get the other one.

## Chandra

`chandra` recovers the original words from a sandhi-merged chunk, the reverse of `bindu()`.
By default it returns just the best-ranked split, as a plain string, not an object like
`bindu()`:

```js
import {chandra} from 'bindu';

chandra('rAmeva', {
    type: 'slp1',
});
// 'rAma iva'
```

Pass `{variants: true}` to see every other candidate it considered, and why the winner won:

```js
chandra('rAmeva', {
    type: 'slp1',
    variants: true,
});
// {
//   code: 'rAma iva',
//   variants: [
//     {first: 'rAma', second: 'iva', score: 1, verified: true},
//     ...
//   ]
// }
```

Takes the same `type`/`from` options as `bindu()`. Only splits a single merged chunk into two
parts, it does not (yet) walk a whole phrase word by word.

Note the asymmetry with `bindu()`: `bindu(...).code` works, `chandra(...).code` does not
(unless `variants: true`), since the default return value is the string itself.

## Not supported

Some sūtras need to know the morphemes of a word, and a text does not carry
them. Their results differ for the same letters, so bindu applies the general
rule instead:

| sūtra                  | needs                                             | bindu gives |
|------------------------|---------------------------------------------------|-------------|
| 6.1.94                 | `pra` + a root that starts with `e`: `prejate`    | `prEjate`   |
| 6.1.89                 | `pra` + `edhate`: `praidhate`                     | `prEdhate`  |
| 6.1.91                 | `upa` + a root that starts with `ṛ`: `upārcchati` | `uparcCati` |
| 6.1.107                | a stem + the ending `am`: `rāmam`                 | `rAmAm`     |
| 8.3.25                 | `samrāj`                                          | `saM rAj`   |
| 8.4.1, 8.4.2, 8.4.14   | `ṇ` inside a word: `rāmeṇa`, `praṇayati`          | no change   |
| 8.2.30, 8.2.31, 8.2.40 | endings of verbs: `vakti`, `labdha`               | no change   |

Two more limits:

- A last word without punctuation gets no pause: write `.` after it to get
  `rāmaḥ.` from `rāmas.`
- Vedic accent marks are not letters: they end the word.
- `chandra` cannot recover lexicalized upasarga-compounds (e.g. `duṣpāra` from `duḥ` + `pāra`),
  these need a closed prefix-allomorph table, not a general sandhi rule.

## Rules

### Sandhi

#### ac

- ✅[`ac/apply-dirgha`](https://putout.cloudcmd.io/#/gist/0ad8154614be489ae50931109618100a/5ce86f7344b37fd40afeb229e6cb1f668d4f92fd): [अकः सवर्णे दीर्घः](https://www.learnsanskrit.org/vyakarana/sounds/ac-sandhi/#:~:text=a%20new%20rule%3A-,%E0%A4%85%E0%A4%95%E0%A4%83%20%E0%A4%B8%E0%A4%B5%E0%A4%B0%E0%A5%8D%E0%A4%A3%E0%A5%87%20%E0%A4%A6%E0%A5%80%E0%A4%B0%E0%A5%8D%E0%A4%98%E0%A4%83%E0%A5%A4%20%E0%A5%AC.%E0%A5%A7.%E0%A5%A7%E0%A5%A6%E0%A5%A7,-aka%E1%B8%A5%20savar%E1%B9%87e%20d%C4%ABrgha%E1%B8%A5) — 6.1.101
- ✅[`ac/apply-yan`](https://putout.cloudcmd.io/#/gist/3091528d3d3eb095032fbec200599df0/c4dcefa2d29fd85f9d3d768b6eaf6934fd5a3fbb): [इको यणचि](https://www.learnsanskrit.org/vyakarana/sounds/vidhi-rules) — 6.1.77
- ✅[`ac/apply-guna`](https://putout.cloudcmd.io/#/gist/c057229cbbedf356c1d317022141f8ca/dea60bda78c84f12aef77a9e08bc17274d66c65e): [आद्गुणः](https://www.learnsanskrit.org/panini/vowel/#:~:text=in%20ayav%C4%81y%C4%81v.-,6.1.87,-%E0%A4%86%E0%A4%A6%E0%A5%8D%E0%A4%97%E0%A5%81%E0%A4%A3%E0%A4%83) — 6.1.87
- ✅[`ac/apply-vriddhi`](https://putout.cloudcmd.io/#/gist/7cdc2383c74d7afeb8cfd93df7b5f868/79b1c979be725fc082cf81991b16fac527cfcd7b): [वृद्धिरेचि](https://www.learnsanskrit.org/panini/vowel/#:~:text=and%20%C4%81.-,6.1.88,-%E0%A4%B5%E0%A5%83%E0%A4%A6%E0%A5%8D%E0%A4%A7%E0%A4%BF%E0%A4%B0%E0%A5%87%E0%A4%9A%E0%A4%BF) — 6.1.88
- ✅[`ac/apply-purvarupa`](https://putout.cloudcmd.io/#/gist/23e2b612a185529ea6823e5f81d35b7d/2ace30ac469be03af1c41911b78d85e85b9a1120): [एकः पूर्वपरयोः](https://www.learnsanskrit.org/panini/vowel/#:~:text=this%20rule%20mean%3F-,%E0%A4%8F%E0%A4%95%E0%A4%83%20%E0%A4%AA%E0%A5%82%E0%A4%B0%E0%A5%8D%E0%A4%B5%E0%A4%AA%E0%A4%B0%E0%A4%AF%E0%A5%8B%E0%A4%83,-eka%E1%B8%A5%20p%C5%ABrvaparayo%E1%B8%A5) — 6.1.84
- ✅[`ac/apply-padantad`](https://putout.cloudcmd.io/#/gist/f73f49bf102a6f2ab34a100ee29f81cc/6b1c3f1595841a08a035437924165e4b8d27896d): [एङः पदान्तादति](https://www.gingersunrise.com/i/133147357/एङ-पदनतदत) — 6.1.109
- ✅[`ac/apply-eco-yavayava`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/ac/apply-eco-yavayava/index.js): [एचोऽयवायावः](https://ashtadhyayi.com/sutraani/6/1/78) — 6.1.78
- ✅[`ac/apply-omang`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/ac/apply-omang/index.js): [ओमाङोश्च](https://ashtadhyayi.com/sutraani/6/1/95) — 6.1.95
- ✅[`pragrhya`](https://github.com/putoutjs/bindu/blob/master/lib/pragrhya/index.js): [प्लुतप्रगृह्या अचि नित्यम्](https://ashtadhyayi.com/sutraani/6/1/125) — 6.1.125

#### visarga

- ✅[`visarga/apply-rori`](https://putout.cloudcmd.io/#/gist/839c4d49726a2f869dc2854a110001d9/f443ecb1522b2b0f8d18a86eaaf8bdfe9325eaf6): [रो रि।](https://www.learnsanskrit.org/vyakarana/sounds/hal-sandhi/#:~:text=rule%208.3.15%20below%3A-,%E0%A4%B0%E0%A5%8B%20%E0%A4%B0%E0%A4%BF%E0%A5%A4%20%E0%A5%AE.%E0%A5%A9.%E0%A5%A7%E0%A5%AA,-ro%20ri%20) — 8.3.14
- ✅[`visarga/apply-rori-dirgha`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/visarga/apply-rori-dirgha/index.js): [ढ्रलोपे पूर्वस्य दीर्घोऽणः](https://ashtadhyayi.com/sutraani/6/3/111) — 6.3.111
- ✅[`visarga/apply-visarga-sha`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/visarga/apply-visarga-sha/index.js): [इदुदुपधस्य चाप्रत्ययस्य](https://ashtadhyayi.com/sutraani/8/3/41) — 8.3.41
- ✅[`visarga/apply-bhobhago`](https://putout.cloudcmd.io/#/gist/839c4d49726a2f869dc2854a110001d9/f443ecb1522b2b0f8d18a86eaaf8bdfe9325eaf6): [भोभगोअघोअपूर्वस्य योऽशि](https://ashtadhyayi.com/sutraani/8/3/17) — 8.3.17
- ✅[`visarga/apply-kharovasana`](https://putout.cloudcmd.io/#/gist/425cfcba3ba6dd2bb4a6692fc6fb6959/bc3fb244c2bbe03597e3ae2ab85473ae46a5f22b):[खरवसानयोर्विसर्जनीयः](https://ashtadhyayi.com/sutraani/8/3/15) — 8.3.15
- ✅[`visarga/apply-etat-tadoh`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/visarga/apply-etat-tadoh/index.js): [एतत्तदोः सुलोपोऽकोरनञ्समासे हलि](https://ashtadhyayi.com/sutraani/6/1/132) — 6.1.132
- ✅[`visarga/apply-hali-sarvesham`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/visarga/apply-hali-sarvesham/index.js): [हलि सर्वेषाम्](https://ashtadhyayi.com/sutraani/8/3/22) — 8.3.22
- ✅[`visarga/apply-visarga-voiced`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/visarga/apply-visarga-voiced/index.js): [अतो रोरप्लुतादप्लुते](https://ashtadhyayi.com/sutraani/6/1/113) — 6.1.113
- ✅[`visarga/apply-ruh`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/visarga/apply-ruh/index.js): [ससजुषो रुः](https://ashtadhyayi.com/sutraani/8/2/66) — 8.2.66
- ✅[`visarga/apply-visarga-vowel`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/visarga/apply-visarga-vowel/index.js): [हशि च](https://ashtadhyayi.com/sutraani/6/1/114) — 6.1.114
- ✅[`visarga/apply-ah-sandhi`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/visarga/apply-ah-sandhi/index.js): [लोपः शाकल्यस्य](https://ashtadhyayi.com/sutraani/8/3/19) — 8.3.19
- ✅[`visarga/apply-as-sandhi`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/visarga/apply-as-sandhi/index.js): [अतो रोरप्लुतादप्लुते](https://ashtadhyayi.com/sutraani/6/1/113) — 6.1.113
- ✅[`visarga/apply-sassa`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/visarga/apply-sassa/index.js): [विसर्जनीयस्य सः](https://ashtadhyayi.com/sutraani/8/3/34) — 8.3.34 (stays before a khar sibilant: 8.3.35; optional sibilant form: 8.3.36)

#### hal

- ✅[`hal/apply-pumah-khayyampare`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-pumah-khayyampare/index.js): [पुमः खय्यम्परे](https://ashtadhyayi.com/sutraani/8/3/6) — 8.3.6
- ✅[`hal/apply-mo-nusvara`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-mo-nusvara/index.js): [मोऽनुस्वारः](https://ashtadhyayi.com/sutraani/8/3/23) — 8.3.23
- ✅[`hal/apply-anusvara`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-anusvara/index.js): [अनुस्वारस्य ययि परसवर्णः](https://ashtadhyayi.com/sutraani/8/4/58) — 8.4.58
- ✅[`hal/apply-jashtva`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-jashtva/index.js): [झलां जशोऽन्ते](https://ashtadhyayi.com/sutraani/8/2/39) — 8.2.39
- ✅[`hal/apply-shchutva`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-shchutva/index.js): [स्तोः श्चुना श्चुः](https://ashtadhyayi.com/sutraani/8/4/40) — 8.4.40
- ✅[`hal/apply-shtutva`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-shtutva/index.js): [ष्टुना ष्टुः](https://ashtadhyayi.com/sutraani/8/4/41) — 8.4.41
- ✅[`hal/apply-shtutva`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-shtutva/index.js): [न पदान्ताट्टोरनाम्](https://ashtadhyayi.com/sutraani/8/4/42) — 8.4.42, guard of 8.4.41
- ✅[`hal/apply-yaro-anunasike`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-yaro-anunasike/index.js): [यरोऽनुनासिकेऽनुनासिको वा](https://ashtadhyayi.com/sutraani/8/4/45) — 8.4.45 (optional, nasal form is the default)
- ✅[`hal/apply-udah-sthastambhoh`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-udah-sthastambhoh/index.js): [उदः स्थास्तम्भोः पूर्वस्य](https://ashtadhyayi.com/sutraani/8/4/61) — 8.4.61
- ✅[`hal/apply-nash-chavy-aprashan`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-nash-chavy-aprashan/index.js): [नश्छव्यप्रशान्](https://ashtadhyayi.com/sutraani/8/3/7) — 8.3.7
- ✅[`hal/apply-samparibhyam-karotau`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-samparibhyam-karotau/index.js): [सम्परिभ्यां करोतौ भूषणे](https://ashtadhyayi.com/sutraani/6/1/137) — 6.1.137
- ✅[`hal/apply-upasargat-satvam`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-upasargat-satvam/index.js): [उपसर्गात् सुनोतिसुवतिस्यतिस्तौतिस्तोभतिस्थासेनयसेधसिचसञ्जस्वञ्जाम्](https://ashtadhyayi.com/sutraani/8/3/65) — 8.3.65
- ✅[`hal/apply-sadiraprateh`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-sadiraprateh/index.js): [सदिरप्रतेः](https://ashtadhyayi.com/sutraani/8/3/66) — 8.3.66
- ✅[`hal/apply-shash-cho-ati`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-shash-cho-ati/index.js): [शश्छोऽटि](https://ashtadhyayi.com/sutraani/8/4/63) — 8.4.63 (optional, the aspirated form is the default)
- ✅[`hal/apply-jhayo-ho`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-jhayo-ho/index.js): [झयो होऽन्यतरस्याम्](https://ashtadhyayi.com/sutraani/8/4/62) — 8.4.62 (optional, off by default)
- ✅[`hal/apply-vavasane`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-vavasane/index.js): [वावसाने](https://ashtadhyayi.com/sutraani/8/4/56) — 8.4.56 (optional, off by default)
- ✅[`hal/apply-anmano`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-anmano/index.js): [आङ्माङोश्च](https://ashtadhyayi.com/sutraani/6/1/74) — 6.1.74
- ✅[`hal/apply-namuna`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-namuna/index.js): [ङमो ह्रस्वादचि ङमुण्नित्यम्](https://ashtadhyayi.com/sutraani/8/3/32) — 8.3.32
- ✅[`hal/apply-padantad-va`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-padantad-va/index.js): [पदान्ताद्वा](https://ashtadhyayi.com/sutraani/6/1/76) — 6.1.76 (optional, off by default)
- ✅[`hal/apply-cch`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-cch/index.js): [छे च](https://ashtadhyayi.com/sutraani/6/1/73) — 6.1.73
- ✅[`hal/apply-topadhasha`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-topadhasha/index.js): [तोर्लि](https://ashtadhyayi.com/sutraani/8/4/60) — 8.4.60
- ✅[`hal/apply-natva`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-natva/index.js): [रषाभ्यां नो णः समानपदे](https://ashtadhyayi.com/sutraani/8/4/1) — 8.4.1
- ✅[`hal/apply-charva`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-charva/index.js): [खरि च](https://ashtadhyayi.com/sutraani/8/4/55) — 8.4.55
- ✅[`hal/apply-satvam`](https://github.com/putoutjs/bindu/blob/master/lib/sandhi/hal/apply-satvam/index.js): [आदेशप्रत्यययोः](https://ashtadhyayi.com/sutraani/8/3/59) — 8.3.59

#### apply-pumah-khayyampare

The word pum before a voiceless or aspirated stop (khay) that is followed by a vowel,
h, y, v, r, l or a nasal gets an s after the anusvāra.

```
पुम् + कोकिल → पुंस् कोकिल
pum + kokila → puMs kokila
pum + kokila → puṃs kokila

पुम् + चक्र → पुंश् चक्र
pum + cakra → puMS cakra
pum + cakra → puṃś cakra
```

#### apply-mo-nusvara

A final m before a consonant becomes anusvāra. Before a stop the anusvāra
then becomes the nasal of that stop (apply-anusvara).

```
हरिम् + वन्दे → हरिं वन्दे
harim + vande → hariM vande
harim + vande → hariṃ vande

किम् + करोति → किङ्करोति
kim + karoti → kiNkaroti
kim + karoti → kiṅkaroti
```

#### apply-anusvara

```
सम् + गच्छति → संगच्छति
saM + gacCati → saNgacCati
saṃ + gacchati → saṅgacchati

सम् + योग → सं योग
saM + yoga → saM yoga
saṃ + yoga → saṃ yoga
```

#### apply-jashtva

```
वाक् + देव → वाग्देव
vAk + deva → vAgdeva
vāk + deva → vāgdeva

तत् + अपि → तदपि
tat + api → tadapi
tata + api → tadapi
```

#### apply-omang

a or ā before oṃ disappears into it.

```
शिवाय + ओं → शिवायों
SivAya + oM → SivAyoM
śivāya + oṃ → śivāyoṃ
```

#### apply-padantad

```
ए + अ → एऽ
e + a → e'

ओ + अ → ओऽ
o + a → o'
```

Pragrhya words are exempt, `deve atra` stays.

```
देवे + अत्र → देवे अत्र
deve + atra → deve atra
deve + atra → deve atra
```

#### apply-etat-tadoh

saḥ and eṣaḥ lose the visarga before a consonant.

```
सः + गच्छति → स गच्छति
saH + gacCati → sa gacCati
saḥ + gacchati → sa gacchati
```

#### apply-hali-sarvesham

After bhoḥ, bhagoḥ and aghoḥ the visarga disappears before a voiced consonant.

```
भोः + देव → भो देव
BoH + deva → Bo deva
bhoḥ + deva → bho deva
```

#### apply-as-sandhi

```
ramas + asti → ramo'sti
rAmas + asti → rAmo'sti
rAmas + ca → rAmaS ca
```

#### apply-kharovasana

Before a voiceless consonant or a pause, a final `s` or `r` becomes a visarga.

```
रामस् + करोति → रामः करोति
rAmas + karoti → rAmaH karoti
rāmas + karoti → rāmaḥ karoti

रामस्। → रामः।
rAmas. → rAmaH.
rāmas. → rāmaḥ.
```

#### apply-ruh

A visarga after any vowel except `a` and `ā` becomes `r` before a voiced
consonant. The words `punaḥ`, `antaḥ`, `prātaḥ`, `svaḥ`, `ahaḥ` come from `r`
and keep it as well.

```
हरिः + गच्छति → हरिर् गच्छति
hariH + gacCati → harir gacCati
hariḥ + gacchati → harir gacchati

पुनः + गच्छति → पुनर् गच्छति
punaH + gacCati → punar gacCati
punaḥ + gacchati → punar gacchati
```

#### apply-visarga-vowel

A visarga after short `a` becomes `o` before `a` (the `a` turns into an
avagraha) and disappears before any other vowel. A written `aḥ` is read as
coming from `s`; `punaḥ`, `prātaḥ`, `antaḥ`, `svaḥ`, `ahaḥ` come from `r` and
keep it (`punar api → punarapi`).

```
रामः + अत्र → रामोऽत्र
rAmaH + atra → rAmo'tra
rāmaḥ + atra → rāmo'tra

रामः + इति → राम इति
rAmaH + iti → rAma iti
rāmaḥ + iti → rāma iti
```

#### apply-ah-sandhi

```
ramāḥ + asti → ramā asti
rAmAH + asti → rAmA asti
ramāḥ + deva → ramā deva
rAmAH + deva → rAmA deva
```

#### apply-rori-dirgha

```
punar + ramate → punA ramate
```

#### apply-sassa

The visarga stays before a khar followed by a sibilant.

```
रामः + त्सरति → रामः त्सरति
rAmaH + tsarati → rAmaH tsarati
rāmaḥ + tsarati → rāmaḥ tsarati
```

#### apply-visarga-sha

```
nis + kfta → nizkfta
agniH + karoti → agniH karoti
```

#### apply-shtutva

After a word-final ṭ, ṭh, ḍ, ḍh or ṇ the next word does not change, except nām.

```
षट् + नाम् → षण्णाम्
zaw + nAm → zaRRAm
ṣaṭ + nām → ṣaṇṇām

षट् + ते → षट् ते
zaw + te → zaw te
ṣaṭ + te → ṣaṭ te
```

#### apply-yaro-anunasike

```
tat + mama → tanmama
jagat + nAtha → jagannAtha

उद् + मान → उन्मान
ud + mAna → unmAna
ud + māna → unmāna
```

#### apply-udah-sthastambhoh

```
ut + sTAna → utTAna
```

#### apply-nash-chavy-aprashan

```
mahAn + ca → mahAMS ca
```

#### apply-samparibhyam-karotau

```
sam + kfta → saMskfta
pari + kfta → parizkfta
```

#### apply-sadiraprateh

After an upasarga that ends in `i`, `u`, `e`, `o` or a velar, the root `sad`
gets `ṣ`, except after `prati`.

```
नि + सीदति → निषीदति
ni + sIdati → nizIdati
ni + sīdati → niṣīdati
```

#### apply-upasargat-satvam

```
aBi + sTA → aBizTA
prati + stu → pratizwu
```

#### apply-shash-cho-ati

```
tat + Siva → tacCiva

तत् + श्री → तच्छ्री
tat + SrI → tacCrI
tat + śrī → tacchrī
```

Optional; on by default. Switch it off with `rules: {'sandhi/hal/apply-shash-cho-ati': 'off'}` to get `tac Siva`.

#### apply-satvam

```
nis + kRta → nizkRta
```

#### apply-vavasane

Before a pause, a final voiced stop may become voiceless. Optional, off by
default.

With `rules: {'sandhi/hal/apply-vavasane': 'on'}`:

```
वाग्। → वाक्।
vAg. → vAk.
vāg. → vāk.
```

#### apply-jhayo-ho

After a stop, h may become the aspirate of that stop. Optional, off by default.

```
तत् + हि → तद् हि
tat + hi → tad hi
tat + hi → tad hi
```

With `rules: {'sandhi/hal/apply-jhayo-ho': 'on'}`:

```
तत् + हि → तद्धि
tat + hi → tadDi
tat + hi → taddhi
```

#### apply-anmano

After the words ā and mā, ch becomes cch.

```
आ + छाया → आच्छाया
A + CAyA → AcCAyA
ā + chāyā → ācchāyā
```

#### apply-namuna

A final ṅ, ṇ or n after a short vowel is doubled before a vowel.

```
कुर्वन् + आस्ते → कुर्वन्नास्ते
kurvan + Aste → kurvannAste
kurvan + āste → kurvannāste
```

#### apply-padantad-va

After a word-final long vowel, ch may become cch. Optional, off by default.

With `rules: {'sandhi/hal/apply-padantad-va': 'on'}`:

```
विद्या + छत्त्र → विद्याच्छत्त्र
vidyA + Cattra → vidyAcCattra
vidyā + chattra → vidyācchattra
```

#### apply-topadhasha

```
तत् + लभते → तल्लभते
tat + labhate → tallabhate

तद् + लभते → तल्लभते
tad + labhate → tallabhate
```

#### apply-natva

`n` becomes retroflex `ṇ` (SLP1 `R`) after `r`, `ṣ` or `ś` in the same pada.

```
पितर् + नः → पितर्णः
pitar + naH → pitarRaH
pitar + naḥ → pitarṇaḥ

पुर् + नः → पुर्णः
pur + naH → purRaH
pur + naḥ → purṇaḥ
```

#### apply-charva

A voiced final consonant becomes voiceless before a voiceless (khar) consonant.
Opposite of apply-jashtva.

```
वाग् + च → वाक्च
vAg + ca → vAkca
vāg + ca → vākca

वाग् + ते → वाक्ते
vAg + te → vAkte
vāg + te → vākte
```

#### apply-pragrhya

Pragrhya words are exempt from sandhi: their final vowel stays separate.

```
कवी + अपि → कवी अपि
kavI + api → kavI api

साधु + अपि → साधु अपि
sADU + api → sADU api

अमी + अत्र → अमी अत्र
amI + atra → amI atra
amī + atra → amī atra
```

#### apply-guna

```
भूत्वा + इह → भूत्वेह
bhUtvA + iha → bhUtveha
bhūtvā + iha → bhūtveha

देव + ऋषि → देवर्षि
deva + fzi → devarzi
deva + ṛṣi → devarṣi
```

#### apply-eco-yavayava

##### ए

```
ए + इ  → अयि
e + i  → ayi

ए + उ  → अयु
e + u  → ayu

ए + ए  → अये
e + e  → aye

ए + ओ  → अयो
e + o  → ayo
```

##### ओ

```
ओ + इ  → अवि
o + i  → avi

ओ + उ  → अवु
o + u  → avu
```

##### ऐ

```
ऐ + अ  → आय
ai + a  → āya

ऐ + इ  → आयि
ai + i  → āyi
```

##### औ

```
औ + अ  → आव
au + a  → āva

औ + इ  → आवि
au + i  → āvi
```

##### Vocative and non-pragrhya

Pragrhya words such as `deve` are exempt (see apply-pragrhya).

```
हरे + एव → हरयेव
hare + eva → harayeva
hare + eva → harayeva

नौ + इह → नाविह
nO + iha → nAviha
nau + iha → nāviha
```

#### apply-dirgha

```
अ + अ → आ
a + a → ā

इ + इ → ई
i + i → ī

उ + उ → ऊ
u + u → ū

ऋ + ऋ → ॠ
ṛ + ṛ → ṝ
```

#### apply-purvarupa

```
ए + अ → ए
e + a → e

ओ + अ → ओ 
o + a → o
```

Example:

```
अन्ते + अपि → अन्तेऽपि
```

### Chandra

#### ac

- `apply-a-sandhi` - ād guṇaḥ / vṛddhir eci (6.1.87–6.1.91): a/A + vowel
- `apply-ik-sandhi` - iko yaṇ aci (6.1.77), savarṇa-dīrgha (6.1.101)
- `apply-ec-sandhi` - eco'yavāyāvaḥ (6.1.78) + eṅaḥ padāntād ati exception (6.1.109)
- `apply-c-doubling` - vowel + c/C doubling before a following c

#### visarga

- `apply-as-sandhi` - visarga sandhi after a short "as"
- `apply-as-sandhi` - visarga sandhi after a long "As"
- `apply-other-s-sandhi` - visarga sandhi after any other vowel + r/s
- `apply-s-elision` - bare trailing "s" realizes as visarga "H"

#### hal

- `apply-t-sandhi` - word-final "t" sandhi
- `apply-n-sandhi` - word-final "n" sandhi
- `apply-m-sandhi` - anusvāra + homorganic-nasal parasavarṇa (8.4.58)
- `apply-other-cons-sandhi` - jaśtva (8.2.39): word-final k/w/p voice/nasalize before a voiced sound

## License

MIT
