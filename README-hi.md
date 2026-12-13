<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-hero-en-light.webp" width="100%" alt="dsh-research-bench: आठ फ़्रोज़न बेंचमार्क डेटासेट, उनके केस और लेबल — citations 100, 8 श्रेणियों में; stats 30 (10 संगत, 20 असंगत); claims 50; claims-heldout 50, hash-पिन किया हुआ — साथ में SUMMARY.json फ़ील्ड और दाईं ओर स्कोरिंग कॉन्ट्रैक्ट: existence, fields, update notice, clean false-positive rate और exact match">
</picture>

# dsh-research-bench

**DSH रिसर्च प्लगइन परिवार के लिए खुले, सिंथेटिक, फ़्रोज़न बेंचमार्क।**

*डेटा + रूब्रिक + एक स्कोरिंग कॉन्ट्रैक्ट — कोई प्लगइन नहीं। किसी डिटेक्टर का README केवल इस रिपॉज़िटरी द्वारा उत्पादित संख्याएँ उद्धृत कर सकता है।*

अंतिम सत्यापन: DeepSeek Harness `dsh-v0.3.0-rc.1` (2026-12-12).

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## यह क्यों मौजूद है

परिवार का हर प्लगइन कुछ *सत्यापित* करने का दावा करता है। बिना माप के दावा मार्केटिंग है, इसलिए:

- डेटासेट **सिंथेटिक और फ़्रोज़न** हैं (कोई कॉपीराइट PDF नहीं, कोई व्यक्तिगत डेटा नहीं, कोई स्क्रेप किया गया कॉर्पस नहीं);
- लेबल **जनरेटर के रूब्रिक** से आते हैं, किसी प्लगइन के आउटपुट से कभी नहीं;
- हर प्लगइन जो सटीकता प्रकाशित करना चाहता है, उसे एक **एडाप्टर** देना होगा जो इन फ़ाइलों को पढ़े और confusion matrix छापे;
- प्लगइन README में संख्याओं के साथ डेटासेट संस्करण और सटीक कमांड लिखा होना चाहिए।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-flow-v5-light.svg" width="100%" alt="dsh-research-bench संरचना: नियतात्मक जनरेटर प्रति डेटासेट cases.jsonl और SUMMARY.json को फ़्रीज़ करता है, validate.mjs CI में गिनती, श्रेणियाँ, लेबल स्पेस और SUMMARY समझौते की जाँच करता है, और एक प्लगइन एडाप्टर केस के फ़्रोज़न प्रोवाइडर फ़िक्स्चर से प्रति-केस भविष्यवाणी और micro-औसत मेट्रिक्स निकालता है; लेबल जनरेटर के रूब्रिक से आते हैं और असहमति समीक्षा के लिए एक निष्कर्ष है">
</picture>

*संरचना: फ़्रीज़ → सत्यापन → स्कोर। अंदर जाते हैं `cases.jsonl` और फ़्रोज़न प्रोवाइडर फ़िक्स्चर; बाहर आते हैं प्रति-केस भविष्यवाणी (`exists`, `mismatch_fields`, `update_notice`) और micro-औसत मेट्रिक्स। लेबल जनरेटर के रूब्रिक से आते हैं, किसी प्लगइन से कभी नहीं, और हर प्रकाशित संख्या को अपना डेटासेट संस्करण और उसे उत्पन्न करने वाला कमांड बताना चाहिए।*

## डेटासेट

| डेटासेट | केस | स्थिति | उपभोक्ता |
|---|---:|---|---|
| `data/citations` | **100** | ✅ फ़्रोज़न | `dsh-cite-verify` |
| `data/stats` | **30** | ✅ फ़्रोज़न | `dsh-statcheck` |
| `data/claims` | **50** | ✅ फ़्रोज़न | `dsh-claim-check` |
| `data/images` | **100 जोड़े** | ✅ फ़्रोज़न | `dsh-image-integrity` |
| `data/meta` | **20** | ✅ फ़्रोज़न | `dsh-meta-analysis` |
| `data/claims-heldout` | **50** | ✅ फ़्रोज़न | `dsh-claim-check` (अलग held-out सेट) |
| `data/repro` | 10 | 🚧 `dsh-repro-audit` (W2) के साथ | `dsh-repro-audit` |
| `data/manuscripts` | **10** | ✅ फ़्रोज़न | `dsh-manuscript-check` |
| `data/figures` | 100 जोड़े | 🚧 `dsh-image-integrity` (W4) के साथ | `dsh-image-integrity` |

### `data/repro` (v0.1.0, फ़्रोज़न)

दस रेसिपी-आधारित प्रोजेक्ट फ़िक्स्चर जो एक अस्थायी डायरेक्टरी में बनते हैं (कोई `.git` कमिट नहीं): साफ़, seed/lockfile अनुपस्थित, बिना git, गंदा ट्री, रन कमांड/एनवायरनमेंट पिन अनुपस्थित, और मैनिफ़ेस्ट के बाद के तीन ड्रिफ़्ट केस। स्तर और सटीक gap सेट रेसिपी द्वारा निर्धारित होते हैं; प्लगइन README स्तर-सटीकता, gap precision/recall, ड्रिफ़्ट पहचान और git पूर्वापेक्षा रिपोर्ट करता है।

### `data/manuscripts` (v0.1.0, फ़्रोज़न)

दस सिंथेटिक पांडुलिपियाँ जिनमें 140 आइटम लेबल (प्रत्येक में 14 संरचना/घोषणा आइटम) और दस्तावेज़-स्तरीय `missingCoreSections` हैं। लेबल जनरेटर में निर्माण से दिए जाते हैं, डिटेक्टर से नहीं। प्लगइन README आइटम-स्तर `present`/`missing` precision/recall रिपोर्ट करता है और कहता है कि यह कीवर्ड-पहचान का रिग्रेशन बेसलाइन है, अनुपालन ऑडिट नहीं।

### `data/claims-heldout` (v0.1.0, फ़्रोज़न)

बेसलाइन फ़्रीज़ होने के बाद लिखे गए 50 नए claim/source जोड़े, 7 नए सिंथेटिक स्रोतों के साथ और बिना शब्दशः पुनरुपयोग। फ़ाइल `SUMMARY.json` में hash-पिन है, और hash बदलने पर रनर चलने से इंकार कर देता है। यह **एक ही लेखक का time-split** है, अंधा या निष्पक्ष अनुमान नहीं: लेखक ने केस लिखने से पहले कार्यान्वयन पढ़ा था। परिणाम बेसलाइन से अलग रिपोर्ट किए जाते हैं।

### `data/meta` (v0.1.0, फ़्रोज़न)

20 सिंथेटिक मेटा-विश्लेषण (153 अध्ययन पंक्तियाँ) जो समरूपता, मध्यम/उच्च विषमता, शून्य/ऋणात्मक प्रभाव, k=2/5/10/12 और समान/असमान SE को कवर करते हैं। अपेक्षित fixed/random अनुमान, Q, I² और τ² जनरेटर में एक स्वतंत्र closed-form कार्यान्वयन से गणना किए जाते हैं, प्लगइन से नहीं; प्लगइन README मापी गई अधिकतम निरपेक्ष त्रुटि और सीमाएँ रिपोर्ट करता है (वही DL मॉडल, कोई missingness नहीं)।

### `data/images` (v0.1.0, फ़्रोज़न)

100 सिंथेटिक 64×64 PNG जोड़े: 25 डुप्लिकेट-ब्लॉक, 25 मिरर-ब्लॉक, 25 असंबंधित और 25 कठिन-नकारात्मक जोड़े जो केवल सपाट किनारे साझा करते हैं। लेबल जनरेटर से आते हैं, डिटेक्टर से कभी नहीं। डिटेक्टर के अपने README को मापी गई precision/recall और FPR उद्धृत करनी चाहिए, और बताना चाहिए कि फ़िक्स्चर ग्रिड-संरेखित और असंपीड़ित हैं।

### `data/claims` (v0.1.0, फ़्रोज़न)

पाँच सिंथेटिक पैराग्राफ़ों पर 50 दावे: 15 समर्थित (`verified`), 10
पैराफ़्रेज़ (**`insufficient`, डिज़ाइन से** — v0.1 अर्थ-विश्लेषण नहीं करता), 8 संख्या-गलत
(`disproven`), 7 निषेध-विपर्यय और 5 उद्धरण-माइन (`contradicted`),
5 अनुपस्थित-सामग्री (`insufficient`)। स्कीमा:
[`schema/claim-case.schema.json`](schema/claim-case.schema.json); नियम और
वैधता चेतावनी: [`rubric/CLAIMS.md`](rubric/CLAIMS.md).

> **वैधता चेतावनी।** v0.1 claim केस `dsh-claim-check` के नियमों वाले उसी रूब्रिक से लिखे गए थे
> और एक supported केस विफल होने के बाद एक नियम सुधारा गया। इस सेट पर 1.0 संख्याएँ
> **रिग्रेशन बेसलाइन हैं, वास्तविक पांडुलिपि सटीकता का निष्पक्ष अनुमान नहीं**। कार्यान्वयन को
> संदर्भित किए बिना लिखा गया held-out सेट अभी भी योजना में है।

### `data/stats` (v0.1.0, फ़्रोज़न)

प्रकाशित क्रिटिकल मानों के आसपास 30 सिंथेटिक वाक्य: 10 संगत (रिपोर्ट किया गया p वही
प्रायिकता है जिससे रिपोर्ट किया गया क्रिटिकल सांख्यिकी मेल खाता है)
और 20 असंगत (गलत p, गलत थ्रेशोल्ड, CI जो सार्थक p का विरोध करता है,
`p = .000`, `p > 1`)। लेबल क्रिटिकल-मान तालिकाओं से आते हैं — प्लगइन से नहीं।
प्रारूप: [`schema/stat-case.schema.json`](schema/stat-case.schema.json);
नियम: [`rubric/STATS.md`](rubric/STATS.md).

### `data/citations` (v0.1.0, फ़्रोज़न)

100 केस, आठ श्रेणियाँ, प्रत्येक के साथ **फ़्रोज़न प्रोवाइडर प्रतिक्रियाएँ** जो प्लगइन को मिलतीं:

| श्रेणी | केस | क्या गलत है |
|---|---:|---|
| `correct` | 30 | कुछ नहीं — चिह्नित नहीं होना चाहिए |
| `wrong-author` | 20 | पहला लेखक बदला / अतिरिक्त लेखक उद्धृत |
| `wrong-year` | 15 | वर्ष 1, 2 या 10 साल का अंतर |
| `wrong-doi` | 15 | 8 अनसुलझने योग्य DOI, 7 DOI जो दूसरे काम की ओर इशारा करते हैं |
| `retracted` | 8 | रिकॉर्ड में retraction सूचना है |
| `correction` | 6 | रिकॉर्ड में correction सूचना है |
| `preprint` | 4 | arXiv और प्रकाशित DOI सहमत हैं |
| `disagreement` | 2 | PubMed और Crossref शीर्षक असहमत हैं |

हर काम, DOI (`10.5555/...`), लेखक और venue **काल्पनिक** है। फ़िक्स्चर प्रतिक्रियाएँ जनरेटर बनाता है, इसलिए बेंचमार्क प्लगइन की *जाँच-तर्क* मापता है, Crossref की उपलब्धता नहीं।

प्रारूप: प्रति पंक्ति एक JSON ऑब्जेक्ट, स्कीमा [`schema/citation-case.schema.json`](schema/citation-case.schema.json) में। लेबल परिभाषाओं और मेट्रिक कॉन्ट्रैक्ट के लिए [`rubric/CITATIONS.md`](rubric/CITATIONS.md) देखें।

## स्कोरिंग कॉन्ट्रैक्ट

प्लगइन एडाप्टर प्लगइन रिपॉज़िटरी में एक स्क्रिप्ट है जो:

1. `cases.jsonl` पढ़ता है (पथ `BENCH_DIR` से, अन्यथा `../dsh-research-bench`)।
2. केस के फ़्रोज़न प्रोवाइडर फ़िक्स्चर के विरुद्ध प्लगइन की अपनी पाइपलाइन चलाता है (कोई नेटवर्क नहीं)।
3. प्रति केस एक भविष्यवाणी बनाता है:
   ```json
   { "exists": true, "mismatch_fields": ["title"], "update_notice": false }
   ```
4. नीचे दिए मेट्रिक्स की गणना करता है और एक JSON रिपोर्ट तथा Markdown तालिका लिखता है।

### मेट्रिक्स (micro-औसत)

| मेट्रिक | परिभाषा |
|---|---|
| existence precision / recall | `exists=false` भविष्यवाणी बनाम `exists=false` लेबल |
| field precision / recall / F1 | `mismatch_fields` में `(case, field)` जोड़ों पर |
| update-notice precision / recall | `update_notice` पर |
| clean false-positive rate | `correct` केसों का अनुपात जिनमें कोई फ़ील्ड चिह्नित, `update_notice`, या `not_found` निर्णय है |
| case exact match | उन केसों का अनुपात जिनमें existence **और** फ़ील्ड सेट **और** notice फ़्लैग तीनों मेल खाते हैं |

प्लगइन README को ऊपर के सभी मेट्रिक्स रिपोर्ट करने होंगे (या स्पष्ट रूप से बताना होगा कि कौन सा नहीं रिपोर्ट करता और क्यों), डेटासेट संस्करण और उन्हें उत्पन्न करने वाले कमांड के साथ।

## पुनरुत्पादन

![dsh-research-bench: जनरेटर का इलस्ट्रेटिव मॉकअप — citations 100 केस, 8 श्रेणियों में; stats 30 (10 संगत और 20 असंगत निर्णय); claims-heldout का फ़्रोज़न sha256; manuscripts 135 present / 5 missing लेबल; और repro के छह gap कोड — इसके बाद वैलिडेटर की असली exit-0 पंक्ति](https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-demo.gif)

*एनिमेटेड: असली stdout। ऊपर जनरेटर (`npm run generate`, npm बैनर हटाने के लिए `--silent` के साथ चलाया गया); नीचे वैलिडेटर (`node scripts/validate.mjs`), टर्मिनल के लिए `fold` से लपेटा गया। दोनों 2026-11-21 को फिर से चलाए गए; पुनर्जनन के बाद `git status` साफ़ रहा।*

```sh
npm run generate        # deterministic; rewrites data/citations, data/stats, data/claims, data/claims-heldout, data/images, data/meta, data/manuscripts and data/repro
npm run validate        # structure + counts + categories + label space + SUMMARY agreement
```

CI दोनों चलाता है और यदि पुनर्जनन किसी कमिट की गई फ़ाइल को बदल दे तो विफल हो जाता है — डेटासेट चुपचाप ड्रिफ़्ट नहीं हो सकता।

## लाइसेंस और स्रोत

- कोड और डेटा: Apache-2.0.
- कोई तृतीय-पक्ष कॉर्पस नहीं, कोई पेपर PDF नहीं, कोई वास्तविक उद्धरण नहीं, कोई व्यक्तिगत डेटा नहीं।
- प्रोवाइडर प्रतिक्रियाएँ असली API के आकार वाले सिंथेटिक फ़िक्स्चर हैं; वे लाइव सेवाओं से **रिकॉर्ड नहीं** किए गए और उन्हें किसी वास्तविक पेपर के बारे में साक्ष्य के रूप में कभी प्रस्तुत नहीं करना चाहिए।

## सीमाएँ

- सिंथेटिक कामों में साफ़, अंग्रेज़ी, सुगठित मेटाडेटा है; वास्तविक ग्रंथसूचियों में ट्रांसलिटरेशन, नाम-कण, सुपरस्क्रिप्ट और venue संक्षेपण होते हैं जिन्हें यह सेट अभ्यास नहीं करता।
- फ़्रोज़न फ़िक्स्चर प्रोवाइडर-पक्ष प्रारूप परिवर्तन नहीं पकड़ सकते; वे प्लगइन के अपने टेस्ट कवर करते हैं।
- लेबल *इस* रिपॉज़िटरी का रूब्रिक एनकोड करते हैं। प्लगइन और लेबल के बीच असहमति समीक्षा के लिए एक निष्कर्ष है, स्वतः प्लगइन बग नहीं।
- सभी आठ डेटासेट v0.1.0 पर फ़्रोज़न हैं: citations, stats, claims, claims-heldout, images, meta, manuscripts और repro।
- claims v0.1 सेट सह-डिज़ाइन किया गया रिग्रेशन बेसलाइन है (ऊपर चेतावनी देखें); यह held-out टेस्ट सेट नहीं है।

## वर्ज़निंग

`0.x` जब तक डेटासेट जोड़े जा रहे हैं। डेटासेट संस्करण (`dataset`, `version`, `total`) प्रत्येक `SUMMARY.json` में रहता है; फ़्रोज़न डेटासेट के लेबल या केस बदलने पर संस्करण बढ़ाना और [`CHANGELOG.md`](CHANGELOG.md) में नोट लिखना आवश्यक है।

## क्षमता तालिका

| आप पूछते हैं | यह क्या जाँचता है | यह क्या नहीं आँकता |
|---|---|---|
| क्या मैं इन सटीकता संख्याओं को पुनरुत्पाद्य बताकर उद्धृत कर सकता हूँ? | `npm run generate` हर डेटासेट को नियतात्मक रूप से फिर से बनाता है और `node scripts/validate.mjs` संरचना, गिनती, श्रेणियाँ, लेबल स्थान और `SUMMARY.json` से मेल जाँचता है; पुनर्जनन किसी सहेजी गई फ़ाइल को बदल दे तो CI विफल हो जाता है | किसी वास्तविक प्रोवाइडर को नहीं बुलाता और सेवा की उपलब्धता नहीं मापता — फ़िक्स्चर संश्लेषित हैं, असली API का केवल आकार लेते हैं, और किसी वास्तविक पेपर के बारे में साक्ष्य के रूप में कभी प्रस्तुत नहीं किए जाने चाहिए |
| किसी डिटेक्टर को इस बेंचमार्क के विरुद्ध कैसे स्कोर किया जाता है? | स्कोरिंग कॉन्ट्रैक्ट: प्रति-केस पूर्वानुमान (`exists`, `mismatch_fields`, `update_notice`) और माइक्रो-औसत मीट्रिक — अस्तित्व की परिशुद्धता और रिकॉल, फ़ील्ड की परिशुद्धता / रिकॉल / F1, अपडेट-सूचना की परिशुद्धता और रिकॉल, साफ़ केसों में झूठे-सकारात्मक दर, और केस का पूर्ण मेल | यह नहीं आँकता कि किसी डिटेक्टर का एल्गोरिद्म अच्छा है या नहीं, और उसे ट्यून नहीं करता; लेबल इसी रिपॉज़िटरी की रूब्रिक लिखते हैं, इसलिए असंगति समीक्षा योग्य निष्कर्ष है, अपने आप बग नहीं |
| केस कितने स्थिर हैं? क्या लेबल चुपचाप बदल सकते हैं? | हर फ़्रोज़न डेटासेट `SUMMARY.json` में `dataset` / `version` / `total` रखता है; `claims-heldout` sha256 से पिन है और हैश बदलने पर रनर चलने से इनकार कर देता है | सेटों को माँग पर न बढ़ाता है न ताज़ा करता है — फ़्रोज़न डेटासेट के लेबल या केस बदलने पर संस्करण बढ़ाना और CHANGELOG में दर्ज करना ज़रूरी है |
| कौन-सी संख्याएँ उद्धृत कर सकता हूँ? | केवल इसी रिपॉज़िटरी से बनी संख्याएँ, डेटासेट संस्करण और बनाने वाला सटीक कमांड लिखकर; सावधानियाँ दर्ज हैं (claims v0.1 सह-डिज़ाइन किया गया रिग्रेशन बेसलाइन है; held-out सेट उसी लेखक का समय-विभाजन है) | npm पैकेज प्रकाशित नहीं करता और प्लगइन नहीं है (`private: true`), और वास्तविक पांडुलिपियों पर अंधी, निष्पक्ष सटीकता का अनुमान नहीं देता |

## संगतता

- DeepSeek Harness: `dsh-v0.3.0-rc.1` (2026-12-13 को सत्यापित)
- Node और रनटाइम आवश्यकताएँ: `package.json#engines` देखें; होस्ट अनुबंध `docs/compatibility.md` में


## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
