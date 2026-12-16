import type { Lab } from './types';
import type { LBlock } from './lesson-types';

/**
 * DSP practical, tasks 3 to 7, rebuilt on Zeyad's own framework zip (signal_framework).
 * Every signature, call site and number here is taken from that code, and every
 * printed test line was produced by running run_tests.py on it.
 */
export const dspLab: Lab = {
    slug: 'dsp-practical',
    num: '3-7',
    titleAr: 'العملي: التاسكات من 3 لـ 7 على الـ framework',
    titleEn: 'DSP Practical · Tasks 3 to 7',
    source:
        'الـ framework اللي التاسكات بتشتغل عليه (signal_framework.zip: app.py و signal_file.py و operations.py و frequency_domain.py و quantization.py وملفات التست)، وكل رقم على الصفحة مخرج من الكود نفسه',
    goal: 'كل تاسك: الدالة اللي بتستخدمها، بتاخد إيه وبترجع إيه، المثال بالأرقام، والتست اللي بيثبت إنها صح',
    language: 'Python',
    introBlocks: [
        {
            k: 'p',
            t: 'الدرجة بتتاخد من الـ framework ده. الدوال كلها مكتوبة وجاهزة، و`run_tests.py` بيعدّي كل التستات. اللي عليك إنك تعرف كل دالة بتاخد إيه، وبترجع إيه، وتستخدمها في مكانها.',
        },
        {
            k: 'code',
            t: 'signal_framework/\n  app.py             # the GUI + the calls\n  signal_file.py     # Signal, read, write\n  operations.py      # time domain ops\n  frequency_domain.py  # DFT, IDFT\n  quantization.py    # quantize\n  run_tests.py       # runs every test\n  Task1Test.py  QuanTest1.py  QuanTest2.py\n  Shift_Fold_Signal.py  DerivativeSignal.py\n  ConvTest.py\n  input/   output/',
        },
        { k: 'stage', t: 'الشكل اللي كل حاجة بتمشي بيه' },
        {
            k: 'p',
            t: 'كل إشارة هي `Signal`: الاسم، والـ indices، والـ samples. مفيش دالة بترجع `samples` لوحدها، دايمًا معاها الـ indices.',
        },
        {
            k: 'code',
            t: 'class Signal:\n    name          # "Signal1"\n    indices       # [0, 1, 2, ...]\n    samples       # [1.0, 2.0, ...]\n    signal_type   # 0 time, 1 freq\n    is_periodic   # 0 or 1\n    length()      # len(samples)',
        },
        {
            k: 'p',
            t: 'قراءة ملف: تلات سطور هيدر (`signal_type`، `is_periodic`، `N`)، وبعدهم `N` سطر، كل سطر `index sample`.',
        },
        {
            k: 'code',
            t: 'sig = read_signal_file("input/Signal1.txt")\nprint(sig.name, sig.length())',
        },
        {
            k: 'p',
            t: 'التست بيقارن index بـ index، وأي فرق أكبر من `0.01` بيفشل السؤال. يعني لو الأرقام صح والـ indices غلط، الدرجة بتضيع.',
        },
        {
            k: 'code',
            t: 'Task1Test.SignalSamplesAreEqual(\n    "Smoothing", "output/OutMovAvgTest1.txt",\n    r.indices, r.samples)\n# Smoothing Test case passed successfully',
        },
        {
            k: 'note',
            title: 'قبل ما تسلّم',
            t: 'شغّل `python run_tests.py`. لو كل سطر طلع `passed successfully`، اللي عندك سليم. لو سطر طلع `failed`، المشكلة في الأرقام أو في الـ indices، مش في التست.',
            tone: 'warning',
        },
    ],
    tasks: [
        {
            n: 3,
            title: 'Task 3 · Frequency Domain',
            blocks: [
                {
                    k: 'p',
                    t: 'الدالة اللي بتستخدمها `compute_dft(sig, fs)`. بتاخد الإشارة وتردد العينات، وبترجع `FreqData` فيه `freqs` و`amps` و`phases` و`fs`.',
                },
                {
                    k: 'code',
                    t: 'def compute_dft(sig, fs):\n    # X[k] = sum x[n](cos - j sin)\n    # freqs[k]  = k * fs / N\n    # amps[k]   = sqrt(re^2 + im^2)\n    # phases[k] = atan2(im, re)\n    return FreqData(name, freqs, amps, phases, fs)',
                },
                {
                    k: 'p',
                    t: 'في `app.py` الاستدعاء بياخد `fs` من المستخدم الأول:',
                },
                {
                    k: 'code',
                    t: 'fs = simpledialog.askfloat(\n    "Fourier Transform",\n    "Sampling frequency in Hz:",\n    minvalue=0.001)\nself.freq = compute_dft(sig, fs)\nself.show_freq()',
                },
                { k: 'stage', t: 'مثال بالأرقام' },
                {
                    k: 'p',
                    t: 'إشارة `x = [1, 2, 3, 4]`، وتردد العينات `fs = 4` Hz، فالطول `N = 4` وكل خطوة تردد `fs / N = 1` Hz، وده اللي في الجدول.',
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['k', 'freq (Hz)', 'amp', 'phase (rad)'],
                    rows: [
                        ['0', '0', '10.0', '0.0'],
                        ['1', '1', '2.8284', '2.3562'],
                        ['2', '2', '2.0', '-3.1416'],
                        ['3', '3', '2.8284', '-2.3562'],
                    ],
                    caption: 'الأرقام دي مخرجة من الـ framework نفسه على نفس الإشارة',
                },
                {
                    k: 'p',
                    t: 'الـ amp عند `k = 0` هو مجموع الصامبلز، والـ IDFT بترجّع الإشارة الأصلية زي ما هي.',
                },
                {
                    k: 'code',
                    t: 'f = compute_dft(x, 4)\nf.amps      # [10.0, 2.8284, 2.0, 2.8284]\nf.phases    # [0.0, 2.3562, -3.1416, -2.3562]\nreconstruct_signal(f).samples\n            # [1.0, 2.0, 3.0, 4.0]',
                },
                {
                    k: 'p',
                    t: '`dominant_frequencies(freq)` بترجع المكوّنات اللي الـ amp المطبّع بتاعها أكبر من `0.5` بس. في المثال ده مكوّن واحد: `k = 0`، لأن `10` هو الأكبر والباقي أقل من نصه.',
                },
                {
                    k: 'p',
                    t: '`modify_component` بتغيّر مكوّن، وبتغيّر معاه المكوّن المرايا `N - k` بنفس الأمبليتيود وفايز معكوس. و`remove_dc_freq` بتصفّر `amps[0]`.',
                },
                {
                    k: 'note',
                    title: 'الغلطة اللي بتضيع الدرجة',
                    t: 'تعدّل `k` وتسيب `N - k`. بعدها الـ IDFT مش هترجّع إشارة حقيقية، والرسم هيطلع غريب. عدّل من `modify_component`، مش بإيدك على `freq.amps`.',
                    tone: 'warning',
                },
                {
                    k: 'p',
                    t: 'مفيش ملفات من الـ TA للفريكونسي، فالتست بيستخدم `x = [1, 2, 3, 4]` وبيقارن الأمبليتيود والفايز بنفسه:',
                },
                {
                    k: 'p',
                    t: 'اللي بيطبعه `run_tests.py` على المثال ده:',
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['run_tests.py'],
                    rows: [
                        ['DFT of [1,2,3,4] Test case passed successfully'],
                        ['IDFT gives the original signal Test case passed successfully'],
                        ['Modify keeps symmetry Test case passed successfully'],
                    ],
                },
            ],
            fix: 'compute_dft بترجع freqs و amps و phases. عدّل بالمكوّن المرايا، وبـ reconstruct_signal ترجّع الإشارة.',
        },
        {
            n: 4,
            title: 'Task 4 · Time Domain',
            blocks: [
                {
                    k: 'p',
                    t: 'كل دوال الزمن في `operations.py`، وكل واحدة بترجع `Signal` جديد. اللي بتستخدمه في التاسك ده:',
                },
                {
                    k: 'code',
                    t: 'moving_average(sig, w)\nfirst_derivative(sig)\nsecond_derivative(sig)\nshift_signal(sig, k)   # k>0 delay\n                       # k<0 advance\nfold_signal(sig)\nremove_dc_time(sig)',
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['function', 'indices of the result', 'length'],
                    rows: [
                        ['moving_average(sig, w)', 'same start, first w-1 gone', 'N - w + 1'],
                        ['first_derivative', 'starts at 1', 'N - 1'],
                        ['second_derivative', 'starts at 1, ends at N-2', 'N - 2'],
                        ['shift_signal(sig, k)', 'every index + k', 'N'],
                        ['fold_signal', 'negated and reversed', 'N'],
                        ['remove_dc_time', 'same indices', 'N'],
                    ],
                    caption: 'الطول والـ indices بيتغيروا مع كل دالة، والتست بيقارنهم',
                },
                { k: 'stage', t: 'مثال بالأرقام' },
                {
                    k: 'p',
                    t: 'إشارة `[1, 3, 5, 7, 9]` على `indices = 0..4`. كل سطر تحت هو مخرج الدالة عليه:',
                },
                {
                    k: 'code',
                    t: 'moving_average(sig, 3)\n# (0,3) (1,5) (2,7)\nfirst_derivative(sig)\n# (1,2) (2,2) (3,2) (4,2)\nsecond_derivative(sig)\n# (1,0) (2,0) (3,0)\nshift_signal(sig, 2)\n# (2,1) (3,3) (4,5) (5,7) (6,9)\nfold_signal(sig)\n# (-4,9) (-3,7) (-2,5) (-1,3) (0,1)\nremove_dc_time(sig)\n# (0,-4) (1,-2) (2,0) (3,2) (4,4)',
                },
                {
                    k: 'code',
                    t: 'moving_average   # mean of w samples\nfirst_derivative # x(n) - x(n-1)\nsecond_derivative# x(n+1) - 2x(n) + x(n-1)\nremove_dc_time   # x(n) - mean(x)',
                },
                {
                    k: 'p',
                    t: 'المتوسط بياخد `w` صامبلز بداية من كل index، والمشتقة الأولى فرق صامبل واحد، والتانية فرق المشتقة الأولى، و`remove_dc_time` بتشيل متوسط الإشارة من كل صامبل.',
                },
                {
                    k: 'note',
                    title: 'الغلطة اللي بتضيع الدرجة',
                    t: 'ترجّع الصامبلز الصح بـ indices من `0`. الإشارة بتبقى ناقصة من الأول، والـ indices لازم تنقص معاها. الـ framework بيقص الـ indices بنفس طول الصامبلز جوه الدالة، فخد الناتج زي ما هو.',
                    tone: 'warning',
                },
                {
                    k: 'p',
                    t: 'التستات: المتوسط على `Signal1` بـ `w = 3` وعلى `Signal2` بـ `w = 5`، والمشتقات على ramp من `1` لـ `100`، والـ fold والـ shift على ملف `input_fold.txt`.',
                },
                {
                    k: 'p',
                    t: 'اللي بيطبعه `run_tests.py` على التستات دي:',
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['run_tests.py'],
                    rows: [
                        ['Moving average (Signal1, w=3) Test case passed successfully'],
                        ['Moving average (Signal2, w=5) Test case passed successfully'],
                        ['Derivative Test case passed successfully'],
                        ['Shift_Fold_Signal Test case passed successfully'],
                    ],
                },
                {
                    k: 'p',
                    t: '`Shift_Fold_Signal` بيطبع مسار ملف الـ output و سطرين فاضيين قبل النتيجة. ده طبعه، مش خطأ.',
                },
            ],
            fix: 'خمس دوال، كل واحدة بترجع Signal بطول أقل أو indices متزحزحة. خد الناتج من الدالة زي ما هو، متصلّحش الـ indices بإيدك.',
        },
        {
            n: 5,
            title: 'Task 5 · Convolution',
            blocks: [
                {
                    k: 'p',
                    t: '`convolve_signals(a, b)` بترجع `Signal` طوله `n1 + n2 - 1`، وأول index فيه `a.indices[0] + b.indices[0]`.',
                },
                {
                    k: 'code',
                    t: 'def convolve_signals(a, b):\n    # y(n) = sum a(k) * b(n - k)\n    # indices must go up by 1\n    length = a.length() + b.length() - 1\n    start  = a.indices[0] + b.indices[0]\n    # product of a[i] and b[j] -> i + j\n    return Signal(name, indices, samples)',
                },
                { k: 'stage', t: 'مثال التست نفسه' },
                {
                    k: 'p',
                    t: '`ConvTest.py` بيستخدم الإشارتين دول، ومفيش ملفات input ليهم:',
                },
                {
                    k: 'code',
                    t: 'a  indices [-2, -1, 0, 1]\na  samples [1, 2, 1, 1]\nb  indices [0, 1, 2, 3, 4, 5]\nb  samples [1, -1, 0, 0, 1, 1]',
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['index', '-2', '-1', '0', '1', '2', '3', '4', '5', '6'],
                    rows: [['sample', '1', '1', '-1', '0', '0', '3', '3', '2', '1']],
                    caption: 'تسع قيم هي المطلوبة بالحرف',
                },
                {
                    k: 'p',
                    t: 'أول index هو `-2 + 0 = -2`، والطول `4 + 6 - 1 = 9` بالظبط. وترتيب الإشارتين مش بيفرق: `b * a` بتديك نفس الناتج، والتست بيتأكد من ده.',
                },
                {
                    k: 'note',
                    title: 'الغلطة اللي بتضيع الدرجة',
                    t: 'الـ indices لازم تزيد بواحد. لو فيها فجوة، الدالة بترمي `ValueError("Indices of ... must increase by 1")`. ده شرط الفورمولا نفسها، مش عيب في الكود.',
                    tone: 'warning',
                },
                {
                    k: 'p',
                    t: 'اللي بيطبعه `run_tests.py`:',
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['run_tests.py'],
                    rows: [
                        ['Conv Test case passed successfully'],
                        ['Conv commutative (a*b = b*a) Test case passed successfully'],
                    ],
                },
            ],
            fix: 'الطول n1 + n2 - 1، والبداية مجموع أول index في الإشارتين. الـ indices لازم تزيد بواحد.',
        },
        {
            n: 6,
            title: 'Task 6 · Correlation',
            blocks: [
                {
                    k: 'p',
                    t: '`cross_correlation(a, b)` بتعتبر الإشارتين دوريتين، وبترجع `N = max(len(a), len(b))` قيمة، كل واحدة مقسومة على `N`، والإشارة الأقصر بتتكمل أصفار. ولو `normalized = True`، بتقسم كمان على جزر حاصل ضرب طاقة الإشارتين، وده اللي بيخلي أعلى قيمة `1`.',
                },
                {
                    k: 'code',
                    t: 'cross_correlation(a, b)              # normalized\ncross_correlation(a, b, normalized=False)\nauto_correlation(sig)\nlag, delay, corr = time_delay(a, b, ts)',
                },
                { k: 'stage', t: 'مثال بالأرقام' },
                {
                    k: 'p',
                    t: 'الإشارتين في التست، والطول `N = 5`:',
                },
                {
                    k: 'code',
                    t: 'a = [2, 1, 0, 0, 3]\nb = [3, 2, 1, 1, 5]',
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['lag j', '0', '1', '2', '3', '4'],
                    rows: [['r(j)', '0.9719', '0.5916', '0.3803', '0.4226', '0.6761']],
                    caption: 'نفس القيم دي محسوبة في run_tests.py ومقارنة بالكود',
                },
                {
                    k: 'p',
                    t: '`auto_correlation(a)` بتديك `1` عند `j = 0`، وأكبر قيمة عند الصفر. ده تعريفها: الإشارة بتتشابه مع نفسها أكتر عند إزاحة صفر.',
                },
                {
                    k: 'p',
                    t: '`time_delay(a, b, ts)` بترجع تلات حاجات: الـ lag بالعينات، والتأخير بالثواني، وإشارة الكوريلاشن نفسها.',
                },
                {
                    k: 'code',
                    t: 'base = [0,1,4,9,4,1,0,-1]\n# b is base delayed by 3 samples\nlag, delay, corr = time_delay(a, b, 0.1)\n# lag = 3   delay = 0.30000000000000004\n# reversed: lag = -3   delay = -0.3',
                },
                {
                    k: 'note',
                    title: 'الغلطة اللي بتضيع الدرجة',
                    t: 'الـ lag أكبر من `N / 2` معناه lag سالب: `lag = best - N`. في إشارة طولها 8، تأخير `-3` هيطلع `5` لو مش صحّحته. وكمان اطبع `round(delay, 10)` زي `app.py`، وإلا هتطبع `0.30000000000000004`.',
                    tone: 'warning',
                },
                {
                    k: 'p',
                    t: 'اللي بيطبعه `run_tests.py`:',
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['run_tests.py'],
                    rows: [
                        ['Normalized cross-correlation Test case passed successfully'],
                        ['Normalized auto-correlation (r(0) = 1, max at 0) Test case passed successfully'],
                        ['Time delay (3 samples -> 0.3 s) Test case passed successfully'],
                    ],
                },
            ],
            fix: 'الكوريلاشن مقسومة على N ومطبّعة بجزر حاصل ضرب الطاقتين. التأخير هو مكان أكبر قيمة، والسالب بيتصلّح بـ best - N.',
        },
        {
            n: 7,
            title: 'Task 7 · Filtering (FIR)',
            blocks: [
                {
                    k: 'note',
                    title: 'النسخة اللي عندك مفيهاش فلترة',
                    t: 'الـ framework فيه arithmetic و quantization و time domain و frequency domain و convolution و correlation. مفيش فيه دالة فلتر، ومفيش `Filtering` في الـ menu. التاسك ده بتكتبه بنفسك، والدوال اللي فوق مش هتساعدك فيه.',
                    tone: 'warning',
                },
                {
                    k: 'p',
                    t: 'الـ FIR بالـ window method أربع خطوات. الـ ideal impulse response، بعدين الـ window اللي بتختارها من الـ attenuation المطلوب، بعدين تحريك الـ cutoff بنص خطوة التردد، وأخيرًا الضرب.',
                },
                {
                    k: 'steps',
                    items: [
                        {
                            label: 'اختار الـ window',
                            detail: 'الـ attenuation المطلوب هو اللي بيحدد النوع: rectangular أو Hanning أو Hamming أو Blackman.',
                        },
                        {
                            label: 'احسب N',
                            detail: 'من الـ transition band المطلوب، وبعدين خلّيها فردية.',
                        },
                        {
                            label: 'احسب hd(n)',
                            detail: 'الـ cutoff بيتحرك لنص الـ transition band، مش على الحافة.',
                        },
                        {
                            label: 'اضرب واتأكد',
                            detail: 'h(n) = hd(n) * w(n)، والـ coefficients متماثلة ومجموعها قريب من الواحد.',
                        },
                    ],
                },
                {
                    k: 'code',
                    t: 'M  = (N - 1) / 2\nfc = (fc1 + fc2) / 2      # shifted\nfor n in range(N):\n    hd = 2*fc*math.sin(2*math.pi*fc*(n-M))\n    hd = hd / (math.pi*(n-M)) if n != M else 2*fc\n    h[n] = hd * w[n]',
                },
                {
                    k: 'note',
                    title: 'الغلطة اللي بتضيع الدرجة',
                    t: '`N` زوجية، أو الـ cutoff على الحافة بدل نص الـ transition band، أو الـ coefficients مش متماثلة. التلاتة بيفشلوا في المناقشة قبل الكود.',
                    tone: 'warning',
                },
            ],
            fix: 'الفلتر مش في الـ framework: اختار الـ window، احسب N فردية، حرّك الـ cutoff بنص الـ transition band، واتأكد إن المجموع قريب من الواحد.',
        },
    ],
    gotchas: [
        'كل دالة بترجع `Signal`: `indices` و`samples` مع بعض، والتست بيقارن الاتنين.',
        'الفرق المسموح في التست هو `0.01`، وأي فرق أكبر منه بيفشل السؤال.',
        'احفظ كل output بملف بنفس الهيدر (`signal_type`، `is_periodic`، `N`)، وإلا الاختبار هيفشل حتى لو الأرقام صح.',
        'الـ convolution عايزة indices بتزيد بواحد. لو مش كده، الدالة بترمي `ValueError`.',
        'الفريكونسي والزمن والكوريلاشن كلهم في الـ framework. الفلترة لأ، هي اللي بتكتبها بنفسك.',
    ],
};
