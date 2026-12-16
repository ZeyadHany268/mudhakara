import type { Lab } from './types';
import type { LBlock } from './lesson-types';

/** DSP practical, tasks 3 to 7, read out of the 34-page guide. Code and numbers are the guide's own. */
export const dspLab: Lab = {
    "slug": "dsp-practical",
    "num": "3-7",
    "titleAr": "العملي: التاسكات من 3 لـ 7",
    "titleEn": "DSP Practical · Tasks 3 to 7",
    "source": "ملف DSP — التاسكات من 3 لـ 7 (34 صفحة)، مبني على سليدات د. منال محسن طنطاوي (Part 2 لـ Part 6) وشيتات د. هدير السعداوي",
    "goal": "كل تاسك: الفكرة، القاعدة، مثال محلول بأرقام، الكود كامل، والغلطة اللي بتضيع الدرجة",
    "language": "Python",
    "introBlocks": [
        {
            "k": "note",
            "title": "العملي السبت 19 ديسمبر، 2:30 بعد الظهر",
            "t": "الترتيب اللي تمشي بيه: **Task 3** الأول، لأنه أساس كل حاجة بعده. بعده **Task 4**، لأن دواله قصيرة. بعده **Task 7**، لأنه أكبر درجة. بعده **Task 5**، ولو الوقت ضاق سيب **Task 6** للآخر. إنت خلّصت محاضرة 1 و 2، وتاسك 1 و 2، واللي جاي خمس تاسكات.",
            "tone": "note"
        },
        {
            "k": "stage",
            "t": "شكل ملف الإشارة"
        },
        {
            "k": "p",
            "t": "كل الإشارات في اللاب بتتخزن في ملفات نصية بنفس الشكل: أول 4 سطور هيدر، وبعدهم الصامبلز."
        },
        {
            "k": "code",
            "t": "[SignalType]     # 0 = Time domain,\n                 #     1 = Frequency domain\n[IsPeriodic]     # 0 or 1\n[N]              # samples (or freqs)\n                 # that follow\n[Index SampleAmp] # time domain:\n                  # N rows \"index amplitude\"\n                  # freq: N rows of\n                  # \"freq amp phaseShift\""
        },
        {
            "k": "p",
            "t": "مثال ملف تايم (نفس المثال اللي في ملف الـ Read ME):"
        },
        {
            "k": "code",
            "t": "0\n0\n4\n0 1\n1 2\n2 3\n3 4"
        },
        {
            "k": "stage",
            "t": "التصحيح بيشتغل إزاي"
        },
        {
            "k": "p",
            "t": "دوال التصحيح بتاعة الـ **TA** بتقرا نفس الشكل ده، وبتحسب الفرق بين كل صامبل بتاعك والصامبل المتوقع. لازم تعمل **save** لملفك بنفس الهيدر، وإلا الاختبار هيفشل حتى لو الأرقام صح."
        },
        {
            "k": "code",
            "t": "SignalSamplesAreEqual(\n    TaskName, output_file_name,\n    Your_indices, Your_samples)",
            "caption": "في ملف Task1Test.py فيه دالة بتقارن اللي إنت طلعته بالمتوقع."
        },
        {
            "k": "p",
            "t": "وبتقارن تلات حاجات:"
        },
        {
            "k": "ul",
            "items": [
                "**الطول**: عدد الصامبلز بتاعك لازم يساوي المتوقع.",
                "**الـ indices**: كل index لازم يطابق المتوقع بالظبط.",
                "**القيم**: الفرق لازم يكون أقل من `0.01` لكل صامبل."
            ]
        },
        {
            "k": "note",
            "title": "الغلطة اللي بتحصل كل سنة",
            "t": "لو عملت **moving average** ومشلت أول نقطة من غير ما تنقل الـ **index** بتاعها، الاختبار بيقولك `different indicies` والقيم أصلًا صح. خلي بالك من الـ index في كل عملية.",
            "tone": "warning"
        },
        {
            "k": "stage",
            "t": "الفريم ورك"
        },
        {
            "k": "p",
            "t": "الفريم ورك عندك فيه Menu رئيسي، وكل تاسك بيضيف Menu جواه. بعد التاسكات 3 و4 و5 و6 و7 المفروض يبقى عندك:"
        },
        {
            "k": "code",
            "t": "Main\n |-- Read signal from file\n |-- Frequency Domain   (Task 3)\n |    |-- DFT: amplitude + phase\n |    |-- Dominant frequencies\n |    |-- Modify amplitude / phase\n |    |-- Remove DC (X[0] = 0)\n |    |-- IDFT reconstruction\n |-- Time Domain     (Task 4, 5, 6)\n |    |-- Smoothing (moving average)\n |    |-- Sharpening (1st/2nd deriv)\n |    |-- Delay / advance by k\n |    |-- Fold\n |    |-- Remove DC (subtract mean)\n |    |-- Convolution\n |    |-- Correlation /\n |    |    autocorrelation\n |    |-- Time delay\n |-- Filtering           (Task 7)\n |    |-- FIR: low / high /\n |    |    band pass / band stop\n |    |-- Save coefficients to file"
        },
        {
            "k": "stage",
            "t": "الدوال المشتركة"
        },
        {
            "k": "p",
            "t": "الكود في الصفحة دي مكتوب كـ functions مستقلة، عشان تحطها جوه الفريم ورك بتاعك من غير ما تلمس اللي عملته قبل كده. الدوال المشتركة دي حطها مرة واحدة بس."
        },
        {
            "k": "code",
            "t": "import cmath, math\n\ndef read_signal(path):\n    \"\"\"Read a lab signal file: 4 header\n    lines then N rows.\"\"\"\n    with open(path) as f:\n        stype = int(f.readline())  # time\n        periodic = int(f.readline())\n        n = int(f.readline())\n        idx, samples = [], []\n        for _ in range(n):\n            parts = f.readline().split()\n            idx.append(\n                int(float(parts[0])))\n            samples.append(\n                float(parts[1]))\n    return stype, periodic, idx, samples\n\ndef write_signal(path, stype, periodic,\n                 idx, samples):\n    with open(path, \"w\") as f:\n        f.write(f\"{stype}\\n{periodic}\\n\"\n                f\"{len(samples)}\\n\")\n        for i, s in zip(idx, samples):\n            f.write(f\"{i} {s:.6f}\\n\")",
            "caption": "framework_io.py"
        },
        {
            "k": "stage",
            "t": "سبع قواعد تمشي بيها"
        },
        {
            "k": "ol",
            "items": [
                "متكتبش DFT بحلقة جوه حلقة وتستنى تخلص على `N=1001`. المصفوفة عندك `1001x1001`، خدها بالـ `numpy` أو بالمصفوفة الجاهزة.",
                "كل دالة ترجع `indices` و`samples` مع بعض، مش `samples` لوحدها.",
                "قبل أي `plot`، اطبع أول 5 قيم واتأكد إنها منطقية.",
                "الإشارة اللي بتدخل بـ `SignalType = 1` (فريكونسي) متعملهاش DFT تاني، اقراها كفريكونسي على طول.",
                "لو التاسك بيقول `normalize`، اقسم على أكبر قيمة مطلقة، مش على مجموع.",
                "احفظ كل output في ملف، ده اللي بيتصحح منه.",
                "متغيرش الـ framework اللي شغال. ضيف، ومتمسحش."
            ]
        },
        {
            "k": "stage",
            "t": "المصطلحات اللي هتشوفها كل شوية"
        },
        {
            "k": "terms",
            "items": [
                {
                    "en": "DFT",
                    "ar": "تحويل الإشارة من الزمن للتردد: N صامبل يدوك N قيمة مركبة"
                },
                {
                    "en": "IDFT",
                    "ar": "نفس التحويل بالعكس، بترجع الإشارة للزمن"
                },
                {
                    "en": "Sampling frequency (Fs)",
                    "ar": "عدد الصامبلز في الثانية، ووحدة التردد بعدها"
                },
                {
                    "en": "Nyquist",
                    "ar": "أقصى تردد ممكن تمثله = Fs/2، وفوقه بيحصل alias"
                },
                {
                    "en": "Resolution (Δf)",
                    "ar": "أقل فرق تردد تقدر تفرقه = Fs/N"
                },
                {
                    "en": "DC component",
                    "ar": "المكوّن الصفري، يعني متوسط الإشارة"
                },
                {
                    "en": "Window",
                    "ar": "دالة بتخفف أطراف الإشارة عشان تقلل الـ ripples"
                },
                {
                    "en": "Transition band",
                    "ar": "المسافة بين آخر تردد بيعدي وأول تردد بيتشال"
                },
                {
                    "en": "Stopband attenuation",
                    "ar": "قد إيه الفلتر بيضخّم في الترددات اللي بيشيلها، بالديسيبل"
                },
                {
                    "en": "Linear phase",
                    "ar": "كل الترددات بتتأخر نفس التأخير، فالشكل مبتشوهش"
                },
                {
                    "en": "Convolution",
                    "ar": "رد النظام على إشارة: قلب وضرب وجمع"
                },
                {
                    "en": "Correlation",
                    "ar": "قياس التشابه بين إشارتين عند كل إزاحة (lag)"
                }
            ]
        }
    ],
    "tasks": [
        {
            "n": 3,
            "title": "Task 3 · Frequency Domain — الـ DFT والـ IDFT",
            "blocks": [
                {
                    "k": "stage",
                    "t": "المطلوب"
                },
                {
                    "k": "p",
                    "t": "تضيف Menu اسمه **Frequency Domain** فيه:"
                },
                {
                    "k": "ol",
                    "items": [
                        "تحويل فورييه لأي إشارة داخلة، ورسم التردد مع الأمبليتيود (مطَّبع بين 0 و1) ومع الفايز، بعد ما تسأل المستخدم على الـ sampling frequency بالهيرتز.",
                        "عرض الـ **dominant frequencies**، يعني الترددات اللي الأمبليتيود بتاعها أكبر من `0.5`.",
                        "تعديل أمبليتيود وفايز أي مكوّن.",
                        "إزالة الـ **DC**، يعني `F(0) = 0`.",
                        "إعادة بناء الإشارة بالـ **IDFT**."
                    ]
                },
                {
                    "k": "key",
                    "t": "الهنت في التاسك: الـ DFT والـ IDFT متشابهين جدًا، فخليهم دالة واحدة ذكية."
                },
                {
                    "k": "stage",
                    "t": "الفكرة"
                },
                {
                    "k": "p",
                    "t": "الإشارة في الزمن عندك `x(n)`، يعني عند كل لحظة كام فولت. الـ **DFT** بيقولك العكس: كل تردد موجود في الإشارة بمقدار قد إيه، وبأي زاوية. الرقم اللي بيطلع من الـ DFT عدد مركب، والجزء الحقيقي والتخيلي مع بعض بيدوك الأمبليتيود والفايز:"
                },
                {
                    "k": "code",
                    "t": "X(k) = Σ x(n) · e^(-j2πkn/N)\n       n = 0 .. N-1\n       k = 0, 1, ..., N-1"
                },
                {
                    "k": "p",
                    "t": "وكل `k` بيمثل تردد حقيقي، والتردد ده هو:"
                },
                {
                    "k": "code",
                    "t": "f_k   = k · Fs / N\nΔf    = Fs / N\nf_max = Fs / 2   (at k = N/2)"
                },
                {
                    "k": "p",
                    "t": "Δf اسمها **resolution**، وهي أقل فرق تردد تقدر تفرقه. لو عايز تفصل بين ترددين قريبين، لازم `N` أكبر أو `Fs` أقل."
                },
                {
                    "k": "stage",
                    "t": "القاعدة"
                },
                {
                    "k": "p",
                    "t": "N صامبل حقيقي في الزمن بيدوك N قيمة مركبة في التردد، بس نصهم بس مفيد. الأمبليتيود متماثلة حول `N/2`، والفايز مضادة للتماثل. فاللي ترسمه فعليًا من `k = 0` لحد `k = N/2`، وأي كلام عن ترددات فوق `Fs/2` ملوش معنى، لأن أصل الإشارة ما كانش فيه."
                },
                {
                    "k": "p",
                    "t": "الـ **IDFT**: نفس الدالة بالعكس."
                },
                {
                    "k": "code",
                    "t": "x(n) = (1/N) Σ X(k) · e^(+j2πkn/N)\n              k = 0 .. N-1"
                },
                {
                    "k": "p",
                    "t": "الفرق بينهم حاجتين بس: إشارة الأس (سالب في الـ DFT، موجب في الـ IDFT)، والقسمة على N في الآخر. عشان كده دالة واحدة تكفي:"
                },
                {
                    "k": "code",
                    "t": "def dft_smart(x, inverse=False):\n    \"\"\"One routine for DFT and IDFT.\n    inverse=False -> forward\n    (sign = -1, no 1/N)\n    inverse=True  -> inverse\n    (sign = +1, divide by N)\"\"\"\n    N = len(x)\n    sign = 1 if inverse else -1\n    out = []\n    for k in range(N):\n        s = 0\n        for n in range(N):\n            s += x[n] * cmath.exp(\n                sign * 2j * math.pi\n                * k * n / N)\n        out.append(s)\n    if inverse:\n        out = [v / N for v in out]\n    return out"
                },
                {
                    "k": "note",
                    "title": "الغلطة",
                    "t": "لو نسيت القسمة على `N` في الـ IDFT، هترجع إشارة مكبّرة N مرة. لو الرسم طالع بقيم ضخمة، دي أول حاجة تشوفها.",
                    "tone": "warning"
                },
                {
                    "k": "stage",
                    "t": "مثال محلول"
                },
                {
                    "k": "p",
                    "t": "من شيت Lab 4: عندك `x(n) = {0, 1, 2, 3}`، والـ `Fs = 4 kHz` sampling frequency. المطلوب الـ DFT والرسم."
                },
                {
                    "k": "p",
                    "t": "**الخطوة 1**: `N = 4`، يبقى `Δf = 4000/4 = 1000 Hz`، والترددات هي 0, 1000, 2000, 3000 Hz."
                },
                {
                    "k": "p",
                    "t": "**الخطوة 2**: نحسب كل `X(k)`. بالكود طلع:"
                },
                {
                    "k": "table",
                    "head": [
                        "k",
                        "f (Hz)",
                        "X(k)",
                        "|X|",
                        "مطّبع |X|",
                        "phase"
                    ],
                    "rows": [
                        [
                            "0",
                            "0",
                            "6 + 0j",
                            "6.0000",
                            "1.0000",
                            "0°"
                        ],
                        [
                            "1",
                            "1000",
                            "-2 + 2j",
                            "2.8284",
                            "0.4714",
                            "135°"
                        ],
                        [
                            "2",
                            "2000",
                            "-2 + 0j",
                            "2.0000",
                            "0.3333",
                            "180°"
                        ],
                        [
                            "3",
                            "3000",
                            "-2 - 2j",
                            "2.8284",
                            "0.4714",
                            "-135°"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "p",
                    "t": "**الخطوة 3**: الـ dominant frequencies (أمبليتيود مطّبع أكبر من `0.5`): تردد `0 Hz` بس، بقيمة `1.0`. باقي المكونات أقل من 0.5 فمتعتبرش dominant."
                },
                {
                    "k": "p",
                    "t": "**الخطوة 4**: لو شيلنا الـ DC (`X(0) = 0`) وعملنا IDFT، الإشارة بترجع:"
                },
                {
                    "k": "code",
                    "t": "x = { -1.5, -0.5, 0.5, 1.5 }"
                },
                {
                    "k": "p",
                    "t": "وده بالظبط `x(n) - mean`، لأن المتوسط `(0+1+2+3)/4 = 1.5`. يعني إزالة الـ DC في التردد = طرح المتوسط في الزمن. لو الطالب بيقولك النتيجة دي، صح."
                },
                {
                    "k": "p",
                    "t": "**مثال تاني** من المحاضرة نفسها، ومفيد في الامتحان: `x(n) = {1, 0, 0, 1}` و`T = 125 μs` يعني `Fs = 8 kHz` و`N = 4`:"
                },
                {
                    "k": "table",
                    "head": [
                        "k",
                        "f (Hz)",
                        "X(k)",
                        "مطّبع |X|",
                        "phase"
                    ],
                    "rows": [
                        [
                            "0",
                            "0",
                            "2 + 0j",
                            "1.0000",
                            "0°"
                        ],
                        [
                            "1",
                            "2000",
                            "1 + 1j",
                            "0.7071",
                            "45°"
                        ],
                        [
                            "2",
                            "4000",
                            "0 + 0j",
                            "0.0000",
                            "-90°"
                        ],
                        [
                            "3",
                            "6000",
                            "1 - 1j",
                            "0.7071",
                            "-45°"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "note",
                    "title": "خد بالك",
                    "t": "`k=3` هو نفسه `k=1` بس من الناحية التانية (8 − 2 = 6 kHz). عشان كده بنرسم لحد `k = N/2 = 2` بس، اللي هو 4 kHz، وهو أقصى تردد في الإشارة.",
                    "tone": "note"
                },
                {
                    "k": "stage",
                    "t": "الكود"
                },
                {
                    "k": "code",
                    "t": "def amplitude_phase(X):\n    \"\"\"Amplitude (normalised to 0..1)\n    and phase in degrees.\"\"\"\n    amp = [abs(v) for v in X]\n    biggest = (max(amp) if max(amp) != 0\n               else 1.0)\n    amp_norm = [a / biggest\n                for a in amp]\n    phase = [math.degrees(\n        cmath.phase(v)) for v in X]\n    return amp, amp_norm, phase\n\ndef dominant_freqs(amp_norm, fs,\n                   thresh=0.5):\n    \"\"\"Frequencies whose normalised\n    amplitude > 0.5.\"\"\"\n    N = len(amp_norm)\n    step = fs / N\n    res = []\n    for k in range(N // 2 + 1):\n        if amp_norm[k] > thresh:\n            res.append((k * step,\n                        amp_norm[k]))\n    return res\n\ndef remove_dc_freq(X):\n    \"\"\"Removing the DC component in the\n    frequency domain = zero X(0).\"\"\"\n    X = list(X)\n    X[0] = 0\n    return X\n\ndef modify_component(X, k,\n                     new_amp=None,\n                     new_phase_deg=None):\n    \"\"\"Change amplitude and/or phase\n    of the k-th component.\"\"\"\n    v = X[k]\n    amp = (abs(v) if new_amp is None\n           else new_amp)\n    if new_phase_deg is None:\n        ph = math.degrees(\n            cmath.phase(v))\n    else:\n        ph = new_phase_deg\n    return amp * cmath.exp(\n        1j * math.radians(ph))",
                    "caption": "task3_frequency.py"
                },
                {
                    "k": "p",
                    "t": "وبكده الـ menu في التاسك 3 يبقى:"
                },
                {
                    "k": "code",
                    "t": "stype, per, idx, x = read_signal(\n    \"Signal1.txt\")\nif stype == 1:\n    print(\"Signal is already in \"\n          \"frequency domain, \"\n          \"no DFT needed\")\n    # rebuild X(k) from\n    # (freq, amp, phase) rows\nelse:\n    fs = float(input(\n        \"Sampling frequency in Hz: \"))\n    X = dft_smart(x)          # forward\n    amp, amp_norm, ph = \\\n        amplitude_phase(X)\n    print(\"dominant:\",\n          dominant_freqs(amp_norm, fs))\n    X = remove_dc_freq(X)     # DC removal\n    back = dft_smart(X, inverse=True)\n    write_signal(\"out_idft.txt\", 0, per,\n                 idx,\n                 [v.real for v in back])"
                },
                {
                    "k": "stage",
                    "t": "الأخطاء اللي بتضيع الدرجة"
                },
                {
                    "k": "ul",
                    "items": [
                        "تطّبع الأمبليتيود على المجموع بدل أكبر قيمة. المطلوب أكبر قيمة، عشان أعلى مكوّن يبقى `1`.",
                        "ترسم الفايز بالراديان من غير ما تحوّل. المطلوب درجات، و`atan2` بيرجع راديان.",
                        "تعتبر `X(0)` مكوّن ترددي عادي. `X(0)` هو الـ DC، يعني متوسط الإشارة مضروب في N.",
                        "تنسى إن الإشارة اللي جاية من ملف فريكونسي (`SignalType = 1`) مش محتاجة DFT."
                    ]
                },
                {
                    "k": "stage",
                    "t": "أسئلة بتتسأل"
                },
                {
                    "k": "ul",
                    "items": [
                        "**س: إشارة N = 8 اتسامبلت بـ 16 kHz. أقل فرق تردد تقدر تفرقه كام، وأقصى تردد حقيقي فيها كام؟** ج: `Δf = 16000/8 = 2000 Hz`، وأقصى تردد = 8000 Hz عند `k = 4`. الـ bins من 0 لـ 8 kHz بخطوة 2 kHz.",
                        "**س: ليه الـ DFT مش بيطلع نفس الـ Fourier transform؟** ج: لأن الـ DFT بياخد N صامبل بس، يعني بيقطع الإشارة (windowing)، والقطع بيدخل ترددات مش موجودة أصلًا (leakage). وكمان الـ DFT بيعيد نفسه كل N، فهو Fourier للنسخة المتكررة دوريًا من الإشارة.",
                        "**س: عدد العمليات الحسابية للـ DFT لـ N = 1000؟** ج: `N² = 1,000,000` ضربة مركبة، و`N(N-1) = 999,000` جمع مركب. وده سبب وجود الـ FFT."
                    ]
                }
            ],
            "fix": "الـ DFT بيحوّل N صامبل لـ N قيمة مركبة: أمبليتيود وفايز لكل تردد، والـ IDFT بيرجعها بالعكس بعد القسمة على N."
        },
        {
            "n": 4,
            "title": "Task 4 · Time Domain — Smoothing و Sharpening و Shift و Fold",
            "blocks": [
                {
                    "k": "stage",
                    "t": "المطلوب"
                },
                {
                    "k": "p",
                    "t": "تضيف Menu اسمه **Time Domain** فيه ست حاجات:"
                },
                {
                    "k": "ol",
                    "items": [
                        "**Smoothing**: moving average لعدد نقاط يدخله المستخدم.",
                        "**Sharpening**: المشتقة الأولى `y(n) = x(n) - x(n-1)`، والمشتقة التانية `y(n) = x(n+1) - 2x(n) + x(n-1)`.",
                        "**Delay** أو **advance** للإشارة بمقدار `k` خطوة.",
                        "**Folding** للإشارة.",
                        "**Delay** أو **advance** للإشارة المطوية.",
                        "إزالة الـ **DC** في الزمن."
                    ]
                },
                {
                    "k": "stage",
                    "t": "الفكرة"
                },
                {
                    "k": "p",
                    "t": "في المحاضرة، الترددات المنخفضة هي التغيّر البطيء في القيم، والترددات العالية هي التغيّر المفاجئ والحواف الحادة. يعني:"
                },
                {
                    "k": "ul",
                    "items": [
                        "**Smoothing** بيحافظ على الترددات المنخفضة، فبيشيل الضوضاء الحادة. تنفيذه: moving average أو low pass filter.",
                        "**Sharpening** بيحافظ على الترددات العالية، فبيبيّن الحواف. تنفيذه: مشتقة أو high pass filter."
                    ]
                },
                {
                    "k": "p",
                    "t": "والـ **DC** هو المتوسط: لو مش صفر، الإشارة بتتردد حوالين خط أفقي مش حوالين محور الصفر. إزالته في الزمن = اطرح المتوسط من كل صامبل."
                },
                {
                    "k": "stage",
                    "t": "القاعدة"
                },
                {
                    "k": "p",
                    "t": "كل عملية من دول بتغيّر طول الإشارة أو الـ indices، والـ indices هي اللي بتتصحح. اكتب على ورق قبل الكود: العملية دي هتاخد كام صامبل، وهتبدأ من index كام؟"
                },
                {
                    "k": "p",
                    "t": "**الخطوة 1**: Moving average لعدد `M` نقط:"
                },
                {
                    "k": "code",
                    "t": "y(n) = (1/M) · Σ x(n-k),  k = 0 .. M-1\n       n = M-1 ... N-1"
                },
                {
                    "k": "p",
                    "t": "الطول الجديد `N - M + 1`، وأول index هو `M-1`. مش بنلف على الأول، فمفيش صامبلات مزيّفة في البداية."
                },
                {
                    "k": "p",
                    "t": "**الخطوة 2**: المشتقة الأولى: الطول `N-1`."
                },
                {
                    "k": "code",
                    "t": "y(n) = x(n) - x(n-1) ,  n = 1 ... N-1"
                },
                {
                    "k": "p",
                    "t": "**الخطوة 3**: المشتقة التانية: الطول `N-2`."
                },
                {
                    "k": "code",
                    "t": "y(n) = x(n+1) - 2x(n) + x(n-1)\n       n = 1 ... N-2"
                },
                {
                    "k": "note",
                    "title": "خد بالك",
                    "t": "المشتقة التانية محتاجة صامبل بعد ومحتاجة صامبل قبل، عشان كده بتنقص اتنين مش واحد.",
                    "tone": "note"
                },
                {
                    "k": "p",
                    "t": "**الخطوة 4**: Shift: `y(n) = x(n-k)`. لو `k` موجب، دي تأخير (delay): الصامبلز بتتحرك لقدام في الزمن، يعني الـ indices بتزيد `k` والقيم زي ما هي. لو `k` سالب، دي تقديم (advance)."
                },
                {
                    "k": "p",
                    "t": "**الخطوة 5**: Fold: `y(n) = x(-n)`. القيم بتتعكس في الترتيب، والـ indices بتتغير إشارتها (لو الأصل من 0 لـ 5، المطوية من -5 لـ 0)."
                },
                {
                    "k": "p",
                    "t": "**الخطوة 6**: تأخير إشارة مطوية: نفّذها على مرحلتين، اطوي الأول وبعدين زوّد `k` على الـ indices. الترتيب مهم."
                },
                {
                    "k": "code",
                    "t": "y(n) = folded(n-k)\n     = x(-(n-k))\n     = x(-n+k)"
                },
                {
                    "k": "stage",
                    "t": "مثال محلول بأرقام"
                },
                {
                    "k": "p",
                    "t": "خد `x = {1, 3, 2, 5, 4, 6}` والـ indices من 0 لـ 5. المتوسط = `3.5`."
                },
                {
                    "k": "table",
                    "head": [
                        "العملية",
                        "الناتج",
                        "indices الـ"
                    ],
                    "rows": [
                        [
                            "Moving average M=3",
                            "2, 3.3333, 3.6667, 5",
                            "2 .. 5"
                        ],
                        [
                            "Moving average M=4",
                            "2.75, 3.5, 4.25",
                            "3 .. 5"
                        ],
                        [
                            "المشتقة الأولى",
                            "2, −1, 3, −1, 2",
                            "1 .. 5"
                        ],
                        [
                            "المشتقة التانية",
                            "−3, 4, −4, 3",
                            "1 .. 4"
                        ],
                        [
                            "تأخير k = 2",
                            "1, 3, 2, 5, 4, 6",
                            "2 .. 7"
                        ],
                        [
                            "تقديم k = −1",
                            "1, 3, 2, 5, 4, 6",
                            "−1 .. 4"
                        ],
                        [
                            "Fold",
                            "6, 4, 5, 2, 3, 1",
                            "−5 .. 0"
                        ],
                        [
                            "إزالة الـ DC",
                            "−2.5, −0.5, −1.5, 1.5, 0.5, 2.5",
                            "0 .. 5"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "p",
                    "t": "شوف الـ **fold**: الأصل `1, 3, 2, 5, 4, 6` عند `0..5`، والمطوية بتقرا من الآخر."
                },
                {
                    "k": "code",
                    "t": "n        0   1   2   3   4   5\nx(n)     1   3   2   5   4   6\n\nfold n  -5  -4  -3  -2  -1   0\nfold y   6   4   5   2   3   1"
                },
                {
                    "k": "p",
                    "t": "ولو عايز تأخرها `k=3`، الـ indices تبقى سالب 2 لحد 3، والقيم زي ما هي."
                },
                {
                    "k": "stage",
                    "t": "الكود"
                },
                {
                    "k": "code",
                    "t": "def moving_average(x, m):\n    \"\"\"y(n) = (1/m) * sum_{k=0}^{m-1}\n    x(n-k), for n = m-1 .. N-1\"\"\"\n    out = []\n    for n in range(m - 1, len(x)):\n        s = 0\n        for k in range(m):\n            s += x[n - k]\n        out.append(s / m)\n    return out\n\ndef sharpening_first(x):\n    \"\"\"y(n) = x(n) - x(n-1),\n    n = 1 .. N-1\"\"\"\n    out = []\n    for n in range(1, len(x)):\n        out.append(x[n] - x[n - 1])\n    return out\n\ndef sharpening_second(x):\n    \"\"\"y(n) = x(n+1) - 2x(n) + x(n-1),\n    n = 1 .. N-2\"\"\"\n    out = []\n    for n in range(1, len(x) - 1):\n        out.append(x[n + 1] - 2 * x[n]\n                   + x[n - 1])\n    return out\n\ndef shift(x, idx, k):\n    \"\"\"y(n) = x(n-k). k > 0 delays,\n    k < 0 advances.\n    Samples stay the same, only the\n    indices move.\"\"\"\n    new_idx = [i + k for i in idx]\n    return new_idx, list(x)\n\ndef fold(x, idx):\n    \"\"\"y(n) = x(-n). Flip samples,\n    negate indices, sort by index.\"\"\"\n    pairs = sorted(\n        zip([-i for i in idx], x))\n    new_idx = [p[0] for p in pairs]\n    new_samples = [p[1] for p in pairs]\n    return new_idx, new_samples\n\ndef remove_dc_time(x):\n    \"\"\"Subtract the mean.\"\"\"\n    mean = sum(x) / len(x)\n    return [v - mean for v in x]",
                    "caption": "task4_time.py"
                },
                {
                    "k": "p",
                    "t": "وفي الـ menu:"
                },
                {
                    "k": "code",
                    "t": "idx, x = read_signal(\"Signal1.txt\")[2:]\n# time domain only\nm = int(input(\n    \"Number of points for averaging: \"))\ny = moving_average(x, m)\nwrite_signal(\"out_ma.txt\", 0, 0,\n             list(range(m - 1,\n                        len(x))), y)\n\ny = sharpening_second(x)\nwrite_signal(\"out_d2.txt\", 0, 0,\n             list(range(1,\n                        len(x) - 1)), y)\n\nk = int(input(\"Delay (positive) or \"\n              \"advance (neg) by k: \"))\nidx2, y2 = shift(x, idx, k)\nwrite_signal(\"out_shift.txt\", 0, 0,\n             idx2, y2)\n\nidx3, y3 = fold(x, idx)       # fold first\nidx4, y4 = shift(y3, idx3, 3) # delay it\nwrite_signal(\"out_fold_delay.txt\", 0, 0,\n             idx4, y4)"
                },
                {
                    "k": "stage",
                    "t": "الأخطاء اللي بتضيع الدرجة"
                },
                {
                    "k": "ul",
                    "items": [
                        "تقسم على `M-1` بدل `M` في الـ moving average. ده المتوسط الحسابي مش الانحراف المعياري.",
                        "تعمل الـ moving average وتبدأ من `n = 0` بإنك تفترض إن الصامبلات اللي قبل الصفر بصفر. ده بيطلّع قيم غلط في البداية والـ indices هتبقى غلط.",
                        "تنسى إن الـ fold بيغيّر الـ indices لإشارة سالبة. لو سايبها من 0 لـ `N-1`، الرسم هيطلع مقلوب غلط.",
                        "تعمل shift قبل fold لما المطلوب تأخير إشارة مطوية."
                    ]
                },
                {
                    "k": "stage",
                    "t": "أسئلة بتتسأل"
                },
                {
                    "k": "ul",
                    "items": [
                        "**س: إشارة 10 صامبلز، عملتلها moving average بـ 4 نقط. الطول الجديد وأول index؟** ج: الطول `10 - 4 + 1 = 7`، وأول index هو 3.",
                        "**س: إشارة فيها DC = 5 وتردد 50 Hz. إيه الفرق بين إزالة الـ DC في الزمن والتردد؟** ج: مفيش فرق في النتيجة. في الزمن بتطرح المتوسط، وفي التردد بتخلي `X(0) = 0` وبعدين IDFT. الاتنين بيرجّعوا نفس الإشارة حوالين محور الصفر.",
                        "**س: ليه المشتقة التانية بتقوّي الضوضاء أكتر من الأولى؟** ج: لأن كل مشتقة عملية high pass بتضخّم التغيّر السريع. المشتقة التانية = فرق بين مشتقتين، فالضخم بيتضاعف والضوضاء الحادة بتطلع أكبر من الإشارة نفسها. عشان كده الـ sharpening بيتبعه smoothing في الصور."
                    ]
                }
            ],
            "fix": "كل عملية في الزمن بتغيّر الطول والـ indices: الـ moving average بتقص أول M-1، والمشتقة التانية بتقص اتنين، والـ fold بتقلب الإشارة والإشارة السالبة في الـ indices."
        },
        {
            "n": 5,
            "title": "Task 5 · Convolution",
            "blocks": [
                {
                    "k": "stage",
                    "t": "المطلوب"
                },
                {
                    "k": "p",
                    "t": "سطر واحد في التاسك: إن الفريم ورك يقدر يعمل **convolution** لأي إشارتين. سطر قصير، بس هو أساس التاسك 7 كله (الفلترة = convolution مع الـ coefficients)، فمتعديهوش بسرعة."
                },
                {
                    "k": "stage",
                    "t": "الفكرة"
                },
                {
                    "k": "p",
                    "t": "الـ **convolution** بيقولك: لو النظام بيرد على نبضة واحدة بـ `h(n)`، فهو هيرد على أي إشارة `x(n)` إزاي؟ الإجابة: كل صامبل في الإشارة بيعمل رد فعل، والرد الكلي هو مجموع الردود. وده بالظبط الـ convolution."
                },
                {
                    "k": "code",
                    "t": "y(n) = Σ_k x(k) · h(n-k)\n     = Σ_k h(k) · x(n-k)"
                },
                {
                    "k": "p",
                    "t": "الصيغتين نفس الحاجة (commutative)، بس التانية أسهل في الحساب لأنك بتلف على `h` وهي عادةً قصيرة."
                },
                {
                    "k": "stage",
                    "t": "القاعدة"
                },
                {
                    "k": "p",
                    "t": "الطول: لو `x` طوله `N1` و`h` طوله `N2`، فالناتج طوله `N1 + N2 - 1`. لو ناتجك بنفس طول الأصل، يبقى فيه حاجة غلط. والـ index بيبدأ من مجموع أصغر index في الاتنين."
                },
                {
                    "k": "p",
                    "t": "الخطوات الأربعة (الطريقة البيانية):"
                },
                {
                    "k": "ol",
                    "items": [
                        "**Folding**: اطوي `h(k)` حوالين الصفر، تبقى `h(-k)`.",
                        "**Shifting**: حرّكها بمقدار `n`، تبقى `h(n-k)`.",
                        "**Multiplication**: اضرب كل صامبل في `x(k)` في اللي قصاده.",
                        "**Summation**: اجمع، وده `y(n)` عند اللحظة دي. كرر لكل `n`."
                    ]
                },
                {
                    "k": "note",
                    "title": "من المحاضرة",
                    "t": "الـ convolution هو cross-correlation لإشارة مع معكوس التانية. عشان كده الاتنين بيتحلوا بنفس الطريقة تقريبًا.",
                    "tone": "note"
                },
                {
                    "k": "stage",
                    "t": "مثال محلول"
                },
                {
                    "k": "p",
                    "t": "**مثال 1**: `x = {1, 2, 3}` و`h = {1, 1, 1}`. الطول المتوقع: `3 + 3 - 1 = 5`."
                },
                {
                    "k": "table",
                    "head": [
                        "n",
                        "الحساب",
                        "y(n)"
                    ],
                    "rows": [
                        [
                            "0",
                            "1×1",
                            "1"
                        ],
                        [
                            "1",
                            "1×2 + 1×1",
                            "3"
                        ],
                        [
                            "2",
                            "1×3 + 1×2 + 1×1",
                            "6"
                        ],
                        [
                            "3",
                            "1×3 + 1×2",
                            "5"
                        ],
                        [
                            "4",
                            "1×3",
                            "3"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "p",
                    "t": "**مثال 2**: `x = {1, 2, 3, 4}` و`h = {2, 1, 1}`. الطول: `4 + 3 - 1 = 6`."
                },
                {
                    "k": "code",
                    "t": "y = { 2, 5, 9, 13, 7, 4 }"
                },
                {
                    "k": "p",
                    "t": "اتأكدت من المثالين بالكود وبـ `numpy.convolve`، ونفس النتيجة."
                },
                {
                    "k": "stage",
                    "t": "الكود"
                },
                {
                    "k": "code",
                    "t": "def convolve(x, h):\n    \"\"\"y(n) = sum_k x(k) h(n-k);\n    result length = len(x) + len(h) - 1\"\"\"\n    n1, n2 = len(x), len(h)\n    y = [0.0] * (n1 + n2 - 1)\n    for n in range(len(y)):\n        s = 0.0\n        for k in range(n1):\n            j = n - k\n            if 0 <= j < n2:\n                s += x[k] * h[j]\n        y[n] = s\n    return y",
                    "caption": "task5_convolution.py"
                },
                {
                    "k": "p",
                    "t": "ولو حابب تختصرها بـ numpy (أسرع وأقصر، ومسموحة):"
                },
                {
                    "k": "code",
                    "t": "import numpy as np\ny = np.convolve(x, h)   # same result"
                },
                {
                    "k": "p",
                    "t": "وفي الـ menu: اسأل على الإشارتين، اقرا الاتنين من ملفاتهم، اعمل convolution، واحفظ الناتج في ملف بـ `SignalType = 0` والـ indices من `min(i1) + min(i2)` لآخر صامبل. وارسم `x` و`h` و`y` على نفس الشاشة، ده اللي بيسألوا عليه في المناقشة."
                },
                {
                    "k": "stage",
                    "t": "الأخطاء اللي بتضيع الدرجة"
                },
                {
                    "k": "ul",
                    "items": [
                        "تخلط بين convolution و correlation. الـ convolution بيقلب الإشارة، الـ correlation مبيقلبهاش.",
                        "تطلع الناتج بنفس طول المدخلات. الطول `N1+N2-1`.",
                        "تبدأ الـ indices من صفر لما الإشارتين أصلًا عندهم indices سالبة أو مش بادئة من صفر."
                    ]
                },
                {
                    "k": "stage",
                    "t": "أسئلة بتتسأل"
                },
                {
                    "k": "ul",
                    "items": [
                        "**س: إشارة طولها 100 ونظام طوله 20. طول الخرج؟** ج: `100 + 20 - 1 = 119` صامبل.",
                        "**س: لو h = {1}، الناتج إيه؟** ج: `y = x` بالظبط. الـ impulse هو العنصر المحايد في الـ convolution.",
                        "**س: إزاي الـ convolution بيربط بين الزمن والتردد؟** ج: الـ convolution في الزمن = ضرب في التردد: `y = x * h` يعني `Y(k) = X(k) · H(k)`. ده اللي بيخلي الفلترة أسهل في التردد، وده أساس الـ fast convolution بالـ FFT."
                    ]
                }
            ],
            "fix": "طول الخرج دايماً N1 + N2 - 1، والـ indices بتبدأ من مجموع أصغر index في الإشارتين، والـ convolution بيقلب الإشارة والـ correlation لأ."
        },
        {
            "n": 6,
            "title": "Task 6 · Correlation — Cross و Auto و Time delay",
            "blocks": [
                {
                    "k": "stage",
                    "t": "المطلوب"
                },
                {
                    "k": "ol",
                    "items": [
                        "حساب **normalized cross-correlation** لإشارتين، أو **normalized autocorrelation** لإشارة واحدة.",
                        "حساب **normalized cross-correlation** لإشارتين دوريتين، ومش شرط نفس الطول.",
                        "**Time delay analysis**: عندك إشارتين دوريتين والـ sampling period، طلّع التأخير بينهم تقريبيًا."
                    ]
                },
                {
                    "k": "stage",
                    "t": "الفكرة"
                },
                {
                    "k": "p",
                    "t": "الـ **correlation** بيقيس التشابه بين إشارتين، مش الرد زي الـ convolution. لو الإشارتين متشابهين، حاصل الضرب النقطي بتاعهم كبير. لو مالهمش علاقة، بيقرب من الصفر."
                },
                {
                    "k": "code",
                    "t": "r12(j) = Σ_n x1(n) · x2(n - j)"
                },
                {
                    "k": "p",
                    "t": "و`j` اسمه الـ **lag**: إزاحة إشارة على التانية. بتلف على كل الـ lags وتشوف فين التشابه أكبر."
                },
                {
                    "k": "p",
                    "t": "**التطبيع** (وده اللي التاسك طالبه): لو ضربت إشارة في 10، الـ correlation بيبقى أكبر 10 مرات، مع إن التشابه هو هو. الحل:"
                },
                {
                    "k": "code",
                    "t": "ρ12(j) = r12(j) / √( r11(0) · r22(0) )\nr11(0) = Σ x1²"
                },
                {
                    "k": "p",
                    "t": "والنتيجة دايمًا بين -1 و+1: `+1` تشابه كامل وفي نفس الاتجاه، `-1` تشابه كامل بس معاكس (antiphase)، `0` مفيش علاقة خالص."
                },
                {
                    "k": "note",
                    "title": "خد بالك من صيغة المحاضرة",
                    "t": "في سليد 17 الصيغة مكتوبة وفيها `1/N` جوه الجذر. لو استخدمتها كده مع إشارتين مختلفتين في الطاقة، ممكن تطلع قيمة أكبر من 1، وده غلط رياضيًا. الصيغة اللي بتضمن النتيجة بين -1 و+1 هي اللي فوق (سليد 16)، ودي اللي في الكود.",
                    "tone": "warning"
                },
                {
                    "k": "stage",
                    "t": "القاعدة"
                },
                {
                    "k": "p",
                    "t": "الـ **autocorrelation**: لو `x1 = x2 = x`، تبقى تشابه الإشارة مع نفسها مزحزحة. خصائصها:"
                },
                {
                    "k": "ul",
                    "items": [
                        "أكبر قيمة عند `lag = 0` (تطابق كامل)، وبتساوي 1 بعد التطبيع.",
                        "متماثلة: `r(j) = r(-j)`.",
                        "للإشارة الدورية، بتتكرر عند `0, N, 2N`، وده اللي بيستخدم لاستخراج الـ period."
                    ]
                },
                {
                    "k": "stage",
                    "t": "مثال محلول"
                },
                {
                    "k": "p",
                    "t": "**إشارتين دوريتين بطولين مختلفين (مثال الشيت)**: خد `a = {4, 3, 1, 6}` و`b = {5, 2, 3}`. بنحط `b` تحت `a` ونزحزحها خطوة كل lag، والقيمة في آخر عمود:"
                },
                {
                    "k": "table",
                    "head": [
                        "lag",
                        "مزححة b",
                        "a",
                        "r(j)"
                    ],
                    "rows": [
                        [
                            "0",
                            "3 5 2 3",
                            "4 3 1 6",
                            "47"
                        ],
                        [
                            "1",
                            "5 2 3 5",
                            "4 3 1 6",
                            "59"
                        ],
                        [
                            "2",
                            "2 3 5 2",
                            "4 3 1 6",
                            "34"
                        ],
                        [
                            "3",
                            "3 5 2 3",
                            "4 3 1 6",
                            "47"
                        ],
                        [
                            "4",
                            "5 2 3 5",
                            "4 3 1 6",
                            "59"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "p",
                    "t": "القيم بتتكرر كل 3 lags. وده بالظبط المشكلة اللي المحاضرة بتقولها: الناتج بيبقى دوري بفترة الأقصر (طولها 3)، فمش بيمثل الدورية الكاملة للأطول (طولها 4)، وبالتالي الناتج مش كامل. عشان كده في الإشارات الدورية لازم تاخد نفس الطول أو مضاعف مشترك."
                },
                {
                    "k": "note",
                    "title": "ملاحظة",
                    "t": "الشيت بيبدأ العد من lag 0 بعد أول شيفت. لو حسبتها بالتعريف `r(j) = Σ a(n) b(n-j)` هتطلع 59, 47, 34 بنفس الترتيب الدوري. الكود تحت فيه `start_shift` عشان يطابق أرقام الشيت بالظبط.",
                    "tone": "note"
                },
                {
                    "k": "p",
                    "t": "**Time delay**: لو عندك إشارة بترسلها وأخرى بترجع متأخرة (زي الرادار في المحاضرة)، اعمل cross-correlation، وخد الـ lag اللي عنده أعلى قيمة. التأخير بالثواني:"
                },
                {
                    "k": "code",
                    "t": "delay = j_peak · T = j_peak / Fs"
                },
                {
                    "k": "p",
                    "t": "**مثال متحقق بالكود**: إشارة `sin(2π·3·n·T)` بـ `Fs = 100 Hz` و20 صامبل، ونسخة منها متأخرة 3 صامبلز. الـ correlation طلع أعلى قيمة عند `j = 3`، يبقى التأخير `3/100 = 0.03 s`."
                },
                {
                    "k": "stage",
                    "t": "الكود"
                },
                {
                    "k": "code",
                    "t": "def cross_correlation(x1, x2):\n    \"\"\"r12(j) = sum_n x1(n) * x2(n-j),\n    positive lags 0..N-1\"\"\"\n    N = len(x1)\n    out = []\n    for j in range(N):\n        s = 0.0\n        for n in range(N):\n            m = n - j\n            if 0 <= m < len(x2):\n                s += x1[n] * x2[m]\n        out.append(s)\n    return out\n\ndef normalized_cross(x1, x2):\n    \"\"\"rho(j) = r12(j) / sqrt(r11(0)\n    * r22(0)), always in [-1, 1]\"\"\"\n    r = cross_correlation(x1, x2)\n    e1 = sum(v * v for v in x1)\n    e2 = sum(v * v for v in x2)\n    den = math.sqrt(e1 * e2)\n    if den == 0:\n        return [0.0 for _ in r]\n    return [v / den for v in r]\n\ndef autocorrelation(x):\n    \"\"\"Correlation of a signal with\n    itself: max at lag 0.\"\"\"\n    return cross_correlation(x, x)\n\ndef cross_correlation_periodic(\n        a, b, start_shift=1):\n    \"\"\"Periodic cross-correlation,\n    different lengths.\n    b is repeated periodically to the\n    length of a, then shifted by one\n    more lag each step (start_shift=1\n    matches the sheet's numbering).\"\"\"\n    L = len(a)\n    out = []\n    for j in range(L):\n        s = 0.0\n        for n in range(L):\n            k = (n + j - start_shift) \\\n                % len(b)\n            s += a[n] * b[k]\n        out.append(s)\n    return out\n\ndef time_delay(x1, x2, fs):\n    \"\"\"Returns (delay in samples, delay\n    in seconds).\n    If x2(n) = x1(n - D) the peak of\n    r12(j) is at j = -D.\"\"\"\n    N = len(x1)\n    lags, vals = [], []\n    for j in range(-(N - 1), N):\n        s = 0.0\n        for n in range(N):\n            m = n - j\n            if 0 <= m < len(x2):\n                s += x1[n] * x2[m]\n        lags.append(j)\n        vals.append(s)\n    best = max(range(len(vals)),\n               key=lambda i: abs(vals[i]))\n    D = -lags[best]\n    return D, D / fs",
                    "caption": "task6_correlation.py"
                },
                {
                    "k": "p",
                    "t": "والتحقق من مثال الشيت ومثال التأخير:"
                },
                {
                    "k": "code",
                    "t": "a = [4, 3, 1, 6]\nb = [5, 2, 3]\nprint(cross_correlation_periodic(a, b))\n# [47, 59, 34, 47]\n\nfs = 100.0\nT = 1 / fs\ns1 = [round(math.sin(2 * math.pi * 3\n                     * n * T), 6)\n      for n in range(20)]\ns2 = [0.0] * 3 + s1[:17]\n# s1 delayed by 3 samples\nprint(time_delay(s1, s2, fs))\n# (3, 0.03)"
                },
                {
                    "k": "stage",
                    "t": "الأخطاء اللي بتضيع الدرجة"
                },
                {
                    "k": "ul",
                    "items": [
                        "تنسى التطبيع، فالمقارنة بين إشارتين بطاقتين مختلفتين تبقى غلط.",
                        "تاخد الـ lag بإشارة غلط. لو `x2` متأخرة عن `x1`، الـ peak بيطلع عند lag سالب في تعريف `x1(n)x2(n-j)`. عشان كده دالة `time_delay` بترجع `-j`.",
                        "تعمل correlation لإشارتين دوريتين بطولين مختلفين من غير ما تمد الأقصر دوريًا، فالنتيجة بتبقى ناقصة.",
                        "تحسب التأخير بالـ lag نفسه وتنسى تضربه في `T`."
                    ]
                },
                {
                    "k": "stage",
                    "t": "أسئلة بتتسأل"
                },
                {
                    "k": "ul",
                    "items": [
                        "**س: autocorrelation لإشارة دورية طول دورتها 8. فين القمم؟** ج: عند `0, 8, 16, ...` يعني كل مضاعف للدورة. المسافة بين قمتين = الدورة.",
                        "**س: إشارتين متطابقتين بس واحدة معكوسة الإشارة. الـ normalized correlation؟** ج: `-1` عند lag الصفر. لو عايز تتأكد إنهم نفس الشكل، خد القيمة المطلقة.",
                        "**س: عندك Fs = 8 kHz وأعلى correlation عند lag = 12. التأخير كام؟** ج: `12 / 8000 = 1.5 ms`."
                    ]
                }
            ],
            "fix": "الـ correlation بيقيس التشابه عند كل lag: لازم تطبيع بالقسمة على جذر حاصل ضرب الطاقتين، والقمة بتديك التأخير بالصامبلز، واضربها في T تطلع بالثواني."
        },
        {
            "n": 7,
            "title": "Task 7 · Filtering — تصميم FIR بالـ Window Method",
            "blocks": [
                {
                    "k": "stage",
                    "t": "المطلوب"
                },
                {
                    "k": "p",
                    "t": "تضيف في **Time Domain** خاصية **filtering** بـ FIR. البرنامج يسأل المستخدم على:"
                },
                {
                    "k": "ul",
                    "items": [
                        "الإشارة الداخلة (من ملف).",
                        "نوع الفلتر: `low` / `high` / `band pass` / `band stop`.",
                        "الـ **specifications**: الـ sampling frequency، والـ cutoff (أو `f1` و`f2` للـ band)، والـ stop attenuation `δs`، وعرض الـ transition band."
                    ]
                },
                {
                    "k": "p",
                    "t": "وبعدين: تختار الـ window المناسب، تحسب الـ `h(n)` impulse response، تحسب `N`، تحسب الـ coefficients، تعمل convolution للإشارة معاهم، ترسم الناتج، وتحفظ الـ coefficients في ملف نصي."
                },
                {
                    "k": "note",
                    "title": "الملاحظات اللي في التاسك نفسه (دي اللي بيتصحح عليها)",
                    "t": "عدّل الترددات بنص الـ transition band عشان تناسب الـ window method. طبّع الترددات بالقسمة على الـ sampling frequency بعد ما تاخدها من المستخدم. الـ coefficients متماثلة، و`N` لازم تبقى فردية (type 1).",
                    "tone": "note"
                },
                {
                    "k": "stage",
                    "t": "الفكرة"
                },
                {
                    "k": "p",
                    "t": "الفلتر المثالي (ideal) عنده استجابة ترددية مستطيلة: بيعدي كل حاجة لحد الـ cutoff وفجأة بيقطع. لو عكستها بالـ IDFT، بتطلع `hd(n)` طويلة النهائية، فيها ripples ومتماثلة. عشان ننفذها، بنقطعها عند `N` ونضربها في window بيخفف الأطراف."
                },
                {
                    "k": "p",
                    "t": "القطع لوحده بيعمل ripples (**Gibbs**). الـ window بتحل ده، بس بتوسّع الـ transition band. فالمقايضة: window أحسن = attenuation أحسن، بس transition أوسع (يعني `N` أكبر)."
                },
                {
                    "k": "stage",
                    "t": "القاعدة"
                },
                {
                    "k": "p",
                    "t": "أربع خطوات بس: حدد `hd(n)` المثالي، اختار الـ window من الـ attenuation، احسب `N` من عرض الـ transition، واضرب `h(n) = hd(n) · w(n)`. أي حاجة تانية تفاصيل."
                },
                {
                    "k": "p",
                    "t": "**الجدول اللي بيتسأل عليه: `hd(n)` لكل نوع**"
                },
                {
                    "k": "table",
                    "head": [
                        "النوع",
                        "hd(0)",
                        "hd(n), n ≠ 0"
                    ],
                    "rows": [
                        [
                            "Lowpass",
                            "2f_c",
                            "2f_c · sin(nω_c)/(nω_c)"
                        ],
                        [
                            "Highpass",
                            "1 - 2f_c",
                            "-2f_c · sin(nω_c)/(nω_c)"
                        ],
                        [
                            "Bandpass",
                            "2(f2 - f1)",
                            "2f2·sin(nω2)/(nω2) - 2f1·sin(nω1)/(nω1)"
                        ],
                        [
                            "Bandstop",
                            "1 - 2(f2 - f1)",
                            "2f1·sin(nω1)/(nω1) - 2f2·sin(nω2)/(nω2)"
                        ]
                    ],
                    "ltr": true,
                    "caption": "كل الترددات هنا مطّبعة: f = F_Hz / Fs، و ω = 2πf. دي Table 2 في المحاضرة."
                },
                {
                    "k": "p",
                    "t": "**الجدول التاني: الـ windows**"
                },
                {
                    "k": "table",
                    "head": [
                        "Window",
                        "Transition width",
                        "Stopband atten (dB)",
                        "w(n)"
                    ],
                    "rows": [
                        [
                            "Rectangular",
                            "0.9/N",
                            "21",
                            "1"
                        ],
                        [
                            "Hanning",
                            "3.1/N",
                            "44",
                            "0.5 + 0.5cos(2πn/N)"
                        ],
                        [
                            "Hamming",
                            "3.3/N",
                            "53",
                            "0.54 + 0.46cos(2πn/N)"
                        ],
                        [
                            "Blackman",
                            "5.5/N",
                            "74",
                            "0.42 + 0.5cos(2πn/N) + 0.08cos(4πn/N)"
                        ]
                    ],
                    "ltr": true,
                    "caption": "دي Table 3 في المحاضرة. في الجدول n بتتحسب من مركز الـ window (من -(N-1)/2 لـ +(N-1)/2). في الكود بنكتبها بالصيغة المكافئة اللي بتبدأ من n = 0: 0.54 - 0.46cos(2πn/(N-1))، ونفس القيم بالظبط."
                },
                {
                    "k": "p",
                    "t": "**خطوات التصميم بالترتيب**"
                },
                {
                    "k": "ol",
                    "items": [
                        "اختار الـ window من الـ stopband attenuation المطلوبة: لو `δs` أكبر من 53 dB يبقى Blackman، لو أكبر من 44 يبقى Hamming، وهكذا.",
                        "احسب `Δf` المطّبع = عرض الـ transition band بالهيرتز ÷ `Fs`.",
                        "احسب `N` = (رقم الـ window من الجدول) ÷ `Δf`، وقرّبه لفوق ولو طلع زوجي زوّده 1 عشان يبقى فردي (type 1).",
                        "عدّل الـ cutoff: للـ lowpass `f'c = fc + Δf/2` وللـ highpass `f'c = fc - Δf/2`. السبب: الـ window بتلوي الحافة، فبنحطها في نص الـ transition band.",
                        "احسب `hd(n)` من الجدول فوق، و`w(n)`، واضربهم: `h(n) = hd(n)w(n)` لـ n من -(N-1)/2 لـ (N-1)/2.",
                        "اعمل convolution للإشارة مع `h`، وارسم، واحفظ الـ coefficients."
                    ]
                },
                {
                    "k": "stage",
                    "t": "مثال محلول كامل"
                },
                {
                    "k": "p",
                    "t": "المطلوب FIR lowpass بالمواصفات دي (نفس مثال المحاضرة):"
                },
                {
                    "k": "table",
                    "head": [
                        "المواصفة",
                        "القيمة"
                    ],
                    "rows": [
                        [
                            "passband edge frequency",
                            "1.5 kHz"
                        ],
                        [
                            "transition width",
                            "0.5 kHz"
                        ],
                        [
                            "stopband attenuation",
                            "> 50 dB"
                        ],
                        [
                            "sampling frequency",
                            "8 kHz"
                        ]
                    ],
                    "ltr": false
                },
                {
                    "k": "p",
                    "t": "**الخطوة 1**: عايزين stopband attenuation أكبر من 50 dB. الـ Hanning بتدي 44 dB (مش كفاية)، والـ Hamming بتدي 53 dB (كفاية)، فبنختار Hamming."
                },
                {
                    "k": "p",
                    "t": "**الخطوة 2**: Δf:"
                },
                {
                    "k": "code",
                    "t": "Δf = 0.5 / 8 = 0.0625"
                },
                {
                    "k": "p",
                    "t": "**الخطوة 3**: N: لازم يكون فردي (type 1)، يعني n من -26 لـ 26."
                },
                {
                    "k": "code",
                    "t": "N = 3.3 / 0.0625 = 52.8 -> 53"
                },
                {
                    "k": "p",
                    "t": "**الخطوة 4**: الـ cutoff المعدّل: نزوّد نص عرض الـ transition، وبعدين نطبّعه على الـ Fs."
                },
                {
                    "k": "code",
                    "t": "f'c = 1.5 + 0.25 = 1.75 kHz\nfc  = 1.75 / 8 = 0.21875"
                },
                {
                    "k": "p",
                    "t": "**الخطوة 5**: الـ coefficients (متحسوبة بالكود):"
                },
                {
                    "k": "table",
                    "head": [
                        "n",
                        "hd(n)",
                        "w(n)",
                        "h(n)"
                    ],
                    "rows": [
                        [
                            "0",
                            "0.437500",
                            "1.000000",
                            "0.437500"
                        ],
                        [
                            "±1",
                            "0.312190",
                            "0.996650",
                            "0.311147"
                        ],
                        [
                            "±2",
                            "0.060910",
                            "0.986630",
                            "0.060092"
                        ],
                        [
                            "±26",
                            "-0.011320",
                            "0.080000",
                            "-0.000905"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "p",
                    "t": "ومجموع الـ coefficients = `0.9996`، يعني قريب من 1، وده المطلوب: الفلتر بيعدي الـ DC من غير ما يكّبره أو يصغّره. والتماثل متحقق: `h(-n) = h(n)`."
                },
                {
                    "k": "note",
                    "title": "لو الأرقام مختلفة شوية عن السلايد",
                    "t": "السلايد بيقرّب في كل خطوة وبيستخدم `w(n) = 0.54 + 0.46cos(2πn/53)` (مقام 53 مش 52)، فبيطلع `h(1) = 0.31119` و`h(26) = 0.000913`. الفرق في الرقم الرابع العشري، ومش بيأثر. اللي يهم في التصحيح: `N` فردية، التماثل، والـ cutoff المعدّل.",
                    "tone": "note"
                },
                {
                    "k": "p",
                    "t": "**التحقق إن الفلتر شغال فعلًا**: عملت إشارة فيها 500 Hz و3000 Hz على `Fs = 8 kHz`، وفلترتها بالـ coefficients اللي فوق. النتيجة:"
                },
                {
                    "k": "table",
                    "head": [
                        "المكوّن",
                        "قبل الفلترة",
                        "بعد الفلترة"
                    ],
                    "rows": [
                        [
                            "500 Hz (في الـ passband)",
                            "1.000",
                            "0.951"
                        ],
                        [
                            "3000 Hz (في الـ stopband)",
                            "1.000",
                            "0.001"
                        ]
                    ],
                    "ltr": false,
                    "caption": "يعني التردد اللي تحت 1.75 kHz عدّى شبه زي ما هو، واللي فوق اتشال. ده الفلتر بيعمل إيه بالظبط."
                },
                {
                    "k": "stage",
                    "t": "الكود"
                },
                {
                    "k": "code",
                    "t": "WINDOWS = {\n    \"rectangular\": (0.9, 21),\n    \"hanning\": (3.1, 44),\n    \"hamming\": (3.3, 53),\n    \"blackman\": (5.5, 74),\n}\n# name: (transition factor, stopband dB)\n\ndef choose_window(stop_atten_db):\n    \"\"\"Pick the first window that meets\n    the stopband attenuation.\"\"\"\n    for name in [\"rectangular\", \"hanning\",\n                 \"hamming\", \"blackman\"]:\n        if WINDOWS[name][1] \\\n                >= stop_atten_db:\n            return name\n    return \"blackman\"\n\ndef window_values(name, N):\n    \"\"\"w(n) for n = 0..N-1, N odd,\n    max at the centre.\n    hamming = 0.54 - 0.46 cos(\n        2 pi n/(N-1)), the same as\n    0.54 + 0.46 cos with n measured\n    from the centre.\"\"\"\n    M = N - 1\n    w = []\n    for n in range(N):\n        if name == \"rectangular\":\n            v = 1.0\n        elif name == \"hanning\":\n            v = 0.5 - 0.5 * math.cos(\n                2 * math.pi * n / M)\n        elif name == \"hamming\":\n            v = 0.54 - 0.46 * math.cos(\n                2 * math.pi * n / M)\n        else:\n            v = (0.42 - 0.5 * math.cos(\n                    2 * math.pi * n / M)\n                 + 0.08 * math.cos(\n                    4 * math.pi * n / M))\n        w.append(v)\n    return w\n\ndef ideal_lowpass(fc_norm, N):\n    \"\"\"hd(n) = 2 fc sin(n wc)/(n wc),\n    hd(0) = 2 fc\"\"\"\n    M = (N - 1) // 2\n    hd = []\n    for n in range(-M, M + 1):\n        if n == 0:\n            hd.append(2 * fc_norm)\n        else:\n            wc = 2 * math.pi * fc_norm\n            hd.append(2 * fc_norm\n                      * math.sin(n * wc)\n                      / (n * wc))\n    return hd\n\ndef ideal_highpass(fc_norm, N):\n    M = (N - 1) // 2\n    hd = []\n    for n in range(-M, M + 1):\n        if n == 0:\n            hd.append(1 - 2 * fc_norm)\n        else:\n            wc = 2 * math.pi * fc_norm\n            hd.append(-2 * fc_norm\n                      * math.sin(n * wc)\n                      / (n * wc))\n    return hd",
                    "caption": "task7_fir.py"
                },
                {
                    "k": "code",
                    "t": "def ideal_bandpass(f1_norm, f2_norm, N):\n    M = (N - 1) // 2\n    hd = []\n    for n in range(-M, M + 1):\n        if n == 0:\n            hd.append(\n                2 * (f2_norm - f1_norm))\n        else:\n            w1 = 2 * math.pi * f1_norm\n            w2 = 2 * math.pi * f2_norm\n            hd.append(\n                2 * f2_norm * math.sin(\n                    n * w2) / (n * w2)\n                - 2 * f1_norm * math.sin(\n                    n * w1) / (n * w1))\n    return hd\n\ndef ideal_bandstop(f1_norm, f2_norm, N):\n    M = (N - 1) // 2\n    hd = []\n    for n in range(-M, M + 1):\n        if n == 0:\n            hd.append(1 - 2 * (\n                f2_norm - f1_norm))\n        else:\n            w1 = 2 * math.pi * f1_norm\n            w2 = 2 * math.pi * f2_norm\n            hd.append(\n                2 * f1_norm * math.sin(\n                    n * w1) / (n * w1)\n                - 2 * f2_norm * math.sin(\n                    n * w2) / (n * w2))\n    return hd\n\ndef fir_design(kind, fs, stop_atten_db,\n               f_pass=None, f_stop=None,\n               f1=None, f2=None):\n    \"\"\"kind: 'low' | 'high' | 'bandpass'\n    | 'bandstop'. Frequencies in Hz.\"\"\"\n    wname = choose_window(stop_atten_db)\n    if kind in (\"low\", \"high\"):\n        df_hz = abs(f_stop - f_pass)\n    else:\n        df_hz = abs(f1 - f2)\n    df = df_hz / fs\n    N = int(math.ceil(\n        WINDOWS[wname][0] / df))\n    if N % 2 == 0:\n        N += 1          # type 1: N odd\n    if kind == \"low\":\n        fc = (f_pass + df_hz / 2) / fs\n        hd = ideal_lowpass(fc, N)\n    elif kind == \"high\":\n        fc = (f_pass - df_hz / 2) / fs\n        hd = ideal_highpass(fc, N)\n    elif kind == \"bandpass\":\n        fc = ((f1 + f2) / 2) / fs\n        hd = ideal_bandpass(\n            f1 / fs, f2 / fs, N)\n    else:\n        fc = ((f1 + f2) / 2) / fs\n        hd = ideal_bandstop(\n            f1 / fs, f2 / fs, N)\n    w = window_values(wname, N)\n    h = [a * b for a, b in zip(hd, w)]\n    return {\"window\": wname, \"N\": N,\n            \"fc\": fc, \"h\": h}",
                    "caption": "task7_fir.py (تكملة)"
                },
                {
                    "k": "p",
                    "t": "والاستخدام في الـ menu:"
                },
                {
                    "k": "code",
                    "t": "r = fir_design(\"low\", fs=8000,\n               stop_atten_db=50,\n               f_pass=1500, f_stop=2000)\nprint(r[\"window\"], r[\"N\"],\n      round(r[\"fc\"], 5))\n# hamming 53 0.21875\n\ny = convolve(x, r[\"h\"])  # filter signal\nwrite_signal(\"out_fir.txt\", 0, 0,\n             list(range(len(y))), y)\n\nwith open(\"coeffs.txt\", \"w\") as f:\n    # save the coefficients\n    for i, c in enumerate(r[\"h\"]):\n        f.write(f\"{i - (r['N'] - 1) // 2}\"\n                f\" {c:.8f}\\n\")"
                },
                {
                    "k": "stage",
                    "t": "الأخطاء اللي بتضيع الدرجة"
                },
                {
                    "k": "ul",
                    "items": [
                        "تنسى تقسيم الترددات على `Fs`. لو دخّلت 1500 على طول، الـ N والـ cutoff هيطلعوا أرقام ملهاش معنى.",
                        "تنسى نص الـ transition band، فالفلتر يبقى مزحزح والحافة تغلط.",
                        "تطلع N زوجية. type 1 محتاج N فردية، وإلا التماثل يختلف والـ phase response يتغير.",
                        "تعمل convolution مع `hd` من غير الـ window. ده مش فلتر، ده استجابة مثالية مقطوعة عند N وهتطلع ripples كبيرة.",
                        "تنسى تحفظ الـ coefficients في ملف، والتاسك طالبه صريح."
                    ]
                },
                {
                    "k": "stage",
                    "t": "أسئلة بتتسأل"
                },
                {
                    "k": "ul",
                    "items": [
                        "**س: عايز stopband attenuation 60 dB و transition band 1 kHz على Fs = 10 kHz. الـ window و N كام؟** ج: 60 dB أكبر من 53، فالتختار Blackman. `Δf = 1000/10000 = 0.1`، `N = 5.5/0.1 = 55`، فردية أصلًا فتفضل 55.",
                        "**س: ليه بنعدّل الـ cutoff بـ Δf/2 مش بنسيبه زي ما هو؟** ج: لأن الـ window بتلوي الحافة وتوسّع الانتقال من الجهتين. فبنحط الـ cutoff في نص الـ transition band عشان الفلتر يعدي لحد الـ passband المطلوب ويقطع من الـ stopband المطلوب، مش من نصهم.",
                        "**س: إيه ميزة FIR الأساسية على IIR؟** ج: الـ linear phase: لو الـ coefficients متماثلة، كل الترددات بتتأخر بنفس المقدار، فمفيش phase distortion. وكمان FIR مستقر دايمًا لأن مفيش feedback. التمن: بيحتاج N أكبر لنفس المواصفات."
                    ]
                }
            ],
            "fix": "FIR بالـ window: اختار الـ window من الـ attenuation، احسب N من Δf المطّبع وزوّدها لفردية، حرّك الـ cutoff بـ Δf/2، واضرب hd(n) في w(n)."
        }
    ],
    "gotchas": [
        "كل دالة بترجع `indices` و`samples`، والـ indices صح مع كل عملية.",
        "كل output متحفظ في ملف بنفس هيدر الـ signal file.",
        "الـ plots فيها عنوان ومحورين مسميين (frequency vs amplitude، frequency vs phase).",
        "الـ FIR: الـ N فردية، الـ coefficients متماثلة، ومجموعها قريب من 1، ومحفوظة في ملف.",
        "جرّب على Signal1 وSignal2 وSignal3، مش على إشارة واحدة بس.",
        "في المناقشة: ليه بتطبع الأمبليتيود؟ عشان أعلى مكوّن يبقى 1، والمقارنة تبقى بين أشكال مش بين مقادير.",
        "في المناقشة: إيه الفرق بين smoothing وsharpening؟ الأول low pass بيحافظ على الترددات الواطية، التاني high pass بيحافظ على الحواف.",
        "في المناقشة: ليه الـ window بتقلل الـ ripples؟ لأنها بتخفف أطراف الـ impulse response، فالقطع بيبقى أقل حدة، فالجيبس بيقل. التمن إن الـ transition band بيوسع.",
        "في المناقشة: إمتى تستخدم FIR وإمتى IIR؟ FIR لو محتاج linear phase أو استقرار مضمون، IIR لو محتاج cutoff حاد بـ coefficients قليلة."
    ]
};
