import type { Lab } from './types';
import type { LBlock } from './lesson-types';

/**
 * DSP practical, tasks 3 to 7, built to the shape of Zeyad's reference document
 * (Explanation_Task7.pdf / Explanation.md) from Task7_Final.zip, which is the source of
 * truth for every line, number and test line on this page.
 */
export const dspLab: Lab = {
    slug: 'dsp-practical',
    num: '1-7',
    titleAr: 'العملي: التاسكات من 1 لـ 7 على framework',
    titleEn: 'DSP Practical · Tasks 1 to 7',
    source:
        'المشروع النهائي Task7_Final.zip (signal_framework: signal_file.py و operations.py و frequency_domain.py و quantization.py و fir_filter.py) وملف الشرح Explanation.md، وهو جوه نفس الأرشيف',
    goal: 'لكل تاسك: بنود الشيت، والدوال اللي بتنفذها، وكودها، ومثال بالأرقام، وخصائص ممكن المعيد يسألك عليها',
    language: 'Python',
    introBlocks: [
        {
            k: 'p',
            t: 'الصفحة دي شرح لفنكشنز اللوجيك اللي ليها علاقة بالمادة: بنود الشيت، والدالة اللي بتنفذ كل بند، وكودها، ومثال بالأرقام، وخصائص ممكن المعيد يسألك عليها.',
        },
        {
            k: 'p',
            t: 'الواجهة والتيست مش جزء من الصفحة.',
        },
        {
            k: 'note',
            title: 'مصدر كل حاجة على الصفحة',
            t: 'كل سطر كود هنا مقتبس من ملفات `Task7_Final.zip` بتاعتك، وكل رقم مخرج من تشغيلها.',
        },
        {
            k: 'p',
            t: 'الملفات دي هي اللي بتتصحح، فأي حاجة على الصفحة ترجع لها لو حصل خلاف.',
        },
        {
            k: 'p',
            t: 'الأوامر دي وانت جوه فولدر `signal_framework`.',
        },
        {
            k: 'p',
            t: 'ولو `python` مش شغال، جرّب `python3` أو `py`',
        },
        {
            k: 'note',
            title: 'فخ subtraction: الملف اسمه signal1-signal2 والقيمة +1000',
            t: 'Signal1 قيمها 0 و 1 و 2 و 3، و Signal2 قيمها 1000 و 1001 و 1002.',
            tone: 'warning',
        },
        {
            k: 'p',
            t: 'فملف `signal1-signal2.txt` قيمته `+1000`، يعني هو `Signal2 − Signal1` مش `Signal1 − Signal2` (اللي هيدي `-1000`).',
        },
        {
            k: 'p',
            t: 'جرّبتها بالكود: `subtract_signals(Signal2, Signal1)` بيطلع 1000 و 1000 و 1000 مطابق للملف، والعكس بيطلع `-1000`.',
        },
        {
            k: 'p',
            t: 'فلما تعمل subtraction في البرنامج اختار `A = Signal2` و `B = Signal1`.',
        },
        {
            k: 'p',
            t: 'ولو سألك المعيد، قوله إن الملف المتوقع بيطلع بالترتيب ده.',
        },
        {
            k: 'p',
            t: 'أي عملية جديدة بتتضاف في تلات ملفات وبترتيب ثابت.',
        },
        {
            k: 'p',
            t: 'المثال هنا عملية Absolute، وهي نفس الطريقة اللي اتعملت بيها كل عمليات المشروع.',
        },
        {
            k: 'note',
            title: 'الترقيم: 3 و 4 و 5 و 6 و 7',
            t: 'الترقيم هنا زي الشيتات: Task 3 الفريكونسي، Task 4 الزمن، Task 5 convolution، Task 6 correlation، Task 7 filters.',
                tone: 'warning',
        },
{ k: 'stage', t: 'شرح الكود — signal_file.py' },
        {
            k: 'p',
            t: 'الملف ده هو تعريف signal نفسها، وكل باقي المشروع بيتبني عليه.',
        },
        {
            k: 'p',
            t: 'أربع حاجات بس، وكل واحدة ليها سبب في شكلها.',
        },
        { k: 'stage', t: 'class Signal' },
        {
            k: 'p',
            t: 'الكلاس ده هو signal: الاسم، وأرقام samples، والقيم، ونوعها.',
        },
        {
            k: 'code',
            t: 'class Signal:\n    def __init__(self, name, indices, samples,\n                 signal_type=0,\n                 is_periodic=0):\n        self.name = name\n        self.indices = indices\n        self.samples = samples\n        self.signal_type = signal_type\n        self.is_periodic = is_periodic\n\n    def length(self):\n        return len(self.samples)',
        },
        {
            k: 'ul',
            items: [
                '`indices` و `samples` قايمتين منفصلتين مش قايمة أزواج، لأن كل عملية رياضية بتشتغل على القيم لوحدها و indices بتتحرك لوحدها.',
                'لو كانوا أزواج، كل عملية كانت هتفكهم وترجع تجمعهم.',
                '`signal_type` بيبدأ بـ 0 (زمن) وبيبقى 1 في ملفات frequency، و`read_freq_file` بتستخدمه كفحص إن الملف اللي بتقراه فعلاً ملف frequencies.',
                '`is_periodic` بيتنقل من original signal للناتج في كل الدوال، لأنه خاصية للـ signal نفسها مش للعملية.',
                '`length()` بترجع طول `samples` مش `indices`، والاتنين دايمًا نفس الطول في المشروع، فأي دالة بتقص القيم لازم تقص الأرقام معاها.',
            ],
        },
        {
            k: 'note',
            title: 'لو نسيت تقص الاتنين مع بعض',
            t: 'أي دالة بترجع `Signal` بـ `samples` أقصر من `indices` هتفشل في `write_signal_file` وفي الرسم، لأن الكود بيلف على `range(sig.length())` وبيسأل عن `sig.indices[i]`.',
            tone: 'warning',
        },
        {
            k: 'p',
            t: 'عشان كده كل دالة بتقص، بتقص القيم والأرقام في نفس الوقت.',
        },
                { k: 'stage', t: 'class Signal — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'مفيش قانون رياضي: ده تعريف discrete signal `x(n)`.',
                },
                {
                    k: 'p',
                    t: 'الحاجة المهمة إن `indices` و`samples` قايمتين منفصلتين بنفس الطول: الأولى أرقام samples (وممكن تبدأ من قيمة سالبة)، والتانية القيم.',
                },
                {
                    k: 'p',
                    t: 'و`length()` بترجّع `len(samples)`',
                },
                {
                    k: 'p',
                    t: 'السلايد: signal في الزمن هي مدخل كل حاجة في ديك العملي: `x` بتتحوّل بـ `fft` في سلايد 3، و`noisy` في سلايد 6.',
                },
                {
                    k: 'code',
                    t: '@dataclass\nclass Signal:\n    name: str\n    indices: list[int]\n    samples: list[float]\n    signal_type: int = 0\n    is_periodic: int = 0\n\n    def length(self):\n        return len(self.samples)',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `@dataclass` بدل `__init__` بست سطور، وده بيولّد نفس الحقول ونفس الترتيب.',
                        'اللي بيتخسر: `__init__` المكتوب بايدك بيوضّح إن القيم بتتخزن زي ما هي من غير تحقق، و dataclass بتخفي ده.',
                        'كمان لو عايز فحص (زي إن الطولين متساويين) لازم تكتب `__post_init__`',
                        'س: ليه قايمتين مش قايمة أزواج؟',
                        'ج: لأن العمليات الرياضية بتشتغل على القيم لوحدها، و indices بتتحرك لوحدها في shift و folding.',
                        'س: `signal_type` و`is_periodic` بيعملوا إيه؟',
                        'ج: بيتحفظوا مع signal عشان الملفات تتكتب بنفس الهيدر اللي بتتقرا بيه.',
                    ],
                },
        { k: 'stage', t: 'read_signal_file و read_text_lines' },
        {
            k: 'p',
            t: 'بتقرا ملف نصي شكله: تلات سطور هيدر، وبعدهم سطر لكل sample فيه الرقم والقيمة.',
        },
        {
            k: 'code',
            t: 'def read_signal_file(path):\n    data = read_text_lines(path)\n    signal_type = int(data[0])\n    is_periodic = int(data[1])\n    count = int(data[2])\n\n    for line in data[3:3 + count]:\n        parts = line.split()\n        indices.append(int(float(parts[0])))\n        samples.append(float(parts[1]))\n\n    if len(samples) != count:\n        raise ValueError(\n            "Number of rows does not match"\n            " the header")\n\n    name = path.replace("\\\\", "/")\n    name = name.split("/")[`-1`].replace(".txt", "")\n    return Signal(name, indices, samples,\n                  signal_type, is_periodic)',
        },
        {
            k: 'ul',
            items: [
                '`read_text_lines` بتشيل السطور الفاضية قبل العد، لأن ملفات الإدخال فيها سطر فاضي في الآخر، ولو اتحسب كانت `count` هتختلف عن عدد السطور الحقيقي.',
                '`int(float(parts[0]))` بتحوّل `"0.0"` لـ 0، لأن بعض الملفات بتكتب index عشري، و`int("0.0")` بترمي خطأ.',
                'الفحص `len(samples) != count` مش زيادة: لو الملف مقطوع، الرسالة بتقول لك إن الهيدر مش مطابق بدل ما تكمل بsignal ناقص من غير ما تعرف.',
                'اسم signal بيتاخد من اسم الملف بعد ما يشيل المسار و`.txt`، ف signal جاية من `Signal1.txt` اسمها `Signal1`، وده اللي بيظهر في القايمة.',
                '`read_text_lines` بترفض ملفات Word برسالة واضحة (`PK` في أول بايت، أو فشل في فك الترميز)، لأن الملفات دي هي أشهر سبب لخطأ قراءة في المشروع.',
            ],
        },
                { k: 'stage', t: 'قراءة الملفات و fmt — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'مفيش قانون رياضي، فيه عقد تنسيق: `read_text_lines` بترجّع السطور غير الفاضية، و`read_signal_file` بتقرا 3 سطور هيدر (النوع، الدوري، العدد) وبعدهم `count` سطر فيه رقم sample والقيمة، و`fmt` بتكتب `5.0` كـ `5`',
                },
                {
                    k: 'p',
                    t: 'السلايد: مش في ديك العملي.',
                },
                {
                    k: 'p',
                    t: 'الصيغة دي هي صيغة ملفات الإدخال اللي الشيت بيشتغل عليها.',
                },
                {
                    k: 'code',
                    t: 'indices, samples = [], []\nfor line in data[3:3 + count]:\n    i, v = line.split()[:2]\n    indices.append(int(float(i)))\n    samples.append(float(v))\n\nname = path.replace("\\\\", "/").split("/")[`-1`][:`-4`]\nfmt = lambda x: str(int(x)) if float(x).is_integer() else str(round(x, 10))',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: تفكيك السطر في متغيرين، و`[:-4]` بدل `replace(".txt", "")`',
                        'اللي بيتخسر: `[:-4]` بتحذف آخر 4 حروف أي كان، ولو الملف مش `.txt` هتحذف غلط.',
                        'و`replace(".txt","")` أوضح في النية، بس لو الاسم فيه `.txt` في النص هتحذفه كمان.',
                        'س: ليه `int(float(...))` مش `int(...)`؟',
                        'ج: لأن بعض الملفات بتكتب `0.0`، و`int("0.0")` بيرمي خطأ.',
                        'س: ليه بنشيل السطور الفاضية؟',
                        'ج: عشان العدد في الهيدر يطابق عدد السطور اللي بتتقرا، والملفات فيها سطر فاضي في الآخر عادة.',
                        'س: ليه `utf-8-sig`؟',
                        'ج: عشان تشيل علامة BOM لو الملف اتكتب من محرر بيضيفها.',
                    ],
                },
        { k: 'stage', t: 'write_signal_file و fmt' },
        {
            k: 'p',
            t: 'بتكتب signal بنفس الشكل اللي بتتقرا بيه، فتقدر تفتح أي ملف كتبه البرنامج تاني.',
        },
        {
            k: 'code',
            t: 'def write_signal_file(sig, path):\n    f.write(str(sig.signal_type) + "\\n")\n    f.write(str(sig.is_periodic) + "\\n")\n    f.write(str(sig.length()) + "\\n")\n    for i in range(sig.length()):\n        f.write(fmt(sig.indices[i]) + " "\n                + fmt(sig.samples[i]) + "\\n")',
        },
        {
            k: 'ul',
            items: [
                '`fmt` بتكتب `5.0` كـ `5`، وده اللي بيخلي الملفات اللي الكود بيكتبها شكلها زي ملفات الإدخال بالظبط، ومقارنة الملفات بالإيد تبقى ممكنة.',
                '`round(x, 10)` بتشيل زغللة الفلوت زي `0.30000000000000004`، لأن الكتابة بـ 17 رقم بتخلي الملف مختلف عن ملف المعيد حتى لو القيمة صح.',
                'الكتابة بتبدأ بـ `signal_type` و `is_periodic` و `length` بنفس ترتيب القراءة، ولو الترتيب اتغير الملف مش هيتقرا.',
            ],
        },
                { k: 'stage', t: 'write_signal_file — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'مفيش قانون: الدالة بتكتب نفس الصيغة اللي `read_signal_file` بتقراها، تلات سطور هيدر وبعدهم سطر لكل sample `index value`.',
                },
                {
                    k: 'p',
                    t: 'ده اللي بيخلي الملف اللي بيكتبه الكود يتقرا تاني بنفس الكود.',
                },
                {
                    k: 'p',
                    t: 'السلايد: مش في ديك العملي.',
                },
                {
                    k: 'p',
                    t: 'الصيغة دي بتاعة ملفات الإدخال في الشيت.',
                },
                {
                    k: 'code',
                    t: 'lines = [str(sig.signal_type), str(sig.is_periodic),\n         str(sig.length())]\nlines += [fmt(i) + " " + fmt(v)\n          for i, v in zip(sig.indices, sig.samples)]\nopen(path, "w").write("\\n".join(lines) + "\\n")',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: بناء القايمة كلها وبعدين كتابة واحدة بدل `write` في كل سطر.',
                        'اللي بيتخسر: الملف كله بيبقى في الذاكرة قبل ما يتكتب، وده مش مشكلة للـ signals هنا بس هيبقى مشكلة لو million-sample signal sample.',
                        'النسخة الأصلية بتكتب سطر بسطر.',
                        'س: ليه `fmt` في الكتابة؟',
                        'ج: عشان `5.0` تتكتب `5` زي ملفات الإدخال، فالمقارنة النصية تبقى ممكنة.',
                        'س: ليه الهيدر تلات سطور؟',
                        'ج: نفس ترتيب القراءة: النوع، الدوري، العدد.',
                    ],
                },
    ],
    tasks: [
        {
            n: 1,
            title: 'Task 1 · بناء framework والعمليات',
            blocks: [
                { k: 'stage', t: 'المحاضرة — التاسك دي من فين' },
                {
                    k: 'p',
                    t: 'التاسك دي من محاضرة 1: Signals, Systems, and Signal Processing.',
                },
                {
                    k: 'p',
                    t: 'المحاضرة بتبدأ بتعريف signal، وبعدها system، وبعدها sampling.',
                },
                {
                    k: 'p',
                    t: 'والحاجات دي هي أساس التاسك دي كلها.',
                },
                {
                    k: 'ul',
                    items: [
                        'signal: أي كمية بتتغير مع الزمن، زي الصوت.',
                        'system: الحاجة اللي بتعمل عملية على signal.',
                        'signal processing: العملية نفسها.',
                        'continuous time: القيمة موجودة في كل لحظة.',
                        'discrete time: القيمة موجودة عند لحظات متباعدة بس.',
                        'sampling: اختيار القيم عند اللحظات دي.',
                    ],
                },
                {
                    k: 'p',
                    t: 'وقبل ما تبدأ، لازم تكون مذاكر من محاضرة 2 حاجتين: الزمن بين عينتين، ومعدل العينات.',
                },
                {
                    k: 'code',
                    t: 'T  = time between two samples\nFs = 1 / T   # samples per second',
                },
                { k: 'p', t: 'واللي محتاجه من المحاضرتين في التاسك دي:' },
                {
                    k: 'ul',
                    items: [
                        'كل عينة في signal ليها رقم، والرقم اسمه index.',
                        'قيمة العينة عند رقم معين اسمها x(n).',
                        'والقيمة دي هي amplitude العينة، يعني قوتها في اللحظة دي.',
                        'العمليات بتتم على القيم، و index هو اللي بيحدد العينة.',
                        'الملف فيه عمود أرقام: كل سطر قيمة عينة واحدة، والترتيب هو index.',
                    ],
                },
                {
                    k: 'code',
                    t: 'x(0) = 3.5     # index 0\nx(1) = 4.1     # index 1\nx(2) = 2.8     # index 2',
                },
                { k: 'stage', t: 'بنود شيت Task 1 — بناء framework' },
                {
                    k: 'note',
                    title: 'مصدر البنود',
                    t: 'البنود دي منقولة زي ما هي من شيت Task 1 اللي في الدريف، والشيت بيسماها Task 1.',
                },
                {
                    k: 'ol',
                    items: [
                        'Build your framework for Signal processing.',
                        'The ability to read samples of a signal from a txt file and display it in both continuous and discrete representations.',
                        'Add to your framework the menu Arithmetic Operations that includes the following items: Addition: add input signals (any number) and display the resulting signal. Multiplication: multiply a signal by a constant value to amplify or reduce the signal amplitude. (If constant equals `-1`, then signal will be inverted).',
                        'Your framework should have the ability to display two signals at same time.',
                    ],
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['بند', 'الدالة', 'المكان'],
                    rows: [
                        ['2', 'read_signal_file -> read_text_lines', 'signal_file.py'],
                        ['3 · addition', 'add_signals', 'operations.py'],
                        ['3 · multiplication', 'multiply_signal', 'operations.py'],
                        ['4', 'Signal.indices و Signal.samples', 'signal_file.py'],
                    ],
                },
                {
                    k: 'p',
                    t: 'بند 1 هو framework نفسه اللي بيتبني عليه كل حاجة في الصفحة.',
                },
                {
                    k: 'p',
                    t: 'بند 2 و 4 مالهمش دالة حسابية زيادة: القراءة في `read_signal_file`، والعرض بياخد `indices` و`samples` من `Signal`',
                },
                {
                    k: 'note',
                    title: 'بند العرض (2 و 4)',
                    t: 'الرسم نفسه مش موجود على الصفحة دي بقرار منك.',
                },
                {
                    k: 'p',
                    t: 'اللي يخص الكود إن `Signal` بتحفظ `indices` و`samples` في قايمتين، فالرسم المتقطع بيحط نقطة عند كل sample، والمتصل بيوصل نفس النقط بخطوط، واتنين signals في نفس الوقت معناه نفس المحور الأفقي للاتنين.',
                },
                { k: 'stage', t: 'القوانين — كل اللي الكود مبني عليه' },
                {
                    k: 'p',
                    t: 'كل قانون في التاسك دي مجموعة هنا قبل أي كود.',
                },
                {
                    k: 'p',
                    t: 'الكود اللي بعد كده مش أكتر من تنفيذ للسطور دي.',
                },
                {
                    k: 'table',
                    head: ['القانون', 'البند'],
                    rows: [
                        ['sample number', '2'],
                        ['sample value', '2'],
                        ['signal length', '1'],
                        ['addition', '3'],
                        ['multiplication by a constant', '3'],
                        ['inversion', '3'],
                        ['same index', '3'],
                        ['amplitude range', '2'],
                    ],
                },
                {
                    k: 'code',
                    t: '1)  sample number:  n = 0, 1, ... , N - 1\n2)  sample value:   x(n), one for each n\n3)  length:         N = number of samples\n4)  addition:       y(n) = x1(n) + x2(n)\n5)  multiply:       y(n) = c * x(n)\n6)  inversion:      y(n) = -x(n) , c = `-1`\n7)  same index:     add only if indices match\n8)  amplitude:      max(x) - min(x)',
                },
                { k: 'stage', t: 'رموز القوانين' },
                {
                    k: 'table',
                    ltr: true,
                    head: ['symbol', 'meaning'],
                    rows: [
                        ['N', 'number of samples'],
                        ['n', 'sample number, the index'],
                        ['x(n)', 'sample value at index n'],
                        ['c', 'a constant number'],
                        ['y(n)', 'one sample of the result'],
                        ['min, max', 'smallest and largest sample value'],
                        ['Signal', 'name + indices + samples'],
                        ['index', 'the number written above each sample'],
                        ['indices', 'the list of those numbers, in order'],
                    ],
                },
                { k: 'stage', t: 'الفكرة في خمس سطور' },
                {
                    k: 'ul',
                    items: [
                        'التاسك دي بتطلب تبني أساس البرنامج: تقرا signal من ملف، وتخزّنها، وتضيف وتضرب.',
                        'signal في الكود مش قايمة أرقام بس: ليها `samples` (القيم) و `indices` (رقم كل sample)، والاتنين لازم يتحركوا مع بعض.',
                        'قراءة الملف: كل سطر بيتحول لرقم، والأرقام بتتجمع في `Signal` ومعاها نوع signal.',
                        'addition والضرب بيمشوا sample بsample، فمحتاجين الإشارتين بنفس عدد samples.',
                        'الرسم مش جزء من المنطق: الدوال بترجّع signal، والواجهة هي اللي بترسمها.',
                    ],
                },
                { k: 'stage', t: 'مفيش فنكشن مساعدة في الديك للتاسك دي' },
                {
                    k: 'p',
                    t: 'الديك في العملي غطّى حاجتين بس: FFT في سلايد 2 لـ 4، والفلترة بـ scipy في سلايد 5 لـ 7.',
                },
                {
                    k: 'p',
                    t: 'التاسك دي مش منهم، فمفيش فنكشن جاهزة تعملها في سطر.',
                },
                {
                    k: 'p',
                    t: 'الحل كله هو الكود اللي تحت، ومفيش نسخة أقصر منه.',
                },
                { k: 'stage', t: 'شرح الكود — operations.py: العمليات الأساسية' },
                { k: 'stage', t: 'add_signals' },
                {
                    k: 'p',
                    t: 'بتجمع أي عدد من signals في signal واحد، ولو إشارتين منهم عندهم نفس رقم sample بتجمع قيمتهم.',
                },
                {
                    k: 'code',
                    t: 'def add_signals(signals):\n    if len(signals) < 2:\n        raise ValueError("Select at least two signals")\n\n    totals = {}\n    for sig in signals:\n        for i in range(sig.length()):\n            idx = sig.indices[i]\n            if idx in totals:\n                totals[idx] += sig.samples[i]\n            else:\n                totals[idx] = sig.samples[i]\n\n    indices = sorted(totals.keys())\n    samples = [totals[idx] for idx in indices]\n    name = "+".join([s.name for s in signals])\n    return Signal(name, indices, samples)',
                },
                {
                    k: 'ul',
                    items: [
                        '`totals` قاموس مفتاحه رقم sample، مش قايمة.',
                        'السبب إن الإشارتين ممكن يبدأوا من أرقام مختلفة (وحتى سالبة)، ف addition بالترتيب (`samples[i] + samples[i]`) كان هيجمع sample عند 0 مع sample عند 1000 ويطلع نتيجة ملهاش معنى.',
                        '`sorted(totals.keys())` بعد addition، لأن القاموس مش بيحفظ الترتيب، و signal لازم تطلع مرتبة تصاعدي في أرقامها عشان الرسم والقراءة.',
                        'الناتج بيشيل الأرقام الحقيقية مش `0 ..',
                        'N-1`، فأول sample فيه بتبقى نفس أول رقم في المدخلات.',
                        'ده اللي بيخلي `Signal1 + Signal2` يطابق ملف المعيد.',
                        'الفحص `len(signals) < 2` بيمنع addition signal واحد مع نفسها بالغلط من غير ما تحس.',
                        'الاسم بيتكتب بـ `+` بين الأسماء، وده سبب إن `subtract_signals` لازم تغيّره بعدها.',
                    ],
                },
                {
                    k: 'code',
                    t: 'Signal1  (0,0) (1,1) (2,2)\nSignal2  (0,1000) (1,1001) (2,1002)\nadd -> (0,1000) (1,1002) (2,1004)',
                },
                        { k: 'stage', t: 'add_signals — القانون، والأبسط، والأسئلة' },
                        {
                            k: 'p',
                            t: 'القانون: addition sample بsample على نفس رقم sample، مش على نفس الترتيب في القايمة.',
                        },
                        {
                            k: 'p',
                            t: '`totals[idx] += sig.samples[i]` هو القانون نفسه: مجموع القيم اللي بتحمل نفس `idx`.',
                        },
                        {
                            k: 'p',
                            t: 'و`indices = sorted(totals.keys())` بيرجّع الأرقام مرتبة، لأن القاموس مش بيحفظ الترتيب.',
                        },
                        {
                            k: 'p',
                            t: 'السلايد: addition مش موجود في ديك المحاضرة بتاع العملي، اللي فيه FFT والفلترة بس.',
                        },
                        {
                            k: 'p',
                            t: 'مصدره بند Addition في الشيت.',
                        },
                        {
                            k: 'code',
                            t: 'def add_signals(signals):\n    totals = {}\n    for sig in signals:\n        for idx, v in zip(sig.indices,\n                          sig.samples):\n            totals[idx] = totals.get(idx, 0) + v\n    keys = sorted(totals)\n    return Signal("+".join(s.name for s in signals),\n                  keys, [totals[k] for k in keys])',
                        },
                        {
                            k: 'ul',
                            items: [
                                'أبسط في السطور: `zip` بدل حلقة على الأرقام، و`dict.get(idx, 0)` بدل `if idx in totals`.',
                                'من 11 سطر لـ 8.',
                                'اللي بيتخسر: الشرط `if len(signals) < 2: raise` مش موجود في النسخة المختصرة، ولازم يفضل.',
                                'والأهم إن `zip` بتخفي إن الأرقام ممكن تبدأ من قيمة سالبة، وده سبب وجود القاموس أصلاً.',
                                'س: ليه مش `samples[i] + samples[i]`؟',
                                'ج: لأن الإشارتين ممكن يبدأوا من أرقام مختلفة، ف addition بالترتيب بيخلط sample عند 0 مع sample عند 1000.',
                                'س: ليه الناتج مرتب؟',
                                'ج: عشان الرسم والمقارنة، والقاموس مش بيحفظ ترتيب الإدخال.',
                            ],
                        },
                { k: 'stage', t: 'multiply_signal' },
                {
                    k: 'p',
                    t: 'الضرب في ثابت بيضرب كل sample في نفس الرقم، ف amplitude بيزيد أو يقل من غير ما شكل signal يتغير.',
                },
                {
                    k: 'p',
                    t: 'ولو الثابت `-1` كل sample بتتعكس فوق المحور الأفقي، وده inversion زي ما الشيت بيقصده.',
                },
                {
                    k: 'code',
                    t: 'def multiply_signal(sig, c):\n    samples = [x * c for x in sig.samples]\n    return Signal(sig.name + " x " + fmt(c),\n                  list(sig.indices), samples,\n                  sig.signal_type,\n                  sig.is_periodic)',
                },
                {
                    k: 'ul',
                    items: [
                        '`list(sig.indices)` بتعمل نسخة من الأرقام مش بتمرّر نفس القايمة.',
                        'لو اتمررت نفسها، أي تعديل بعدين على signal كان هيعدّل التانية كمان.',
                        '`signal_type` و `is_periodic` بيتنقلوا زي ما هم، لأن الضرب في ثابت مش بيغير نوع signal ولا دوريتها.',
                        'الثابت `-1` مش حالة خاصة في الكود: `x * -1` بتعكس كل sample بنفس السطر، والشيت بس بيسميها inversion عشان تفرقها بالعين.',
                        'الاسم بيزود الثابت في آخره (`x  x 5` لو signal اسمها x وضربتها في 5)، فتعرف من القايمة انت ضربت في كام من غير ما تفتحها.',
                    ],
                },
                { k: 'stage', t: 'خصائص مهمة (ممكن المعيد يسألك عليها)' },
                {
                    k: 'ul',
                    items: [
                        'س: ليه `Signal` كلاس مش قايمة أرقام؟',
                        'ج: لأن signal ليها اسم ونوع و indices.',
                        'الكلاس بيخليهم مع بعض، ومستحيل حد ينسى واحدة منهم.',
                        'س: ليه `indices` مش لازم تبدأ من صفر؟',
                        'ج: لأن signal ممكن تبدأ من أي رقم.',
                        'convolution و correlation بيعتمدوا على الأرقام دي في حساب مواضع الخرج.',
                        'س: `signal_type` بيفرق في إيه؟',
                        'ج: بيقول signal دي في الزمن ولا في frequency.',
                        'signal frequency بتيجي من ملف frequencies جاهز، فمش محتاجة DFT عشان تتعرض.',
                        'س: إيه الفرق بين العرض المتصل والمتقطع؟',
                        'ج: نفس samples.',
                        'الأول بيتوصل بخط والتاني نقط، والقيم مش بتتغير.',
                        'س: لو جمعت إشارتين بطولين مختلفين؟',
                        'ج: `add_signals` بتجمع على الأرقام: كل index بيتجمع مع اللي بنفسه، و index موجود في واحدة بس بيدخل بقيمته.',
                        'س: عرض إشارتين مع بعض بيغيّر في الداتا؟ ج: لأ.',
                        'الرسم قراءة بس، و samples بتفضل زي ما هي.',
                    ],
                },
            ],
        },
        {
            n: 2,
            title: 'Task 2 · subtraction و squaring و normalization و quantization',
            blocks: [
                { k: 'stage', t: 'المحاضرة — التاسك دي من فين' },
                {
                    k: 'p',
                    t: 'التاسك دي من محاضرة 2، الجزء بتاع Quantization & Encoding.',
                },
                {
                    k: 'p',
                    t: 'ومحاضرة 1 بتعرّف quantization نفسها في سطر قبلها.',
                },
                { k: 'p', t: 'اللي محتاجه من محاضرة 1:' },
                {
                    k: 'ul',
                    items: [
                        'continuous valued: القيمة ممكن تكون أي رقم في المدى.',
                        'discrete valued: القيمة من مجموعة محدودة من الأرقام.',
                        'quantization: تحويل القيمة من continuous valued إلى discrete valued.',
                        'quantization عملية تقريب، مش عملية دقيقة.',
                        'digital signal: signal عندها discrete time و discrete valued مع بعض.',
                    ],
                },
                { k: 'p', t: 'ومحاضرة 2 بتديك الطريقة بالخطوات والأرقام:' },
                {
                    k: 'ul',
                    items: [
                        'المدى بين min و max بيتقسم L مستوى متساوي.',
                        'ارتفاع المستوى الواحد اسمه delta.',
                        'كل عينة بتتحول لقيمة المستوى اللي هي جواه.',
                        'كل مستوى ليه رقم من 0 لـ L - 1.',
                        'والرقم ده هو اللي بيتكتب في encoding.',
                        'عدد bits لكتابة الرقم اسمه nb.',
                    ],
                },
                {
                    k: 'code',
                    t: 'delta = (max - min) / L\n\nnb = log2(L)\n\nlevels: 0, 1, 2, ... , L - 1',
                },
                {
                    k: 'p',
                    t: 'والمحاضرة بتحل مثال بـ 8 levels ومثال بـ 4 levels، وتحسب فيهم متوسط خطأ التقريب.',
                },
                {
                    k: 'p',
                    t: 'والبنود التانية في الشيت مش من المحاضرة: subtraction و squaring و normalization و accumulation عمليات على الأرقام، والشيت طالبها في نفس القائمة.',
                },
                { k: 'stage', t: 'بنود شيت Task 2 — subtraction و squaring و normalization و quantization' },
                {
                    k: 'note',
                    title: 'مصدر البنود',
                    t: 'البنود دي منقولة زي ما هي من شيت Task 2 اللي في الدريف، والشيت بيسماها Task 2.',
                },
                {
                    k: 'ol',
                    items: [
                        'Add to your framework the menu Arithmetic Operations that includes the following items: Subtraction: subtract input signals and display the resulting signal.',
                        'Squaring: squaring a signal and displaying the resulting signal.',
                        'Normalization: normalize the signal from `-1` to 1 or 0 to 1 depending on user choice.',
                        'Accumulation of input signal.',
                        'The ability to quantize an input signal (its samples), the application should ask the user for the needed levels or number of bits available (in case of number of bits the application should compute from it the appropriate number of levels). Thereafter, the application should display the quantized signal and quantization error besides the encoded signal.',
                    ],
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['بند', 'الدالة', 'المكان'],
                    rows: [
                        ['1', 'subtract_signals -> add_signals + multiply_signal', 'operations.py'],
                        ['2', 'square_signal', 'operations.py'],
                        ['3', 'normalize_signal', 'operations.py'],
                        ['4', 'accumulate_signal', 'operations.py'],
                        ['5', 'quantize_signal -> QuantResult', 'quantization.py'],
                    ],
                },
                {
                    k: 'p',
                    t: 'بند 1 مش دالة مستقلة: subtraction هو addition مع signal مضروب في `-1`.',
                },
                {
                    k: 'p',
                    t: 'وبند 5 بيرجّع levels والكود والقيمة والخطأ مع بعض، فالبنود التلاتة بتوع quantization بتتغطى بنداء واحد.',
                },
                { k: 'stage', t: 'القوانين — كل اللي الكود مبني عليه' },
                {
                    k: 'p',
                    t: 'كل قانون في التاسك دي مجموعة هنا قبل أي كود.',
                },
                {
                    k: 'p',
                    t: 'الكود اللي بعد كده مش أكتر من تنفيذ للسطور دي.',
                },
                {
                    k: 'table',
                    head: ['القانون', 'البند'],
                    rows: [
                        ['subtraction', '1'],
                        ['squaring', '2'],
                        ['normalization', '3'],
                        ['accumulation', '4'],
                        ['levels from bits', '5'],
                        ['delta', '5'],
                        ['level number', '5'],
                        ['quantized value', '5'],
                        ['quantization error', '5'],
                        ['encoding', '5'],
                    ],
                },
                {
                    k: 'code',
                    t: '1)  subtraction:   y(n) = x1(n) - x2(n)\n2)  squaring:      y(n) = x(n) * x(n)\n3)  accumulation:  y(n) = x(0) + ... + x(n)\n4)  normalization:\n    y(n) = low + (x(n) - min)\n           * (high - low) / (max - min)\n5)  levels:        L = 2 ^ bits\n6)  delta:         (max - min) / L\n7)  level number:\n    k = int((x(n) - min) / delta)\n8)  quantized:\n    q(n) = min + (k + 0.5) * delta\n9)  error:         e(n) = q(n) - x(n)\n10) bits:          nb with 2 ^ nb >= L\n11) encoding:      k written in nb bits',
                },
                { k: 'stage', t: 'رموز القوانين' },
                {
                    k: 'table',
                    ltr: true,
                    head: ['symbol', 'meaning'],
                    rows: [
                        ['L', 'number of levels'],
                        ['bits', 'the number the user gives'],
                        ['nb', 'bits used to write a level number'],
                        ['delta', 'height of one level'],
                        ['k', 'level number of a sample'],
                        ['q(n)', 'quantized value of the sample'],
                        ['e(n)', 'quantization error'],
                        ['min, max', 'smallest and largest sample'],
                        ['low, high', 'the two ends of the normalization range'],
                        ['N', 'number of samples'],
                    ],
                },
                { k: 'stage', t: 'الفكرة في خمس سطور' },
                {
                    k: 'ul',
                    items: [
                        'التاسك دي خمس عمليات: subtraction، squaring، normalization، accumulation، وquantization.',
                        'subtraction هو addition مع signal مضروب في `-1`، فمش محتاج دالة جديدة من الصفر.',
                        'squaring بيضرب كل sample في نفسها، ف signal كلها بتبقى موجبة.',
                        'normalization بيقسم على أكبر قيمة مطلقة، عشان أعلى قيمة تبقى 1 أو `-1`.',
                        'accumulation معناها كل sample بقت مجموع كل اللي قبلها، و quantization بيقرّب كل sample لأقرب مستوى.',
                    ],
                },
                { k: 'stage', t: 'مفيش فنكشن مساعدة في الديك للتاسك دي' },
                {
                    k: 'p',
                    t: 'الديك في العملي غطّى حاجتين بس: FFT في سلايد 2 لـ 4، والفلترة بـ scipy في سلايد 5 لـ 7.',
                },
                {
                    k: 'p',
                    t: 'التاسك دي مش منهم، فمفيش فنكشن جاهزة تعملها في سطر.',
                },
                {
                    k: 'p',
                    t: 'الحل كله هو الكود اللي تحت، ومفيش نسخة أقصر منه.',
                },
                { k: 'stage', t: 'subtract_signals' },
                {
                    k: 'p',
                    t: 'subtraction مش عملية جديدة: هو addition signal الأول مع التانية مضروبة في `-1`، فبياخد نفس منطق الأرقام المتقابلة اللي في addition.',
                },
                {
                    k: 'code',
                    t: 'def subtract_signals(a, b):\n    result = add_signals([a,\n                          multiply_signal(b, `-1`)])\n    result.name = a.name + "-" + b.name\n    return result',
                },
                {
                    k: 'ul',
                    items: [
                        'مفيش subtraction مكتوب من الأول: `add_signals([a, multiply_signal(b, -1)])`، فمفيش نسختين من نفس القانون تختلفوا بعدين.',
                        '`result.name` بيتكتب تاني بعد addition، لأن `add_signals` كانت هتسميها `A + B x -1`، والاسم لازم يعبّر عن subtraction.',
                        'subtraction بيطرح samples عندها نفس رقم sample، فلو الإشارتين بادئين من أرقام مختلفة، الأرقام اللي في واحدة بس بتفضل زي ما هي.',
                    ],
                },
                {
                    k: 'note',
                    title: 'فخ subtraction في الملفات',
                    t: '`subtract_signals(Signal2, Signal1)` هو اللي بيطابق ملف `signal1-signal2.txt` (قيمته `+1000`).',
                    tone: 'warning',
                },
                {
                    k: 'p',
                    t: 'لو عملتها بالعكس هتطلع `-1000`، والسبب إن اسم الملف مش بيقول الترتيب.',
                },
                { k: 'stage', t: 'square_signal و accumulate_signal' },
                {
                    k: 'p',
                    t: 'squaring بيضرب كل sample في نفسها، و accumulate بيجمع accumulation: كل sample بتبقى مجموع اللي قبلها معاها.',
                },
                {
                    k: 'code',
                    t: 'def square_signal(sig):\n    samples = [x * x for x in sig.samples]\n    return Signal(sig.name + "^2",\n                  list(sig.indices), samples,\n                  sig.signal_type,\n                  sig.is_periodic)',
                },
                {
                    k: 'ul',
                    items: [
                        'squaring `x * x` مش `x ** 2`، والفرق إن الاتنين بيدّوا نفس النتيجة للأرقام العادية، بس الأول أسرع ومش بيعمل مشاكل مع الأنواع.',
                        '`total` متغير واحد برة اللوب وبيزيد جوّه: ده تعريف accumulation، ولو كان اتحسب في لوب جديد كل مرة كان هيبقى `O(N²)`',
                        'الطول والأرقام مش بيتغيروا في الدالتين، ف indices بتتنقل زي ما هي.',
                        '`[1, 2, 3, 4]` بتطلع `[1, 3, 6, 10]`، وده الناتج اللي بيتقارن بالملف المتوقع.',
                    ],
                },
                { k: 'stage', t: 'normalize_signal' },
                {
                    k: 'p',
                    t: 'بتنقل signal من مداها الحالي لمدى تحدده انت: من 0 لـ 1، أو من `-1` لـ 1.',
                },
                {
                    k: 'code',
                    t: 'def normalize_signal(sig, low, high):\n    mn = min(sig.samples)\n    mx = max(sig.samples)\n    samples = []\n    for x in sig.samples:\n        if mx == mn:\n            samples.append(low)\n        else:\n            step = (x - mn) * (high - low)\n            samples.append(low + step / (mx - mn))\n    name = sig.name + " norm["\n    name += fmt(low) + "," + fmt(high) + "]"\n    return Signal(name, list(sig.indices), samples,\n                  sig.signal_type,\n                  sig.is_periodic)',
                },
                {
                    k: 'ul',
                    items: [
                        'المعادلة دي تحويل خطي بيبعت `mn` لـ `low` و `mx` لـ `high`.',
                        'لو حطيت `x = mn`، الكسر بيبقى صفر، فالناتج `low`.',
                        'ولو حطيت `x = mx`، الكسر بيبقى واحد، فالناتج `high`.',
                        'الفحص `mx == mn` مش شكليات.',
                        'signal ثابت كل عيناتها نفس القيمة بيخلي المقام صفر.',
                        'والقسمة على صفر في بايثون بترمي `ZeroDivisionError`.',
                        'فالفحص بيرجّع `low` لكل samples بدل ما يقع.',
                        '`(high - low) / (mx - mn)` هي نسبة التحجيم، و`(x - mn)` هي shift.',
                        'الفصل بينهم هو اللي بيخلي نفس الدالة تنفع للمدى (0,1) و (`-1`,1) من غير كود تاني.',
                        'الاسم بيشيل المدى (`norm[-1,1]`) عشان تعرف من القايمة أي نسخة معاك.',
                    ],
                },
                {
                    k: 'code',
                    t: 'x = [2, 4, 6]   min 2, max 6\nnormalize to (0,1):   (2-2)*1/4 = 0\n                      (4-2)*1/4 = 0.5\n                      (6-2)*1/4 = 1',
                },
                { k: 'stage', t: 'normalize_signal — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'الكود ده تنفيذ للقانون 4 فوق: تحويل خطي بيحط أصغر قيمة عند `low` وأكبر قيمة عند `high`.',
                },
                {
                    k: 'p',
                    t: 'سطر الكود هو نفس المعادلة بالحرف.',
                },
                {
                    k: 'p',
                    t: 'السلايد: مش في ديك العملي.',
                },
                {
                    k: 'p',
                    t: 'مصدره بند Normalization في الشيت، والمدى المطلوب بيتحدد من المستخدم: من 0 لـ 1 أو من `-1` لـ 1.',
                },
                {
                    k: 'code',
                    t: 'def normalize_signal(sig, low, high):\n    mn, mx = min(sig.samples), max(sig.samples)\n    span = (mx - mn) or 1\n    return Signal(sig.name + " norm",\n                  list(sig.indices),\n                  [low + (x - mn) * (high - low) / span\n                   for x in sig.samples],\n                  sig.signal_type, sig.is_periodic)',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `min` و`max` في سطر، و list comprehension بدل الحلقة، و`(mx - mn) or 1` بدل `if mx == mn`.',
                        'من 9 سطور لـ 5.',
                        'اللي بيتخسر: `(mx - mn) or 1` أذكى وأصعب في القراءة، ولو المدى صفر بيحط كل القيم عند `low` بدل ما يقسم على صفر، ونفس النتيجة اللي في نسختك.',
                        'الاسم كمان بيخسر المدى اللي في `norm[-1,1]`، وده كان بيفرق لو عندك نسختين من نفس signal.',
                        'س: لو signal كلها صفر؟',
                        'ج: `mx == mn`، فالناتج كله `low`، من غير قسمة على صفر.',
                        'س: ليه بنطرح `mn` الأول؟',
                        'ج: عشان نبدأ من صفر، وبعدين نقسم على المدى فنطلع نسبة بين 0 و 1، وبعدين نمدّها على المدى المطلوب.',
                    ],
                },
                { k: 'stage', t: 'quantization — بند 5 في الشيت' },
                { k: 'stage', t: 'القانون' },
                {
                    k: 'code',
                    t: 'delta = (max - min) / levels\nk     = floor((x - min) / delta)\nmid   = min + (k + 0.5) * delta\nerror = mid - x\nnbits = ceil(log2(levels))',
                },
                {
                    k: 'p',
                    t: 'الفكرة إن المدى بين أصغر sample وأكبر sample بيتقسم لعدد levels، وكل sample بتتحول لرقم الفترة اللي هي جواها، وبعدين الفترة بتتمثل بنقطة في نصها.',
                },
                {
                    k: 'p',
                    t: 'الخطأ هو الفرق بين النص ده و sample الأصلي، وأقصى قيمة ليه delta/2.',
                },
                { k: 'stage', t: 'شرح الكود — quantize_signal' },
                {
                    k: 'code',
                    t: 'def quantize_signal(sig, bits=None, levels=None):\n    if (bits is None) == (levels is None):\n        raise ValueError(\n            "Give either bits or levels")\n    if bits is not None:\n        if bits < 1:\n            raise ValueError(\n                "Bits must be at least 1")\n        levels = 2 ** bits\n    if levels < 2:\n        raise ValueError(\n            "Levels must be at least 2")',
                },
                {
                    k: 'ul',
                    items: [
                        'الشرط `(bits is None) == (levels is None)` بيمنع الحالتين الغلط: مفيش أي واحد منهم، أو الاتنين مع بعض.',
                        'المقارنة بتتحقق إن الاتنين في نفس الحالة، فلو الاتنين None أو الاتنين مش None يبقى فيه غلط.',
                        '`levels = 2 ** bits` هي العلاقة بين عدد bits وعدد levels: عدد bits بيحدد عدد levels.',
                        '`if levels < 2: raise` لأن مستوى واحد معناه كل samples بتتحول لنفس القيمة، والمدى بيبقى صفر.',
                    ],
                },
                {
                    k: 'code',
                    t: '    nbits = 1\n    while 2 ** nbits < levels:\n        nbits += 1\n\n    mn = min(sig.samples)\n    mx = max(sig.samples)\n    delta = (mx - mn) / levels',
                },
                {
                    k: 'ul',
                    items: [
                        'حلقة nbits بتحسب عدد bits اللازمة لكتابة أعلى رقم فترة.',
                        'لو المستخدم دخل levels مباشرة والرقم مش قوة للاتنين (مثلاً 6)، الحلقة بتطلع 3 bits.',
                        'mn و mx من samples نفسها، فالكمّية بتتأقلم مع signal من غير أي رقم من بره.',
                        '`delta = (mx - mn) / levels` عرض الفترة، والقسمة على levels مش levels - 1 لأن كل مستوى بيمثل فترة كاملة.',
                    ],
                },
                {
                    k: 'code',
                    t: '    for x in sig.samples:\n        if delta == 0:\n            k = 0\n        else:\n            k = int((x - mn) / delta)\n            if k > levels - 1:\n                k = levels - 1\n        mid = mn + (k + 0.5) * delta',
                },
                {
                    k: 'ul',
                    items: [
                        '`if delta == 0: k = 0` بتمسك signal الثابت: المدى صفر، والقسمة على صفر كانت هتوقع الدالة.',
                        '`if k > levels - 1: k = levels - 1` بتمسك أكبر sample: (mx - mn)/delta بيساوي levels بالظبط، وده رقم فترة برة المدى.',
                        '`mid = mn + (k + 0.5) * delta` بياخد نص الفترة، فأقصى خطأ delta/2 بدل delta.',
                        '`intervals.append(k + 1)` بيبدأ الترقيم من 1، و k الداخلي بيفضل من 0 عشان يتحول لكود.',
                    ],
                },
                {
                    k: 'code',
                    t: '        intervals.append(k + 1)\n        encoded.append(\n            format(k, "0" + str(nbits) + "b"))\n        quantized.append(mid)\n        error.append(mid - x)\n\n    return QuantResult(levels, nbits, delta,\n                       intervals, encoded,\n                       quantized, error)',
                },
                {
                    k: 'p',
                    t: 'format(k, "03b") بتحوّل الرقم لكود ثنائي بطول ثابت.',
                },
                {
                    k: 'p',
                    t: 'الطول الثابت مهم لأن المقارنة نصية: 1 و 001 مختلفين، و nbits هي اللي بتحدد كام صفر في الأول.',
                },
                { k: 'stage', t: 'مثال بالأرقام' },
                {
                    k: 'code',
                    t: 'x = [0, 1, 2, 3, 4]   levels = 4\nmn = 0, mx = 4, delta = 1.0\nnbits = 2\n\nk         = [0, 1, 2, 3, 3]\nintervals = [1, 2, 3, 4, 4]\nencoded   = [00, 01, 10, 11, 11]\nquantized = [0.5, 1.5, 2.5, 3.5, 3.5]\nerror     = [0.5, 0.5, 0.5, 0.5, `-0`.5]',
                },
                {
                    k: 'p',
                    t: 'وبـ bits = 3 على نفس signal: levels 8، و delta = 0.5، فالفترات [1, 3, 5, 7, 8] والأكواد [000, 010, 100, 110, 111].',
                },
                {
                    k: 'p',
                    t: 'زيادة بت واحد بتقصّ نص عرض الفترة، فبتقصّ نص الخطأ.',
                },
                { k: 'stage', t: 'خصائص مهمة (ممكن المعيد يسألك عليها)' },
                {
                    k: 'ul',
                    items: [
                        'أقصى خطأ delta/2، ومتوسط قدرة الخطأ بتقل 4 مرات (6 dB) كل ما تضيف بت، لأن delta بتقسم على 2.',
                        'الترقيم بيبدأ من 1 في intervals ومن 0 في k، والفرق مقصود: الأول للعرض، والتاني للتحويل لثنائي.',
                        'عدد bits بيتحسب من عدد levels، فـ 6 levels بتاخد 3 bits مش 2.',
                        'أصغر قيمة بعد quantization هي mn + delta/2، مش mn: الكمّية بتحرّك المدى لنص فترة من الجهتين.',
                        'الخطأ محسوب quantized - original، فإشارته بتدور حوالين الصفر ومجموعه مش لازم يكون صفر.',
                    ],
                },
            ],
        },
{
            n: 3,
            title: 'Task 3 · Frequency Domain',
            blocks: [
                { k: 'stage', t: 'المحاضرة — التاسك دي من فين' },
                {
                    k: 'p',
                    t: 'التاسك دي من محاضرة 3، الجزء التاني: Discrete Transforms.',
                },
                {
                    k: 'p',
                    t: 'المحاضرة بتشرح Fourier Series و Fourier Transform، وبعدهم DFT و IDFT، وخصائص DFT، وكمّ حساباتها.',
                },
                {
                    k: 'p',
                    t: 'وقبلها لازم تكون مذاكر حاجتين.',
                },
                {
                    k: 'p',
                    t: 'من محاضرة 1: معنى discrete signal، ورمزها في الزمن في السطر اللي تحت.',
                },
                {
                    k: 'code',
                    t: 'x(n)   # n = sample number',
                },
                {
                    k: 'p',
                    t: 'ومن محاضرة 2: إن sampling frequency هي مقلوب الزمن بين عينتين، وإن أي frequency بتتقاس نسبة ليها.',
                },
                {
                    k: 'code',
                    t: 'Fs = 1 / T',
                },
                { k: 'p', t: 'واللي محتاجه من المحاضرة نفسها، بأرقامها:' },
                {
                    k: 'ul',
                    items: [
                        'المحاضرة بتفترض `N` عينة في الزمن، وكل عينة ليها رقم',
                        'أول frequency في spectrum هي أول harmonic، وقيمتها في السطر اللي تحت.',
                        'DFT بتاخد `N` قيمة حقيقية في الزمن، وبترجّع `N` قيمة مركبة في frequency.',
                        'كل قيمة مركبة ليها جزء حقيقي وجزء تخيلي، والاتنين بيتحولوا لـ amplitude و phase.',
                        'والمحاضرة بتحسب تكلفة الحساب كام عملية، والنتيجة في السطر اللي تحت.',
                        'ومن التكلفة دي جت FFT: نفس الناتج، بخطوات أقل.',
                    ],
                },
                {
                    k: 'code',
                    t: 'samples:  x(0), x(T), ... , x((N-1)T)\n\nfirst frequency:  Omega = 2 pi / (N T)\n\ncomplex multiplications:  N^2\ncomplex additions:        N (N - 1)',
                },
                {
                    k: 'note',
                    title: 'ليه frequency بتتقسم على N',
                    t: 'الزمن بين عينتين `T`، فطول signal كلها `N T`.',
                },
                {
                    k: 'p',
                    t: 'أول frequency بتكمل دورة واحدة في الطول ده.',
                },
                {
                    k: 'p',
                    t: 'وأي component رقمه `k` قيمته `k` مرة منها.',
                },
                {
                    k: 'code',
                    t: 'first frequency = 1 / (N T)\n\nk-th frequency  = k / (N T)\n               = k Fs / N',
                },
                {
                    k: 'p',
                    t: 'الخطوة الأخيرة بتبدّل `1 / T` بـ `Fs`، لأن `Fs = 1 / T`',
                },
                { k: 'stage', t: 'بنود شيت Task 3 — Frequency Domain' },
                {
                    k: 'note',
                    title: 'مصدر البنود',
                    t: 'البنود الخمسة دي منقولة زي ما هي من شيت التاسك، والكود اللي معمول لها كله في `Task7_Final`.',
                    tone: 'note',
                },
                {
                    k: 'p',
                    t: 'الصفحة ماشية على البنود بنفس ترتيب الشيت، وكل بند تحته الدالة اللي بتنفذه والكود بتاعها.',
                },
                {
                    k: 'ol',
                    items: [
                        'Apply Fourier transform to any input signal, display frequency vs amplitude (normalised between 0 and 1) and frequency vs phase, after asking the user for the sampling frequency in Hz.',
                        'Display the dominant frequencies (amplitude > 0.5).',
                        'Allow modifying the amplitude and phase of the signal components.',
                        'Remove the DC component (remove F(0)).',
                        'Allow signal reconstruction using IDFT.',
                    ],
                },
                { k: 'stage', t: 'كل بند والدالة اللي بتنفذه' },
                {
                    k: 'table',
                    ltr: true,
                    head: ['بند', 'الدالة', 'المكان'],
                    rows: [
                        ['1', 'dft -> compute_dft -> dft, normalized_amps', 'frequency_domain.py'],
                        ['2', 'dominant -> dominant_frequencies', 'frequency_domain.py'],
                        ['3', 'modify -> modify_component', 'frequency_domain.py'],
                        ['4', 'remove_dc_freq -> remove_dc_freq', 'frequency_domain.py'],
                        ['5', 'idft -> reconstruct_signal -> idft', 'frequency_domain.py'],
                    ],
                },
                { k: 'stage', t: 'القوانين — كل اللي الكود مبني عليه' },
                {
                    k: 'p',
                    t: 'كل قانون في التاسك دي مجموعة هنا قبل أي كود.',
                },
                {
                    k: 'p',
                    t: 'الكود اللي بعد كده مش أكتر من تنفيذ للسطور دي.',
                },
                {
                    k: 'table',
                    head: ['القانون', 'البند'],
                    rows: [
                        ['DFT', '1'],
                        ['component frequency', '1'],
                        ['amplitude', '1'],
                        ['phase', '1'],
                        ['normalization', '1'],
                        ['dominant frequencies', '2'],
                        ['modify a component', '3'],
                        ['spectrum symmetry', '3'],
                        ['remove the DC component', '4'],
                        ['IDFT', '5'],
                        ['reconstruction', '5'],
                    ],
                },
                {
                    k: 'code',
                    t: '1)  X(k) = sum x(i) exp(-j 2 pi k i / N)\n2)  f(k) = k * Fs / N\n3)  amp(k) = sqrt(real^2 + imag^2)\n4)  phase(k) = atan2(imag, real)\n5)  norm(k) = amp(k) / max(amp)\n6)  dominant: norm(k) > 0.5\n7)  modify: amp(k) = A , phase(k) = phi\n8)  symmetry: X(N - k) = conj(X(k))\n9)  remove DC: X(0) = 0\n10) x(n) = (1/N) sum X(k) exp(+j 2 pi k n / N)\n11) reconstruction: x(n) from amps and phases',
                },
                { k: 'stage', t: 'رموز القوانين' },
                {
                    k: 'table',
                    ltr: true,
                    head: ['symbol', 'meaning'],
                    rows: [
                        ['N', 'number of samples'],
                        ['i', 'sample number in time'],
                        ['k', 'component number in frequency'],
                        ['sum', 'sum from 0 to N - 1'],
                        ['j', 'imaginary unit, j * j = -1'],
                        ['exp', 'exponential function'],
                        ['conj', 'same value, imaginary part negated'],
                        ['amp', 'amplitude'],
                        ['phase', 'phase angle, radians'],
                    ],
                },
                {
                    k: 'note',
                    title: 'القانون 8 بيمشي على القوانين 7 و 9',
                    t: 'كل sample في الملف رقم حقيقي.',
                },
                {
                    k: 'p',
                    t: 'عشان كده spectrum بيطلع متماثل.',
                },
                {
                    k: 'p',
                    t: 'كل component ومرايته ليهم نفس amplitude.',
                },
                {
                    k: 'p',
                    t: 'وphase بتاع الاتنين معاكس.',
                },
                {
                    k: 'code',
                    t: 'mirror = N - k\namp[mirror]   = amp[k]\nphase[mirror] = -phase[k]',
                },
                {
                    k: 'p',
                    t: 'فأي تعديل على component لازم يتكرر على مرايته.',
                },
                {
                    k: 'p',
                    t: 'وإلا signal راجع من IDFT يطلع مركب، مش حقيقي.',
                },
                { k: 'stage', t: 'الفكرة في خمس سطور' },
                {
                    k: 'ul',
                    items: [
                        'signal في الملف هي samples في الزمن: كل sample ليها رقم، وليها قيمة.',
                        'Fourier transform بياخد samples دي ويطلع منها frequencies.',
                        'كل frequency ليه amplitude (قد إيه هو قوي) وphase (متأخر عن الصفر بقد إيه).',
                        'DFT هي الحساب اليدوي: لكل frequency `k` بتضرب samples في كوساين وجايب وتجمعهم.',
                        'من هنا بتيجي كلمة Discrete.',
                        'FFT نفس ناتج DFT بالظبط، بس بتحسبه بخطوات أقل، فبتخلص أسرع بكتير.',
                        'محور frequencies بيتحسب بسطر واحد: `freq = k * fs / N`.',
                        'هنا `fs` sampling frequency، والمستخدم بيدخله، و `N` عدد samples، و `k` رقم frequency وبيبدأ من صفر.',
                    ],
                },
                { k: 'stage', t: 'الطريق اللي الدكتور قصده — الفنكشنز المساعدة' },
                {
                    k: 'p',
                    t: 'الديك في العملي مديك فنكشنز جاهزة عشان التاسك متبقاش طويلة.',
                },
                {
                    k: 'p',
                    t: 'سلايد 2 بتقول استخدم `fft` و `ifft` من numpy أو scipy، وسلايد 3 بتوريك إزاي تطلع amplitude، وسلايد 4 بتوريك phase.',
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['الفنكشن', 'بتاخد إيه', 'بترجع إيه', 'السلايد'],
                    rows: [
                        ['fft(x)', 'قايمة samples', 'N قيمة مركبة، واحدة لكل frequency', '3'],
                        ['ifft(X)', 'spectrum المركب', 'samples تاني في الزمن', '3'],
                        ['np.abs(X)', 'spectrum المركب', 'amplitude لكل frequency', '3'],
                        ['np.angle(X)', 'spectrum المركب', 'الزاوية بالراديان', '4'],
                    ],
                    caption: '`np.angle` بترجّع راديان. لو عايز درجات، اضرب في `180 / pi` أو استخدم `np.rad2deg` الجاهزة.',
                },
                {
                    k: 'code',
                    t: 'from numpy.fft import fft, ifft\nimport numpy as np\n\nx  = [1, 2, 3, 4]   # samples من الملف\nsr = 4              # sampling frequency\n\nX     = fft(x)      # spectrum المركب\nN     = len(X)\nfreq  = np.arange(N) * sr / N\namp   = np.abs(X)\nphase = np.rad2deg(np.angle(X))\n\nprint(freq)    # [0. 1. 2. 3.]\nprint(amp)     # [10. 2.83 2. 2.83]\nprint(phase)   # [0. 135. `-180`. `-135`.]\nprint(amp / amp.max())\n# [1. 0.2828 0.2 0.2828]\nprint(np.real(ifft(X)))\n# [1. 2. 3. 4.]',
                },
                {
                    k: 'p',
                    t: 'السطور دي بتعمل نفس شغل التاسك: نفس محور frequency، ونفس amplitude، ونفس phase، ونفس الرجوع للزمن.',
                },
                {
                    k: 'p',
                    t: 'الفرق إن كودك بيحسبها بحلقات وانت شايف كل خطوة، و numpy بتعملها في سطر.',
                },
                {
                    k: 'note',
                    title: 'ليه الدكتور مديك الفنكشن دي؟',
                    t: 'سلايد 2 فيها مقارنة: DFT المكتوبة بالإيد بتاخد حوالي 120 ms، و FFT حوالي 16 ms، و `fft` من numpy بتاخد ميكروثانية.',
                },
                {
                    k: 'p',
                    t: 'الغرض إنك متكتبش الحساب الطويل في التاسك، وتستخدم الفنكشن، وتفهم هي بتعمل ايه.',
                },
                {
                    k: 'note',
                    title: 'الطبقة اللي تحت',
                    t: 'اللي جاي بعد كده هو كودك انت.',
                },
                {
                    k: 'p',
                    t: 'اقراه عشان تعرف الفنكشن بتخفي ايه، وده بالظبط اللي الدكتور بيسأل عليه.',
                },
                { k: 'stage', t: 'شرح الكود — frequency_domain.py' },
                { k: 'stage', t: 'العمليات البسيطة — مفيش شكل أبسط' },
                {
                    k: 'p',
                    t: 'الأربع دوال دول كل واحدة سطر واحد في القانون، ومفيش شكل أبسط منهم بجد: `multiply_signal` بتضرب كل sample في ثابت، و`subtract_signals` بتحوّل subtraction لaddition بعد ضرب في `-1`، و`square_signal` بتربّع كل sample، و`accumulate_signal` بتحسب accumulation.',
                },
                {
                    k: 'p',
                    t: 'أي «تبسيط» هنا هيبقى مجرد شكل تاني مش أسهل.',
                },
                {
                    k: 'code',
                    t: 'multiply:  samples = [x * c for x in sig.samples]\nsubtract:  return add_signals([a,\n                     multiply_signal(b, `-1`)])\nsquare:    samples = [x * x for x in sig.samples]\naccumulate: total += x  →  samples.append(total)',
                },
                {
                    k: 'ul',
                    items: [
                        'س: ليه subtraction مبني على addition مش حلقة لوحده؟',
                        'ج: لأن subtraction هو addition مع سالب، والقانون واحد، فمفيش نسختين من نفس الحساب تختلفوا بعدين.',
                        'س: `list(sig.indices)` ليه؟',
                        'ج: عشان الناتج يبقى signal مستقل بقايمة جديدة، مش نسخة بتشارك الأصل.',
                        'س: accumulation ده إيه؟',
                        'ج: `y(n) = sum x(k)` من البداية لـ n، وده تكامل تقريبي في الزمن المتقطع.',
                    ],
                },
        { k: 'stage', t: 'النسخة numpy — الطريق القصير' },
        {
            k: 'p',
            t: 'من هنا الشغل بقى بـ `numpy`. `np.fft.fft` تنفيذ لنفس قانون DFT، مش تقريب ليه، فالأرقام هي هي بالظبط.',
        },
        {
            k: 'code',
            t: "import matplotlib.pyplot as plt\nimport numpy as np\nfrom numpy.fft import fft, ifft\n\ndef dft(samples):\n    return fft(samples)\n\ndef idft(amps, phases):\n    X = np.array(amps) * np.exp(1j * np.array(phases))\n    return ifft(X).real\n\ndef compute_dft(sig, fs):\n    X = fft(sig.samples)\n    N = len(X)\n    n = np.arange(N)\n    T = N / fs\n    return FreqData(sig.name, (n / T).tolist(),\n                    np.abs(X).tolist(), np.angle(X).tolist(), fs)\n\nX = fft(x)\nN = len(X)\nn = np.arange(N)\nT = N / sr\nfreq = n / T\n\nplt.figure(figsize=(12, 6))\n\nplt.subplot(121)\nplt.stem(freq, np.abs(X), \"b\", markerfmt=\" \", basefmt=\"-b\")\nplt.xlabel(\"Freq (Hz)\")\nplt.ylabel(\"FFT Amplitude |X(freq)|\")\nplt.xlim(0, 10)\n\nplt.subplot(122)\nplt.plot(t, ifft(X).real, \"r\")\nplt.xlabel(\"Time (s)\")\nplt.ylabel(\"Amplitude\")\n\nplt.tight_layout()\nplt.show()",
        },
        {
            k: 'img',
            src: './t3-spectrum.png',
            caption: 'ده اللي الكود ده بيرسمه: الـ spectrum على الشمال، والإشارة راجعة على اليمين.',
        },
        {
            k: 'p',
            t: 'الفكرة كلها: `fft` بتحسب، و `np.abs` بتطلع الـ amplitude، والرسمة بتوريك الاتنين جنب بعض.',
        },
        {
            k: 'ul',
            items: [
                '`np.fft.fft` بترجع array مركب، والعنصر رقم `k` فيه هو `X(k)`.',
                '`np.abs` و `np.angle` هما `sqrt(re**2 + im**2)` و `atan2(im, re)`.',
                '`np.fft.ifft` بتقسم على `N` جواها، فمفيش قسمة مكتوبة بالإيد.',
            ],
        },
        {
            k: 'table',
            head: ['الدالة القديمة', 'النسخة numpy'],
            rows: [
                ['`make_tables`', 'مفيش، `fft` بتحسب الزوايا جواها'],
                ['`dft`', '`np.fft.fft(samples)`'],
                ['`idft`', '`np.fft.ifft(X)`'],
                ['`compute_dft`', '`np.abs(X)` و `np.angle(X)`'],
                ['`reconstruct_signal`', '`np.fft.ifft(X).real.tolist()`'],
                ['`normalized_amps`', 'نفسها، أو `amps / np.max(amps)`'],
            ],
        },
        {
            k: 'note',
            title: 'الـ phase عند بند amplitude بتاعه صفر',
            t: 'الـ amplitude في كل بند زي ما هو في النسختين. الـ phase كمان زي ما هو في كل بند amplitude بتاعه مش صفر. عند بند amplitude بتاعه صفر الزاوية مالها معنى، والنسختين ممكن يطبعوا رقمين مختلفين، وده مش بيأثر على الإرجاع.',
            tone: 'note',
        },
        { k: 'stage', t: 'النسخة numpy — ملفك بعد التعديل' },
        {
            k: 'p',
            t: 'ده ملفك زي ما هو، والتغيير في تلات فنكشنز بس: `dft` و `idft` و `compute_dft`. نفس الأسماء ونفس الترتيب ونفس التعليقات، و `make_tables` اتشالت لأن مفيش حاجة بتستخدمها.',
        },
        {
            k: 'code',
            t: "import numpy as np\n\ndef dft(samples):\n    # X[k] = sum over n of x[n] * (cos(2*pi*k*n/N) - j*sin(2*pi*k*n/N))\n    X = np.fft.fft(samples)\n    real = X.real.tolist()\n    imag = X.imag.tolist()\n    return real, imag\n\n\ndef idft(amps, phases):\n    # x[n] = (1/N) * sum over k of X[k] * (cos(2*pi*k*n/N) + j*sin(2*pi*k*n/N))\n    n = len(amps)\n\n    X = np.zeros(n, dtype=complex)\n    for k in range(n):\n        X[k] = amps[k] * math.cos(phases[k]) + 1j * amps[k] * math.sin(phases[k])\n\n    samples = np.fft.ifft(X).real\n    return samples.tolist()\n\n\ndef compute_dft(sig, fs):\n    n = sig.length()\n    X = np.fft.fft(sig.samples)\n    freqs = []\n    amps = []\n    phases = []\n    for k in range(n):\n        freqs.append(k * fs / n)\n        amps.append(np.abs(X[k]))\n        phases.append(np.angle(X[k]))\n    return FreqData(sig.name, freqs, amps, phases, fs)",
        },
        { k: 'stage', t: 'طريقة الدكتور في السلايد — fft وبعدها رسمة' },
        {
            k: 'p',
            t: 'السلايد بيستخدم `fft` بنفس الطريقة، وبيضيف رسمة فيها subplotين: الـ amplitude على الشمال، والإشارة راجعة على اليمين. دي طريقة الدكتور، مش جزء من ملفك.',
        },
        {
            k: 'code',
            t: "import matplotlib.pyplot as plt\nimport numpy as np\nfrom numpy.fft import fft, ifft\n\ndef dft(samples):\n    return fft(samples)\n\ndef idft(amps, phases):\n    X = np.array(amps) * np.exp(1j * np.array(phases))\n    return ifft(X).real\n\ndef compute_dft(sig, fs):\n    X = fft(sig.samples)\n    N = len(X)\n    n = np.arange(N)\n    T = N / fs\n    return FreqData(sig.name, (n / T).tolist(),\n                    np.abs(X).tolist(), np.angle(X).tolist(), fs)\n\nX = fft(x)\nN = len(X)\nn = np.arange(N)\nT = N / sr\nfreq = n / T\n\nplt.figure(figsize=(12, 6))\n\nplt.subplot(121)\nplt.stem(freq, np.abs(X), \"b\", markerfmt=\" \", basefmt=\"-b\")\nplt.xlabel(\"Freq (Hz)\")\nplt.ylabel(\"FFT Amplitude |X(freq)|\")\nplt.xlim(0, 10)\n\nplt.subplot(122)\nplt.plot(t, ifft(X).real, \"r\")\nplt.xlabel(\"Time (s)\")\nplt.ylabel(\"Amplitude\")\n\nplt.tight_layout()\nplt.show()",
        },
        {
            k: 'img',
            src: './t3-spectrum.png',
            caption: 'ده اللي الكود ده بيرسمه: الـ spectrum على الشمال، والإشارة راجعة على اليمين.',
        },
        {
            k: 'p',
            t: 'الفكرة كلها: `fft` بتحسب، و `np.abs` بتطلع الـ amplitude، والرسمة بتوريك الاتنين جنب بعض.',
        },
        {
            k: 'fold',
            t: 'النسخة الطويلة — dft و compute_dft بالجداول والحلقات',
            blocks: [
{ k: 'stage', t: 'بند 1 · make_tables — جداول الجيب والجيب التمام' },
        {
            k: 'p',
            t: 'بتحسب الكوساين والجايب لكل الزوايا الممكنة مرة واحدة، عشان الحلقات بعدها تستخدمهم من غير حساب.',
        },
        {
            k: 'code',
            t: 'def make_tables(n):\n    cos_table = []\n    sin_table = []\n    for m in range(n):\n        angle = 2 * math.pi * m / n\n        cos_table.append(math.cos(angle))\n        sin_table.append(math.sin(angle))\n    return cos_table, sin_table',
        },
        {
            k: 'ul',
            items: [
                'الجدول فيه `n` زاوية بس (من 0 لـ `2π`)، مع إن الشغل كله `n × n` زاوية.',
                'السبب إن الزوايا في DFT كلها من الشكل `2π·m/n`، فأي `k·i` بيتحول لزاوية واحدة من دول بـ `% n`، فالجدول بيكفي.',
                'الجدول بيتحسب مرة واحدة لكل signal، ولو كان اتحسب جوه الحلقة كان الحساب بقى `N²` استدعاء لـ `cos` و `sin`، وده اللي بيخلي signal الطويل تاخد دقايق بدل ثواني.',
                'الدالة بترجع الاتنين في نفس الوقت (`return cos_table, sin_table`)، واللي بينادي بيفكهم في سطر واحد.',
            ],
        },
                { k: 'stage', t: 'make_tables — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'القانون: جداول `cos(2πm/N)` و`sin(2πm/N)` لـ `m = 0 ..',
                },
                {
                    k: 'p',
                    t: 'N-1`، مرة واحدة، وبعدين `dft` و`idft` بيقروا منها بـ `(k*i) % N`',
                },
                {
                    k: 'p',
                    t: 'السلايد: نفس فكرة `np.abs(X)` و`np.angle(X)` في سلايد 3، بس الجداول دي بتتحسب بالإيد بدل ما تتنادى من مكتبة.',
                },
                {
                    k: 'code',
                    t: 'angles = [2 * math.pi * m / n for m in range(n)]\ncos_t = [math.cos(a) for a in angles]\nsin_t = [math.sin(a) for a in angles]',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: حساب الزوايا مرة واحدة، وبعدين `cos` و`sin` في comprehensions.',
                        'اللي بيتخسر: مفيش حاجة، نفس عدد العمليات ونفس النتيجة، والفرق إن الشكل المختصر بيحسب الزاوية مرة واحدة بدل مرتين.',
                        'س: ليه الجداول أصلاً؟',
                        'ج: لأن DFT بيحتاج نفس الزوايا `N` مرة، فحسابها مرة واحدة بيحوّل التكلفة من `N²` حساب مثلثات لـ `N`',
                        'س: ليه `% n` لما تقرا؟',
                        'ج: لأن `k*i` ممكن يوصل لـ `N²`، والجدول فيه `N` عنصر بس.',
                    ],
                },
        { k: 'stage', t: 'بند 1 · dft' },
        {
            k: 'p',
            t: 'بتحسب `X(k)` لكل `k` بالقانون، وبترجع الجزء الحقيقي والتخيلي مش amplitude.',
        },
        {
            k: 'code',
            t: 'def dft(samples):\n    n = len(samples)\n    cos_table, sin_table = make_tables(n)\n    real = []\n    imag = []\n    for k in range(n):\n        re = 0\n        im = 0\n        for i in range(n):\n            m = (k * i) % n\n            re += samples[i] * cos_table[m]\n            im -= samples[i] * sin_table[m]\n        real.append(re)\n        imag.append(im)\n    return real, imag',
        },
        {
            k: 'ul',
            items: [
                '`m = (k * i) % n` هي folding الدالة: الزاوية المطلوبة `2π·k·i/n`، ولو `k·i` عدّى `n` بيترجع من الأول بـ `%`.',
                'ده صحيح رياضيًا لأن `cos` و `sin` دوريين كل `2π`، وبيخلي الجدول يكفي.',
                '`im -=` ب signal السالب مش الموجبة، لأن القانون فيه `-j` (من `e^(-j2πkn/N)`).',
                'لو خدت signal بالموجب، phase هيطلع معكوس و IDFT مش هترجّع original signal.',
                '`re` و `im` بيتصفّروا في أول كل `k`، لأن كل `k` component مستقل بيتبني من الصفر.',
                'الحلقتين المتداخلتين هما سبب `N²` عملية: لكل `k` بنلف على كل samples.',
                'مفيش FFT هنا عن قصد، لأن الدكتور مشدد على التنفيذ بالقانون.',
                'الدالة بترجع `real` و `imag` منفصلين، مش أرقام مركبة، لأن باقي المشروع بيمسك amplitude وphase مش عدد مركب، فالفصل بيوفر تحويلات.',
            ],
        },
        {
            k: 'note',
            title: 'لو نسيت `% n`',
            t: 'الزاوية هتطلع أكبر من `2π` وهتخرج عن حدود الجدول، فيطلع `IndexError`.',
            tone: 'warning',
        },
        {
            k: 'p',
            t: 'ولو حسبت الزاوية بـ `math.cos` مباشرة بدل الجدول، النتيجة صح بس الوقت بيطول جدًا على signals الطويلة.',
        },
                { k: 'stage', t: 'dft — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'الكود ده تنفيذ للقانون 1 فوق، مكتوب سطر بسطر. سطر الضرب في `cos_table`، وسطر الضرب في `sin_table`، وسطر الزاوية `m = (k * i) % n`.',
                },
                {
                    k: 'p',
                    t: 'التلاتة دول هما `X(k) = sum x(i) e^(-j 2π k i / N)` بعد ما الجزء المركب اتفك لـ cos و sin.',
                },
                {
                    k: 'p',
                    t: 'السلايد: ديك العملي بيغطي FFT في سلايدات 2 و 3 و 4، وبيحط `np.fft.fft` جنب التنفيذ اليدوي مع أرقام السرعة.',
                },
                {
                    k: 'p',
                    t: 'DFT بالإيد هو اللي بيتطلب في الشيت، و fft على السلايد للمقارنة.',
                },
                {
                    k: 'code',
                    t: 'def dft(samples):\n    n = len(samples)\n    cos_t, sin_t = make_tables(n)\n    re = [sum(samples[i] * cos_t[(k * i) % n]\n              for i in range(n)) for k in range(n)]\n    im = [-sum(samples[i] * sin_t[(k * i) % n]\n               for i in range(n)) for k in range(n)]\n    return re, im',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `sum(...',
                        'for ...)` جوه comprehension بدل حلقتين وحساب accumulation.',
                        'من 14 سطر لـ 6، والقانون بقى مقروء مرة واحدة.',
                        'اللي بيتخسر: `% n` بقى جوه التعبير فمش باين إنه إعادة تدوير للزاوية، وأصعب إنك تحط `print` جوه الحلقة لو الدكتور طلب تشوف الخطوات.',
                        'الشكل الأصلي أقرب للقانون المكتوب في المحاضرة.',
                        'س: ليه `% n`؟',
                        'ج: لأن الجداول فيها `n` زاوية بس (من 0 لـ `2π`)، فأي `k*i` أكبر بيتلف لنفس الزاوية.',
                        'س: ليه `im` سالبة؟',
                        'ج: لأن `e^(-jθ) = cos θ - j sin θ`، والجزء التخيلي بياخد signal سالب.',
                        'س: ليه الجداول؟',
                        'ج: بدل حساب `cos` و`sin` في كل زوج، بيتحسبوا `n` مرة بس.',
                    ],
                },
        { k: 'stage', t: 'بند 1 · compute_dft' },
        {
            k: 'p',
            t: 'بتحوّل مخرج `dft` لsignal ترددي كاملة: frequencies، وamplitude، وphase، وsampling frequency.',
        },
        {
            k: 'code',
            t: 'def compute_dft(sig, fs):\n    n = sig.length()\n    real, imag = dft(sig.samples)\n    freqs = []\n    amps = []\n    phases = []\n    for k in range(n):\n        freqs.append(k * fs / n)\n        amps.append(math.sqrt(\n            real[k] ** 2 + imag[k] ** 2))\n        phases.append(\n            math.atan2(imag[k], real[k]))\n    return FreqData(sig.name, freqs, amps,\n                    phases, fs)',
        },
        {
            k: 'ul',
            items: [
                '`freqs.append(k * fs / n)` بتحوّل رقم component `k` لfrequency بالهرتز.',
                'من غير `fs` مفيش طريقة تعرف frequency الحقيقي، وده سبب إن البرنامج بيسألك على sampling frequency قبل التحويل.',
                '`amps` = `sqrt(re² + im²)`، وده طول العدد المركب، يعني مقدار frequency ده في signal.',
                '`math.atan2(imag, real)` مش `atan(imag/real)`، لأن `atan2` بتعرف الربع من signal الاتنين: component في الربع التاني والتالت بيطلعوا زاوية صح، و`atan` لوحدها بتلخبطهم.',
                '`FreqData` بتشيل `fs` معاها، لأن `reconstruct_signal` والرسم محتاجينه بعدين من غير ما تسأل تاني.',
                'مثال: `[1,2,3,4]` بـ `fs = 4` بتطلع `amps = [10, 2.8284, 2, 2.8284]` و `phases = [0, 2.3562, -3.1416, -2.3562]`',
            ],
        },
                { k: 'stage', t: 'compute_dft و normalized_amps — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'الكود ده تنفيذ للقانون 2 و 3 و 4 فوق: `freqs` هي القانون 2، و`amps` هي القانون 3، و`phases` هي القانون 4.',
                },
                {
                    k: 'p',
                    t: 'و`normalized_amps` بتقسم على أكبر amplitude، فبتطلع بين 0 و 1.',
                },
                {
                    k: 'p',
                    t: 'السلايد: `np.abs(X)` و`np.angle(X)` في سلايدات 3 و 4 هما بالظبط `amps` و`phases`، و`freq = n / T` هي نفس `k·fs/N`',
                },
                {
                    k: 'code',
                    t: 'real, imag = dft(sig.samples)\nn = sig.length()\nreturn FreqData(sig.name,\n    [k * fs / n for k in range(n)],\n    [math.hypot(r, i) for r, i in zip(real, imag)],\n    [math.atan2(i, r) for r, i in zip(real, imag)], fs)',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `math.hypot(r, i)` بدل `sqrt(r**2 + i**2)`، و`zip` بدل تلات قوايم بتتبني في نفس اللوب.',
                        'اللي بيتخسر: الحلقة الواحدة القديمة كانت بتبني التلاتة مع بعض في مرور واحد على `k`، والنسخة الجديدة بتعمل تلات مرورات.',
                        'الفرق مش مهم عند `N` صغيرة، بس الشكل القديم أسرع شوية وأوضح في الترتيب.',
                        'س: ليه بنقسم على أكبر amplitude في `normalized_amps`؟',
                        'ج: عشان البند بيطلب amplitude بين 0 و 1، والقسمة على الأكبر بتحقق ده من غير ما تغيّر frequencies ولا phase.',
                        'س: لو signal كلها صفر؟',
                        'ج: `biggest == 0`، والدالة بترجّع أصفار بدل ما تقسم على صفر.',
                        'س: ليه `atan2` مش `atan`؟',
                        'ج: لأن `atan2` بتعرف الربع من signal الجزء الحقيقي والتخيلي، ف phase يطلع صح في الأربع أرباع.',
                    ],
                },
            ],
        },
        { k: 'stage', t: 'بند 1 · normalized_amps — normalization بين 0 و 1' },
        {
            k: 'p',
            t: 'بتحوّل amplitude لقيم من 0 لـ 1 عشان الرسم يبقى مقروء.',
        },
        {
            k: 'code',
            t: 'def normalized_amps(freq):\n    biggest = max(freq.amps)\n    if biggest == 0:\n        return [0 for a in freq.amps]\n    return [a / biggest for a in freq.amps]',
        },
        {
            k: 'ul',
            items: [
                'القسمة على `max` مش على المجموع، عشان أعلى component يبقى 1 بالظبط، والرسم يبقى نسبي لأقوى frequency.',
                'الفحص `biggest == 0` بيحمي من signal كلها أصفار (القسمة على صفر)، وبيرجّع أصفار بدل ما يقع.',
                '`dominant_frequencies` بتستخدم الدالة دي، فمعيار الـ 0.5 معناها نص أعلى component.',
            ],
        },
        { k: 'stage', t: 'بند 2 · dominant_frequencies' },
        {
            k: 'p',
            t: 'بترجّع components عندها amplitude normalized أكبر من حد معيّن (0.5 افتراضيًا).',
        },
        {
            k: 'code',
            t: 'def dominant_frequencies(freq, limit=0.5):\n    norm = normalized_amps(freq)\n    result = []\n    for k in range(freq.length()):\n        if norm[k] > limit:\n            result.append(\n                (k, freq.freqs[k], norm[k]))\n    return result',
        },
        {
            k: 'ul',
            items: [
                'المقارنة `> limit` مش `>=`، فcomponent amplitude بتاعه normalized 0.5 بالظبط مش بيتحسب، وده اللي الفرق بيبان فيه.',
                'الرجوع تلاتة مع بعض `(k, freq, amp)` مش رقم واحد، لأن اللي بيترسم أو يتكتب في الرسالة محتاج التلاتة.',
                'بترجّع قايمة ممكن تبقى فاضية، والبرنامج بيتعامل مع الحالة دي برسالة "No component has amplitude > 0.5" بدل ما يقع.',
            ],
        },
                { k: 'stage', t: 'modify_component — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'القانون: تعديل component واحد في spectrum.',
                },
                {
                    k: 'p',
                    t: 'الكود ده تنفيذ للقانون 8 فوق: component `k` له mirror عند `N - k`، وتعديل amplitude بيتكرر على mirror بنفس القيمة، وتعديل phase بالعكس.',
                },
                {
                    k: 'p',
                    t: 'السلايد: تعديل amplitude و phase هو نفسه اللي بيتعمل في `X` في سلايد 3 قبل `ifft`، لأن `X` عدد مركب وفيه الاتنين.',
                },
                {
                    k: 'code',
                    t: 'mirror = n - k\nif k and mirror != k:\n    freq.amps[mirror] = freq.amps[k]\n    freq.phases[mirror] = -freq.phases[k]',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `if k and mirror != k` بدل `has_mirror = (k != 0 and mirror != k)`، وحط التعديل مرة واحدة بعد ما تعدّل الأصل.',
                        'اللي بيتخسر: ترتيب التعديل بقى مهم (تعدّل الأصل الأول وبعدين تنسخ)، ولو اتقلب الترتيب mirror هتاخد القيمة القديمة.',
                        'النسخة الأصلية بتعدّل الاتنين من نفس القيمة الجديدة، وده أأمن.',
                        'س: ليه `k = 0` مالوش mirror؟',
                        'ج: لأن `N - 0 = N` وهي برة القايمة، و DC component واحد مش زوج.',
                        'س: ليه `mirror == k` ممكن يحصل؟',
                        'ج: عند `k = N/2` لما `N` تبقى زوجية، و mirror هي نفسها، فتعديلها مرتين بيلغي تعديل phase.',
                        'س: ليه phase بالسالب؟',
                        'ج: لأن signal الحقيقي بتحتاج spectrum يبقى مرافق متماثل، و phase المتمم بياخد signal المعاكس.',
                    ],
                },
        { k: 'stage', t: 'بند 3 · modify_component' },
        {
            k: 'p',
            t: 'بتغيّر amplitude أو phase لـ component واحد، وبتغيّر معاه component المرايا المقابل عشان signal تفضل حقيقية.',
        },
        {
            k: 'code',
            t: 'def modify_component(freq, k, new_amp=None,\n                      new_phase=None):\n    n = freq.length()\n    if k < 0 or k >= n:\n        raise ValueError(\n            "Component index must be 0 to "\n            + str(n - 1))\n\n    mirror = n - k\n    has_mirror = (k != 0 and mirror != k)\n\n    if new_amp is not None:\n        freq.amps[k] = new_amp\n        if has_mirror:\n            freq.amps[mirror] = new_amp\n    if new_phase is not None:\n        freq.phases[k] = new_phase\n        if has_mirror:\n            freq.phases[mirror] = -new_phase',
        },
        {
            k: 'ul',
            items: [
                '`mirror = n - k` لأن component mirror للـ frequency `k` هو `N - k`: نفس frequency من الناحية التانية في اللف الدوري.',
                'amplitude بتتنقل للـ mirror **بنفس القيمة**، و phase **بالسالب**.',
                'السبب إن signal الحقيقي شرطها `X(N-k) = X*(k)`، يعني نفس الطول وزاوية معكوسة.',
                'لو نسيت السالب، signal راجعة من IDFT بتبقى مركبة وفيها جزء تخيلي، والرسم بيطلع مقلوب.',
                '`has_mirror` بيمنع حالتين.',
                'الأولى: `k = 0`، وده DC، وملوش mirror. لو عدّلته بـ `N - 0 = N` هتطلع برة القايمة.',
                'التانية: `k = N/2` لما `N` تبقى زوجية، وmirror هي نفسها. تعديلها مرتين بيلغي تعديل phase.',
                'الفحص `k < 0 or k >= n` بيرمي رسالة مفهومة بدل `IndexError` غامض.',
                'بعد `modify_component(f, 1, new_amp=5, new_phase=0.5)` لازم `amps[3] = 5` و `phases[3] = -0.5`',
            ],
        },
                { k: 'stage', t: 'dominant_frequencies و remove_dc_freq — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'الكود ده تنفيذ للقانون 6 فوق: dominant frequencies هي اللي amplitude بتاعها normalized أكبر من `limit`.',
                },
                {
                    k: 'p',
                    t: 'السلايد: في سلايد 3 بيتطبع amplitude من `np.abs(X)`، وcomponent `k = 0` هو DC، وده اللي بيتشال في بند 4.',
                },
                {
                    k: 'code',
                    t: 'def dominant_frequencies(freq, limit=0.5):\n    norm = normalized_amps(freq)\n    return [(k, freq.freqs[k], norm[k])\n            for k in range(freq.length())\n            if norm[k] > limit]\n\ndef remove_dc_freq(freq):\n    freq.amps[0] = freq.phases[0] = 0',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: comprehension بدل الحلقة و `append`.',
                        '`remove_dc_freq` أصلاً سطر واحد ومفيش أبسط منه.',
                        'اللي بيتخسر: مفيش حاجة مهمة، الاتنين بيقروا نفس الأرقام.',
                        'الفرق إن comprehension بتبني قايمة جديدة كل مرة، والحلقة كانت بتضيف على قايمة موجودة.',
                        'س: ليه المقارنة `>` مش `>=`؟',
                        'ج: لأن البند بيقول أكبر من 0.5، فcomponent عنده amplitude 0.5 بالظبط مش مسيطر.',
                        'س: ليه بنطبّع قبل المقارنة؟',
                        'ج: لأن 0.5 في البند نسبة من أكبر amplitude، مش قيمة مطلقة.',
                        'س: ليه بنصفّر phase كمان؟',
                        'ج: لأن component amplitude بتاعه صفر مالوش phase معنى، وسيبانها بيأثر على `idft` لو اتحسبت.',
                    ],
                },
        { k: 'stage', t: 'بند 4 · remove_dc_freq' },
        {
            k: 'p',
            t: 'بتصفّر component صفر، يعني تشيل المتوسط من signal.',
        },
        {
            k: 'code',
            t: 'def remove_dc_freq(freq):\n    freq.amps[0] = 0\n    freq.phases[0] = 0',
        },
        {
            k: 'ul',
            items: [
                'بتصفّر amplitude و phase مع بعض: amplitude لوحدها كفاية رياضيًا، بس phase بيفضل قدام في الجدول والرسم ويلخبط.',
                'بعد IDFT، signal بتطلع `x - mean` بالظبط.',
                'مثال: `[1,2,3,4]` متوسطها 2.5، فالنتيجة `[-1.5, -0.5, 0.5, 1.5]`، وهي نفس نتيجة `remove_dc_time`',
            ],
        },
                { k: 'stage', t: 'idft — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'القانون: `x(n) = (1/N) sum X(k) e^(+j 2π k n / N)`.',
                },
                {
                    k: 'p',
                    t: 'الكود بيبني `real` و`imag` من `amps` و`phases` الأول (`amps[k] * cos(phases[k])`)، وبعدين بيجمع بـ `+` بدل `-`، وبينتهي بـ `total / n` وهي `1/N`',
                },
                {
                    k: 'p',
                    t: 'السلايد: ديك العملي بيعرض `ifft` في سلايدات 2 و 3 جنب `fft`، والاتنين بيعملوا نفس اللي `idft` بتعمله بس ب FFT السريع.',
                },
                {
                    k: 'code',
                    t: 'def idft(amps, phases):\n    n = len(amps)\n    cos_t, sin_t = make_tables(n)\n    re = [amps[k] * math.cos(phases[k]) for k in range(n)]\n    im = [amps[k] * math.sin(phases[k]) for k in range(n)]\n    return [sum(re[k] * cos_t[(k * i) % n]\n               + im[k] * sin_t[(k * i) % n]\n               for k in range(n)) / n\n            for i in range(n)]\n\nnp.real(np.fft.ifft(X))   # same law, faster',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: نفس فكرة `dft` بـ comprehension، وسطر `np.fft.ifft` لو مطلوب الأرقام بس.',
                        'اللي بيتخسر: `+` و `/ n` بيبقوا جوه تعبير طويل، وهمّا بالظبط الحاجتين اللي بيتسألوا.',
                        'في الشكل الأصلي `total / n` سطر لوحده، وده أنفع للمراجعة.',
                        'س: ليه signal `+` هنا و`-` في DFT؟',
                        'ج: لأن `idft` بترجع من frequency للزمن، وده تحويل عكسي فبياخد المرافق.',
                        'س: لو نسيت `1/N`؟',
                        'ج: signal الراجع تطلع مكبّرة `N` مرة، والشكل صح والقيم غلط.',
                    ],
                },
        {
            k: 'fold',
            t: 'النسخة الطويلة — idft بالحلقات',
            blocks: [
        { k: 'stage', t: 'بند 5 · idft' },
        {
            k: 'p',
            t: 'بترجّع signal الزمني من amplitude و phase.',
        },
        {
            k: 'code',
            t: 'def idft(amps, phases):\n    n = len(amps)\n    cos_table, sin_table = make_tables(n)\n    real = []\n    imag = []\n    for k in range(n):\n        real.append(amps[k]\n                    * math.cos(phases[k]))\n        imag.append(amps[k]\n                    * math.sin(phases[k]))\n\n    for i in range(n):\n        total = 0\n        for k in range(n):\n            m = (k * i) % n\n            total += (real[k] * cos_table[m]\n                      - imag[k] * sin_table[m])\n        samples.append(total / n)',
        },
        {
            k: 'ul',
            items: [
                'أول لوب بترجّع العدد المركب من شكله القطبي: `amp·cos(phase)` هو الجزء الحقيقي و `amp·sin(phase)` هو التخيلي.',
                'ده عكس اللي `compute_dft` عملته بـ `sqrt` و `atan2`',
                'subtraction `real·cos - imag·sin` هو فك `X(k)·e^(+j2πkn/N)`، وعلامة الموجب في الأس هي الفرق بين IDFT و DFT.',
                'القسمة على `n` في الآخر هي `1/N` في قانون IDFT.',
                'من غيرها signal راجعة بتطلع مكبّرة `N` مرة، و signal راجعة مش هتساوي الأصل.',
                'بترجع `samples` لوحدها مش `Signal`، لأن `reconstruct_signal` هي اللي بتبني signal وتدّيها أرقام.',
            ],
        },
        {
            k: 'note',
            title: 'الفرق بين الاتنين في سطر',
            t: 'DFT فيه `-j` ومفيش قسمة.',
            tone: 'warning',
        },
        {
            k: 'p',
            t: 'IDFT فيه `+j` وقسمة على `N`.',
        },
        {
            k: 'p',
            t: 'أي غلط في واحدة من الاتنين بيخلي `IDFT` ما ترجّعش الأصل، والفرق بيبان في الناتج.',
        },
            ],
        },
        { k: 'stage', t: 'بند 5 · reconstruct_signal' },
        {
            k: 'p',
            t: 'بتبني signal زمني من بيانات frequency الحالي.',
        },
        {
            k: 'code',
            t: 'def reconstruct_signal(freq):\n    samples = idft(freq.amps, freq.phases)\n    indices = list(range(freq.length()))\n    return Signal(freq.name + " IDFT",\n                  indices, samples)',
        },
        {
            k: 'ul',
            items: [
                'بتاخد amplitude و phase الحاليين، فأي تعديل عملته بـ `modify_component` أو `remove_dc_freq` بيظهر في signal بترجع.',
                'ده اللي بيخليك تشوف أثر التعديل.',
                'الأرقام `0 ..',
                'N-1`، لأن بيانات frequency مش شايلة أرقام samples الأصلية، و IDFT بيرجّع signal من أول الصفر.',
                'الاسم بياخد `IDFT` عشان تفرقها في القايمة عن الأصل.',
            ],
        },
                { k: 'stage', t: 'read_freq_file — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'مفيش قانون رياضي هنا: الدالة بتقرا ملف spectrum بصيغة ثابتة (سطر أول 1، وبعده اسم، وعدد، وبعدهم سطور `freq amp phase`)، وبترجّع `FreqData`.',
                },
                {
                    k: 'p',
                    t: 'أهم سطرين: فحص السطر الأول، واسترجاع `fs` من الفرق بين أول ترددين.',
                },
                {
                    k: 'p',
                    t: 'السلايد: مش في ديك العملي.',
                },
                {
                    k: 'p',
                    t: 'الصيغة دي جاية من ملفات spectrum بتاعة المشروع نفسه.',
                },
                {
                    k: 'code',
                    t: 'if int(data[0]) != 1:\n    raise ValueError("not a frequency file")\n\nfreqs, amps, phases = [], [], []\nfor line in data[3:3 + count]:\n    f, a, p = (float(v) for v in line.split())\n    freqs.append(f); amps.append(a); phases.append(p)\n\nfs = count * (freqs[1] - freqs[0]) if count > 1 else 0',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: تفكيك السطر في تلات متغيرات بسطر واحد بدل `parts[0]` و`parts[1]` و`parts[2]`',
                        'اللي بيتخسر: لو السطر فيه عمود زيادة، التفكيك بيرمي `ValueError` بدل ما يتجاهله.',
                        'النسخة الأصلية بتاخد أول تلاتة وتسيب الباقي، وده أسمح مع ملفات مختلفة.',
                        'س: ليه بنسترجع `fs`؟',
                        'ج: لأن الملف مش بيحفظ `fs`، والفرق بين أول ترددين هو `fs / N`، فالضرب في `N` بيرجّعه.',
                        'س: ليه `fs = 0` لما يكون فيه frequency واحد؟',
                        'ج: لأن مفيش فرق تحسب منه، والبرنامج بيستخدم `fs` في العرض بس.',
                    ],
                },
                { k: 'stage', t: 'write_freq_file — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'القانون: صيغة الملف هي نفس صيغة ملف الزمن بس بتلات أعمدة في كل سطر.',
                },
                {
                    k: 'p',
                    t: 'أول سطر `1` (نوع frequency)، والتاني `0` (مش دورية)، والتالت عدد الصفوف `N`، وبعدهم `N` سطر، كل واحد فيهم `freq amp phase`',
                },
                {
                    k: 'p',
                    t: 'السلايد: مش في ديك العملي.',
                },
                {
                    k: 'p',
                    t: 'الصيغة دي متاخدة من `read_freq_file` نفسها ومن ملفات `output/` في المشروع.',
                },
                {
                    k: 'code',
                    t: 'def write_freq_file(freq, path):\n    with open(path, "w") as f:\n        f.write("1\\n0\\n"\n                + str(freq.length()) + "\\n")\n        for k in range(freq.length()):\n            f.write(fmt(freq.freqs[k]) + " "\n                    + fmt(freq.amps[k]) + " "\n                    + fmt(freq.phases[k]) + "\\n")',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: بناء الملف كله في قايمة صفوف، وبعدين `"\\n".join(rows)` وكتابة واحدة، و`zip` على التلات قوايم مع بعض فمستحيل عمود يتزحزح عن التاني.',
                        'اللي بيتخسر: `open()` من غير `with` بيسيب الغلق للـ garbage collector، والملف كله بيقعد في الذاكرة بدل ما يتكتب سطر بسطر.',
                        'للـ spectrum الصغير ده مش مشكلة، لكن الكتابة سطر بسطر أأمن كعادة.',
                        'س: ليه أول سطر `1`؟',
                        'ج: عشان `read_freq_file` بترفض أي ملف أول سطر فيه مش `1`، فلو كتبت `0` الملف اللي انت كتبته مش هيتقرا تاني.',
                        'س: ليه بنكتب `N` في السطر التالت؟',
                        'ج: القارئ بياخد `data[3:3 + count]` بالظبط، فمن غير العدد مش هيعرف يوقف فين.',
                        'س: ليه `fmt` هنا كمان؟',
                        'ج: عشان `5.0` تتكتب `5` زي ملفات الإدخال، والمقارنة النصية بين ملفك والملف المتوقع تطلع مطابقة.',
                    ],
                },
        { k: 'stage', t: 'حفظ وقراءة spectrum — مش بند، بس لازم للشغل عليه' },
        {
            k: 'p',
            t: 'قراءة وكتابة ملفات frequency: نفس فكرة ملفات الزمن بس كل سطر فيه frequency وamplitude وphase.',
        },
        {
            k: 'code',
            t: 'def read_freq_file(path):\n    data = read_text_lines(path)\n    if int(data[0]) != 1:\n        raise ValueError(\n            "This is not a frequency domain"\n            " file (first line must be 1)")\n\n    for line in data[3:3 + count]:\n        parts = line.split()\n        freqs.append(float(parts[0]))\n        amps.append(float(parts[1]))\n        phases.append(float(parts[2]))\n\n    fs = 0\n    if count > 1:\n        fs = count * (freqs[1] - freqs[0])\n    return FreqData(name, freqs, amps,\n                    phases, fs)',
        },
        {
            k: 'ul',
            items: [
                'الفحص `int(data[0]) != 1` بيرفض أي ملف زمن (أوله 0) بدل ما يقرا frequencies غلط ويطلع رسم ملهوش معنى.',
                '`fs = count * (freqs[1] - freqs[0])` بيرجّع sampling frequency من المسافة بين أول ترددين.',
                'السبب إن المسافة بين كل component والتالي ليه هي `fs / N` بالظبط، فعكسها بيطلع `fs`.',
                'لو الملف فيه component واحد، مفيش مسافة تحسب منها فبترجع صفر.',
                'كل سطر لازم 3 قيم (`freq amp phase`)، والفحص `len(parts) < 3` بيرمي رسالة بتقول شكل السطر الصح.',
                '`write_freq_file` بتكتب `1` في أول سطر (نوع frequency)، و`0` للتانية (مش دورية)، وبعدها العدد، وبعدها `freq amp phase` لكل component.',
                'نفس الترتيب اللي `read_freq_file` بتقراه.',
            ],
        },
                { k: 'stage', t: 'مثال بالإيد' },
                {
                    k: 'calc',
                    title: 'DFT لsignal [1, 2, 3, 4] بsampling frequency 4',
                    given: ['signal `x = [1, 2, 3, 4]` يعني `N = 4`', 'sampling frequency `fs = 4`'],
                    wanted: 'frequencies، و amplitude، و phase، وdominant frequencies، و signal بعد إزالة DC',
                    steps: [
                        {
                            do: '`Δf = fs / N = 4 / 4 = 1`، ف frequencies 0 و 1 و 2 و 3.',
                            why: 'frequency component `k` هو `k · fs / N`، وده اللي بيتكتب في جدول components.',
                        },
                        {
                            do: '`X(0) = 1 + 2 + 3 + 4 = 10`، و phase صفر.',
                            why: 'عند `k = 0` الكوساين واحد والجايب صفر، ف DFT بيرجع مجموع samples، وده DC.',
                        },
                        {
                            do: '`X(1)`: الحقيقي `1·1 + 2·0 + 3·(-1) + 4·0 = -2`، والتخيلي `-(1·0 + 2·1 + 3·0 + 4·(-1)) = 2`',
                            why: 'الزوايا `2πkn/N` عند `k = 1` هي 0 و `π/2` و `π` و `3π/2`، وقيم الكوساين والجايب عندها من دايرة الوحدة.',
                        },
                        {
                            do: '`amp = sqrt(4 + 4) = 2.8284`، و `phase = atan2(2, -2) = 2.3562` rad يعني 135 درجة.',
                            why: 'الطول من فيثاغورس، والزاوية من `atan2` لأنها بتفرّق بين الأرباع.',
                        },
                        {
                            do: '`X(2)`: الحقيقي `1 - 2 + 3 - 4 = -2`، والتخيلي صفر، فـ `amp = 2` و phase `-3.1416` rad يعني -180 درجة.',
                            why: 'الجايب عند مضاعفات `π` مش صفر بالظبط في حساب الفلوت، فـ `atan2` بترجع `-π` بدل `+π`. نفس الزاوية.',
                        },
                        {
                            do: '`X(3)` هي mirror `X(1)`: `amp = 2.8284` و `phase = -2.3562`',
                            why: 'signal حقيقي، فamplitude components متماثلة حول `N/2` و phase معاكس signal.',
                        },
                        {
                            do: 'amplitude normalized = amplitude ÷ 10، فتبقى 1 و 0.2828 و 0.2 و 0.2828، وdominant frequencies component واحد هو `k = 0`',
                            why: '`normalized_amps` بتقسم على أكبر قيمة، و`dominant_frequencies` بتاخد اللي أكبر من `0.5`',
                        },
                        {
                            do: 'إزالة DC: `X(0) = 0`، وبعد IDFT signal بتبقى `-1.5, -0.5, 0.5, 1.5`',
                            why: 'المتوسط `(1+2+3+4)/4 = 2.5`، وsubtraction المتوسط من كل sample بيدي نفس الناتج.',
                        },
                    ],
                    answer: 'frequencies `[0, 1, 2, 3]`، و amplitude `[10, 2.8284, 2, 2.8284]`، و phase `[0, 2.3562, -3.1416, -2.3562]`، والمسيطر `k = 0`، وإزالة DC بترجّع `[-1.5, -0.5, 0.5, 1.5]`',
                    mistakes: [
                        'تطبّع على المجموع بدل أكبر قيمة، فأعلى component ما يبقاش 1.',
                        'تعدّل component وتسيب مرايته `N - k`، ف signal راجعة مش حقيقية.',
                        'تعتبر `X(0)` component ترددي عادي، وهو DC يعني متوسط signal مضروب في `N`',
                    ],
                },
                {
                    k: 'code',
                    t: 'x = Signal("x", [0,1,2,3], [1,2,3,4])\nf = compute_dft(x, 4)\nf.freqs    # [0.0, 1.0, 2.0, 3.0]\nf.amps     # [10.0, 2.8284, 2.0, 2.8284]\nf.phases   # [0.0, 2.3562, `-3`.1416, `-2`.3562]\nnormalized_amps(f)\n# [1.0, 0.2828, 0.2, 0.2828]\ndominant_frequencies(f)\n# [(0, 0.0, 1.0)]\n\nmodify_component(f, 1, new_amp=5, new_phase=0.5)\nf.amps[3], f.phases[3]    # (5, `-0`.5)\n\nremove_dc_freq(f)\nreconstruct_signal(f).samples\n# [`-1`.5, `-0`.5, 0.5, 1.5]',
                },
                { k: 'stage', t: 'خصائص مهمة (ممكن المعيد يسألك عليها)' },
                {
                    k: 'ul',
                    items: [
                        'symmetry: تغيير `amp` عند `k` بيغيّر `N - k` بنفس القيمة، وتغيير `phase` بيغيّره بالسالب.',
                        'الشرط ده هو اللي بيخلي signal راجعة من IDFT حقيقية.',
                        '`X(0)` هو DC، وقيمته مجموع samples = المتوسط × `N`.',
                        'إزالة DC في frequency = subtraction المتوسط في الزمن، والاتنين بيدّوا نفس النتيجة.',
                        'amplitude في الرسم normalized بين 0 و 1 (على أكبر قيمة)، لكن اللي بيتعدّل في `Modify` هي amplitude الحقيقي، و phase بالراديان.',
                        'DFT مش FFT: الحساب `N × N` عملية، و frequencies في الرسم من `k = 0` لـ `N/2` هي المفيدة، والباقي mirror.',
                        'ملف الفريكونسي (`signal_type = 1`) مش محتاج DFT، لأن `read_freq_file` بتقراه frequencies جاهزة.',
                        'signal صغير `[1, 2, 3, 4]` عشان الحساب يبان سطر بسطر، والقيم اللي تحت مخرجة من الكود نفسه.',
                    ],
                },
            ],
        },
        {
            n: 4,
            title: 'Task 4 · Time Domain',
            blocks: [
                { k: 'stage', t: 'المحاضرة — التاسك دي من فين' },
                {
                    k: 'p',
                    t: 'التاسك دي من محاضرة 4، وأول جزء منها: Discrete Signals & Systems.',
                },
                { k: 'p', t: 'اللي محتاجه من المحاضرة قبل ما تبدأ:' },
                {
                    k: 'ul',
                    items: [
                        'كل عينة في signal ليها رقم اسمه n، وليها قيمة.',
                        'system بياخد signal ويرجّع signal.',
                        'العلاقة بين الدخل والخرج بتتكتب بسطر واحد، وهو السطر اللي تحت.',
                        'المحاضرة بترسم system كـ block diagram: مستطيل للعملية، وسهم للدخل، وسهم للخرج.',
                        'وفيها تصنيف للأنظمة: memory، causal، stable، linear، time invariant.',
                    ],
                },
                {
                    k: 'code',
                    t: 'y(n) = T{ x(n) }',
                },
                {
                    k: 'p',
                    t: '`T` هي العملية اللي بيعملها system.',
                },
                {
                    k: 'p',
                    t: 'أي دالة في التاسك دي هي شكل مختلف لـ `T`، والفرق بينهم في العملية نفسها.',
                },
                {
                    k: 'p',
                    t: 'الدوال اللي في التاسك دي كلها عمليات على `x(n)` نفسه.',
                },
                {
                    k: 'p',
                    t: 'مفيش نظام بيتصنّف، فالتصنيف اللي فوق للفهم بس.',
                },
                {
                    k: 'code',
                    t: 'x(n)       # the sample at index n\nx(n - 1)   # the sample before it',
                },
                {
                    k: 'p',
                    t: 'وفيه حاجة واحدة في التاسك دي مش من محاضرة 4: إزالة DC.',
                },
                {
                    k: 'p',
                    t: '`DC` هو component عند frequency = صفر.',
                },
                {
                    k: 'p',
                    t: 'وقيمته هي متوسط العينات كلها.',
                },
                { k: 'stage', t: 'بنود شيت Task 4 — Time Domain' },
                {
                    k: 'note',
                    title: 'مصدر البنود وترقيمها',
                    t: 'الستة بنود دي منقولة زي ما هي من شيت Time Domain، والشيت بيسميه Task 4، والتاب ده على نفس الرقم.',
                    tone: 'warning',
                },
                {
                    k: 'ol',
                    items: [
                        'Smoothing: Compute moving average y(n) for signal x(n), let the user enter the number of points included in averaging.',
                        'Sharpening: Compute and display y(n) which represents First Derivative of input signal, Y(n) = x(n) - x(n-1); Second derivative of input signal, Y(n) = x(n+1) - 2x(n) + x(n-1).',
                        'Delaying or advancing a signal by k steps.',
                        'Folding a signal.',
                        'Delaying or advancing a folded signal.',
                        'Remove the DC component in time domain.',
                    ],
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['بند', 'الدالة', 'المكان'],
                    rows: [
                        ['1', 'moving_average -> moving_average', 'operations.py'],
                        ['2', 'first_derivative, second_derivative', 'operations.py'],
                        ['3', 'shift -> shift_signal', 'operations.py'],
                        ['4', 'fold -> fold_signal', 'operations.py'],
                        ['5', 'shift_signal(fold_signal(sig), k)', 'operations.py'],
                        ['6', 'remove_dc_time -> remove_dc_time', 'operations.py'],
                    ],
                },
                {
                    k: 'p',
                    t: 'بند 5 مش دالة تانية: هو fold بعدها shift، وده سبب إن طول signal ونقط بدايتها بيتحسبوا من الدالتين.',
                },
                {
                    k: 'p',
                    t: 'وبند 2 هو سبب إن المخرج أقصر من الدخل بsample أو عينتين، لأن القانون نفسه بيقارن sample باللي قبلها أو باللي قبلها واللي بعدها.',
                },
                { k: 'stage', t: 'القوانين — كل اللي الكود مبني عليه' },
                {
                    k: 'p',
                    t: 'كل قانون في التاسك دي مجموعة هنا قبل أي كود.',
                },
                {
                    k: 'p',
                    t: 'الكود اللي بعد كده مش أكتر من تنفيذ للسطور دي.',
                },
                {
                    k: 'table',
                    head: ['القانون', 'البند'],
                    rows: [
                        ['moving average', '1'],
                        ['first derivative', '2'],
                        ['second derivative', '2'],
                        ['delay', '3'],
                        ['advance', '3'],
                        ['folding', '4'],
                        ['delay of a folded signal', '5'],
                        ['mean', '6'],
                        ['remove the DC component', '6'],
                    ],
                },
                {
                    k: 'code',
                    t: '1)  moving average:\n    y(n) = (1/w) * sum x(n + j)\n    j = 0 .. w - 1\n2)  first derivative:\n    y(n) = x(n) - x(n - 1)\n3)  second derivative:\n    y(n) = x(n + 1) - 2 x(n) + x(n - 1)\n4)  delay by k:    y(n) = x(n - k)\n5)  advance by k:  y(n) = x(n + k)\n6)  folding:       y(n) = x(-n)\n7)  mean:          mean = (1/N) * sum x(n)\n8)  remove DC:     y(n) = x(n) - mean',
                },
                {
                    k: 'p',
                    t: 'ومعنى الاسم في كل قانون، قبل ما تشوفه في الكود:',
                },
                {
                    k: 'ul',
                    items: [
                        'moving average: متوسط آخر `w` sample، وكل sample بتاخد قيمة المتوسط بدل قيمتها.',
                        'derivative: الفرق بين كل sample والقيمة اللي قبله.',
                        'delay: كل قيمة بتتأخر بعدد خطوات، ورقم كل sample بيزيد.',
                        'advance: كل قيمة بتتقدّم بعدد خطوات، ورقم كل sample بيقل.',
                        'folding: قلب الترتيب حوالين الصفر، فأول sample يبقى آخر واحد.',
                        'mean: مجموع samples مقسوم على عددهم.',
                    ],
                },
                { k: 'stage', t: 'رموز القوانين' },
                {
                    k: 'table',
                    ltr: true,
                    head: ['symbol', 'meaning'],
                    rows: [
                        ['N', 'number of samples'],
                        ['n', 'sample number, the index'],
                        ['x(n)', 'sample value at index n'],
                        ['y(n)', 'one sample of the result'],
                        ['w', 'number of points inside the average'],
                        ['k', 'number of steps of the shift'],
                        ['mean', 'average of all samples'],
                        ['DC', 'the component with frequency 0'],
                    ],
                },
                { k: 'stage', t: 'الفكرة في خمس سطور' },
                {
                    k: 'ul',
                    items: [
                        'التاسك دي كلها شغل في الزمن: بتغيّر شكل signal من غير ما تروح للـ frequencies.',
                        'moving average بيستبدل كل sample بمتوسط مجموعة حواليها، فالضوضاء السريعة بتقل.',
                        'derivative بياخد الفرق بين sample واللي قبلها، فالحواف الحادة بتكبر.',
                        'التأخير والتقديم بيزحزحوا signal في الزمن، و folding بيعكس ترتيب samples.',
                        'شيل DC في الزمن معناه تطرح المتوسط من كل sample، لأن المتوسط هو القيمة الثابتة.',
                    ],
                },
                { k: 'stage', t: 'مفيش فنكشن مساعدة في الديك للتاسك دي' },
                {
                    k: 'p',
                    t: 'الديك في العملي غطّى حاجتين بس: FFT في سلايد 2 لـ 4، والفلترة بـ scipy في سلايد 5 لـ 7.',
                },
                {
                    k: 'p',
                    t: 'التاسك دي مش منهم، فمفيش فنكشن جاهزة تعملها في سطر.',
                },
                {
                    k: 'p',
                    t: 'الحل كله هو الكود اللي تحت، ومفيش نسخة أقصر منه.',
                },
                { k: 'stage', t: 'Time Domain — الفكرة' },
                {
                    k: 'ul',
                    items: [
                        'smoothing و sharpening عمليتين متعاكستين، والفرق بينهم في أنهي frequencies بتفضل.',
                        'smoothing بيسيب low frequencies، فبيشيل التغيّر الحاد.',
                        'sharpening بيسيب high frequencies، فبيبيّن الحواف.',
                        'ونفس الاتنين في frequency هما low pass و high pass.',
                    ],
                },
                {
                    k: 'code',
                    t: 'moving average  y(n) = mean of w samples\nfirst deriv.    y(n) = x(n) - x(n-1)\nsecond deriv.   y(n) = x(n+1) - 2x(n) + x(n-1)\nshift           y(n) = x(n - k), k>0 delay\nfold            y(n) = x(-n)\nremove DC       y(n) = x(n) - mean(x)',
                },
                { k: 'stage', t: 'مثال بالإيد' },
                {
                    k: 'calc',
                    title: 'moving average بـ w = 3 على signal من 6 samples',
                    given: ['signal `x = [1, 3, 2, 5, 4, 6]` و indices من 0 لـ 5', 'حجم window `w = 3`'],
                    wanted: 'الناتج وطوله و indices بتاعته',
                    steps: [
                        {
                            do: 'عدد النوافذ `N - w + 1 = 6 - 3 + 1 = 4`، فالناتج 4 samples.',
                            why: 'آخر نافذة بتبدأ عند `N - w` يعني 3، لأن كل نافذة بتاخد 3 samples.',
                        },
                        {
                            do: 'أول window `(1 + 3 + 2) / 3 = 2`',
                            why: 'القسمة على `w` مش على `w - 1`، لأن `w - 1` بتاعة الانحراف المعياري مش المتوسط.',
                        },
                        {
                            do: 'التانية `(3 + 2 + 5) / 3 = 3.3333`، والتالتة `(2 + 5 + 4) / 3 = 3.6667`، والرابعة `(5 + 4 + 6) / 3 = 5`',
                            why: 'window بتتزحزح sample واحد كل مرة، مش `w` samples.',
                        },
                        {
                            do: 'indices هي `0, 1, 2, 3`',
                            why: 'الكود بياخد `sig.indices[:len(samples)]`، يعني الناتج متحاذي مع بداية أول نافذة.',
                        },
                    ],
                    answer: '`[(0, 2.0), (1, 3.3333), (2, 3.6667), (3, 5.0)]`',
                    mistakes: [
                        'تقسّم على `w - 1`',
                        'تبدأ من `n = 0` وتفترض إن اللي قبل الصفر أصفار، فالقيم الأولى تطلع غلط.',
                        'تحسب 4 samples صح وترجّعهم بـ indices `2 .. 5`',
                    ],
                },
                {
                    k: 'code',
                    t: 'x = [1, 3, 2, 5, 4, 6]  on indices 0..5\n\nmoving_average(x, 3)\n# (0,2.0) (1,3.3333) (2,3.6667) (3,5.0)\nfirst_derivative(x)\n# (1,2) (2,`-1`) (3,3) (4,`-1`) (5,2)\nsecond_derivative(x)\n# (1,`-3`) (2,4) (3,`-4`) (4,3)\nshift_signal(x, 2)\n# (2,1) (3,3) (4,2) (5,5) (6,4) (7,6)\nshift_signal(x, `-1`)\n# (`-1`,1) (0,3) (1,2) (2,5) (3,4) (4,6)\nfold_signal(x)\n# (`-5`,6) (`-4`,4) (`-3`,5) (`-2`,2) (`-1`,3) (0,1)\nremove_dc_time(x)\n# (0,`-2`.5) (1,`-0`.5) (2,`-1`.5)\n# (3,1.5) (4,0.5) (5,2.5)',
                },
                { k: 'stage', t: 'شرح الكود — operations.py في الزمن' },
{ k: 'stage', t: 'بند 1 · moving_average' },
        {
            k: 'p',
            t: 'بتاخد متوسط كل `w` sample متتالي، فبتنعّم signal وتشيل التغيّر السريع.',
        },
        {
            k: 'code',
            t: 'def moving_average(sig, w):\n    if w < 1 or w > sig.length():\n        raise ValueError(\n            "Window size must be 1 to length")\n\n    samples = []\n    for i in range(sig.length() - w + 1):\n        total = 0\n        for j in range(w):\n            total += sig.samples[i + j]\n        samples.append(total / w)\n\n    indices = sig.indices[:len(samples)]\n    return Signal(sig.name + " avg" + str(w),\n                  indices, samples,\n                  sig.signal_type,\n                  sig.is_periodic)',
        },
        {
            k: 'ul',
            items: [
                'الحد `sig.length() - w + 1` هو سبب إن الناتج أقصر بـ `w - 1`.',
                'آخر نافذة كاملة بتبدأ عند `N - w`، فعدد النوافذ `N - w + 1`.',
                'لو لفيت لـ `N` كانت آخر `w - 1` نافذة هتخرج برة signal.',
                '`sig.indices[:len(samples)]` بتخلي الناتج بنفس رقم البداية بدل ما يبدأ من صفر.',
                'الناتج متحاذي مع بداية كل نافذة، مش مع آخرها.',
                'القسمة على `w` هي المتوسط الحسابي.',
                '`w - 1` بتاعة الانحراف المعياري، ولو استخدمتها النتيجة تطلع أصغر من الصح.',
                'مفيش حشو بأصفار في الأول: أول window لازم تكون كاملة.',
                'عشان كده signal بتقصر من الأول، بدل ما تتلوث بأصفار مش موجودة أصلًا.',
                '`j` من 0 لـ `w - 1` بيقرا `samples[i + j]`.',
                '`i` بيمثل بداية window، وده اللي بيخلي `indices[:len]` متحاذي معاه.',
            ],
        },
        {
            k: 'note',
            title: 'لو بدأت من n = 0 وحسبت بأصفار',
            t: 'لو افترضت إن اللي قبل أول sample أصفار، أول قيم هتطلع أصغر من الصح، و indices هتفضل `0 ..',
            tone: 'warning',
        },
        {
            k: 'p',
            t: 'N-1` وتبقى غلط.',
        },
        {
            k: 'p',
            t: 'الفرق بيبان في أول قيم الناتج.',
        },
                { k: 'stage', t: 'moving_average — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'الكود ده تنفيذ للقانون 1 فوق: `y(n) = (1/w) * sum x(n + j)`، وعدد المخرجات `N - w + 1`.',
                },
                {
                    k: 'p',
                    t: 'الحلقة الداخلية هي addition.',
                },
                {
                    k: 'p',
                    t: 'القسمة على `w` هي المتوسط.',
                },
                {
                    k: 'p',
                    t: 'السلايد: مش في ديك العملي.',
                },
                {
                    k: 'p',
                    t: 'مصدره بند Smoothing في شيت Time Domain، و `lfilter` في سلايد 6 بتعمل نفس الفكرة لو حطيت coefficients متساوية.',
                },
                {
                    k: 'code',
                    t: 'samples = [sum(sig.samples[i:i + w]) / w\n           for i in range(sig.length() - w + 1)]\n\n# or a running sum, O(N) instead of O(N*w):\ntotal = sum(sig.samples[:w])\nout = [total / w]\nfor i in range(w, sig.length()):\n    total += sig.samples[i] - sig.samples[i - w]\n    out.append(total / w)',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `sum(sig.samples[i:i + w]) / w` سطر واحد بدل حلقتين.',
                        'ولو signal طويل، running sum بيحوّل الشغل من `N·w` لـ `N`',
                        'اللي بيتخسر: running sum بيجمع ويطرح أرقام عشرية كتير، فالخطأ accumulation بيكبر مع الطول، وده الفرق اللي ممكن يبان في مقارنة الأرقام.',
                        'النسخة الأصلية بتحسب كل متوسط من الأول، فمفيش تراكم.',
                        'س: ليه `N - w + 1` مخرج؟',
                        'ج: لأن window لازم تلاقي `w` samples، فآخر موضع تقدر تبدأ منه هو `N - w`',
                        'س: ليه `indices = sig.indices[:len(samples)]`؟',
                        'ج: عشان الناتج بيبدأ من نفس أول رقم في الأصل وبطول أقل، مش من صفر.',
                        'س: moving average ده filter إيه؟',
                        'ج: filter FIR بcoefficients متساوية `1/w`، وده low pass بسيط.',
                    ],
                },
                { k: 'stage', t: 'first_derivative و second_derivative — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'الكود ده تنفيذ للقانون 2 والقانون 3 فوق.',
                },
                {
                    k: 'p',
                    t: 'الأولى بتبدأ من `i = 1`، والتانية من 1 لـ `length - 1`.',
                },
                {
                    k: 'p',
                    t: 'وده سبب إن المخرج أقصر بـ sample في الأولى، وبعينتين في التانية.',
                },
                {
                    k: 'p',
                    t: 'القانون الأول محتاج sample قبل.',
                },
                {
                    k: 'p',
                    t: 'والتاني محتاج sample قبل وsample بعد.',
                },
                {
                    k: 'p',
                    t: 'السلايد: مش في ديك العملي؛ مصدره بند Sharpening في شيت Time Domain.',
                },
                {
                    k: 'p',
                    t: 'و`lfilter` في سلايد 6 هي نفس الفكرة بcoefficients `[1, -1]` أو `[1, -2, 1]`',
                },
                {
                    k: 'code',
                    t: 'def first_derivative(sig):\n    return Signal(sig.name + " d1", sig.indices[1:],\n                  [sig.samples[i] - sig.samples[i - 1]\n                   for i in range(1, sig.length())])\n\ndef second_derivative(sig):\n    return Signal(sig.name + " d2", sig.indices[1:`-1`],\n                  [sig.samples[i + 1] - 2 * sig.samples[i]\n                   + sig.samples[i - 1]\n                   for i in range(1, sig.length() - 1)])',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `sig.indices[1:]` و`sig.indices[1:-1]` بدل بناء `indices` في حلقة، و list comprehension بدل الحلقة.',
                        'من 8 سطور لـ 3.',
                        'اللي بيتخسر: الأرقام بقت متكررة في سطر طويل، وأصعب إنك تشوف إن المخرج أقصر.',
                        'النسخة الأصلية بتوضّح الحدود واحدة واحدة، وده أنفع لو الدكتور سأل عن الطول.',
                        'س: ليه الأول مش بيقدر يحسب أول sample؟',
                        'ج: لأن `x(-1)` مش موجودة في signal، فالمشتقة الأولى بتبدأ من تاني sample.',
                        'س: ليه التاني بيخسر sample كمان؟',
                        'ج: لأنه محتاج `x(n+1)` كمان، فآخر sample كمان مش قادرة تتحسب.',
                        'س: الاتنين مش نفس الحاجة مرتين؟',
                        'ج: لأ، التاني مشتقة الأولى مرتين، وده اللي بيخلي معامله `-2` في النص: `(x(n+1) - x(n)) - (x(n) - x(n-1))`',
                    ],
                },
        { k: 'stage', t: 'بند 2 · first_derivative' },
        {
            k: 'p',
            t: 'بتحسب الفرق بين كل sample و sample قبله، فبتبرز التغيّر المفاجئ.',
        },
        {
            k: 'code',
            t: 'def first_derivative(sig):\n    indices = []\n    samples = []\n    for i in range(1, sig.length()):\n        indices.append(sig.indices[i])\n        samples.append(\n            sig.samples[i] - sig.samples[i - 1])\n    return Signal(sig.name + " d1",\n                  indices, samples)',
        },
        {
            k: 'ul',
            items: [
                'اللوب بيبدأ من `i = 1` لأن أول sample ملهاش sample قبلها، فمفيش فرق تتحسبه.',
                'ده سبب إن الناتج أقصر بsample واحد بالظبط.',
                '`sig.indices[i]` مش `i`: الناتج بياخد رقم sample من الأصل، فأول رقم في الناتج هو `indices[1]`، وده اللي بيتقارن.',
                '`samples[i] - samples[i - 1]` هو `x(n) - x(n-1)` من القانون، و subtraction بالترتيب ده هو اللي بيطلّع الميل كـ signal.',
                'الناتج `Signal` جديد من غير `signal_type` و `is_periodic`، فبيرجعوا للقيمة الافتراضية (0 و 0)، لأن المشتقة مش signal دوري أصلًا.',
            ],
        },
        { k: 'stage', t: 'بند 2 · second_derivative' },
        {
            k: 'p',
            t: 'بتحسب الفرق بين sample بعده و sample قبله ناقص ضعف sample نفسه، يعني مشتقة المشتقة.',
        },
        {
            k: 'code',
            t: 'def second_derivative(sig):\n    for i in range(1, sig.length() - 1):\n        indices.append(sig.indices[i])\n        samples.append(sig.samples[i + 1]\n                       - 2 * sig.samples[i]\n                       + sig.samples[i - 1])',
        },
        {
            k: 'ul',
            items: [
                'اللوب من 1 لـ `length - 1` (مش شاملها)، لأن كل sample محتاج جارتها اليمين وجارتها الشمال.',
                'أول وآخر sample ملهمش الاتنين، فالناتج أقصر بعينتين.',
                '`- 2 * samples[i]` هو معامل sample نفسها في القانون `x(n+1) - 2x(n) + x(n-1)`.',
                'لو استخدمت `- samples[i]` بس، دي مشتقة أولى مش تانية.',
                'المشتقة التانية بتضخّم التغيّر السريع أكتر من الأولى، وده اللي بيخليها حسّاسة للضوضاء: كل فرق بيضخّم الفرق اللي قبله.',
                'مثال على `[1, 3, 2, 5, 4, 6]`: الناتج `(1,-3) (2,4) (3,-4) (4,3)`، يعني 4 samples من 6.',
            ],
        },
                { k: 'stage', t: 'shift_signal و fold_signal — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'الكود ده تنفيذ للقانون 4 و 5 و 6 فوق.',
                },
                {
                    k: 'p',
                    t: 'shift بتغيّر أرقام samples بس: `indices = [i + k for i in sig.indices]`، والقيم زي ما هي.',
                },
                {
                    k: 'p',
                    t: 'folding بتعكس الترتيب والأرقام مع بعض: `indices.append(-sig.indices[i])`.',
                },
                {
                    k: 'p',
                    t: 'والقيم بتتاخد من الآخر للأول.',
                },
                {
                    k: 'p',
                    t: 'السلايد: مش في ديك العملي؛ مصدره بندي Delaying أو advancing و Folding في شيت Time Domain، وبند 5 بيجمعهم: folding بعدها shift.',
                },
                {
                    k: 'code',
                    t: 'def shift_signal(sig, k):\n    kind = "delay" if k >= 0 else "advance"\n    return Signal(sig.name + " " + kind + str(abs(k)),\n                  [i + k for i in sig.indices],\n                  list(sig.samples), sig.signal_type,\n                  sig.is_periodic)\n\ndef fold_signal(sig):\n    return Signal(sig.name + " folded",\n                  [-i for i in reversed(sig.indices)],\n                  list(reversed(sig.samples)),\n                  sig.signal_type, sig.is_periodic)',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `reversed` بدل حلقة بالعكس، وسطر واحد لاسم shift بدل فرعين.',
                        'اللي بيتخسر: النسخة القديمة `str(-k)` كانت بتطبع الرقم الموجب في حالة التقديم، والجديدة بتستخدم `abs(k)`، والفرق في الاسم بس.',
                        'و`list(sig.samples)` في shift لازم تفضل: من غيرها الإشارتين هيشاركوا نفس القايمة، وأي تعديل على واحدة هيعدّل التانية.',
                        'س: ليه shift مش بتغيّر القيم؟',
                        'ج: لأن signal نفسها اتأخرت في الزمن، مش اتغير شكلها.',
                        'س: ليه folding بيعكس الأرقام كمان؟',
                        'ج: لأن `x(-n)`: sample كانت عند 3 بقت عند `-3`، فالأرقام بتتعكس والقيم معاها.',
                        'س: shift signal مقلوب = بند 5 إزاي؟',
                        'ج: `shift_signal(fold_signal(sig), k)`، والترتيب مهم لأن folding بيقلب signal و shift بتزوّد `k` على الأرقام اللي بعد folding.',
                    ],
                },
        { k: 'stage', t: 'بند 3 · shift_signal' },
        {
            k: 'p',
            t: 'بتأخر signal أو تقدّمها: بتحرّك أرقام samples وتسيب القيم زي ما هي.',
        },
        {
            k: 'code',
            t: 'def shift_signal(sig, k):\n    indices = [i + k for i in sig.indices]\n    if k >= 0:\n        name = sig.name + " delay" + str(k)\n    else:\n        name = sig.name + " advance" + str(-k)\n    return Signal(name, indices,\n                  list(sig.samples),\n                  sig.signal_type,\n                  sig.is_periodic)',
        },
        {
            k: 'ul',
            items: [
                'التأخير في الزمن معناه إن نفس القيمة بتحصل بعدين.',
                'فالقيم بتفضل في مكانها، وأرقام samples هي اللي بتزيد.',
                'لو حرّكت القيم بدل الأرقام كنت هتغيّر signal نفسها، مش موقعها.',
                '`k` موجب معناه تأخير، و`k` سالب معناه تقديم.',
                'البرنامج بيسألك على `k` موجب، وبيحوّله لسالب لما تختار Advance.',
                'الطول مش بيتغير، لأن مفيش samples بتتشال ولا بتتضاف.',
                'الاسم بيفرّق بين delay و advance، و`str(-k)` بتخلي الرقم موجب في الاسم حتى لو `k` سالب.',
            ],
        },
        { k: 'stage', t: 'بند 4 · fold_signal' },
        {
            k: 'p',
            t: 'بتقلب signal حوالين الصفر: `x(n)` تبقى `x(-n)`',
        },
        {
            k: 'code',
            t: 'def fold_signal(sig):\n    indices = []\n    samples = []\n    for i in range(sig.length() - 1, `-1`, `-1`):\n        indices.append(-sig.indices[i])\n        samples.append(sig.samples[i])',
        },
        {
            k: 'ul',
            items: [
                'اللوب بيمشي بالعكس (`length - 1` لـ 0) لأن folding بيقلب الترتيب: آخر sample هي أول واحدة بعد folding.',
                '`-sig.indices[i]` هو folding نفسه: sample عند 5 بتبقى عند `-5`.',
                'من غير السالب signal هتفضل في مكانها.',
                'النتيجة أرقامها بتطلع مرتبة تصاعدي تلقائيًا، لأن اللف بالعكس مع السالب بيرتّبهم.',
                'مثال: signal من 0 لـ 5 بيطلع من `-5` لـ 0، وأول sample فيه هي آخر sample من الأصل.',
                'لو رجّعت الأرقام `0 ..',
                'N-1`، الرسم هيطلع مقلوب في المكان الغلط.',
            ],
        },
                { k: 'stage', t: 'إزالة DC في الزمن و frequency — reconstruct_signal و remove_dc_time' },
                {
                    k: 'p',
                    t: '`reconstruct_signal` بتنادي `idft` على amplitude و phase بتوع spectrum عند اللحظة دي.',
                },
                {
                    k: 'p',
                    t: 'وبتغلّف الناتج في `Signal` بأرقام من 0 لـ `N - 1`.',
                },
                {
                    k: 'p',
                    t: '`remove_dc_time` هي القانون 8 فوق: `y(n) = x(n) - mean`.',
                },
                {
                    k: 'p',
                    t: 'وده اللي اسمه إزالة DC في الزمن.',
                },
                {
                    k: 'p',
                    t: 'السلايد: `ifft` في سلايد 3 هي نفس `reconstruct_signal`، و subtraction ده اللي بيشيل DC component في بند 4.',
                },
                {
                    k: 'code',
                    t: 'def reconstruct_signal(freq):\n    return Signal(freq.name + " IDFT",\n                  list(range(freq.length())),\n                  idft(freq.amps, freq.phases))\n\ndef remove_dc_time(sig):\n    mean = sum(sig.samples) / sig.length()\n    return Signal(sig.name + " noDC", list(sig.indices),\n                  [x - mean for x in sig.samples])',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `statistics.fmean(sig.samples)` بدل `sum / len`، وcomprehension بدل الحلقة.',
                        '`reconstruct_signal` أصلاً 4 سطور، ومفيش أبسط منها.',
                        'اللي بيتخسر: `fmean` بترجّع float دايماً وبتقرا القايمة مرتين.',
                        'الفرق مش مهم هنا.',
                        'المهم إن إزالة DC في الزمن وفي frequency لازم يدّوا نفس النتيجة، والاتنين بيعملوا نفس subtraction.',
                        'س: ليه إزالة DC في الزمن بتدي نفس نتيجة تصفير `F(0)`؟',
                        'ج: لأن DC component في DFT هو مجموع samples على `N`، أي المتوسط.',
                        'تصفيره = subtraction المتوسط.',
                        'س: ليه `reconstruct_signal` بيبدأ الأرقام من 0؟',
                        'ج: لأن IDFT بترجّع `N` sample بالترتيب، ومفيش أرقام أصلية محفوظة في spectrum.',
                    ],
                },
        { k: 'stage', t: 'بند 6 · remove_dc_time' },
        {
            k: 'p',
            t: 'بتشيل المتوسط من كل sample، ف signal بتبقى حوالين الصفر.',
        },
        {
            k: 'code',
            t: 'def remove_dc_time(sig):\n    mean = sum(sig.samples) / sig.length()\n    samples = [x - mean for x in sig.samples]\n    return Signal(sig.name + " noDC",\n                  list(sig.indices), samples,\n                  sig.signal_type,\n                  sig.is_periodic)',
        },
        {
            k: 'ul',
            items: [
                'المتوسط بيتحسب مرة واحدة قبل اللوب، مش جوه، لأنه رقم ثابت لـ signal كلها.',
                '`x - mean` بتطرح نفس الرقم من كل sample، فمجموع الناتج بيبقى صفر تقريبًا.',
                'وده معنى إزالة DC: القيمة الثابتة اللي كانت مرفوعة فوق الصفر اتشالت.',
                'النتيجة نفس نتيجة `remove_dc_freq` بالظبط، لأن الاتنين بيشيلوا نفس component.',
                'الطول والأرقام مش بيتغيروا، لأن العملية على القيم بس.',
            ],
        },
                { k: 'stage', t: 'خصائص مهمة (ممكن المعيد يسألك عليها)' },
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
                    caption: 'الطول و indices بيتغيروا مع كل دالة، والاتنين مهمين مش القيم بس',
                },
                {
                    k: 'ul',
                    items: [
                        'smoothing بيسيب low frequencies ويشيل الضوضاء الحادة.',
                        'sharpening بيسيب high frequencies وبيبيّن الحواف.',
                        'إزالة DC في الزمن (subtraction المتوسط) وفي frequency (`F(0) = 0`) بيدّوا نفس النتيجة بالظبط.',
                        'المشتقة التانية بتقوّي الضوضاء أكتر من الأولى، لأن كل مشتقة عملية high pass بتضخّم التغيّر السريع.',
                        'ملف تعليمات moving average كان بيشاور على دالة مقارنة جاهزة مش موجودة في المشروع، فالمشروع استخدم `SignalSamplesAreEqual` بدالها.',
                    ],
                },
            ],
            fix: 'DFT بيرجع frequency وamplitude وphase، وتعديل component بيعدّل مرايته. وفي الزمن كل دالة بتغيّر الطول أو indices، فخد الناتج من الدالة زي ما هو.',
        },

{
            n: 5,
            title: 'Task 5 · Convolution',
            blocks: [
                { k: 'stage', t: 'المحاضرة — التاسك دي من فين' },
                {
                    k: 'p',
                    t: 'التاسك دي من محاضرة 4: Discrete Signals & Systems, Convolution & Correlation.',
                },
                {
                    k: 'p',
                    t: 'والجزء اللي بيشرح الحساب خطوة خطوة في محاضرة 5: The Convolution Sum.',
                },
                { k: 'p', t: 'اللي محتاجه قبلها:' },
                {
                    k: 'ul',
                    items: [
                        'system بياخد signal ويرجّع signal.',
                        'impulse: عينة واحدة قيمتها 1 والباقي صفر.',
                        'impulse response: الخرج لما الدخل يبقى impulse.',
                        'LTI: system خطي وثابت مع الزمن.',
                        'convolution: طريقة حساب خرج LTI من الدخل و impulse response.',
                    ],
                },
                {
                    k: 'code',
                    t: 'y(n) = sum x(k) * h(n - k)',
                },
                { k: 'p', t: 'والمحاضرة بتقسّم الحساب اليدوي لأربع خطوات:' },
                {
                    k: 'ul',
                    items: [
                        'folding: اقلب h حول k = 0.',
                        'shifting: زحزحها n خطوة يمين أو شمال.',
                        'multiplication: اضرب x(k) في h(n - k).',
                        'summation: اجمع كل النواتج، وتطلع قيمة واحدة للخرج عند n.',
                    ],
                },
                {
                    k: 'p',
                    t: 'والمحاضرة بتذكر خصائص: commutative، associative، distributive.',
                },
                {
                    k: 'p',
                    t: 'والكود بتاعك مش محتاجهم، بس المعيد بيسأل عليهم.',
                },
                { k: 'stage', t: 'بنود شيت Task 5 — Convolution' },
                {
                    k: 'note',
                    title: 'مصدر البند',
                    t: 'الشيت سطر واحد، منقول زي ما هو.',
                    tone: 'note',
                },
                {
                    k: 'p',
                    t: 'البند الواحد ده فيه كل قواعد convolution، فالصفحة هنا بتفصّلها: طول الخرج، وأول وآخر رقم في الخرج، والقيم نفسها.',
                },
                {
                    k: 'ol',
                    items: ['Add to your framework: The ability to convolve two signals.'],
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['بند', 'الدالة', 'المكان'],
                    rows: [['1', 'convolve -> convolve_signals', 'operations.py']],
                    caption: 'البند كله في `convolve_signals`: الطول، و indices، والقيم.',
                },
                { k: 'stage', t: 'القوانين — كل اللي الكود مبني عليه' },
                {
                    k: 'p',
                    t: 'كل قانون في التاسك دي مجموعة هنا قبل أي كود.',
                },
                {
                    k: 'p',
                    t: 'الكود اللي بعد كده مش أكتر من تنفيذ للسطور دي.',
                },
                {
                    k: 'table',
                    head: ['القانون', 'البند'],
                    rows: [
                        ['convolution sum', '1'],
                        ['length of the result', '1'],
                        ['start index of the result', '1'],
                        ['commutative', '1'],
                        ['associative', '1'],
                        ['distributive', '1'],
                    ],
                },
                {
                    k: 'code',
                    t: '1)  convolution:   y(n) = sum x(k) * h(n - k)\n2)  length:        N = N1 + N2 - 1\n3)  start index:   x.index[0] + h.index[0]\n4)  each product:  x(i) * h(j) goes to i + j\n5)  commutative:   x * h = h * x\n6)  associative:   (x * h1) * h2 = x * (h1 * h2)\n7)  distributive:\n    x * (h1 + h2) = x * h1 + x * h2',
                },
                { k: 'stage', t: 'رموز القوانين' },
                {
                    k: 'table',
                    ltr: true,
                    head: ['symbol', 'meaning'],
                    rows: [
                        ['x', 'the input signal'],
                        ['h', 'the impulse response'],
                        ['y', 'the output signal'],
                        ['N1, N2', 'length of x and length of h'],
                        ['N', 'length of the result'],
                        ['k', 'the running index inside the sum'],
                        ['n', 'the index of the output sample'],
                        ['i, j', 'index of a sample in x and in h'],
                    ],
                },
                { k: 'stage', t: 'الفكرة في خمس سطور' },
                {
                    k: 'ul',
                    items: [
                        'convolution عملية بين إشارتين: الدخل `x`، والنظام `h`',
                        'معناها: خد كل sample من `x`، اضربها في `h` كلها، وارمي الناتج في الخرج بعد ما تزحزحه.',
                        'الخرج أطول من الاتنين: طوله بيبقى `N1 + N2 - 1` sample.',
                        'index بتاع كل sample في الخرج = مجموع indices بتاعة العينتين اللي اتضربوا.',
                        'لما `h` تبقى قصيرة، convolution بتبقى زي filter بيطبّق نظام على signal.',
                    ],
                },
                { k: 'stage', t: 'مفيش فنكشن مساعدة في الديك للتاسك دي' },
                {
                    k: 'p',
                    t: 'الديك في العملي غطّى حاجتين بس: FFT في سلايد 2 لـ 4، والفلترة بـ scipy في سلايد 5 لـ 7.',
                },
                {
                    k: 'p',
                    t: 'التاسك دي مش منهم، فمفيش فنكشن جاهزة تعملها في سطر.',
                },
                {
                    k: 'p',
                    t: 'الحل كله هو الكود اللي تحت، ومفيش نسخة أقصر منه.',
                },
                { k: 'stage', t: 'الفكرة' },
                {
                    k: 'p',
                    t: 'convolution بتطلّع signal خروج `y` من إشارتين.',
                },
                {
                    k: 'p',
                    t: 'الأولى هي signal الدخل، ورمزها `x`.',
                },
                {
                    k: 'p',
                    t: 'التانية اسمها impulse response، ورمزها `h`، وهي اللي بتوصف system.',
                },
                {
                    k: 'p',
                    t: 'impulse response بتقول system هيرد إزاي على نبضة واحدة.',
                },
                {
                    k: 'p',
                    t: 'كل sample من `x` بتعمل نسخة من `h`، متحركة لمكانها، ومضروبة في قيمة sample.',
                },
                {
                    k: 'p',
                    t: 'وبعدين بنجمع كل النسخ على بعض.',
                },
                { k: 'stage', t: 'القانون' },
                {
                    k: 'code',
                    t: 'y(n) = sum x(k) h(n - k)\n       k over all samples of x',
                },
        {
            k: 'ul',
            items: [
                'عدد samples: `N1 + N2 − 1`، ومثال المعيد `4 + 6 − 1 = 9`',
                'أول index: أول index في x + أول index في h، ومثال المعيد `-2 + 0 = -2`',
                'آخر index: آخر index في x + آخر index في h، ومثال المعيد `1 + 5 = 6`',
            ],
        },
                { k: 'stage', t: 'مثال بالإيد' },
                {
                    k: 'calc',
                    title: 'مثال convolution بالأرقام',
                    given: ['`x = [1, 2, 1, 1]` من index -2', '`h = [1, -1, 0, 0, 1, 1]` من index 0'],
                    wanted: '`y = x * h` ب indices و samples',
                    steps: [
                        {
                            do: 'الطول `4 + 6 - 1 = 9`، وأول index `-2 + 0 = -2`، فالناتج من -2 لـ 6.',
                            why: 'الطول مجموع الطولين ناقص واحد، والبداية مجموع أول index في الاتنين.',
                        },
                        {
                            do: '`y[0] = x0·h0 = 1 × 1 = 1`',
                            why: 'عند أول shift مفيش غير زوج واحد بيتقابل، فالناتج ضربة واحدة.',
                        },
                        {
                            do: '`y[1] = x0·h1 + x1·h0 = 1×(-1) + 2×1 = 1`',
                            why: 'كل ما نتقدم خطوة، زوج جديد يدخل من الشمال وزوج يخرج من اليمين.',
                        },
                        {
                            do: '`y[2] = x0·h2 + x1·h1 + x2·h0 = 0 + 2×(-1) + 1×1 = -1`',
                            why: 'الزوج اللي فيه `h2` قيمته صفر فمش بيضيف حاجة، لكنه لسه بيتحسب في الطول.',
                        },
                        {
                            do: '`y[3] = x0·h3 + x1·h2 + x2·h1 + x3·h0 = 0 + 0 + 1×(-1) + 1×1 = 0`',
                            why: 'أكبر عدد أزواج بيتقابل في النص، وبعده بيقل واحد كل خطوة.',
                        },
                    ],
                    answer: '`[1, 1, -1, 0, 0, 3, 3, 2, 1]` من index -2 لـ 6، وده اللي بيتحسب.',
                    mistakes: [
                        'ترجّع الناتج بنفس طول المدخلات.',
                        'تبدأ indices من صفر لما المدخلات أصلًا عندها indices سالبة.',
                        'تخلط بينه وبين correlation: convolution بيقلب signal، و correlation لأ.',
                    ],
                },
                { k: 'stage', t: 'شرح الكود — convolve_signals' },
{ k: 'stage', t: 'convolve_signals' },
        {
            k: 'p',
            t: 'بتحسب خرج system من الدخل ومن impulse response.',
        },
        {
            k: 'p',
            t: 'القانون 1 فوق هو اللي الكود ده بيعمله.',
        },
        {
            k: 'code',
            t: 'def convolve_signals(a, b):\n    for sig in (a, b):\n        for i in range(1, sig.length()):\n            gap = (sig.indices[i]\n                   - sig.indices[i - 1])\n            if gap != 1:\n                raise ValueError(\n                    "Indices of " + sig.name\n                    + " must increase by 1")\n\n    n1 = a.length()\n    n2 = b.length()\n    length = n1 + n2 - 1\n    start = a.indices[0] + b.indices[0]\n\n    for i in range(length):\n        indices.append(start + i)\n        samples.append(0)\n\n    for i in range(n1):\n        for j in range(n2):\n            samples[i + j] += (a.samples[i]\n                               * b.samples[j])',
        },
        {
            k: 'ul',
            items: [
                'الفحص الأول بيرفض أي signal أرقامها مش بتزيد بواحد.',
                'السبب إن القانون بيفترض إن sample بعد `k` هي `k + 1`.',
                'فلو فيه فجوة (زي `0, 1, 3`)، يبقى `h(n - k)` مش هيلاقي sample الصح.',
                'والنتيجة تطلع غلط من غير ما تحس، عشان كده فيه فحص.',
                'الرسالة بتقول اسم signal الغلطان.',
                '`length = n1 + n2 - 1` لأن كل sample من `a` بتتقابل مع كل sample من `b`.',
                'أول تقابل عند أول رقم، وآخر تقابل عند آخر رقم.',
                'فالمدى كله طوله مجموع الطولين ناقص واحد.',
                '`start = a.indices[0] + b.indices[0]` لأن أول ضربة بتحصل عند أول sample في الاتنين مع بعض.',
                'وده أول رقم في الناتج. مثال المعيد: `-2 + 0 = -2`.',
                '`samples.append(0)` قبل الحساب عشان `+=` تلاقي خانة تزوّد عليها.',
                'من غير التصفير كانت هتطلع `IndexError`.',
                '`samples[i + j] +=` لأن حاصل ضرب sample `i` من `a` و sample `j` من `b` يقعد في المكان اللي بيمثل مجموع موقعهما.',
                '`+=` مش `=` لأن خانة واحدة بتستقبل ضربات كتير من أزواج مختلفة.',
                'و addition هو اللي بيعمل القانون.',
                'الحلقتين المتداخلتين بيعملوا اللي المحاضرة بتعمله ب folding والزحلقة.',
                'كل sample من `b` بتتقابل مع كل sample من `a` مرة واحدة، فالنتيجة نفسها من غير خطوة folding.',
                'التعقيد `N1 × N2`، زي DFT.',
                'كل زوج بيتزرع مرة واحدة.',
            ],
        },
        {
            k: 'note',
            title: 'الغلطة اللي الكود بيمنعها',
            t: 'لو شلت الفحص بتاع الأرقام، signal فيها فجوة هتطلع نتيجة بأرقام مرتبة صح وقيم غلط، ومش هتعرف السبب.',
            tone: 'warning',
        },
        {
            k: 'p',
            t: 'الفحص بيرجّع المشكلة لأصلها.',
        },
        {
            k: 'code',
            t: 'a: (0,1) (1,2)   b: (0,1) (1,`-1`)\nstart = 0 + 0 = 0, length = 2 + 2 - 1 = 3\n\npairs: a0b0 -> slot 0   1*1  = 1\na0b1 -> slot 1   1*`-1` = `-1`\na1b0 -> slot 1   2*1  = `+2`\na1b1 -> slot 2   2*`-1` = `-2`\nresult: (0,1) (1,1) (2,`-2`)',
        },
                { k: 'stage', t: 'convolve_signals — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'الكود ده تنفيذ للقانون 1 فوق: `y(n) = sum a(k) * b(n - k)`.',
                },
                {
                    k: 'p',
                    t: 'السلايد: مش في ديك العملي؛ ديك المحاضرة فيه FFT والفلترة.',
                },
                {
                    k: 'p',
                    t: 'مصدره بند convolution في الشيت، و`lfilter` في سلايد 6 هي نفس العملية بشكل متسلسل.',
                },
                {
                    k: 'code',
                    t: 'import numpy as np\ny = np.convolve(a.samples, b.samples)   # same law\n\n# without numpy, same law, one line per side:\ny = [sum(a.samples[k] * b.samples[n - k]\n         for k in range(max(0, n - b.length() + 1),\n                        min(n, a.length() - 1) + 1))\n     for n in range(a.length() + b.length() - 1)]',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `np.convolve` سطر واحد، أو comprehension فوق، وهي اللي بتفضل مكتوبة بالقانون.',
                        'اللي بيتخسر في `np.convolve`: مش بترجّع `Signal` ولا indices، ومش بتفحص إن الأرقام بتزيد واحد.',
                        'واللي بيتخسر في comprehension: أصعب في القراءة من حلقتين واضحتين، وأبطأ لأنها بتحسب الحدود من الأول كل مرة.',
                        'س: ليه الطول `N1 + N2 - 1`؟',
                        'ج: لأن أول عنصر بيلاقي عنصر واحد وآخر عنصر بيلاقي واحد، وأطول تداخل بيحصل في النص، فعدد المواضع اللي فيها ضرب واحد على الأقل هو ده.',
                        'س: ليه الفحص على indices؟',
                        'ج: القانون بيفترض إشارتين متصلتين بخطوة واحد، ولو فيه فجوة يبقى `b(n - k)` بيشاور على sample مش موجودة.',
                    ],
                },
                { k: 'stage', t: 'خصائص مهمة (ممكن المعيد يسألك عليها)' },
                {
                    k: 'ul',
                    items: [
                        '**Commutative:** `a * b = b * a`، والترتيب مش فارق.',
                        '**الطول:** مهما اختلف طول الإشارتين، الناتج دايمًا `N1 + N2 − 1`',
                        '**التعقيد:** حلقتين متداخلتين يعني `N1 × N2` عملية، زي DFT.',
                        'لو `h` نبضة واحدة `[1]`، الناتج هو `x` نفسها.',
                        'السبب إن النبضة هي العنصر المحايد في convolution.',
                        'convolution في الزمن بيساوي ضرب في frequency: `Y(k) = X(k) * H(k)`.',
                        'وده اللي بيخلي الفلترة في frequency أسهل.',
                    ],
                },
            ],
            fix: 'الطول N1 + N2 − 1، والبداية مجموع أول index، وكل حاصل ضرب بيروح مكان i + j. indices لازم تزيد بواحد.',
        },
        {
            n: 6,
            title: 'Task 6 · Correlation وتحليل التأخير',
            blocks: [
                { k: 'stage', t: 'المحاضرة — التاسك دي من فين' },
                {
                    k: 'p',
                    t: 'التاسك دي من محاضرة 4 كمان: Discrete Signals & Systems, Convolution & Correlation.',
                },
                {
                    k: 'p',
                    t: 'و correlation جزء من نفس المحاضرة، والقانون اللي الكود ماشي عليه مكتوب تحت.',
                },
                { k: 'p', t: 'اللي محتاجه قبلها:' },
                {
                    k: 'ul',
                    items: [
                        'convolution من محاضرة 4 و 5، لأن الاتنين نفس الفكرة: ضرب وجمع مع shift.',
                        'energy الإشارة: مجموع مربعات العينات.',
                        'periodic signal: بتتكرر كل N عينة، فبعد آخر عينة بترجع لأول واحدة.',
                        'shift: زحزحة إشارة بعدد خطوات.',
                    ],
                },
                {
                    k: 'code',
                    t: 'r(j) = (1/N) * sum x(i) * y((i + j) mod N)',
                },
                {
                    k: 'p',
                    t: 'و`mod` هو اللي بيخلي الإشارة الدورية تلف: بعد آخر عينة بترجع لأول واحدة، فمفيش عينة بتخرج بره الحساب.',
                },
                {
                    k: 'note',
                    title: 'correlation في المحاضرة',
                    t: 'كلمة Correlation موجودة في عنوان محاضرة 4 وفي فهرسها، لكن الشرح نفسه في سلايدات صور مش نص، فمفيش جملة منقولة منه.',
                    tone: 'note',
                },
                {
                    k: 'p',
                    t: 'القانون اللي تحت مبني على تعريف correlation وعلى اللي الكود بيحسبه بالظبط.',
                },
                { k: 'stage', t: 'بنود شيت Task 6 — Correlation' },
                {
                    k: 'note',
                    title: 'مصدر البنود',
                    t: 'التلاتة بنود منقولين زي ما هم من الشيت.',
                    tone: 'warning',
                },
                {
                    k: 'p',
                    t: 'وكل سطر كود في الصفحة متاخد من `operations.py` في `Task7_Final`.',
                },
                {
                    k: 'ol',
                    items: [
                        'The ability to compute normalized cross-correlation of two signals or normalized autocorrelation of a signal.',
                        'The ability to compute the normalized cross-correlation of periodic signals (not necessarily of same length).',
                        'Time Analysis: perform time delay analysis, given two periodic signals and the sampling period, find approximately the delay between them.',
                    ],
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['بند', 'الدالة', 'المكان'],
                    rows: [
                        ['1', 'correlate -> cross_correlation, auto_correlation', 'operations.py'],
                        ['2', 'نفس cross_correlation: فرع الطولين المختلفين', 'operations.py'],
                        ['3', 'time_delay -> time_delay', 'operations.py'],
                    ],
                },
                {
                    k: 'p',
                    t: 'بند 1 وبند 2 نفس الدالة.',
                },
                {
                    k: 'p',
                    t: 'بند 1 بيتحقق بالطول المتساوي، وبند 2 بفرع الطولين المختلفين.',
                },
                {
                    k: 'p',
                    t: 'الفرع ده هو اللي بيخلي Corr_Test2 (4 و 3 samples) تطلع 6 samples.',
                },
                { k: 'stage', t: 'القوانين — كل اللي الكود مبني عليه' },
                {
                    k: 'p',
                    t: 'كل قانون في التاسك دي مجموعة هنا قبل أي كود.',
                },
                {
                    k: 'p',
                    t: 'الكود اللي بعد كده مش أكتر من تنفيذ للسطور دي.',
                },
                {
                    k: 'table',
                    head: ['القانون', 'البند'],
                    rows: [
                        ['cross-correlation', '1'],
                        ['normalized cross-correlation', '1'],
                        ['auto-correlation', '1'],
                        ['periodic wrap', '2'],
                        ['length for different signals', '2'],
                        ['energy', '1'],
                        ['peak', '3'],
                        ['time delay', '3'],
                    ],
                },
                {
                    k: 'code',
                    t: '1)  cross-correlation:\n    r(j) = (1/N) * sum x(i) * y((i + j) mod N)\n2)  same length:   N = length\n3)  different:     N = N1 + N2 - 1 , zero padded\n4)  normalization: r(j) / ( sqrt(Ex * Ey) / N )\n5)  energy:        Ex = sum x(i)^2\n                  Ey = sum y(i)^2\n6)  auto:          signal with itself\n7)  peak:          lag where r(j) is largest\n8)  delay:         lag * sampling period',
                },
                { k: 'stage', t: 'رموز القوانين' },
                {
                    k: 'table',
                    ltr: true,
                    head: ['symbol', 'meaning'],
                    rows: [
                        ['r(j)', 'correlation value at lag j'],
                        ['x, y', 'the two signals'],
                        ['N', 'length used inside the sum'],
                        ['i', 'running index'],
                        ['j', 'the lag, in samples'],
                        ['Ex, Ey', 'energy of x and energy of y'],
                        ['mod', 'remainder, so the index wraps around'],
                        ['lag', 'number of samples of shift'],
                    ],
                },
                { k: 'stage', t: 'الفكرة في خمس سطور' },
                {
                    k: 'ul',
                    items: [
                        'correlation زي convolution، بس من غير عكس.',
                        'بتقيس الشبه بين إشارتين عند كل shift.',
                        'كل رقم في الخرج بيقولك: لو زحزحت التانية قد إيه، هما متشابهين قد إيه.',
                        'normalization بيقسم على energy الإشارتين، فالناتج بين `-1` و `1`.',
                        'ومش بيكبر لمجرد إن signal قوي.',
                        'أكبر قيمة في correlation بتقول عند أنهي shift، الإشارتين بيتطابقوا.',
                        'ومن أكبر قيمة بنطلع التأخير.',
                        'والتأخير بالثواني بيتحسب بضرب عدد samples التأخير في `Ts`.',
                    ],
                },
                { k: 'stage', t: 'مفيش فنكشن مساعدة في الديك للتاسك دي' },
                {
                    k: 'p',
                    t: 'الديك في العملي غطّى حاجتين بس: FFT في سلايد 2 لـ 4، والفلترة بـ scipy في سلايد 5 لـ 7.',
                },
                {
                    k: 'p',
                    t: 'التاسك دي مش منهم، فمفيش فنكشن جاهزة تعملها في سطر.',
                },
                {
                    k: 'p',
                    t: 'الحل كله هو الكود اللي تحت، ومفيش نسخة أقصر منه.',
                },
                { k: 'stage', t: 'الفكرة' },
                {
                    k: 'p',
                    t: 'correlation بيقيس مدى التشابه بين إشارتين لما نزحلق واحدة قدام التانية sample sample.',
                },
                {
                    k: 'p',
                    t: 'في كل shift `j` بنضرب كل sample في اللي يقابلها ونجمعهم: لو الإشارتين شبه بعض عند shift دي الناتج بيطلع كبير، ولو مختلفين بيطلع صغير.',
                },
                {
                    k: 'p',
                    t: 'ولما بنقارن signal بنفسها اسمها auto-correlation.',
                },
                { k: 'stage', t: 'القانون' },
                {
                    k: 'code',
                    t: 'r(j)  = (1/N) sum x1(n) x2((n + j) mod N)\n        j = 0 .. N-1\n\nrho(j) = r(j) / scale\nscale = sqrt(sum x1^2 * sum x2^2) / N\n\nN = length       same length signals\nN = N1 + N2 - 1  different lengths (zero padded)',
                },
                {
                    k: 'ul',
                    items: [
                        '`mod N` معناه إن signal دوري: لما نطلع برا آخر sample بنرجع لأول sample، وده المطلوب في بند periodic signals.',
                        'القسمة على `sqrt(Σx1² · Σx2²) / N` هي normalization، وبتخلي القيمة دايمًا بين `-1` و 1 (1 يعني تطابق تام).',
                        'لو الطولين مختلفين، الاتنين بيتكملوا بأصفار لحد `N = N1 + N2 − 1`، وده اللي المعيد عامله في الاختبار التاني: 4 و 3 ← 6 samples.',
                        'auto-correlation هي نفس الدالة بس `x2 = x1`، وأول قيمة فيها `ρ(0) = 1` دايمًا وهي الأكبر.',
                    ],
                },
                { k: 'stage', t: 'مثال بالإيد' },
                {
                    k: 'calc',
                    title: 'أول قيمة في correlation normalized (Corr_Test1)',
                    given: ['أول signal `x1 = [2, 1, 0, 0, 3]`', 'تاني signal `x2 = [3, 2, 1, 1, 5]`', 'الطول `N = 5`'],
                    wanted: 'قيمة `ρ(0)` وباقي القيم',
                    steps: [
                        {
                            do: 'عند `j = 0` الضرب: كل sample في اللي قدامها، يعني `2·3 + 1·2 + 0·1 + 0·1 + 3·5 = 6 + 2 + 0 + 0 + 15 = 23`',
                            why: '`(i + 0) mod N = i`، فمفيش shift، وده التشابه من غير أي تأخير.',
                        },
                        {
                            do: 'القسمة على `N`: `23 / 5 = 4.6`',
                            why: 'كل قيمة في correlation مقسوم على `N`',
                        },
                        {
                            do: 'energy: `Σx1² = 4 + 1 + 0 + 0 + 9 = 14`، و `Σx2² = 9 + 4 + 1 + 1 + 25 = 40`',
                            why: 'energy هي مجموع مربعات samples، والقيمة دي بتحدد حجم signal.',
                        },
                        {
                            do: '`scale = sqrt(14 × 40) / 5 = sqrt(560) / 5 = 23.6643 / 5 = 4.7329`',
                            why: 'ده معامل normalization، وهو أكبر قيمة ممكنة للضرب المتبادل، فالقسمة عليه بتحط الناتج بين -1 و 1.',
                        },
                        {
                            do: '`ρ(0) = 4.6 / 4.7329 = 0.9719`',
                            why: 'أقل من واحد لأن الإشارتين مش متطابقتين، وقريبة من واحد لأنهم متشابهين.',
                        },
                    ],
                    answer: '`ρ(0) = 0.9719`، وباقي القيم `0.5916` و `0.3803` و `0.4226` و `0.6761`، وهي نفس القيم اللي في `Corr_Test1_Output.txt`',
                    mistakes: [
                        'تنسى normalization، فالمقارنة بين إشارتين بطاقتين مختلفتين تبقى بلا معنى.',
                        'تنسى القسمة على `N` قبل normalization.',
                        'تستخدم `max` للطول بدل `N1 + N2 − 1` لما الطولين يختلفوا.',
                    ],
                },
                {
                    k: 'code',
                    t: 'x1 = [2, 1, 0, 0, 3]\nx2 = [3, 2, 1, 1, 5]\ncross_correlation(x1, x2).samples\n# [0.9719, 0.5916, 0.3803, 0.4226, 0.6761]\n\n# Corr_Test2: lengths 4 and 3\n# N = 4 + 3 - 1 = 6\n# [0.5975, 0.3502, 0.2472, 0.6181,\n#  0.3502, 0.7211]\n\nauto_correlation([2, 1, 0, 0, 3]).samples\n# [1.0, 0.5714, 0.2143, 0.2143, 0.5714]',
                },
                { k: 'stage', t: 'تحليل التأخير (Time Delay)' },
                {
                    k: 'p',
                    t: 'لو `b` هي `a` متأخرة بـ `d` sample، correlation بيوصل لأعلى قيمة عند `j = d`، لأن عندها الإشارتين بيتطابقوا.',
                },
                {
                    k: 'p',
                    t: 'فبنلاقي عند أنهي shift أكبر قيمة، والتأخير بالثواني هو lag مضروب في `Ts`',
                },
                {
                    k: 'code',
                    t: 'delay (seconds) = lag * Ts\n\nlag > N/2  ->  negative lag  ->  lag - N\n\n# b is a delayed by 3 samples, Ts = 0.1\n# lag = 3    delay = 0.3 s\n# reversed: lag = `-3`   delay = `-0`.3 s',
                },
                {
                    k: 'p',
                    t: 'لو lag طلع سالب، معناه إن `b` جاية قبل `a`.',
                },
                { k: 'stage', t: 'شرح الكود — operations.py في correlation' },
                { k: 'stage', t: 'cross_correlation — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'الكود ده تنفيذ للقانون 1 و 4 فوق.',
                },
                {
                    k: 'p',
                    t: 'السلايد: مش في ديك العملي.',
                },
                {
                    k: 'p',
                    t: 'مصدره بند correlation في الشيت، و `% n` هو اللي بيخليها دائرية لأن signals بتتعامل كsignals دورية.',
                },
                {
                    k: 'code',
                    t: 'n = a.length() if a.length() == b.length() \\\n    else a.length() + b.length() - 1\nx = a.samples + [0] * (n - a.length())\ny = b.samples + [0] * (n - b.length())\n\nr = [sum(x[i] * y[(i + j) % n]\n         for i in range(n)) / n\n     for j in range(n)]\n\nnp.correlate(x, y, "full")   # same sum, no 1/N',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: comprehension على `j` بدل حلقتين، وسطر `np.correlate` لو عايز الأرقام الخام بس.',
                        'اللي بيتخسر في `np.correlate`: خطية مش دائرية، ومفيش قسمة على `N` ولا normalization، فمش بديل عن `cross_correlation` في الشيت.',
                        'واللي بيتخسر في comprehension: بتخفي إن `x` و`y` محشوين لأطوال مختلفة، وده فرع مهم في الكود.',
                        'س: ليه بنحشو بأصفار؟',
                        'ج: عشان الطولين يبقوا متساويين، و `% n` يبقى معرّف على نفس `n` للاتنين.',
                        'س: ليه `scale = sqrt(Ex · Ey) / N`؟',
                        'ج: لأنه أكبر قيمة ممكنة للضرب المتبادل، فالقسمة عليه بتحط الناتج بين `-1` و 1 و1 معناها تطابق تام.',
                        'س: ليه `n = N1 + N2 - 1` للطولين المختلفين؟',
                        'ج: عشان تغطي كل الإزاحات الممكنة من غير ما تلف على نفسها في حالة أقصر signal.',
                    ],
                },
{ k: 'stage', t: 'بند 1 · auto_correlation' },
        {
            k: 'p',
            t: 'نفس correlation بس signal مع نفسها، فبتقيس تشابهها مع نسخة متزحزحة منها.',
        },
        {
            k: 'code',
            t: 'def auto_correlation(sig, normalized=True):\n    result = cross_correlation(sig, sig,\n                              normalized)\n    result.name = sig.name + " autocorr"\n    return result',
        },
        {
            k: 'ul',
            items: [
                'بتبني على `cross_correlation` بدل ما تكرر الكود، فمفيش نسختين من نفس القانون تختلفوا بعدين.',
                '`result.name` بيتغير بعد النداء، لأن `cross_correlation` كانت هتسميها `X corr X`، والاسم لازم يقول auto.',
                'أول قيمة دايمًا 1 (تطابق تام مع النفس عند shift صفر)، وهي أكبر قيمة في الناتج، والاتنين نتيجة مباشرة للـ normalization.',
                'مثال `[2,1,0,0,3]`: الناتج `[1.0, 0.5714, 0.2143, 0.2143, 0.5714]`، ومتماثل حوالين الصفر زي أي auto-correlation.',
            ],
        },
                { k: 'stage', t: 'time_delay — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'القانون 7 و 8 فوق: التأخير هو الفرق اللي بيطلّع أكبر قيمة في correlation.',
                },
                {
                    k: 'p',
                    t: 'السلايد: نفس الفكرة اللي في سلايد 3، بس على spectrum؛ هنا بتتحسب في الزمن ب correlation.',
                },
                {
                    k: 'code',
                    t: 'corr = cross_correlation(a, b)\nbest = max(range(corr.length()),\n           key=lambda j: corr.samples[j])\nlag = best if best <= corr.length() // 2 \\\n      else best - corr.length()\nreturn lag, lag * sampling_period, corr',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `max(..., key=...)` بدل حلقة بتقارن، وسطر واحد لتصحيح shift.',
                        'اللي بيتخسر: `max` بترجّع أول أكبر قيمة، والحلقة القديمة كمان، فالسلوك نفسه.',
                        'بس `max` بتخفي إننا بنقارن القيم مش الأرقام، وده كان أوضح في الحلقة.',
                        'س: ليه بنصحّح shift لو أكبر من `n//2`؟',
                        'ج: لأن correlation دائري: shift `n - 3` هي نفسها `-3`، والسالب معناه إن `b` جاية قبل `a`',
                        'س: لو التأخير مش عدد صحيح من samples؟',
                        'ج: الطريقة بتديك أقرب عدد صحيح، وده معنى «approximately» في الشيت.',
                    ],
                },
        { k: 'stage', t: 'بند 3 · time_delay' },
        {
            k: 'p',
            t: 'بتطلّع التأخير بين إشارتين: lag ب samples، والتأخير بالثواني، وsignal correlation.',
        },
        {
            k: 'code',
            t: 'def time_delay(a, b, sampling_period):\n    corr = cross_correlation(a, b)\n    n = corr.length()\n    best = 0\n    for j in range(1, n):\n        if corr.samples[j] > corr.samples[best]:\n            best = j\n    if best <= n // 2:\n        lag = best\n    else:\n        lag = best - n\n    return lag, lag * sampling_period, corr',
        },
        {
            k: 'ul',
            items: [
                'البحث بيبدأ من `j = 1` لأن `best` متعرّف من الأول على 0، فمقارنة `j = 0` بنفسه ملهاش معنى.',
                '`>` مش `>=`، فأول shift بتوصل لأعلى قيمة هي اللي بتتكسب.',
                'لو استخدمت `>=` كانت آخر واحدة تكسب، وفي signal دوري فيه أكتر من قمة بنفس القيمة، فالنتيجة كانت تتغير.',
                '`lag = best if best <= n // 2 else best - n`: لأن signal دوري، ف shift 5 في signal طولها 8 هي نفسها `-3`.',
                'الشرط `n // 2` هو نص الطول، وأي shift أكبر منه معناها إن `b` جاية قبل `a` مش بعدها.',
                '`lag * sampling_period` بيحوّل من samples لثواني.',
                'من غير `Ts` مفيش طريقة تعرف التأخير الحقيقي، وده سبب إن البرنامج بيسألك عليه.',
                'بترجع signal correlation كمان، فالبرنامج بيرسمها فتشوف القمة بنفسك.',
                'مثال: `lag = 3` و `Ts = 0.1` بيدّي `0.3` ثانية.',
                'والعكس `lag = -3` و `-0.3` ثانية، والاتنين وصف لنفس الحالة.',
            ],
        },
                { k: 'stage', t: 'خصائص مهمة (ممكن المعيد يسألك عليها)' },
                {
                    k: 'ul',
                    items: [
                        'القيمة normalized بين `-1` و `1`، وده اللي بيفرق normalized عن العادي.',
                        'في auto-correlation: `ρ(0) = 1` دايمًا وهي أكبر قيمة، و signal متماثل حوالي الصفر.',
                        'مختلفة عن convolution: في convolution تاني signal بتتقلب `h(n−k)`، وفي correlation لأ `x2(n+j)`',
                        'correlation مش commutative بالمعنى الحرفي: `corr(a, b)` مش لازم تساوي `corr(b, a)`، لكن إزاحتها بتتعكس.',
                        'التعقيد `N × N` عملية، زي convolution و DFT، لأنها حلقتين متداخلتين.',
                        'الطولين المختلفين بيتكملوا بأصفار لحد `N1 + N2 − 1`، وده اللي أكدته ملفات `Corr_Test2` (4 و 3 ← 6).',
                    ],
                },
            ],
            fix: 'correlation مقسوم على N وnormalized بجزر حاصل ضرب الطاقتين. التأخير هو مكان أكبر قيمة × Ts، والسالب بيتصلّح بـ best − N.',
        },

{
            n: 7,
            title: 'Task 7 · filters FIR بطريقة Window',
            blocks: [
                { k: 'stage', t: 'المحاضرة — التاسك دي من فين' },
                {
                    k: 'p',
                    t: 'التاسك دي من محاضرة 7: Designing FIR & IIR Systems.',
                },
                {
                    k: 'p',
                    t: 'والطريقة اللي الشيت طالبها اسمها window method، ومحاضرة 6 بتعرّف FIR و IIR قبلها.',
                },
                { k: 'p', t: 'اللي محتاجه من محاضرة 6:' },
                {
                    k: 'ul',
                    items: [
                        'FIR: impulse response ليها عدد محدود من العينات.',
                        'IIR: impulse response مش بتنتهي.',
                        'الاتنين بيتحسبوا بـ convolution.',
                        'IIR ب convolution مش عملي، لأنه محتاج ذاكرة لا نهائية.',
                    ],
                },
                { k: 'p', t: 'واللي محتاجه من محاضرة 7:' },
                {
                    k: 'ul',
                    items: [
                        'filter بيتوصف بـ magnitude response: بيعدي أنهي frequencies وبيوقف أنهي.',
                        'passband: النطاق اللي بيعدي.',
                        'stopband: النطاق اللي بيوقف.',
                        'cutoff: frequency بين الاتنين، يعني الحافة.',
                        'transition band: المسافة بين آخر passband وأول stopband.',
                        'stopband attenuation: قد إيه filter بيقلل stopband، وبيتقاس بـ dB.',
                        'window: دالة بتقص impulse response المثالية عند N عينة.',
                    ],
                },
                {
                    k: 'code',
                    t: 'h(n) = hd(n) * w(n)     # w = window , hd = ideal impulse response',
                },
                {
                    k: 'p',
                    t: 'ومحاضرة 7 بتديك جدول windows.',
                },
                {
                    k: 'p',
                    t: 'كل window ليه أقصى attenuation، وطول transition معروف بالنسبة لـ N.',
                },
                {
                    k: 'p',
                    t: 'والكود بيختار من الجدول ده على حسب attenuation من الشيت.',
                },
                { k: 'stage', t: 'بنود شيت Task 7 — Filtering' },
                {
                    k: 'note',
                    title: 'مصدر البنود',
                    t: 'البند والملاحظات الأربعة منقولين زي ما هم من الشيت.',
                    tone: 'note',
                },
                {
                    k: 'p',
                    t: 'كل ملاحظة منهم بتقع على سطر معين في `fir_filter.py`، والجدول اللي تحت بيقول أي سطر، والشرح جنب كل دالة بيشرح السطر ده.',
                },
                {
                    k: 'ol',
                    items: [
                        'Implement FIR filters, ask the user for the input signal to be filtered, type of filter he wants (low, high, band pass and band stop) and his specifications, according to it choose the appropriate window w(n), the appropriate infinite impulse response h(n), compute N and then compute the needed coefficients, finally convolve the input signal with the computed coefficients, draw the resulted signal and save the coefficients to text file.',
                    ],
                },
                {
                    k: 'ul',
                    items: [
                        'i) the specification will 1) sampling frequency, 2) cut off frequency (in case of low and high filters) f1 and f2 in case of (band pass and band stop filters) 3) stop attenuation δ, 4) transition band',
                        'ii) don\'t forget to adjust frequencies using half transition band to suit the window method.',
                        'iii) frequencies should be normalized by dividing it by sampling frequency after being taken from user.',
                        'iv) don\'t forget that coefficients are symmetric, and N should be odd (type one)',
                    ],
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['بند', 'السطر في fir_filter.py'],
                    rows: [
                        ['i', 'read_filter_spec: FS, FC, F1, F2, StopAttenuation, TransitionBand'],
                        ['ii', 'half = spec["transition"] / 2'],
                        ['iii', '(spec["fc"] + half) / fs'],
                        ['iv', 'if size % 2 == 0: size += 1'],
                        ['1', 'on_filter -> choose_window -> design_fir -> apply_fir'],
                    ],
                    caption: 'كل ملاحظة من الأربعة ليها سطر واحد مسؤول عنها، والناتج النهائي بيبان بعد الأربعة مع بعض.',
                },
                {
                    k: 'note',
                    title: 'الشيت بيقول infinite impulse response',
                    t: 'الشيت مكتوب فيه "the appropriate infinite impulse response h(n)"، و filter المطلوب FIR يعني finite impulse response.',
                    tone: 'warning',
                },
                {
                    k: 'p',
                    t: 'اللي بيحصل في الكود إن `h(n)` النظري (`ideal_value`) طوله لا نهائي فعلاً، و window بتقصه عند `N` sample، ف coefficients بتتحسب وتتحفظ هي `N` sample بس.',
                },
                {
                    k: 'p',
                    t: 'يعني الشيت بيوصف `hd(n)` قبل القص، والكود بيحسب بعد القص.',
                },
                {
                    k: 'p',
                    t: 'الشيت بيحط الفلترة تحت قايمة Time Domain، والبرنامج بيعمل نفس الحاجة: `Filter` جوه منيو Time Domain، لأن الفلترة شغل على signal في الزمن عن طريق convolution، مش على spectrum.',
                },
                { k: 'stage', t: 'القوانين — كل اللي الكود مبني عليه' },
                {
                    k: 'p',
                    t: 'كل قانون في التاسك دي مجموعة هنا قبل أي كود.',
                },
                {
                    k: 'p',
                    t: 'الكود اللي بعد كده مش أكتر من تنفيذ للسطور دي.',
                },
                {
                    k: 'table',
                    head: ['القانون', 'البند', 'الملاحظة'],
                    rows: [
                        ['normalized frequency', '1', 'iii'],
                        ['window choice', '1', '—'],
                        ['N from the transition band', '1', '—'],
                        ['window values', '1', '—'],
                        ['ideal impulse response', '1', '—'],
                        ['cutoff shift', '1', 'ii'],
                        ['coefficients', '1', 'iv'],
                        ['applying the filter', '1', '—'],
                    ],
                },
                {
                    k: 'code',
                    t: '1)  normalized:    f = F / Fs\n2)  delta = transition / Fs\n    N = ceil(width / delta)\n    N must be odd\n3)  fc = (fc +- transition / 2) / Fs\n4)  Rectangular  w = 1\n    Hanning      w = 0.5 + 0.5 cos(2 pi n / N)\n    Hamming      w = 0.54 + 0.46 cos(2 pi n / N)\n    Blackman     w = 0.42 + 0.5 cos(2 pi n/(N-1))\n                       + 0.08 cos(4 pi n/(N-1))\n5)  hd(0) = 2 fc\n    hd(n) = 2 fc sin(n w) / (n w)\n    w = 2 pi fc\n6)  high pass:  hd(0) = 1 - 2 fc\n                hd(n) = - hd_low(n)\n7)  band pass:  hd(0) = 2 (f2 - f1)\n                hd(n) = part(f2) - part(f1)\n8)  band stop:  hd(0) = 1 - 2 (f2 - f1)\n                hd(n) = part(f1) - part(f2)\n9)  h(n) = hd(n) * w(n)\n10) y(n) = sum x(k) h(n - k)',
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['window', 'max attenuation (dB)', 'transition width * N'],
                    rows: [
                        ['Rectangular', '21', '0.9'],
                        ['Hanning', '44', '3.1'],
                        ['Hamming', '53', '3.3'],
                        ['Blackman', '74', '5.5'],
                    ],
                },
                { k: 'stage', t: 'رموز القوانين' },
                {
                    k: 'table',
                    ltr: true,
                    head: ['symbol', 'meaning'],
                    rows: [
                        ['F', 'frequency in Hz'],
                        ['f', 'the same frequency after dividing by Fs'],
                        ['Fs', 'sampling frequency'],
                        ['fc', 'cutoff frequency of low pass and high pass'],
                        ['f1, f2', 'the two edges of band pass and band stop'],
                        ['N', 'number of coefficients'],
                        ['n', 'index from -(N-1)/2 to (N-1)/2'],
                        ['hd(n)', 'ideal impulse response'],
                        ['w(n)', 'window value'],
                        ['h(n)', 'the coefficients'],
                        ['dB', 'decibel, the unit of attenuation'],
                    ],
                },
                { k: 'stage', t: 'الفكرة في خمس سطور' },
                {
                    k: 'ul',
                    items: [
                        'filter بيشيل frequencies ويسيب غيرها.',
                        'النوع بيتحدد من إيه اللي عايز تسيبه: low بيسيب الواطي، high بيسيب العالي، band pass بيسيب نطاق، band stop بيشيله.',
                        'filter FIR معناه الخرج بيعتمد على samples الدخل بس، مفيش feedback، فمفيش خطر إنه يفرقع (مستقر دايمًا).',
                        'الطريقة: تصمم الشكل المثالي لـ filter `hd(n)`، وتقصه بـ window، والقص هو اللي بيحدد شكل الحافة.',
                        'اختيار window بيتم على حسب attenuation في الشيت، و transition band هو اللي بيحدد طول filter `N` بالظبط.',
                        'كل frequencies بتتحسب نسبة لsampling frequency `FS`، عشان كده بتقسم على `FS` في الآخر.',
                    ],
                },
                { k: 'stage', t: 'نفس الشغل اللي في شريحة الفلترة، بس بـ scipy' },
                {
                    k: 'p',
                    t: 'شريحة المحاضرة بتعمل filter بـ `scipy.signal` في تلات سطور، والمشروع بيعمل نفس الحاجة بالخطوات اللي الشيت طالبها.',
                },
                {
                    k: 'p',
                    t: 'الاتنين بيطلعوا coefficients `h(n)` وبيطبقوها ب convolution، والفرق في مين اللي بيحسب.',
                },
                {
                    k: 'code',
                    t: 'import scipy.signal as signal\nclean = np.sin(2 * np.pi * 10 * t)\nnoisy = clean + 0.5 * np.sin(\n    2 * np.pi * 120 * t)\nn = 101\na = signal.firwin(\n    n, cutoff=30, width=500,\n    window="ham",\n    pass_zero="lowpass", fs=1000)\nfiltered = lfilter(a, 1.0, noisy)',
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['firwin', 'المشروع'],
                    rows: [
                        ['n = 101', 'size = ceil(width / delta)'],
                        ['cutoff = 30', 'spec["fc"] = 30'],
                        ['width = 500', 'spec["transition"] = 500'],
                        ['window = "ham"', 'choose_window(...) -> Hamming'],
                        ['pass_zero="lowpass"', 'spec["type"] = Low pass'],
                        ['fs = 1000', 'spec["fs"] = 1000'],
                        ['lfilter(a, 1.0, x)', 'apply_fir -> convolve_signals'],
                    ],
                },
                {
                    k: 'p',
                    t: 'كل وسيط في firwin ليه مقابل في spec، إلا الطول: firwin بتاخد n جاهز، و design_fir بتحسبه من عرض window مقسوم على delta = transition / fs.',
                },
                {
                    k: 'note',
                    title: 'الفرق الحقيقي في الطول',
                    t: 'الشريحة بتاخد الطول جاهز (101)، والمشروع بيحسبه من المواصفات، فبيطلع رقم مختلف.',
                    tone: 'warning',
                },
                {
                    k: 'code',
                    t: 'delta = transition / fs\n      = 500 / 1000\n      = 0.5\nN = ceil(3.3 / 0.5)   # 3.3 = Hamming width\n  = 7',
                },
                {
                    k: 'ul',
                    items: [
                        'الـ 101 اللي في الشريحة رقم اختاره اللي كتبها، مش ناتج من المواصفات.',
                        '`width` في firwin معناها عرض transition band، ومش هي اللي بتحدد طول filter.',
                        'طول filter بيتحدد بـ `n`، والمشروع بيحسبه في `design_fir`.',
                    ],
                },
                {
                    k: 'p',
                    t: 'وده سبب وجود الاتنين: الشيت بيطلب إن الطول يتحسب من attenuation و transition، وده شغل `design_fir`.',
                },
                {
                    k: 'p',
                    t: 'firwin بتاخد الطول جاهز، فبتنفع للمقارنة بس.',
                },
                {
                    k: 'p',
                    t: 'والسؤال اللي المعيد ممكن يسأله هو الفرق بينهم.',
                },
                { k: 'stage', t: 'الفكرة' },
                {
                    k: 'p',
                    t: 'بنصمّم filter FIR (Low أو High أو Band pass أو Band stop) من specifications: نختار window من stop band attenuation، ونحسب `N` من عرض transition band، ونحسب coefficients `h(n) = hd(n) · w(n)`، وبعدين نطبّق filter ب convolution ونحفظ coefficients.',
                },
                {
                    k: 'p',
                    t: 'السبب إننا بنقص ideal impulse response بـ window إن `hd(n)` المثالي طوله لا نهائي، و`N` محدود، والقص المفاجئ بيعمل ripples، ف window بتلطّف القص.',
                },
                { k: 'stage', t: 'الخطوات' },
                {
                    k: 'ol',
                    items: [
                        'حدد ideal filter `hd(n)` حسب النوع (الجدول تحت).',
                        'اختار window `w(n)` حسب stop band attenuation المطلوبة (الجدول تحت).',
                        'احسب `N = (رقم window) / Δf`، و `Δf = TransitionBand / FS`، وقرّب لفوق، ولو طلع زوجي زوّد 1.',
                        'حرّك frequencies بنص transition band، وبعدين اقسم على `FS`',
                        'اضرب: `h(n) = hd(n) · w(n)` لـ `n` من `-(N-1)/2` لـ `(N-1)/2`',
                        'طبّق filter ب convolution، وارسم، واحفظ coefficients في ملف.',
                    ],
                },
        {
            k: 'code',
            t: 'window        w(n)                       dB   width*N\nRectangular   1                          21   0.9\nHanning       0.5 + 0.5 cos(2πn/N)       44   3.1\nHamming       0.54 + 0.46 cos(2πn/N)     53   3.3\nBlackman      0.42 + 0.5 cos(2πn/(N-1))   74   5.5\n              + 0.08 cos(4πn/(N-1))',
            caption: 'نفس الجدول اللي في fir_filter.py، وبنختار أول window attenuation بتاعها أكبر من أو تساوي المطلوب',
        },
        {
            k: 'code',
            t: 'filter      hd(0)            hd(n), n != 0\nLow pass    2 f1             part(f1)\nHigh pass   1 - 2 f1        -part(f1)\nBand pass   2 (f2 - f1)      part(f2) - part(f1)\nBand stop   1 - 2 (f2-f1)    part(f1) - part(f2)\n\npart(f) = 2f sin(nω)/(nω),  ω = 2πf',
            caption: 'frequencies f1 و f2 بعد التعديل والقسمة على FS',
        },
                {
                    k: 'table',
                    head: ['filter', 'تعديل frequencies (قبل القسمة على FS)'],
                    rows: [
                        ['Low pass', 'fc + TB/2'],
                        ['High pass', 'fc − TB/2'],
                        ['Band pass', 'f1 − TB/2 و f2 + TB/2'],
                        ['Band stop', 'f1 + TB/2 و f2 − TB/2'],
                    ],
                    caption: 'window بتلوي الحافة، فبنحط cutoff في نص transition band',
                },
                { k: 'stage', t: 'مثال بالإيد (Low pass)' },
                {
                    k: 'calc',
                    title: 'filter الأول: fs = 8000، fc = 1500، TB = 500، attenuation = 50 dB',
                    given: ['ملف `LPF_Filter_Specifications.txt`: FS = 8000، FC = 1500، StopBandAttenuation = 50، TransitionBand = 500'],
                    wanted: 'window، و N، و cutoff المعدّلة، وأول معاملين',
                    steps: [
                        {
                            do: '50 dB أكبر من 44 وأقل من 53، فالتختار Hamming، ورقمها في الجدول 3.3.',
                            why: 'بنختار أول window بتوفّر attenuation أكبر من أو تساوي المطلوب. Blackman كانت هتوفي بس بـ `N` أكبر.',
                        },
                        {
                            do: '`Δf = 500 / 8000 = 0.0625`',
                            why: 'عرض transition لازم يبقى normalized على `FS` زي باقي frequencies.',
                        },
                        {
                            do: '`N = 3.3 / 0.0625 = 52.8`، بنقرّب لفوق تبقى 53، وفردية أصلًا فمفيش زيادة. indices من -26 لـ 26.',
                            why: 'type 1 محتاج `N` فردية عشان symmetry يبقى حول نقطة واحدة، وده اللي بيدي linear phase.',
                        },
                        {
                            do: '`fc` المعدّلة = `1500 + 250 = 1750`، وبعد القسمة على `FS`: `0.21875`',
                            why: 'بنزوّد نص transition للـ low pass عشان filter يعدي لحد passband ويقف عند stopband.',
                        },
                        {
                            do: 'عند `n = 0`: `hd(0) = 2 × 0.21875 = 0.4375`، و `w(0) = 1`، فـ `h(0) = 0.4375`',
                            why: 'الحد المركزي هو أعلى قيمة، وفيه بناخد `2f` بدل القسمة على صفر.',
                        },
                        {
                            do: 'عند `n = 1`: `hd(1) = sin(2π × 0.21875) / π = 0.31219`، و `w(1) = 0.54 + 0.46 cos(2π/53) = 0.9968`، فـ `h(1) = 0.31119`',
                            why: '`part(f)` عند `n = 1` بتبقى `sin(2πf)/π`، و window بتقرّب من الواحد عند النص وتقل عند الأطراف.',
                        },
                        {
                            do: 'مجموع coefficients `0.9996`، و coefficients متماثلة حول `h(26)`',
                            why: 'مجموع قريب من الواحد معناه إن filter بيعدّي DC من غير ما يكبّر أو يصغّر، و symmetry هو linear phase.',
                        },
                    ],
                    answer: 'Hamming، `N = 53`، indices من -26 لـ 26، `h(0) = 0.4375`، `h(1) = 0.31119`، والمجموع 0.9996. وده مطابق لـ `LPFCoefficients.txt`',
                    mistakes: [
                        'تنسى القسمة على `FS`، فتدخّل 1500 على طول وتطلع أرقام ملهاش معنى.',
                        'تنسى نص transition band، ف filter يبقى مزحزح والحافة تغلط.',
                        'تطلع `N` زوجية.',
                        'تعمل convolution مع `hd` من غير window، فده مش filter، ده استجابة مثالية مقطوعة بريبلز كبيرة.',
                    ],
                },
                { k: 'stage', t: 'الأربع filters في المشروع' },
        {
            k: 'code',
            t: 'LPF  Hamming  N=53   h(0)=0.4375  sum=0.9996\n     fs 8000, fc 1500, TB 500, 50 dB\n     ECG out 452 samples\nHPF  Blackman N=89   h(0)=0.6875  sum=0\n     fs 8000, fc 1500, TB 500, 70 dB\n     ECG out 488 samples\nBPF  Blackman N=111  h(0)=0.3     sum=0\n     fs 1000, f1 150, f2 250, TB 50, 60 dB\n     ECG out 510 samples\nBSF  Blackman N=111  h(0)=0.9     sum=1\n     fs 1000, f1 150, f2 250, TB 50, 60 dB\n     ECG out 510 samples',
            caption: 'مخرجة من تشغيل design_fir و apply_fir على ملفات input/، ومطابقة لملفات output/',
        },
                {
                    k: 'ul',
                    items: [
                        'HPF: attenuation 70 أكبر من 53، فـ Blackman، و `N = 5.5 / 0.0625 = 88` زوجية فبقت 89.',
                        'BPF و BSF: `Δf = 50 / 1000 = 0.05`، و `N = 5.5 / 0.05 = 110` زوجية فبقت 111.',
                        'مجموع coefficients قريب من 1 في low pass و band stop (بيعدّيوا DC)، وقريب من صفر في high pass و band pass (بيمنعوا DC).',
                        'طول signal المفلتر = 400 + N − 1، وأول index فيها = 0 + (−(N−1)/2)، لأن التطبيق convolution.',
                    ],
                },
                { k: 'stage', t: 'شرح الكود — fir_filter.py' },
{ k: 'stage', t: 'بند i · read_filter_spec' },
        {
            k: 'p',
            t: 'بتقرا ملف specifications وتحوّله قاموس فيه نوع filter وsampling frequency و attenuation و transition، و frequencies حسب نوع filter.',
        },
        {
            k: 'code',
            t: 'def read_filter_spec(path):\n    for line in f:\n        if "=" not in line:\n            continue\n        key, value = line.split("=", 1)\n        key = key.strip().lower()\n        key = key.replace(" ", "").replace("_", "")\n        spec[key] = value.strip()\n\n    kind = spec.get("filtertype", "")\n    kind = kind.strip().lower().replace("-", " ")\n    for t in FILTER_TYPES:\n        if t.lower() == kind:\n            chosen = t\n    if chosen is None:\n        raise ValueError("FilterType must be one of: ...")',
        },
        {
            k: 'ul',
            items: [
                '`key.lower().replace(" ", "").replace("_", "")` هو اللي بيخلي `StopBandAttenuation` و `stop band attenuation` و `stop_band_attenuation` كلهم نفس المفتاح.',
                'من غير normalization ده، أي ملف مكتوب بشكل مختلف كان هيفشل.',
                '`split("=", 1)` بتقسم على أول `=` بس، فاللي بعده بيفضل في القيمة.',
                'لو قسّمت على كل `=` كانت أي قيمة فيها `=` هتتقسم غلط.',
                '`if "=" not in line: continue` بتتجاهل السطور الفاضية وسطور التعليق، فالملف يقدر يكون فيه فراغات من غير ما يقع.',
                'النوع بيتطابق مع قايمة `FILTER_TYPES` بالحروف الصغيرة، فـ `Low pass` و `low pass` و `Low-Pass` كلهم مقبولين، وأي نوع تاني بيرمي رسالة بتعدّد الأنواع الصح.',
                '`number()` بتدوّر على أكتر من اسم لنفس القيمة (`stopbandattenuation` أو `attenuation`)، لأن ملفات specifications مش كلها بنفس التسمية.',
                'لو ملقتهاش بترمي `Missing value` باسم أول احتمال.',
                'frequencies: `Low pass` و `High pass` بياخدوا `FC`، و`Band pass` و `Band stop` بياخدوا `F1` و `F2`.',
                'الفرق ده هو اللي بيحدد الحقول اللي بتظهر في نافذة filter بعدين.',
            ],
        },
                { k: 'stage', t: 'read_filter_spec — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'مفيش قانون رياضي: الدالة بتقرا ملف `Key = value` وتحوّله لقاموس موحّد.',
                },
                {
                    k: 'p',
                    t: 'الحاجة الذكية فيها `number(*names)` بتقبل أكتر من اسم لنفس القيمة، و`key.strip().lower().replace(" ", "").replace("_", "")` بيخلي `StopBand_Attenuation` و`stop band attenuation` نفس المفتاح.',
                },
                {
                    k: 'p',
                    t: 'السلايد: الفلترة في سلايد 6 بتاخد نفس المدخلات كوسايط (`cutoff` و`fs` و`window`)، وهنا بتتقرا من ملف بدل ما تتكتب في الكود.',
                },
                {
                    k: 'code',
                    t: 'spec = {}\nfor line in open(path, encoding="utf-8-sig"):\n    if "=" not in line:\n        continue\n    key, value = line.split("=", 1)\n    spec[key.strip().lower().replace(" ", "")] = value.strip()\n\ndef number(*names):\n    for name in names:\n        if name in spec:\n            return float(spec[name])\n    raise ValueError("Missing: " + names[0])',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `split("=", 1)` و`strip` في سطرين، و`next((float(spec[n]) for n in names if n in spec), None)` بدل حلقة `number`',
                        'اللي بيتخسر: `next` بترجّع `None` بدل ما ترمي خطأ باسم المفتاح الناقص، ورسالة الخطأ دي هي اللي بتقول للمستخدم أي حقل ناقص في ملفه.',
                        'س: ليه `split("=", 1)` مش `split("=")`؟',
                        'ج: عشان القيمة ممكن تحتوي على `=`، والتقسيم على أول واحد بس بيحفظها كاملة.',
                        'س: ليه بنشيل المسافات والشرطة السفلية من المفتاح؟',
                        'ج: عشان الملفات اللي جاية من مصادر مختلفة تتقرا بنفس الكود.',
                        'س: ليه النوع بيتطابق مع قايمة ثابتة؟',
                        'ج: لأن أي نوع غلط هيكسر الحساب بعدين، فبنرفضه من الأول برسالة بتعدّد الأنواع الصح.',
                    ],
                },
                { k: 'stage', t: 'choose_window و window_value — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'القانون: كل window ليها أقصى attenuation بتديه وعرض انتقال ثابت.',
                },
                {
                    k: 'p',
                    t: '`choose_window` بتمشي على الجدول بالترتيب وترجّع أول window تكفي، و`window_value` بتحسب `w(n)` من معادلة window نفسها: Hamming `0.54 + 0.46 cos(2πn/N)`، Hanning `0.5 + 0.5 cos(...)`، Blackman تلات حدود.',
                },
                {
                    k: 'p',
                    t: 'السلايد: الفلترة في سلايد 6 بتستخدم `window="ham"`، وده نفس Hamming في السلايد.',
                },
                {
                    k: 'p',
                    t: '`black` في نفس السلايد هو Blackman.',
                },
                {
                    k: 'code',
                    t: 'WINDOWS = [("Rectangular", 21, 1.8),\n           ("Hanning", 44, 3.1),\n           ("Hamming", 53, 3.3),\n           ("Blackman", 74, 5.5)]\n\ndef choose_window(attenuation):\n    hit = next((w for w in WINDOWS\n                if attenuation <= w[1]), None)\n    if hit is None:\n        raise ValueError("attenuation too high")\n    return hit[0], hit[2]',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `next(...)` بدل الحلقة و `return` جوه `for`',
                        'اللي بيتخسر: الحلقة الصريحة أوضح في إنها بترجّع أول واحد يكفي، و`next` بتخفي إن الترتيب تصاعدي وهو أساس الاختيار.',
                        'لو الجدول اتغير ترتيبه، الاتنين هيغلطوا، بس الحلقة بتوضّح السبب.',
                        'س: ليه بنختار أرخص window تكفي؟',
                        'ج: لأن عرض الانتقال بيكبر مع قوة window، فـ `N` بتكبر معاه.',
                        'اختيار window أقوى من اللازم بيكبّر filter بلا داعي.',
                        'س: ليه Hamming 53 dB و Blackman 74؟',
                        'ج: دي أقصى attenuation كل window بتديها قبل ما ripple يبان، والأرقام دي محسوبة من شكل window نفسها.',
                        'س: لو attenuation 60؟',
                        'ج: Hamming مش كفاية (53)، فالاختيار يقع على Blackman (74)، وده اللي بيخلي HPF في المشروع Blackman بـ N = 89.',
                    ],
                },
        { k: 'stage', t: 'بند 1 · choose_window' },
        {
            k: 'p',
            t: 'بتختار أرخص window بتوفّر stop band attenuation المطلوبة.',
        },
        {
            k: 'code',
            t: 'WINDOWS = [("Rectangular", 21, 0.9),\n           ("Hanning", 44, 3.1),\n           ("Hamming", 53, 3.3),\n           ("Blackman", 74, 5.5)]',
        },
        {
            k: 'ul',
            items: [
                'القايمة مرتبة تصاعدي في attenuation، وده اللي بيخلي `return` الأول هو أرخص window تكفي.',
                'لو الترتيب اتغير، filter هيختار window أقوى من اللازم و`N` تكبر بلا داعي.',
                'بترجع الاتنين مع بعض: اسم window، ورقمها في الجدول (`width`) اللي هيتقسم عليه عرض transition.',
                'الرقم ده هو اللي بيحدد `N`',
                'الشرط `attenuation <= max_att` شامل الطرفين: طلب 53 dB بالظبط بياخد Hamming، مش Blackman.',
                'وطلب 70 بياخد Blackman، وطلب 80 بيرمي خطأ لأن مفيش window بتوصل لـ 80.',
                'الرقم 74 هو أقصى حاجة في الجدول، فالرسالة بتقول الحد الأقصى بدل ما ترجع None.',
            ],
        },
        { k: 'stage', t: 'بند 1 · window_value' },
        {
            k: 'p',
            t: 'بتحسب قيمة window عند رقم sample واحد، والقانون حسب نوع window.',
        },
        {
            k: 'code',
            t: 'def window_value(name, n, size):\n    if name == "Rectangular":\n        return 1\n    if name == "Hanning":\n        return 0.5 + 0.5 * math.cos(\n            2 * math.pi * n / size)\n    if name == "Hamming":\n        return 0.54 + 0.46 * math.cos(\n            2 * math.pi * n / size)\n    return (0.42 + 0.5 * math.cos(\n                2 * math.pi * n / (size - 1))\n            + 0.08 * math.cos(\n                4 * math.pi * n / (size - 1)))',
        },
        {
            k: 'ul',
            items: [
                '`n` هنا بيتحرك من `-(N-1)/2` لـ `(N-1)/2`، يعني حوالين الصفر، وده اللي بيخلي window أعلى قيمة عند النص وتقل عند الطرفين.',
                'Hamming و Hanning بيقسموا على `size` (يعني `N`)، وBlackman بيقسم على `size - 1`.',
                'الفرق جاي من إن الاتنين الأولانيين بيتعاملوا كـ periodic window و Blackman كـ symmetric، والقانون في السلايد مكتوب كده.',
                'Blackman فيها تيرم تاني `cos(4πn/(N-1))` بمعامل 0.08.',
                'الزيادة دي هي اللي بتوصل attenuation لـ 74 dB بدل 53.',
                '`Rectangular` بترجع 1، يعني مفيش window خالص: signal بتتقص فجأة، وده سبب إن attenuation بتاعتها 21 dB بس.',
                'مثال عند `n = 1` و `N = 53`: `w = 0.54 + 0.46·cos(2π/53) = 0.9968`، يعني قريبة من الواحد عند النص.',
            ],
        },
                { k: 'stage', t: 'ideal_value و apply_fir — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'القانون: `hd(n)` للـ filters المثالية.',
                },
                {
                    k: 'p',
                    t: 'عند `n = 0` القيمة حدية (`2f` للـ low pass)، ولـ `n ≠ 0` القانون `2f·sin(n·w)/(n·w)` بحيث `w = 2πf`.',
                },
                {
                    k: 'p',
                    t: 'والدالة بتستخدم نفس `part(f)` في الأربع أنواع بدل ما تكرر المعادلة أربع مرات.',
                },
                {
                    k: 'p',
                    t: 'السلايد: نفس الفكرة في سلايد 6، بس `firwin` بتحسب `hd(n)·w(n)` في سطر واحد.',
                },
                {
                    k: 'p',
                    t: 'و`apply_fir` هي `lfilter` في نفس السلايد.',
                },
                {
                    k: 'code',
                    t: 'def part(f):\n    w = 2 * math.pi * f\n    return 2 * f * math.sin(n * w) / (n * w)\n\nLP: part(f1)          HP: -part(f1)\nBP: part(f2) - part(f1)\nBS: part(f1) - part(f2)\n\napply_fir: convolve_signals(sig, h)',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `part(f)` جوّه الدالة هي التبسيط نفسه، ومفيش أبسط منها من غير ما القانون يتكتب أربع مرات.',
                        'و`apply_fir` نفسها سطر واحد، أبسط شكل ليها هو `np.convolve`',
                        'اللي بيتخسر لو استخدمت `np.convolve`: indices والفحص، والناتج يبقى أرقام مش `Signal`',
                        'س: ليه `n = 0` حالة خاصة؟',
                        'ج: لأن القانون فيه قسمة على `n`، وعند الصفر النهاية بتطلع `2f` ودي قيمة cutoff في impulse response المثالي.',
                        'س: ليه high pass ب signal السالب؟',
                        'ج: لأنه مكمّل low pass: `1 - H_lp`، ف `hd(n)` بتاعه سالب `hd(n)` بتاع low pass لـ `n ≠ 0`',
                        'س: ليه بنضرب في window بعد كده؟',
                        'ج: لأن `hd(n)` طوله لا نهائي، والقص المفاجئ بيعمل ripples، ف window بتلطّف القص.',
                    ],
                },
        { k: 'stage', t: 'بند iii · ideal_value — frequencies المطبَّعة' },
        {
            k: 'p',
            t: 'بتحسب `hd(n)` للـ filter المثالي عند رقم sample، والقانون حسب نوع filter.',
        },
        {
            k: 'code',
            t: 'def ideal_value(kind, n, f1, f2):\n    if n == 0:\n        if kind == "Low pass":\n            return 2 * f1\n        if kind == "High pass":\n            return 1 - 2 * f1\n        if kind == "Band pass":\n            return 2 * (f2 - f1)\n        return 1 - 2 * (f2 - f1)\n\n    def part(f):\n        w = 2 * math.pi * f\n        return 2 * f * math.sin(n * w) / (n * w)\n\n    if kind == "Low pass":\n        return part(f1)\n    if kind == "High pass":\n        return -part(f1)\n    if kind == "Band pass":\n        return part(f2) - part(f1)\n    return part(f1) - part(f2)',
        },
        {
            k: 'ul',
            items: [
                '`n == 0` ليها فرع لوحده لأن قانون `part` فيه قسمة على `n`، وعند الصفر بتبقى قسمة على صفر.',
                'القيمة عندها هي النهاية، وهي مكتوبة في الجدول: `2f` للـ low pass و `1 - 2f` للـ high pass.',
                '`part(f) = 2f·sin(nω)/(nω)` و `ω = 2πf`.',
                'الدالة الداخلية دي مكتوبة مرة واحدة وبتتستخدم في الأربع أنواع، بدل ما القانون يتكرر أربع مرات.',
                'high pass هو سالب low pass (`-part(f1)`)، لأن اللي بيعدّي في low بيمنع في high.',
                'band pass هو فرق فلترين: `part(f2) - part(f1)`، وده منطقي لأن الباند بين ترددين هو اللي بيعدّي بينهم.',
                'مثال low pass عند `n = 1` و `f1 = 0.21875`: `part = 2(0.21875)·sin(2π·0.21875)/(2π·0.21875) = sin(2π·0.21875)/π = 0.31219`',
            ],
        },
        { k: 'stage', t: 'بند ii و iv · design_fir' },
        {
            k: 'p',
            t: 'بتحوّل specifications لcoefficients filter جاهز، بالخطوات الأربعة بالترتيب.',
        },
        {
            k: 'code',
            t: 'def design_fir(spec):\n    fs = spec["fs"]\n    if fs <= 0 or spec["transition"] <= 0:\n        raise ValueError(\n            "Sampling frequency and"\n            " transition band must be"\n            " positive")\n    kind = spec["type"]\n    window, width = choose_window(\n        spec["attenuation"])\n\n    delta = spec["transition"] / fs\n    size = int(math.ceil(width / delta - 1e-9))\n    if size % 2 == 0:\n        size += 1\n\n    half = spec["transition"] / 2\n    if kind == "Low pass":\n        f1, f2 = (spec["fc"] + half) / fs, 0\n    elif kind == "High pass":\n        f1, f2 = (spec["fc"] - half) / fs, 0\n    elif kind == "Band pass":\n        f1 = (spec["f1"] - half) / fs\n        f2 = (spec["f2"] + half) / fs\n    else:\n        f1 = (spec["f1"] + half) / fs\n        f2 = (spec["f2"] - half) / fs\n    if kind in ("Band pass", "Band stop") \\\n            and f1 >= f2:\n        raise ValueError(\n            "F1 must be smaller than F2"\n            " (after adjusting with the"\n            " transition band)")\n    if f1 <= 0 or max(f1, f2) >= 0.5:\n        raise ValueError(\n            "The cut off frequencies must"\n            " stay between 0 and FS/2")\n\n    last = (size - 1) // 2\n    indices = []\n    samples = []\n    for n in range(-last, last + 1):\n        indices.append(n)\n        samples.append(\n            ideal_value(kind, n, f1, f2)\n            * window_value(window, n, size))\n\n    sig = Signal(kind + " FIR (" + window\n                 + ", N=" + str(size) + ")",\n                 indices, samples, 0, 0)\n    sig.window = window\n    sig.size = size\n    return sig',
        },
        {
            k: 'ul',
            items: [
                '`delta = transition / fs` هي عرض transition normalized على `fs`.',
                'كل frequencies في التصميم لازم تبقى normalized، ولو دخلت 500 على طول بدل 0.0625، `N` هتطلع رقم صغير جدًا و filter مش هيشتغل.',
                '`- 1e-9` جوه `ceil` بتمنع غلطة الفلوت: `5.5 / 0.0625` ممكن تطلع `88.00000000000001`، و`ceil` بتاعت الرقم ده تبقى 89 بدل 88.',
                'subtraction الصغير ده بيرجّعها 88 ويخلي الزيادة للفردي هي اللي تحصل.',
                '`if size % 2 == 0: size += 1` لأن symmetry حول نقطة واحدة محتاج `N` فردية (type 1).',
                'لو `N` زوجية، مركز filter يبقى بين عينتين و linear phase يتغير.',
                '`half = transition / 2` وبعدها `fc + half` للـ low pass و `fc - half` للـ high pass: window بتلوي الحافة وتوسّع الانتقال من الجهتين، فبنحط cutoff في نص transition.',
                'القسمة على `fs` بعد التعديل بتحوّل frequencies لوحدات normalized، وده اللي `ideal_value` بتتوقعه.',
                'الفحص `f1 >= f2` في band pass و band stop بيمسك حالة إن التعديل بنص transition folding ترتيب الترددين، والفحص `max(f1, f2) >= 0.5` بيمسك frequency طلع فوق `fs/2`',
                'اللوب من `-last` لـ `last` هو اللي بيدي indices سالبة وموجبة حوالين الصفر، وده اللي بيخلي coefficients متماثلة (`h(-n) = h(n)`) و`apply_fir` تطلع أول index سالب.',
                '`kind = spec["type"]` هي اللي بتحدد الفرع، و`fs` بيتقرا من spec نفسه، فالدالة مش بتاخد أي رقم من بره: كل اللي محتاجاه موجود في الملف اللي المستخدم كتبه.',
                '`if kind in ("Band pass", "Band stop") and f1 >= f2: raise` بتمسك الحالة اللي transition band folding فيها الترتيب: لو `f1 + TB/2` بقى أكبر من `f2 - TB/2` في band stop، مفيش نطاق توقف أصلاً، وبدل ما filter يطلع غلط في صمت البرنامج بيقول السبب.',
                '`if f1 <= 0 or max(f1, f2) >= 0.5: raise` بتمنع frequencies بره المدى المسموح: 0.5 هي `fs/2` بعد normalization، وأي حاجة فوقها اسمها aliasing مش filter.',
                '`Signal(kind + " FIR (" + window + ", N=" + str(size) + ")", indices, samples, 0, 0)` بترجّع `h(n)` كsignal فيها indices و samples، ف filter بيتحفظ ويتعرض ويتحسب بيه بنفس أدوات signals، واسمه بيقول نوعه وويندو وطوله.',
                '`sig.window` و`sig.size` بيتخزنوا على signal نفسها عشان التقرير والرسم يقدروا يكتبوا `N` و window من غير ما يعيدوا الحساب.',
            ],
        },
        {
            k: 'note',
            title: 'الأرقام الأربعة اللي في المشروع',
            t: 'LPF: Hamming و `N = 53`، و `h(0) = 0.4375`.',
            tone: 'note',
        },
        {
            k: 'p',
            t: 'HPF: Blackman و `N = 89` (لأن `5.5/0.0625 = 88` زوجية).',
        },
        {
            k: 'p',
            t: 'BPF: Blackman و `N = 111`، و `h(0) = 0.3`.',
        },
        {
            k: 'p',
            t: 'BSF: Blackman و `N = 111`، و `h(0) = 0.9`.',
        },
        {
            k: 'p',
            t: 'والأربعة لازم يطلعوا كده، مع symmetry coefficients ومجموع قريب من 1.',
        },
                { k: 'stage', t: 'design_fir — القانون، والأبسط، والأسئلة' },
                {
                    k: 'p',
                    t: 'القانون: `h(n) = hd(n) · w(n)`، و`N` بيتحسب من عرض window مقسوم على عرض الانتقال المطبَّع `delta = transition / fs`.',
                },
                {
                    k: 'p',
                    t: 'السطر `size = int(math.ceil(width / delta - 1e-9))` هو القانون ده، و`- 1e-9` بيمنع خطأ التقريب العائم إنه يزوّد `N` واحد.',
                },
                {
                    k: 'p',
                    t: 'السلايد: الفلترة في سلايدات 6 و 7 من ديك العملي، وفيها `firwin` و`lfilter` على مثال 10 هرتز + 120 هرتز.',
                },
                {
                    k: 'p',
                    t: '`firwin` بتعمل نفس اللي `design_fir` بتعمله، بس بتاخد `N` جاهز بدل ما تحسبه.',
                },
                {
                    k: 'code',
                    t: 'window, width = choose_window(spec["attenuation"])\ndelta = spec["transition"] / spec["fs"]\nsize = int(math.ceil(width / delta - 1e-9))\nsize += size % 2 == 0        # N must be odd\nhalf = spec["transition"] / 2\nf1, f2 = cut_offs(spec, half)  # one dict, four cases',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `size += size % 2 == 0` بدل `if size % 2 == 0: size += 1`، وجدول واحد للفروع الأربعة بدل `if/elif` متسلسل.',
                        'اللي بيتخسر: `size += size % 2 == 0` بيعتمد على إن `True` بتساوي 1، وده أذكى من إنه أوضح.',
                        'والفحوص اللي في نسختك (`fs <= 0`، `f1 >= f2`، `f1 <= 0`، `max(f1, f2) >= 0.5`) هي اللي بتمنع filter غلط في صمت، ومينفعش تتشال لمجرد تقصير الدالة.',
                        'س: ليه `N` لازم فردية؟',
                        'ج: عشان coefficients تبقى متماثلة حول نقطة واحدة، وده اللي بيدي linear phase وطول فردي من النوع الأول.',
                        'س: ليه بنزحزح cutoff بنص transition؟',
                        'ج: لأن window بتلوي الحافة وتوسّع الانتقال من الجهتين، فنحط القطع في النص.',
                        'س: لو خليت `N` زوجية؟',
                        'ج: مفيش معامل في المركز، ف symmetry حول `(N-1)/2` بيبقى بين عينتين، و filter بيخرج عن النوع الأول.',
                    ],
                },
                { k: 'stage', t: 'quantize_signal — الأبسط والسلايد' },
                {
                    k: 'p',
                    t: 'السلايد: quantization مش في ديك العملي (اللي فيه FFT والفلترة)، فمصدره شيتات Task 1 و 2.',
                },
                {
                    k: 'p',
                    t: 'اللي في المحاضرة النظرية هو إن quantization بيحوّل قيمة متصلة لمستوى من عدد محدود، والخطأ هو الفرق.',
                },
                {
                    k: 'code',
                    t: 'delta = (mx - mn) / levels\nk = [min(int((x - mn) / delta), levels - 1)\n     for x in sig.samples]\nmid = [mn + (j + 0.5) * delta for j in k]',
                },
                {
                    k: 'ul',
                    items: [
                        'أبسط: `min(..., levels - 1)` بدل `if k > levels - 1`، و list comprehension بدل الحلقة.',
                        'اللي بيتخسر: `if delta == 0: k = 0` مش موجودة في الشكل المختصر، ولازم تفضل، وإلا signal الثابت بتقسم على صفر.',
                        'كمان comprehension بتخفي إن الترقيم للعرض بيبدأ من 1.',
                        'س: لو استخدمت `round` بدل `int`؟',
                        'ج: `int` بياخد الفترة اللي sample جواها، و`round` بيقرّب لأقرب عدد صحيح وده بيغيّر حدود الفترات.',
                    ],
                },
        { k: 'stage', t: 'بند 1 · apply_fir' },
        {
            k: 'p',
            t: 'بتطبّق filter على signal، وده convolution بين signal و coefficients.',
        },
        {
            k: 'code',
            t: 'def apply_fir(sig, coefficients):\n    result = convolve_signals(sig,\n                             coefficients)\n    result.name = sig.name + " filtered"\n    return result',
        },
        {
            k: 'ul',
            items: [
                'بتستخدم `convolve_signals` بتاعة Task 4 نفسها بدل ما تكتب convolution تاني، فالقانون موجود في مكان واحد.',
                'النتيجة طولها `400 + N - 1`: للـ LPF `400 + 53 - 1 = 452` sample، وأول index فيها `0 + (-26) = -26`، وده مطابق لملف `ecg_low_pass_filtered.txt`',
                'الاسم بيتغير لـ `filtered` بعد النداء، لأن `convolve_signals` بتسمي الناتج `X conv h`',
                'مفيش أي معالجة زيادة بعد convolution: filter هو coefficients، والتطبيق هو convolution، وأي حاجة تانية (رسم أو حفظ) بتتعمل في الواجهة.',
            ],
        },
                { k: 'stage', t: 'خصائص مهمة (ممكن المعيد يسألك عليها)' },
                {
                    k: 'ul',
                    items: [
                        '`N` لازم فردية (type 1) عشان coefficients تبقى متماثلة حول `(N-1)/2`، وده اللي بيدي linear phase: كل frequencies بتتأخر بنفس المقدار.',
                        'window بتتاختار ب attenuation، و`N` بيتحسب من عرض transition، والاتنين مستقلين: لو عايز transition أضيق، `N` بتكبر.',
                        'تعديل cutoff بنص transition مش اختياري: window بتلوي الحافة وتوسّع الانتقال من الجهتين.',
                        '`hd(n)` المثالي طوله لا نهائي، و `N` بتاعة filter محدود، فالقص بيعمل ripples و window هي اللي بتقللها.',
                        'FIR مستقر دايمًا لأن مفيش feedback، والتمن إنه محتاج `N` أكبر من IIR لنفس المواصفات.',
                        'تطبيق filter هو نفسه convolution بتاع Task 4، فطول الخرج `400 + N − 1` وأول index `−(N−1)/2`',
                    ],
                },
            ],
            fix: 'filter بيتبني بأربع خطوات: window من attenuation، N من transition، cutoff مزحزح بنص transition، وضرب في window. والتطبيق convolution.',
        },
    ],
    gotchas: [
        'No module named matplotlib ← ناقص باكيج: pip install matplotlib numpy.',
        'No module named tkinter ← على لينكس: sudo apt install python3-tk.',
        'NameError ← غالبًا نسيت تضيف اسم الدالة في import.',
        'رسالة "Select exactly one signal" ← signal مش مختارة، لازم تبقى ملوّنة في القايمة.',
        'IndentationError ← المسافات: كل سطر جوه الدالة مزاح بنفس القدر.',
        'Test case failed, different length ← الطول غلط: المتوسط N - w + 1، و convolution N1 + N2 - 1، و signal المفلتر 400 + N - 1.',
        'Test case failed, different indices ← الأرقام صح و indices غلط: خد indices من الدالة نفسها ومتصلّحهاش بإيدك.',
        'Test case failed, different values ← فرق أكبر من 0.01، أو تعديل على component من غير مرايته N - k.',
        'ValueError: Indices of ... must increase by 1 ← signal الداخل للـ convolution فيها فجوة في indices.',
        'ValueError: This looks like a Word file ← الملف مش txt، انسخ المحتوى في ملف نصي جديد.',
        'ValueError: Stop band attenuation is too high (maximum is 74 dB) ← المطلوب أكبر من Blackman، فمفيش window تكفي.',
        'ValueError: F1 must be smaller than F2 ← بعد تعديل band pass بنص transition الترتيب اتقلب.',
        'ValueError: The cut off frequencies must stay between 0 and FS/2 ← التعديل طلّع frequency برا المدى، راجع FS و transition.',
    ],
};
