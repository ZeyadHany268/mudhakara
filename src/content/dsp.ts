import type { Lab } from './types';
import type { LBlock } from './lesson-types';

/**
 * DSP practical, tasks 3 to 7. Every signature, line and number here is taken from
 * signal_framework (app.py, signal_file.py, operations.py, frequency_domain.py,
 * quantization.py, run_tests.py), and every printed line was produced by running it.
 */
export const dspLab: Lab = {
    slug: 'dsp-practical',
    num: '3-7',
    titleAr: 'العملي: التاسكات من 3 لـ 7 على الـ framework',
    titleEn: 'DSP Practical · Tasks 3 to 7',
    source:
        'الـ framework اللي التاسكات بتشتغل عليه (signal_framework: app.py و signal_file.py و operations.py و frequency_domain.py و quantization.py وملفات التست)، وكل رقم على الصفحة مخرج من تشغيل الكود نفسه',
    goal: 'كل تاسك: المطلوب بالحرف، والكود سطر بسطر، ومثال محلول بالحساب، والتست اللي بيثبت إنه صح، والغلطة اللي بتضيع الدرجة',
    language: 'Python',
    introBlocks: [
        {
            k: 'p',
            t: 'الصفحة دي مبنية على الكود اللي هتسلّمه، مش على وصف ليه. كل دالة مذكورة هنا موجودة في `signal_framework` بالاسم ده، وكل رقم مكتوب هو مخرج تشغيلها، وكل سطر تست مكتوب هو اللي بيتطبع فعلًا لما تشغّل `run_tests.py`.',
        },
        { k: 'stage', t: 'الملفات وإيه اللي في كل واحد' },
        {
            k: 'code',
            t: 'signal_framework/\n  app.py              # the GUI and the menu calls\n  signal_file.py      # Signal, read, write\n  operations.py       # time domain, convolution, correlation\n  frequency_domain.py # DFT, IDFT, modify, remove DC\n  quantization.py     # quantize_signal\n  run_tests.py        # runs every test case\n  Task1Test.py  QuanTest1.py  QuanTest2.py\n  Shift_Fold_Signal.py  DerivativeSignal.py  ConvTest.py\n  input/   output/',
        },
        {
            k: 'p',
            t: 'القاعدة اللي بتمشي على كل حاجة: الإشارة هي `Signal`، ومعاها الـ `indices` والـ `samples` مع بعض. مفيش دالة بترجع الأرقام لوحدها، وكل تست بيقارن الاتنين، فالـ indices جزء من الإجابة مش تفصيلة.',
        },
        {
            k: 'code',
            t: 'class Signal:\n    name          # "Signal1"\n    indices       # [0, 1, 2, ...]\n    samples       # [1.0, 2.0, ...]\n    signal_type   # 0 time, 1 frequency\n    is_periodic   # 0 or 1\n    length()      # len(samples)',
        },
        {
            k: 'p',
            t: 'وملفات الإشارات نصية: تلات سطور هيدر، وبعدهم سطر لكل عينة فيه الـ index والقيمة. الدالة `read_signal_file` هي اللي بتقرا الشكل ده، و`write_signal_file` هي اللي بتكتبه، وأي ملف تكتبه بإيدك لازم يتبع نفس الشكل وإلا القراءة هترفضه.',
        },
        {
            k: 'code',
            t: '0            # signal_type: 0 time, 1 frequency\n0            # is_periodic\n4            # N samples that follow\n0 1\n1 2\n2 3\n3 4',
        },
        {
            k: 'p',
            t: 'والتست بيقارن عينة بعينة، وأي فرق أكبر من `0.01` بيفشل السؤال. يعني أرقام صح و indices غلط = درجة ضايعة، والعكس صحيح.',
        },
        { k: 'stage', t: 'إزاي تشغّل وتتأكد' },
        {
            k: 'code',
            t: 'cd signal_framework\npython run_tests.py',
        },
        {
            k: 'p',
            t: 'كل سطر بيطلع `... Test case passed successfully` معناه إن العملية اللي فوقه سليمة. فيه سطرين بيطبعوا مسار ملف الـ output قبل النتيجة (`Current Output Test file is:`) وسطرين فاضيين بعديه، وده طباعة التست نفسه مش خطأ.',
        },
        { k: 'stage', t: 'الترتيب اللي تمشي بيه' },
        {
            k: 'table',
            ltr: true,
            head: ['task', 'framework menu', 'what it covers'],
            rows: [
                ['3', 'Frequency Domain', 'DFT, IDFT, dominant, modify, remove DC'],
                ['4', 'Time Domain', 'smoothing, sharpening, shift, fold, remove DC'],
                ['5', 'Convolution', 'y = x * h'],
                ['6', 'Correlation', 'cross, auto, time delay'],
                ['7', 'not in the framework', 'FIR filter design by the window method'],
            ],
            caption: 'التاسكات الخمسة والـ menu اللي كل واحد بيقابله في الكود',
        },
        {
            k: 'p',
            t: 'ابدأ بـ 3 لأنه أساس 7 (الفلتر بيتصمم في التردد)، وبعده 4 لأنه أقصر جزء وأكتره حسابات مباشرة، وبعده 5 و 6، وسيب 7 الآخر لأنه أطول واحد ومحتاج القواعد اللي فاتت.',
        },
        {
            k: 'note',
            title: 'قبل أي حاجة',
            t: 'شغّل `python run_tests.py` الأول واتأكد إن كل سطر `passed`، وبعدها ابدأ تقرا. لو سطر طلع `failed`، المشكلة في الأرقام أو الـ indices، ومفيش فايدة من المراجعة قبل ما يتصلح.',
            tone: 'warning',
        },
    ],
    tasks: [

        {
            n: 3,
            title: 'Task 3 · Frequency Domain — الـ DFT والـ IDFT',
            blocks: [
                { k: 'stage', t: 'إيه المطلوب بالظبط' },
                {
                    k: 'ol',
                    items: [
                        'تحويل فورييه لأي إشارة داخلة، ورسم التردد مع الأمبليتيود مطبّعة بين 0 و 1، ومع الفايز، بعد ما تسأل المستخدم على الـ sampling frequency بالهيرتز.',
                        'عرض الـ dominant frequencies، يعني الترددات اللي الأمبليتيود المطبّعة بتاعتها أكبر من `0.5`.',
                        'تعديل أمبليتيود أو فايز أي مكوّن، والمكوّن المرايا معاه.',
                        'إزالة الـ DC، يعني `F(0) = 0`.',
                        'إعادة بناء الإشارة بالـ IDFT، والتأكد إنها رجعت زي الأصل.',
                    ],
                },
                {
                    k: 'p',
                    t: 'الفكرة إن الـ DFT بيقلب الصورة: في الزمن عندك قيمة عند كل لحظة، وفي التردد عندك عند كل تردد كام volts، وبأي زاوية. الرقم اللي بيطلع لكل `k` عدد مركب، وطوله هو الأمبليتيود وزاويته هي الفايز.',
                },
                {
                    k: 'code',
                    t: 'X(k) = sum x(n) (cos(2πkn/N) - j sin(2πkn/N))\n     n = 0 .. N-1,   k = 0 .. N-1\n\nf_k = k * fs / N\nΔf  = fs / N            # resolution\nf_max = fs / 2          # at k = N/2',
                },
                { k: 'stage', t: 'الكود سطر بسطر' },
                {
                    k: 'p',
                    t: 'الدالة اللي بتحسب التحويل اسمها `dft(samples)`، وهي بترجع `(real, imag)` مش أمبليتيود. الـ `make_tables` بتحسب `cos` و `sin` لكل الزوايا مرة واحدة قبل اللوب، وده اللي بيخلي الحساب أسرع، والـ `% n` جوه اللوب هو اللي بيعمل الزيادة الدورية للزاوية.',
                },
                {
                    k: 'code',
                    t: 'def dft(samples):\n    n = len(samples)\n    cos_table, sin_table = make_tables(n)\n    for k in range(n):\n        re = 0\n        im = 0\n        for i in range(n):\n            m = (k * i) % n\n            re += samples[i] * cos_table[m]\n            im -= samples[i] * sin_table[m]\n        # re and im are X(k)',
                },
                {
                    k: 'p',
                    t: 'والدالة اللي بتستخدمها في التاسك هي `compute_dft(sig, fs)`: بتاخد الإشارة وتردد العينات، وبتطلع `FreqData` فيه أربع قوايم. لاحظ إن التردد بيتحسب من `fs` مش من `N`، وده اللي بيخلي الـ `fs` سؤال لازم يتسأل للمستخدم.',
                },
                {
                    k: 'code',
                    t: 'f = compute_dft(sig, fs)\nf.freqs     # [k * fs / n for k in range(n)]\nf.amps      # sqrt(re^2 + im^2)\nf.phases    # atan2(im, re)   in radians\nf.fs\nf.length()  # n',
                },
                {
                    k: 'p',
                    t: 'والباقي دوال صغيرة كل واحدة بتعمل حاجة واحدة. `normalized_amps` بتقسم على أكبر أمبليتيود مش على المجموع، وده اللي بيخلي أعلى مكوّن `1` بالظبط. و`dominant_frequencies` بتستدعيها وبتاخد اللي أكبر من `0.5` بس. و`modify_component` بتعدّل المكوّن المرايا `n - k` معاه بنفس الأمبليتيود وفايز معكوس، وده شرط إن الإشارة تفضل حقيقية. و`remove_dc_freq` بتصفّر `amps[0]` و `phases[0]`. و`reconstruct_signal` بتحوّل الأمبليتيود والفايز لعدد مركب وبعدين تعمل `idft` وتقسم على `n`.',
                },
                { k: 'stage', t: 'مثال محلول بالحساب' },
                {
                    k: 'calc',
                    title: 'DFT لإشارة {0, 1, 2, 3} بتردد عينات 4 kHz',
                    given: ['`x = [0, 1, 2, 3]` يعني `N = 4`', '`fs = 4000` Hz'],
                    wanted: 'الترددات والأمبليتيود والفايز لكل `k`، والـ dominant، والإشارة بعد إزالة الـ DC',
                    steps: [
                        {
                            do: '`Δf = fs / N = 4000 / 4 = 1000` Hz، فالترددات هي 0 و 1000 و 2000 و 3000 Hz.',
                            why: '`freqs[k] = k * fs / n` في `compute_dft`. خطوة التردد دي هي الـ resolution، وأقل فرق تردد تقدر تفرقه.',
                        },
                        {
                            do: '`X(0) = 0 + 1 + 2 + 3 = 6`، والفايز صفر.',
                            why: 'عند `k = 0` الزاوية صفر، فالكوساين واحد والجايب صفر، فالـ DFT بيرجع مجموع العينات. وده الـ DC، ويساوي متوسط الإشارة مضروب في `N`.',
                        },
                        {
                            do: '`X(1)`: الجزء الحقيقي `0·1 + 1·0 + 2·(-1) + 3·0 = -2`، والجزء التخيلي `-(0·0 + 1·1 + 2·0 + 3·(-1)) = 2`.',
                            why: 'الزوايا `2πkn/N` عند `k = 1` هي 0 و `π/2` و `π` و `3π/2`، والكوساين والجايب عندها معروفين من دايرة الوحدة.',
                        },
                        {
                            do: '`amp = sqrt((-2)² + 2²) = 2.8284`، و `phase = atan2(2, -2) = 2.3562` rad يعني `135` درجة.',
                            why: 'الطول من فيثاغورس، والزاوية من `atan2` لأنه بيفرّق بين الربع التاني والتالت، و`atan` لوحدها لأ.',
                        },
                        {
                            do: '`X(2)`: الحقيقي `0 - 1 + 2 - 3 = -2`، والتخيلي صفر تقريبًا، فـ `amp = 2` والفايز بتطلع `-3.1416` rad يعني `-180` درجة.',
                            why: 'الجايب عند مضاعفات `π` مش صفر بالظبط في حساب الفلوت، فـ `atan2` بترجع `-π` بدل `+π`. القيمتين نفس الزاوية.',
                        },
                        {
                            do: '`X(3)` هي مرايا `X(1)`: `amp = 2.8284` و `phase = -2.3562`.',
                            why: 'الإشارة حقيقية، فأمبليتيود المكوّنات متماثلة حول `N/2` والفايز معكوسة الإشارة. ده سبب إن اللي بيترسم فعليًا من `k = 0` لـ `k = N/2`.',
                        },
                        {
                            do: 'الأمبليتيود المطبّعة = الأمبليتيود ÷ 6، فتبقى 1 و 0.4714 و 0.3333 و 0.4714، والـ dominant مكوّن واحد بس هو `k = 0`.',
                            why: '`normalized_amps` بتقسم على أكبر قيمة، و`dominant_frequencies` بتاخد اللي أكبر من `0.5`.',
                        },
                        {
                            do: 'إزالة الـ DC: `X(0) = 0`، وبعد الـ IDFT الإشارة بتبقى `-1.5, -0.5, 0.5, 1.5`.',
                            why: 'المتوسط `(0+1+2+3)/4 = 1.5`، وطرح المتوسط من كل عينة بيدي نفس الناتج بالظبط.',
                        },
                    ],
                    answer: 'الأمبليتيود `[6, 2.8284, 2, 2.8284]`، والفايز بالراديان `[0, 2.3562, -3.1416, -2.3562]`، والترددات `[0, 1000, 2000, 3000]` Hz، والـ dominant `k = 0` بس، وإزالة الـ DC بترجّع `[-1.5, -0.5, 0.5, 1.5]`.',
                    mistakes: [
                        'تطبّع على المجموع بدل أكبر قيمة، فأعلى مكوّن ما يبقاش 1.',
                        'تعتبر `X(0)` مكوّن ترددي عادي. `X(0)` هو الـ DC، ومش تردد بيعمل دورة.',
                        'تنسى إن ملف فريكونسي (`signal_type = 1`) مش محتاج DFT، لأن `read_freq_file` بتقراه ترددات جاهزة.',
                    ],
                },
                {
                    k: 'code',
                    t: 'f = compute_dft(Signal("x", [0,1,2,3], [0,1,2,3]), 4000)\nf.freqs    # [0.0, 1000.0, 2000.0, 3000.0]\nf.amps     # [6.0, 2.8284, 2.0, 2.8284]\nf.phases   # [0.0, 2.3562, -3.1416, -2.3562]\nnormalized_amps(f)\n           # [1.0, 0.4714, 0.3333, 0.4714]\ndominant_frequencies(f)\n           # [(0, 0.0, 1.0)]',
                },
                {
                    k: 'p',
                    t: 'وتعديل مكوّن واحد بيتحقق منه التست كده: بعد `modify_component(f, 1, new_amp=5, new_phase=0.5)` لازم تلاقي `amps[3] = 5` و `phases[3] = -0.5`. المرايا مش تفصيلة، هي اللي بتخلي الإشارة اللي راجعة من الـ IDFT حقيقية.',
                },
                { k: 'stage', t: 'إيه اللي بيتصحح' },
                {
                    k: 'table',
                    ltr: true,
                    head: ['run_tests.py prints'],
                    rows: [
                        ['DFT of [1,2,3,4] Test case passed successfully'],
                        ['IDFT gives the original signal Test case passed successfully'],
                        ['Dominant frequencies Test case passed successfully'],
                        ['Normalized amplitudes in 0..1 Test case passed successfully'],
                        ['Modify keeps symmetry Test case passed successfully'],
                        ['Remove DC (frequency domain) Test case passed successfully'],
                        ['Remove DC (time domain) Test case passed successfully'],
                    ],
                    caption: 'سبع سطور لازم يطلعوا passed',
                },
                {
                    k: 'note',
                    title: 'الغلطة اللي بتضيع الدرجة',
                    t: 'تعدّل `k` وتسيب `N - k`. بعدها الـ IDFT مش بترجّع إشارة حقيقية والرسم بيطلع مقلوب، والتست بيفشل عند `Modify keeps symmetry`. عدّل بـ `modify_component` نفسها، مش بإيدك على `f.amps`.',
                    tone: 'warning',
                },
                {
                    k: 'note',
                    title: 'الفايز بالراديان في الكود',
                    t: 'الـ framework بيرجع الفايز بالراديان (`atan2`)، والـ GUI بيطلب الجديدة بالراديان كمان. لو التقرير مكتوب فيه درجات، التحويل `× 180 / π`، وبس.',
                },
                {
                    k: 'ul',
                    items: [
                        'س: إشارة `N = 8` اتسامبلت بـ 16 kHz. أقل فرق تردد وأقصى تردد حقيقي؟ ج: `Δf = 16000/8 = 2000` Hz، وأقصى تردد `8000` Hz عند `k = 4`. الـ bins من 0 لـ 8 kHz بخطوة 2 kHz.',
                        'س: ليه الـ DFT مش بيطلع نفس الـ Fourier transform؟ ج: لأن الـ DFT بياخد `N` عينة بس، يعني بيقطع الإشارة، والقطع بيدخل ترددات مش موجودة أصلًا، وكمان الناتج بيعيد نفسه كل `fs`.',
                    ],
                },
            ],
            fix: 'الـ DFT بيرجع تردد وأمبليتيود وفايز. عدّل بالمكوّن المرايا، وإزالة الـ DC في التردد = طرح المتوسط في الزمن.',
        },
        {
            n: 4,
            title: 'Task 4 · Time Domain — Smoothing و Sharpening و Shift و Fold',
            blocks: [
                { k: 'stage', t: 'إيه المطلوب بالظبط' },
                {
                    k: 'ol',
                    items: [
                        'Smoothing: moving average لعدد نقاط يدخله المستخدم.',
                        'Sharpening: المشتقة الأولى، والمشتقة التانية.',
                        'Delay أو advance للإشارة بمقدار `k` خطوة.',
                        'Folding للإشارة، يعني قلبها حول الصفر.',
                        'Delay أو advance للإشارة المطوية، وده اللي في التست بمساراته التلاتة.',
                        'إزالة الـ DC في الزمن.',
                    ],
                },
                {
                    k: 'p',
                    t: 'الاتنين اللي في الأول متعاكسين ومقصودين كده: الـ smoothing بيحافظ على الترددات المنخفضة فبيشيل التغيّر الحاد، والـ sharpening بيحافظ على الترددات العالية فبيبيّن الحواف. ونفس العمليتين في التردد هما low pass و high pass.',
                },
                {
                    k: 'code',
                    t: 'moving average   y(n) = (x(n) + ... + x(n+w-1)) / w\nfirst derivative y(n) = x(n) - x(n-1)\nsecond derivative y(n) = x(n+1) - 2x(n) + x(n-1)\nshift            y(n) = x(n - k)     k > 0 delay\nfold             y(n) = x(-n)\nremove DC        y(n) = x(n) - mean(x)',
                },
                { k: 'stage', t: 'الكود سطر بسطر، والـ indices بتتغير إزاي' },
                {
                    k: 'p',
                    t: 'المتوسط بيلف على `sig.length() - w + 1` نافذة، وكل نافذة بيجمع `w` عينة ويقسم عليهم. والـ indices اللي بترجع هي `sig.indices[:len(samples)]`، يعني الناتج بياخد **أول** index من النافذة الأولى، مش آخرها. والقسمة على `w` لأن ده المتوسط الحسابي، ومفيش حشو بأصفار في الأول، فالإشارة بتقصر.',
                },
                {
                    k: 'code',
                    t: 'def moving_average(sig, w):\n    for i in range(sig.length() - w + 1):\n        total = 0\n        for j in range(w):\n            total += sig.samples[i + j]\n        samples.append(total / w)\n    indices = sig.indices[:len(samples)]\n    return Signal(name, indices, samples, ...)',
                },
                {
                    k: 'p',
                    t: 'المشتقة الأولى بتبدأ من `i = 1`، فطولها `N - 1` وأول index فيها هو `indices[1]`. والمشتقة التانية بتبدأ من 1 وتقف عند `N - 2`، فطولها `N - 2`. الـ shift بيزود `k` على كل index والـ samples زي ما هي. والـ fold بيمشي على الإشارة من الآخر للأول، وبيحط `-index` مع كل عينة، فالـ indices بتطلع سالبة ومرتبة تصاعدي. وإزالة الـ DC بتحافظ على نفس الـ indices لأنها عملية على القيم بس.',
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['function', 'first index', 'length'],
                    rows: [
                        ['moving_average(sig, w)', 'indices[0]', 'N - w + 1'],
                        ['first_derivative(sig)', 'indices[1]', 'N - 1'],
                        ['second_derivative(sig)', 'indices[1]', 'N - 2'],
                        ['shift_signal(sig, k)', 'indices[0] + k', 'N'],
                        ['fold_signal(sig)', '-indices[N-1]', 'N'],
                        ['remove_dc_time(sig)', 'indices[0]', 'N'],
                    ],
                    caption: 'الجدول ده هو اللي التست بيقارن بيه، مش القيم بس',
                },
                { k: 'stage', t: 'مثال محلول بالحساب' },
                {
                    k: 'calc',
                    title: 'متوسط متحرك بـ w = 3 على إشارة من 6 عينات',
                    given: ['الإشارة `x = [1, 3, 2, 5, 4, 6]` والـ indices بتاعتها من 0 لـ 5', 'حجم النافذة `w = 3`'],
                    wanted: 'الناتج وطولُه والـ indices بتاعته',
                    steps: [
                        {
                            do: 'عدد النوافذ `N - w + 1 = 6 - 3 + 1 = 4`، فالناتج 4 عينات.',
                            why: 'كل نافذة بتبدأ عند عينة وتاخد 3، فآخر نافذة بتبدأ عند `N - w` = 3.',
                        },
                        {
                            do: 'النافذة الأولى `(1 + 3 + 2) / 3 = 2`.',
                            why: 'القسمة على `w` مش على `w - 1`؛ `w - 1` بتاعة الانحراف المعياري مش المتوسط.',
                        },
                        {
                            do: 'التانية `(3 + 2 + 5) / 3 = 3.3333`، والتالتة `(2 + 5 + 4) / 3 = 3.6667`، والرابعة `(5 + 4 + 6) / 3 = 5`.',
                            why: 'النافذة بتتزحزح عينة واحدة كل مرة، مش `w` عينات.',
                        },
                        {
                            do: 'الـ indices هي `0, 1, 2, 3`.',
                            why: 'الكود بياخد أول `len(samples)` index من الإشارة الأصلية، فالناتج متحاذي مع بداية كل نافذة.',
                        },
                    ],
                    answer: '`[(0, 2.0), (1, 3.3333), (2, 3.6667), (3, 5.0)]`',
                    mistakes: [
                        'تقسّم على `w - 1`.',
                        'تبدأ من `n = 0` وتفترض إن العينات اللي قبل الصفر أصفار، فالقيم الأولى تطلع غلط.',
                        'تحسب 4 عينات وترجّعهم بـ indices `2 .. 5`. الطول صح، والـ indices لأ.',
                    ],
                },
                {
                    k: 'code',
                    t: 'x = [1, 3, 2, 5, 4, 6]  on indices 0..5\n\nmoving_average(x, 3)\n# (0,2.0) (1,3.3333) (2,3.6667) (3,5.0)\nfirst_derivative(x)\n# (1,2) (2,-1) (3,3) (4,-1) (5,2)\nsecond_derivative(x)\n# (1,-3) (2,4) (3,-4) (4,3)\nshift_signal(x, 2)\n# (2,1) (3,3) (4,2) (5,5) (6,4) (7,6)\nshift_signal(x, -1)\n# (-1,1) (0,3) (1,2) (2,5) (3,4) (4,6)\nfold_signal(x)\n# (-5,6) (-4,4) (-3,5) (-2,2) (-1,3) (0,1)\nremove_dc_time(x)\n# (0,-2.5) (1,-0.5) (2,-1.5) (3,1.5) (4,0.5) (5,2.5)',
                },
                {
                    k: 'p',
                    t: 'لاحظ في الـ fold إن أول index طلع `-5` مش `-6`: الإشارة أصلًا بتخلص عند 5، فالقلب حول الصفر بيدي من `-5` لـ 0. ولو كانت الإشارة بتبدأ من index مش صفر، الناتج بيتحرك معاها بنفس المقدار.',
                },
                { k: 'stage', t: 'إيه اللي بيتصحح' },
                {
                    k: 'table',
                    ltr: true,
                    head: ['run_tests.py prints'],
                    rows: [
                        ['Moving average (Signal1, w=3) Test case passed successfully'],
                        ['Moving average (Signal2, w=5) Test case passed successfully'],
                        ['Derivative Test case passed successfully'],
                        ['Shift_Fold_Signal Test case passed successfully  (Output_fold.txt)'],
                        ['Shift_Fold_Signal Test case passed successfully  (Output_ShifFoldedby500.txt)'],
                        ['Shift_Fold_Signal Test case passed successfully  (Output_ShiftFoldedby-500.txt)'],
                    ],
                    caption: 'التست بيطبع مسار الملف قبل كل سطر من سطور الـ fold',
                },
                {
                    k: 'note',
                    title: 'الغلطة اللي بتضيع الدرجة',
                    t: 'ترجّع القيم الصح بـ indices من 0 لكل الدوال. المتوسط والمشتقة والـ fold كل واحدة بتغيّر الـ indices، والـ framework بيحسبها جوه الدالة، فخد الناتج زي ما هو ومتصلّحش بإيدك.',
                    tone: 'warning',
                },
                {
                    k: 'note',
                    title: 'سؤال بيتكرر: أول index في المتوسط',
                    t: 'لإشارة 10 عينات و `w = 4`، الطول `10 - 4 + 1 = 7`، والكود بيرجّع الـ indices `0 .. 6` لأنه بيحاذي الناتج مع **بداية** النافذة. لو حد قال إن أول index هو 3، فهو بيحاذي مع **آخر** النافذة، وده مش اللي التست بيقارن بيه.',
                },
                {
                    k: 'ul',
                    items: [
                        'س: إشارة فيها DC وتردد، إيه الفرق بين إزالة الـ DC في الزمن والتردد؟ ج: مفيش فرق في النتيجة. في الزمن بتطرح المتوسط، وفي التردد بتخلي `X(0) = 0` وبعدين IDFT، والاتنين بيدّوا نفس الإشارة لأن `X(0)` هو المتوسط مضروب في `N`.',
                        'س: ليه المشتقة التانية بتقوّي الضوضاء أكتر من الأولى؟ ج: كل مشتقة عملية high pass بتكبّر التغيّر السريع، والتانية فرق بين مشتقتين فالضخم بيتضاعف، فالضوضاء الحادة تطلع أكبر من الإشارة نفسها.',
                    ],
                },
            ],
            fix: 'خمس دوال، كل واحدة بتغيّر الطول أو الـ indices. القسمة على w، والـ indices بتطلع من الدالة نفسها.',
        },
{
            n: 5,
            title: 'Task 5 · Convolution',
            blocks: [
                { k: 'stage', t: 'إيه المطلوب بالظبط' },
                {
                    k: 'ol',
                    items: [
                        'تطوي `h(k)` حول الصفر، فتبقى `h(-k)`.',
                        'تزحزحها بمقدار `n`، فتبقى `h(n - k)`.',
                        'تضرب كل عينة في `x(k)` في اللي قصادها، وتجمع الضرب ده كله.',
                        'تكرر لكل `n`، فيطلعلك `y(n)` بطول `N1 + N2 - 1`.',
                    ],
                },
                {
                    k: 'p',
                    t: 'الـ convolution هو اللي بيحسب خرج أي نظام خطي من دخله ومن استجابته للنبضة، وده اللي بيخليه أساس الفلترة كلها: الفلتر نفسه هو `h`، وخرجه هو `x * h`.',
                },
                {
                    k: 'code',
                    t: 'y(n) = sum x(k) h(n - k)\n       k\n\nlength(y) = N1 + N2 - 1\nfirst index of y = first index of x + first index of h',
                },
                { k: 'stage', t: 'الكود سطر بسطر' },
                {
                    k: 'p',
                    t: 'الدالة بتبدأ بفحص شرط: الـ indices في كل إشارة لازم تزيد بواحد، وإلا بترمي `ValueError` وبتقول لك اسم الإشارة. الشرط ده مش تشدد في الكود، هو شرط الفورمولا نفسها، لأن `h(n - k)` معناها إن كل خطوة في `n` بتحرك `h` خطوة واحدة بالظبط.',
                },
                {
                    k: 'code',
                    t: 'for sig in (a, b):\n    for i in range(1, sig.length()):\n        if sig.indices[i] - sig.indices[i - 1] != 1:\n            raise ValueError("Indices of " + sig.name +\n                             " must increase by 1")\n\nlength = n1 + n2 - 1\nstart  = a.indices[0] + b.indices[0]\n\nfor i in range(n1):\n    for j in range(n2):\n        samples[i + j] += a.samples[i] * b.samples[j]',
                },
                {
                    k: 'p',
                    t: 'واللوب المزدوج هو الفكرة كلها: كل عينة في `a` بتتقابل مع كل عينة في `b`، وحاصل الضرب بيتحط في المكان `i + j`، لأن أول index في `a` هو `a.indices[0]` وأول index في `b` هو `b.indices[0]`، فالمجموع هو مكان الناتج. الـ `+=` مهمة: المكان الواحد بيستقبل ضربات كتير من أزواج مختلفة، وده اللي بيعمل الجمع.',
                },
                { k: 'stage', t: 'مثال محلول بالحساب' },
                {
                    k: 'calc',
                    title: 'الـ convolution اللي في ConvTest.py',
                    given: [
                        '`a`: indices `-2, -1, 0, 1`، samples `1, 2, 1, 1`',
                        '`b`: indices `0 .. 5`، samples `1, -1, 0, 0, 1, 1`',
                    ],
                    wanted: '`y = a * b` بالـ indices والـ samples',
                    steps: [
                        {
                            do: 'الطول `4 + 6 - 1 = 9`، وأول index `-2 + 0 = -2`، فالناتج من `-2` لـ `6`.',
                            why: 'الطول مجموع الطولين ناقص واحد، والبداية مجموع أول index في الاتنين.',
                        },
                        {
                            do: '`y(-2) = a(-2) b(0) = 1 × 1 = 1`.',
                            why: 'عند `n = -2` مفيش غير زوج واحد بيتقابل، فالناتج ضربة واحدة.',
                        },
                        {
                            do: '`y(-1) = a(-2) b(1) + a(-1) b(0) = 1 × (-1) + 2 × 1 = 1`.',
                            why: 'كل ما `n` تزيد واحد، زوج جديد يدخل من الشمال وزوج يخرج من اليمين.',
                        },
                        {
                            do: '`y(0) = a(-2) b(2) + a(-1) b(1) + a(0) b(0) = 0 + (-2) + 1 = -1`.',
                            why: 'الزوج اللي فيه `b(2)` قيمته صفر، فمش بيضيف حاجة، لكنه لسه بيتحسب في الطول.',
                        },
                        {
                            do: '`y(3) = a(-2) b(5) + a(-1) b(4) + a(0) b(3) + a(1) b(2) = 1 + 2 + 0 + 0 = 3`.',
                            why: 'ده الـ n اللي بيقابل فيه أكبر قدر من العينات، فالقيمة بتكبر.',
                        },
                        {
                            do: 'وباقي القيم بنفس الطريقة: `y(1) = 0`، و `y(2) = 0`، و `y(4) = 3`، و `y(5) = 2`، و `y(6) = 1`.',
                            why: 'بعد ما `a` تخلص، الأزواج بتقل واحد كل خطوة لحد ما الناتج يخلص.',
                        },
                    ],
                    answer: 'indices `-2 .. 6`، samples `1, 1, -1, 0, 0, 3, 3, 2, 1`.',
                    mistakes: [
                        'ترجّع الناتج بنفس طول المدخلات. الطول `N1 + N2 - 1`.',
                        'تبدأ الـ indices من صفر لما المدخلات أصلًا عندها indices سالبة.',
                        'تخلط بينه وبين الـ correlation: الـ convolution بيقلب الإشارة، والـ correlation لأ.',
                    ],
                },
                {
                    k: 'code',
                    t: 'a = Signal("a", [-2,-1,0,1], [1,2,1,1])\nb = Signal("b", [0,1,2,3,4,5], [1,-1,0,0,1,1])\ny = convolve_signals(a, b)\ny.indices   # [-2,-1,0,1,2,3,4,5,6]\ny.samples   # [1, 1, -1, 0, 0, 3, 3, 2, 1]',
                },
                {
                    k: 'p',
                    t: 'والترتيب مش بيفرق: `convolve_signals(b, a)` بتديك نفس الـ indices ونفس الـ samples بالظبط، والتست بيتأكد من ده في سطر لوحده.',
                },
                { k: 'stage', t: 'إيه اللي بيتصحح' },
                {
                    k: 'table',
                    ltr: true,
                    head: ['run_tests.py prints'],
                    rows: [
                        ['Conv Test case passed successfully'],
                        ['Conv commutative (a*b = b*a) Test case passed successfully'],
                    ],
                    caption: 'التست بيقارن التسع قيم بالحرف، ومفيش ملفات input للتست ده',
                },
                {
                    k: 'note',
                    title: 'الغلطة اللي بتضيع الدرجة',
                    t: 'إشارة فيها فجوة في الـ indices (زي `0, 1, 3, 4`) بتوقف الدالة بـ `ValueError`. لو الملف اللي جالك فيه فجوة، المشكلة في الملف مش في الدالة، والحل إن الـ indices تتصلّح قبل الاستدعاء.',
                    tone: 'warning',
                },
                {
                    k: 'ul',
                    items: [
                        'س: إشارة طولها 100 ونظام طوله 20، طول الخرج؟ ج: `100 + 20 - 1 = 119` عينة.',
                        'س: لو `h = {1}`، الناتج إيه؟ ج: `y = x` بالظبط، لأن النبضة الواحدة هي العنصر المحايد في الـ convolution.',
                        'س: إيه علاقة الـ convolution بالتردد؟ ج: الـ convolution في الزمن = ضرب في التردد، يعني `Y(k) = X(k) H(k)`. ده سبب إن الفلترة بتتعمل في التردد أسرع.',
                    ],
                },
            ],
            fix: 'الطول N1 + N2 - 1، والبداية مجموع أول index، وكل حاصل ضرب بيروح مكان i + j. الـ indices لازم تزيد بواحد.',
        },
        {
            n: 6,
            title: 'Task 6 · Correlation — Cross و Auto و Time delay',
            blocks: [
                { k: 'stage', t: 'إيه المطلوب بالظبط' },
                {
                    k: 'ol',
                    items: [
                        'حساب normalized cross-correlation لإشارتين، أو normalized auto-correlation لإشارة واحدة.',
                        'حساب normalized cross-correlation لإشارتين دوريتين، ومش شرط نفس الطول.',
                        'Time delay analysis: عندك إشارتين والـ sampling period، طلّع التأخير بينهم بالعينات وبالثواني.',
                    ],
                },
                {
                    k: 'p',
                    t: 'الـ correlation بيقيس التشابه، بس بسؤال مختلف عن الـ convolution: قد إيه الإشارة التانية بتشبه الأولى لو اتزحزحت `j` خطوة؟ علشان كده الناتج دالة في الإزاحة، وأعلى قيمة فيه بتقولك الإزاحة اللي بيبقى فيها التشابه أكبر.',
                },
                {
                    k: 'code',
                    t: 'r(j) = (1/N) sum a(n) b((n + j) mod N)\n         n = 0 .. N-1,  j = 0 .. N-1\n\nnormalized: r(j) / ( sqrt(energy_a * energy_b) / N )\nenergy = sum of squares',
                },
                { k: 'stage', t: 'الكود سطر بسطر' },
                {
                    k: 'p',
                    t: 'الدالة بتعتبر الإشارتين دوريتين، فبتحسب `N = max(len(a), len(b))` وبتكمّل الأقصر بأصفار. الـ `% n` في `b[(i + j) % n]` هو اللي بيعمل اللف الدوري، فآخر عينة بتقابل أول عينة بدل ما تخرج برة. وكل قيمة بتتقسم على `N` قبل التطبيع.',
                },
                {
                    k: 'code',
                    t: 'n = max(a.length(), b.length())\nx = a.samples + [0] * (n - a.length())\ny = b.samples + [0] * (n - b.length())\n\nfor j in range(n):\n    total = 0\n    for i in range(n):\n        total += x[i] * y[(i + j) % n]\n    samples.append(total / n)\n\nscale = (energy_x * energy_y) ** 0.5 / n\nsamples = [v / scale for v in samples]',
                },
                {
                    k: 'p',
                    t: 'و`time_delay(a, b, sampling_period)` بتلف على إشارة الكوريلاشن وتاخد مكان أكبر قيمة، وبعدين تصحّحه: أي `lag` أكبر من `N/2` معناه إن `b` جاية قبل `a`، فبتتحول لـ `best - n` وتبقى سالبة. وبترجع تلات حاجات: الـ lag بالعينات، والتأخير بالثواني، وإشارة الكوريلاشن نفسها.',
                },
                { k: 'stage', t: 'مثال محلول بالحساب' },
                {
                    k: 'calc',
                    title: 'قيمة r(0) للتست بتاع الـ cross-correlation',
                    given: ['الإشارة الأولى `a = [2, 1, 0, 0, 3]`', 'الإشارة التانية `b = [3, 2, 1, 1, 5]`', 'الطول `N = 5`'],
                    wanted: 'أول قيمة في الكوريلاشن المطبّع',
                    steps: [
                        {
                            do: 'عند `j = 0` الضرب عينة بعينة: `2·3 + 1·2 + 0·1 + 0·1 + 3·5 = 6 + 2 + 0 + 0 + 15 = 23`.',
                            why: '`(i + 0) mod N = i`، فمفيش إزاحة، وده التشابه مع نفسه بدون أي تأخير.',
                        },
                        {
                            do: 'القسمة على `N`: `23 / 5 = 4.6`.',
                            why: 'كل قيمة في الكوريلاشن مقسومة على `N`، وده اللي بيخلي المقارنة بين إشارتين مختلفتي الطول ممكنة.',
                        },
                        {
                            do: 'الطاقة: `energy_a = 4 + 1 + 0 + 0 + 9 = 14`، و `energy_b = 9 + 4 + 1 + 1 + 25 = 40`.',
                            why: 'الطاقة مجموع مربعات العينات، وهي اللي بتحدد حجم الإشارة.',
                        },
                        {
                            do: '`scale = sqrt(14 × 40) / 5 = sqrt(560) / 5 = 23.6643 / 5 = 4.7329`.',
                            why: 'ده معامل التطبيع، وهو أكبر قيمة ممكنة للضرب المتبادل، فالقسمة عليه بتحط الناتج بين `-1` و `1`.',
                        },
                        {
                            do: '`r(0) = 4.6 / 4.7329 = 0.9719`.',
                            why: 'أقل من واحد لأن الإشارتين مش متطابقتين، وقريبة من واحد لأنهم متشابهين في الشكل.',
                        },
                    ],
                    answer: '`r(0) = 0.9719`، وباقي القيم `0.5916` و `0.3803` و `0.4226` و `0.6761`.',
                    mistakes: [
                        'تنسى التطبيع، فالمقارنة بين إشارتين بطاقتين مختلفتين تبقى بلا معنى.',
                        'تنسى القسمة على `N` قبل التطبيع.',
                        'تخلط الـ correlation بالـ convolution: هنا مفيش قلب للإشارة.',
                    ],
                },
                {
                    k: 'code',
                    t: 'a = Signal("a", [0,1,2,3,4], [2,1,0,0,3])\nb = Signal("b", [0,1,2,3,4], [3,2,1,1,5])\ncross_correlation(a, b).samples\n# [0.9719, 0.5916, 0.3803, 0.4226, 0.6761]\n\nauto_correlation(a).samples\n# [1.0, 0.5714, 0.2143, 0.2143, 0.5714]',
                },
                {
                    k: 'p',
                    t: 'وفي الـ auto-correlation أول قيمة `1` بالظبط وأكبر قيمة، لأن الإشارة بتتشابه مع نفسها أكتر عند إزاحة صفر. وده تعريفها، والتست بيتأكد من الاتنين.',
                },
                {
                    k: 'p',
                    t: 'مثال التأخير: إشارة أساسية، ونسخة متأخرة عنها 3 عينات، والـ sampling period `0.1` ثانية. الكوريلاشن بتطلع أعلى قيمة عند `j = 3`، فالـ lag `3` والتأخير `0.3` ثانية. ولو عكست الترتيب، القمة بتطلع عند `j = 5`، و `5` أكبر من `N/2 = 4`، فبتتصحح لـ `5 - 8 = -3`، والتأخير بيطلع `-0.3`. الإشارة السالبة معناها إن `b` جاية قبل `a` مش بعدها.',
                },
                {
                    k: 'code',
                    t: 'base = [0,1,4,9,4,1,0,-1]\nb    = base delayed by 3 samples\ntime_delay(a, b, 0.1)   # lag 3,  delay 0.3\ntime_delay(b, a, 0.1)   # lag -3, delay -0.3',
                },
                { k: 'stage', t: 'إيه اللي بيتصحح' },
                {
                    k: 'table',
                    ltr: true,
                    head: ['run_tests.py prints'],
                    rows: [
                        ['Normalized cross-correlation Test case passed successfully'],
                        ['Normalized auto-correlation (r(0) = 1, max at 0) Test case passed successfully'],
                        ['Cross-correlation of different lengths Test case passed successfully'],
                        ['Time delay (3 samples -> 0.3 s) Test case passed successfully'],
                        ['Time delay (negative lag) Test case passed successfully'],
                    ],
                    caption: 'خمس سطور، وفيها حالة الطولين المختلفين وحالة الـ lag السالب',
                },
                {
                    k: 'note',
                    title: 'الغلطة اللي بتضيع الدرجة',
                    t: 'تاخد مكان أكبر قيمة زي ما هو. أي `lag` أكبر من `N/2` هو في الحقيقة سالب، والتصحيح `best - N`. وكمان لو بتطبع التأخير بالثواني، اطبعه بـ `round(delay, 10)` زي ما `app.py` بتعمل، وإلا هيطلعلك `0.30000000000000004`.',
                    tone: 'warning',
                },
                {
                    k: 'ul',
                    items: [
                        'س: autocorrelation لإشارة دوريتها 8، فين القمم؟ ج: عند 0 و 8 و 16، يعني كل مضاعف للدورة، والمسافة بين قمتين هي الدورة نفسها.',
                        'س: إشارتين متطابقتين بس واحدة معكوسة الإشارة، الكوريلاشن المطبّع؟ ج: `-1` عند إزاحة صفر، ولو عايز تتأكد إن الشكل واحد خد القيمة المطلقة.',
                        'س: `fs = 8` kHz وأعلى correlation عند `lag = 12`، التأخير كام؟ ج: `12 / 8000 = 1.5` ms.',
                    ],
                },
            ],
            fix: 'الكوريلاشن مقسومة على N ومطبّعة بجزر حاصل ضرب الطاقتين. التأخير هو مكان أكبر قيمة، والسالب بيتصلّح بـ best - N.',
        },
        {
            n: 7,
            title: 'Task 7 · Filtering — تصميم FIR بالـ Window Method',
            blocks: [
                {
                    k: 'note',
                    title: 'الـ framework مفيهوش فلترة',
                    t: 'فيه arithmetic و quantization و time domain و frequency domain و convolution و correlation. مفيش دالة فلتر ومفيش `Filtering` في الـ menu، فالتاسك ده بتكتبه بنفسك. اللي هتستخدمه منه حاجتين بس: `convolve_signals` للتطبيق، و`write_signal_file` لحفظ الـ coefficients.',
                    tone: 'warning',
                },
                { k: 'stage', t: 'إيه المطلوب بالظبط' },
                {
                    k: 'ul',
                    items: [
                        'المدخلات: الإشارة من ملف، ونوع الفلتر (`low` أو `high` أو `band pass` أو `band stop`)، والمواصفات: `fs`، والـ cutoff (أو `f1` و `f2` للباند)، وattenuation الـ stopband، وعرض الـ transition band.',
                    ],
                },
                {
                    k: 'ol',
                    items: [
                        'اختار الـ window من الـ attenuation المطلوبة: أكبر من 53 dB يبقى Blackman، وأكبر من 44 يبقى Hamming، وأكبر من 21 يبقى Hann، وأقل من كده rectangular.',
                        'احسب `Δf` المطبّعة = عرض الـ transition band بالهيرتز ÷ `fs`.',
                        'احسب `N` = (رقم الـ window من الجدول) ÷ `Δf`، وقرّبه لفوق، ولو طلع زوجي زوّده 1 عشان يبقى فردي.',
                        'حرّك الـ cutoff: للـ lowpass `fc + Δf/2`، وللـ highpass `fc - Δf/2`.',
                        'احسب `hd(n)` و `w(n)` واضربهم: `h(n) = hd(n) w(n)` لـ `n` من `-(N-1)/2` لـ `(N-1)/2`.',
                        'اعمل convolution للإشارة مع `h`، وارسم، واحفظ الـ coefficients في ملف.',
                    ],
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['window', 'N = c / Δf', 'min stopband dB'],
                    rows: [
                        ['rectangular', '1.8', '21'],
                        ['Hann', '3.1', '44'],
                        ['Hamming', '3.3', '53'],
                        ['Blackman', '5.5', '74'],
                    ],
                    caption: 'جدول الـ window: الرقم اللي بتقسم عليه الـ transition، وأقل attenuation بيدّيها الـ window ده',
                },
                { k: 'stage', t: 'مثال محلول بالحساب' },
                {
                    k: 'calc',
                    title: 'FIR lowpass: passband 1.5 kHz، transition 0.5 kHz، stopband أكبر من 50 dB، fs = 8 kHz',
                    given: ['`fs = 8000` Hz', '`fp = 1500` Hz', 'عرض الـ transition `= 500` Hz', 'الـ attenuation المطلوبة `= 50` dB'],
                    wanted: 'نوع الـ window، و `N`، والـ cutoff المعدّلة، والـ coefficients',
                    steps: [
                        {
                            do: '50 dB أكبر من 44 وأقل من 53، فالتختار Hamming، ورقمها في الجدول `3.3`.',
                            why: 'الـ window بتتاختار بأقل attenuation بتوفّرها. Blackman كانت هتوفي بس على حساب `N` أكبر.',
                        },
                        {
                            do: '`Δf = 500 / 8000 = 0.0625`.',
                            why: 'كل الترددات في التصميم بتتطبع على `fs`، لأن `hd(n)` بتتحسب في التردد المطبّع.',
                        },
                        {
                            do: '`N = ceil(3.3 / 0.0625) = ceil(52.8) = 53`، وفردية أصلًا فمفيش زيادة.',
                            why: 'الـ type 1 محتاج `N` فردية عشان التماثل يبقى حول نقطة واحدة، وده اللي بيدي linear phase.',
                        },
                        {
                            do: '`M = (N - 1) / 2 = 26`، والـ cutoff المعدّلة `fc = 1500 + 250 = 1750` Hz.',
                            why: 'الـ window بتلوي الحافة وتوسّع الانتقال من الجهتين، فبنحط الـ cutoff في نص الـ transition band.',
                        },
                        {
                            do: '`h(26) = 2 fc / fs = 2 × 1750 / 8000 = 0.4375`.',
                            why: 'ده الحد المركزي في `hd(n)`، وفيه بناخد النهاية لما `n = M` بدل القسمة على صفر.',
                        },
                        {
                            do: 'مجموع الـ coefficients `= 0.9996`، والـ `h` متماثلة حول `h(26)`.',
                            why: 'مجموع قريب من الواحد معناه إن الفلتر بيعدّي الـ DC من غير ما يكبّر أو يصغّر، والتماثل هو الـ linear phase.',
                        },
                    ],
                    answer: 'Hamming، `N = 53`، `M = 26`، `fc = 1750` Hz، `h(26) = 0.4375`، والمجموع `0.9996`.',
                    mistakes: [
                        'تنسى القسمة على `fs`، فتدخّل 1500 على طول وتطلع أرقام ملهاش معنى.',
                        'تنسى نص الـ transition band، فالفلتر يبقى مزحزح والحافة تغلط.',
                        'تطلع `N` زوجية، فيختلف التماثل والـ phase response.',
                        'تضرب في الـ window وتنسى تحفظ الـ coefficients، والتاسك طالبها صريحة.',
                    ],
                },
                {
                    k: 'code',
                    t: 'import math\nfs, fp, dF = 8000.0, 1500.0, 500.0\nfc  = fp + dF / 2          # 1750.0\ndfn = dF / fs              # 0.0625\nN   = math.ceil(3.3 / dfn) # 53\nif N % 2 == 0:\n    N += 1\nM = (N - 1) // 2           # 26\n\nh = []\nfor n in range(N):\n    m = n - M\n    if m == 0:\n        hd = 2 * fc / fs\n    else:\n        hd = math.sin(2 * math.pi * fc * m / fs)\n        hd = hd / (math.pi * m)\n    w = 0.54 - 0.46 * math.cos(2 * math.pi * n / (N - 1))\n    h.append(hd * w)\n\nsum(h)          # 0.999565\nh[M]            # 0.4375',
                },
                {
                    k: 'p',
                    t: 'بعد ما الـ coefficients تطلع، التطبيق على الإشارة هو سطر واحد بالدالة الموجودة: `convolve_signals(sig, Signal("h", list(range(N)), h))`. وحفظها في ملف بـ `write_signal_file`، وبكده تكون عملت اللي التاسك طالبه: تصميم، وتطبيق، ورسم، وحفظ.',
                },
                {
                    k: 'note',
                    title: 'الغلطة اللي بتضيع الدرجة',
                    t: 'تعمل الـ convolution مع `hd` من غير الـ window. ده مش فلتر، ده استجابة مثالية مقطوعة، وبيعمل ripples كبيرة في الـ passband ومش بيوصل للـ attenuation المطلوبة. الـ window هي اللي بتدفع التمن ده.',
                    tone: 'warning',
                },
                {
                    k: 'ul',
                    items: [
                        'س: عايز 60 dB و transition 1 kHz على `fs = 10` kHz، الـ window و `N`؟ ج: 60 أكبر من 53، فـ Blackman. `Δf = 0.1`، و `N = ceil(5.5 / 0.1) = 55`، فردية.',
                        'س: ليه بنعدّل الـ cutoff بـ `Δf/2`؟ ج: لأن الـ window بتلوي الحافة، فبنحط الـ cutoff في نص الـ transition band عشان الفلتر يعدي لحد الـ passband ويقف عند الـ stopband.',
                        'س: إيه ميزة FIR على IIR؟ ج: الـ linear phase لما الـ coefficients تبقى متماثلة، والاستقرار الدايم لأن مفيش feedback. التمن إنه محتاج `N` أكبر لنفس المواصفات.',
                    ],
                },
            ],
            fix: 'الفلتر مش في الـ framework: اختار الـ window، احسب N فردية، حرّك الـ cutoff بنص الـ transition، واضرب في الـ window، وبعدها convolve واحفظ.',
        },
    ],
    gotchas: [
        'كل دالة بترجع `Signal`: الـ `indices` والـ `samples` مع بعض، والتست بيقارن الاتنين، فأرقام صح بـ indices غلط = درجة ضايعة.',
        'الفرق المسموح في التست هو `0.01`، وأي فرق أكبر منه بيفشل السؤال.',
        'ملف الإشارة لازم يبدأ بتلات سطور (`signal_type`، `is_periodic`، `N`)، وإلا `read_signal_file` هترفضه، ولو الملف Word هتطلع لك رسالة تقول حوّله لـ txt.',
        'الـ convolution بتطلب indices بتزيد بواحد، ولو فيها فجوة بترمي `ValueError` باسم الإشارة.',
        'الفايز في الكود بالراديان (`atan2`)، ولو التقرير مطلوب بالدرجات فالتحويل `× 180 / π`.',
        'الفلترة مش في الـ framework: هتكتبها بنفسك، وتستخدم `convolve_signals` و`write_signal_file` بس.',
        'قبل أي مراجعة: `python run_tests.py` وكل سطر لازم يطلع `passed successfully`.',
    ],
};
