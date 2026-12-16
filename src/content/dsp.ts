import type { Lab } from './types';
import type { LBlock } from './lesson-types';

/**
 * DSP practical, tasks 3 to 7, built to the shape of Zeyad's reference document
 * (Explanation_Task7.pdf / Explanation.md) from Task7_Final.zip, which is the source of
 * truth for every line, number and test line on this page.
 */
export const dspLab: Lab = {
    slug: 'dsp-practical',
    num: '3-7',
    titleAr: 'العملي: التاسكات من 3 لـ 7 على الـ framework',
    titleEn: 'DSP Practical · Tasks 3 to 7',
    source:
        'المشروع النهائي Task7_Final.zip (signal_framework: app.py و operations.py و frequency_domain.py و quantization.py و fir_filter.py وملفات الاختبار و input/ و output/) وملف الشرح Explanation.md اللي جوه نفس الأرشيف',
    goal: 'لكل تاسك: الفكرة، والقانون، ومثال بالإيد بالحساب، والكود، وخصائص ممكن المعيد يسألك عليها، وخطوات التشغيل من البرنامج، واللي اتعدل في المشروع',
    language: 'Python',
    introBlocks: [
        {
            k: 'p',
            t: 'الصفحة دي شرح للمشروع كله، مش ملخص لتاسك. فيها التشغيل، وملفات المشروع، وجدول واحد بكل الاختبارات، وبعدهم كل تاسك بالشكل اللي بيمشي في مرجعك: الفكرة، القانون، مثال بالإيد، الكود، خصائص مهمة، إزاي تستخدمها من البرنامج، واللي اتعدل في المشروع.',
        },
        {
            k: 'note',
            title: 'مصدر كل حاجة على الصفحة',
            t: 'كل سطر كود هنا مقتبس من ملفات `Task7_Final.zip` اللي عندك، وكل رقم مخرج من تشغيلها، وكل سطر اختبار مكتوب هو اللي بيتطبع فعلًا لما تشغّل `run_tests.py`. الملف ده هو اللي بيتصحح، فأي حاجة على الصفحة ترجع له لو حصل خلاف.',
        },
        { k: 'stage', t: 'التشغيل' },
        {
            k: 'code',
            t: 'pip install matplotlib numpy\npython app.py        # opens the program\npython run_tests.py  # runs the tests',
        },
        {
            k: 'p',
            t: 'الأوامر دي وانت جوه فولدر `signal_framework`. ولو `python` مش شغال، جرّب `python3` أو `py`.',
        },
        { k: 'stage', t: 'ملفات المشروع' },
        {
            k: 'ul',
            items: [
            'Addition · Signal1 + Signal2 ← `Signal1+signal2.txt`',
            'Addition · Signal1 + signal3 ← `signal1+signal3.txt`',
            'Multiply · Signal1 × 5 ← `MultiplySignalByConstant-Signal1 - by 5.txt`',
            'Multiply · Signal2 × 10 ← `MultiplySignalByConstant-signal2 - by 10.txt`',
            'Subtraction · Signal2 − Signal1 ← `signal1-signal2.txt`',
            'Subtraction · signal3 − Signal1 ← `signal1-signal3.txt`',
            'Squaring · Signal1 ← `Output squaring signal 1.txt`',
            'Accumulation · Signal1 ← `output accumulation for signal1.txt`',
            'Normalization · Signal1 من -1 لـ 1 ← `normalize of signal 1 (from -1 to 1)-- output.txt`',
            'Normalization · Signal2 من 0 لـ 1 ← `normlize signal 2 (from 0 to 1 )-- output.txt`',
            'Quantization 1 · Quan1_input.txt بـ 3 bits ← `Quan1_Out.txt (encoded + quantized)`',
            'Quantization 2 · Quan2_input.txt بـ 4 levels ← `Quan2_Out.txt (interval + encoded + quantized + error)`',
            'Moving average · Signal1 بنافذة 3 ← `OutMovAvgTest1.txt`',
            'Moving average · Signal2 بنافذة 5 ← `OutMovAvgTest2.txt`',
            'Derivative · إشارة 1 .. 100 ← `القيم مكتوبة في DerivativeSignal.py`',
            'Fold · input_fold.txt ← `Output_fold.txt`',
            'Fold + Delay 500 · input_fold.txt ← `Output_ShifFoldedby500.txt`',
            'Fold + Advance 500 · input_fold.txt ← `Output_ShiftFoldedby-500.txt`',
            'Convolution · Input_conv_Sig1.txt * Input_conv_Sig2.txt ← `القيم في ConvTest.py`',
            'Correlation 1 · Corr_Test1_input_signal1/2.txt ← `Corr_Test1_Output.txt`',
            'Correlation 2 · Corr_Test2_input_signal1/2.txt (4 و 3) ← `Corr_Test2_Output.txt (6 عينات)`',
            'FIR Low pass · LPF_Filter_Specifications.txt ← `LPFCoefficients.txt (53 معامل)`',
            'FIR Low pass على ECG · ecg400.txt ← `ecg_low_pass_filtered.txt (452 عينة)`',
            'FIR High pass · HPF_Filter_Specifications.txt ← `HPFCoefficients.txt (89 معامل)`',
            'FIR High pass على ECG · ecg400.txt ← `ecg_high_pass_filtered.txt (488 عينة)`',
            'FIR Band pass · BPF_Filter_Specifications.txt ← `BPFCoefficients.txt (111 معامل)`',
            'FIR Band pass على ECG · ecg400.txt ← `ecg_band_pass_filtered.txt (510 عينة)`',
            'FIR Band stop · BSF_Filter_Specifications.txt ← `BSFCoefficients.txt (111 معامل)`',
            'FIR Band stop على ECG · ecg400.txt ← `ecg_band_stop_filtered.txt (510 عينة)`',
            'DFT / IDFT / Dominant / Modify / Remove DC · إشارة [1, 2, 3, 4] ← `قيم محسوبة بالإيد في run_tests.py`',
            'Cross-correlation · [2,1,0,0,3] و [3,2,1,1,5] ← `قيم محسوبة بالإيد: 0.9719 و 0.5916 و 0.3803 و 0.4226 و 0.6761`',
            'Auto-correlation · [2,1,0,0,3] ← `أول قيمة 1 وهي الأكبر`',
            'Different lengths · إشارة 3 عينات وإشارة 5 عينات ← `طول الناتج 7 = 3 + 5 − 1`',
            'Time delay · إشارة ومتأخرة 3 عينات، Ts = 0.1 ← `lag = 3 و 0.3 ثانية، والعكس -3 و -0.3`',
            ],
        },
        {
            k: 'note',
            title: 'فخ الطرح: الملف اسمه signal1-signal2 والقيمة +1000',
            t: 'Signal1 قيمها 0 و 1 و 2 و 3، و Signal2 قيمها 1000 و 1001 و 1002. فملف `signal1-signal2.txt` قيمته +1000، يعني هو `Signal2 − Signal1` مش `Signal1 − Signal2` (اللي هيدي -1000). جرّبتها بالكود: `subtract_signals(Signal2, Signal1)` بيطلع 1000 و 1000 و 1000 مطابق للملف، والعكس بيطلع -1000. فلما تعمل الطرح في البرنامج اختار `A = Signal2` و `B = Signal1`. ولو سألك المعيد، قوله إن الملف المتوقع بيطلع بالترتيب ده.',
            tone: 'warning',
        },
        {
            k: 'note',
            title: 'ملفات المعيد اتصلحت، ومنطق المقارنة زي ما هو',
            t: 'Task1Test.py الأصلي كان فيه أخطاء (`else if` و `User_Const.str` ومسارات فاضية) فاتصلّح، ومنطق المقارنة زي ما هو. QuanTest1.py و QuanTest2.py و ConvTest.py مستخدمين زي ما هم من غير تعديل، و CompareSignal.py آخر نسخة من المعيد.',
        },
        { k: 'stage', t: 'output و results' },
        {
            k: 'p',
            t: '`output/` دي النتايج الصح اللي المعيد حاططها. وظيفتها إنك تقارن بيها نتيجتك، ومتحطهاش كمدخلات في البرنامج ومتعدلش فيها. و`results/` دي بتاعتك: البرنامج بيحفظ فيها الإشارات اللي بتحفظها بـ `File > Save Selected Signal`، فتقدر تفتحها وتقارنها باللي في `output/` بإيدك.',
        },
        {
            k: 'p',
            t: 'اللي المفروض تعمله قدام المعيد: شغّل `run_tests.py` واتأكد إن كله `passed`، بعدين نفّذ العملية من الواجهة وورّيه النتيجة، بعدين حمّل `Quan1_input.txt` واعمل Quantize بـ 3 bits وقارن الجدول بـ `Quan1_Out.txt`، ونفس الحاجة بـ `Quan2_input.txt` و 4 levels مع `Quan2_Out.txt`.',
        },
        { k: 'stage', t: 'إزاي تضيف Feature جديدة' },
        {
            k: 'p',
            t: 'أي عملية جديدة بتتضاف في تلات ملفات وبترتيب ثابت. المثال هنا عملية Absolute، وهي نفس الطريقة اللي اتعملت بيها كل عمليات المشروع.',
        },
        {
            k: 'code',
            t: 'def absolute_signal(sig):\n    samples = [abs(x) for x in sig.samples]\n    return Signal(sig.name + " abs",\n                  list(sig.indices), samples,\n                  sig.signal_type,\n                  sig.is_periodic)',
        },
        {
            k: 'ol',
            items: [
                'في `operations.py`: الدالة الجديدة في الآخر، وترجّع `Signal` جديد بالـ indices والـ samples.',
                'في `app.py`: ضيف `absolute_signal` جوه `from operations import (...)`، وبعدها `arith_menu.add_command(label="Absolute", command=self.on_absolute)` في `create_menu`، وضيف `("Absolute", self.on_absolute)` في قايمة `buttons`، وبعدها دالة `on_absolute` جنب باقي الـ `on_...`.',
                'في `run_tests.py`: ضيف الاسم في الـ import، وفي قايمة الاختبارات ضيف `("Absolute", absolute_signal(x).samples == [1, 0.5, 2, 3])`.',
                'لو العملية محتاجة رقم من المستخدم استخدم `simpledialog.askfloat` زي `on_multiply`، ولو فيها اختيارات استخدم `ask_choice` زي `on_normalize`، ولو محتاجة نافذة نتيجة اعمل كلاس زي `QuantWindow`.',
            ],
        },
        {
            k: 'note',
            title: 'الترقيم: 3 و 4 و 5 و 6 و 7',
            t: 'الترقيم هنا زي الشيتات: Task 3 الفريكونسي، Task 4 الزمن، Task 5 الـ convolution، Task 6 الـ correlation، Task 7 الفلاتر. تستات `run_tests.py` بتجمع الفريكونسي والزمن مع بعض تحت رقم 3، فلو الترقيم في التست مطلوب بالحرف، ده الفرق الوحيد.',
                tone: 'warning',
        },
{ k: 'stage', t: 'شرح الكود — signal_file.py' },
        {
            k: 'p',
            t: 'الملف ده هو تعريف الإشارة نفسها، وكل باقي المشروع بيتبني عليه. أربع حاجات بس، وكل واحدة ليها سبب في شكلها.',
        },
        { k: 'stage', t: 'class Signal' },
        {
            k: 'p',
            t: 'الكلاس ده هو الإشارة: الاسم، وأرقام العينات، والقيم، ونوعها.',
        },
        {
            k: 'code',
            t: 'class Signal:\n    def __init__(self, name, indices, samples,\n                 signal_type=0,\n                 is_periodic=0):\n        self.name = name\n        self.indices = indices\n        self.samples = samples\n        self.signal_type = signal_type\n        self.is_periodic = is_periodic\n\n    def length(self):\n        return len(self.samples)',
        },
        {
            k: 'ul',
            items: [
                '`indices` و `samples` قايمتين منفصلتين مش قايمة أزواج، لأن كل عملية رياضية بتشتغل على القيم لوحدها والـ indices بتتحرك لوحدها. لو كانوا أزواج، كل عملية كانت هتفكهم وترجع تجمعهم.',
                '`signal_type` بيبدأ بـ 0 (زمن) وبيبقى 1 في ملفات التردد، و`read_freq_file` بتستخدمه كفحص إن الملف اللي بتقراه فعلاً ملف ترددات.',
                '`is_periodic` بيتنقل من الإشارة الأصلية للناتج في كل الدوال، لأنه خاصية للإشارة نفسها مش للعملية.',
                '`length()` بترجع طول `samples` مش `indices`، والاتنين دايمًا نفس الطول في المشروع، فأي دالة بتقص القيم لازم تقص الأرقام معاها.',
            ],
        },
        {
            k: 'note',
            title: 'لو نسيت تقص الاتنين مع بعض',
            t: 'أي دالة بترجع `Signal` بـ `samples` أقصر من `indices` هتفشل في `write_signal_file` وفي الرسم، لأن الكود بيلف على `range(sig.length())` وبيسأل عن `sig.indices[i]`. عشان كده كل دالة بتقص، بتقص القيم والأرقام في نفس الوقت.',
            tone: 'warning',
        },
        { k: 'stage', t: 'read_signal_file و read_text_lines' },
        {
            k: 'p',
            t: 'بتقرا ملف نصي شكله: تلات سطور هيدر، وبعدهم سطر لكل عينة فيه الرقم والقيمة.',
        },
        {
            k: 'code',
            t: 'def read_signal_file(path):\n    data = read_text_lines(path)\n    signal_type = int(data[0])\n    is_periodic = int(data[1])\n    count = int(data[2])\n\n    for line in data[3:3 + count]:\n        parts = line.split()\n        indices.append(int(float(parts[0])))\n        samples.append(float(parts[1]))\n\n    if len(samples) != count:\n        raise ValueError(\n            "Number of rows does not match"\n            " the header")\n\n    name = path.replace("\\\\", "/")\n    name = name.split("/")[-1].replace(".txt", "")\n    return Signal(name, indices, samples,\n                  signal_type, is_periodic)',
        },
        {
            k: 'ul',
            items: [
                '`read_text_lines` بتشيل السطور الفاضية قبل العد، لأن ملفات المعيد فيها سطر فاضي في الآخر، ولو اتحسب كانت `count` هتختلف عن عدد السطور الحقيقي.',
                '`int(float(parts[0]))` بتحوّل `"0.0"` لـ 0، لأن بعض الملفات بتكتب الـ index عشري، و`int("0.0")` بترمي خطأ.',
                'الفحص `len(samples) != count` مش زيادة: لو الملف مقطوع، الرسالة بتقول لك إن الهيدر مش مطابق بدل ما تكمل بإشارة ناقصة وتفشل في التست بعدين.',
                'اسم الإشارة بيتاخد من اسم الملف بعد ما يشيل المسار و`.txt`، فالإشارة اللي جاية من `Signal1.txt` اسمها `Signal1`، وده اللي بيظهر في القايمة.',
                '`read_text_lines` بترفض ملفات Word برسالة واضحة (`PK` في أول بايت، أو فشل في فك الترميز)، لأن الملفات دي هي أشهر سبب لخطأ قراءة في المشروع.',
            ],
        },
        { k: 'stage', t: 'write_signal_file و fmt' },
        {
            k: 'p',
            t: 'بتكتب الإشارة بنفس الشكل اللي بتتقرا بيه، فتقدر تفتح أي ملف كتبه البرنامج تاني.',
        },
        {
            k: 'code',
            t: 'def write_signal_file(sig, path):\n    f.write(str(sig.signal_type) + "\\n")\n    f.write(str(sig.is_periodic) + "\\n")\n    f.write(str(sig.length()) + "\\n")\n    for i in range(sig.length()):\n        f.write(fmt(sig.indices[i]) + " "\n                + fmt(sig.samples[i]) + "\\n")',
        },
        {
            k: 'ul',
            items: [
                '`fmt` بتكتب `5.0` كـ `5`، وده اللي بيخلي الملفات اللي البرنامج بيكتبها شكلها زي ملفات المعيد بالظبط، ومقارنة الملفات بالإيد تبقى ممكنة.',
                '`round(x, 10)` بتشيل زغللة الفلوت زي `0.30000000000000004`، لأن الكتابة بـ 17 رقم بتخلي الملف مختلف عن ملف المعيد حتى لو القيمة صح.',
                'الكتابة بتبدأ بـ `signal_type` و `is_periodic` و `length` بنفس ترتيب القراءة، ولو الترتيب اتغير الملف مش هيتقرا.',
            ],
        },
        { k: 'stage', t: 'شرح الكود — operations.py: العمليات الأساسية' },
        { k: 'stage', t: 'add_signals' },
        {
            k: 'p',
            t: 'بتجمع أي عدد من الإشارات في إشارة واحدة، ولو إشارتين منهم عندهم نفس رقم العينة بتجمع قيمتهم.',
        },
        {
            k: 'code',
            t: 'def add_signals(signals):\n    if len(signals) < 2:\n        raise ValueError("Select at least two signals")\n\n    totals = {}\n    for sig in signals:\n        for i in range(sig.length()):\n            idx = sig.indices[i]\n            if idx in totals:\n                totals[idx] += sig.samples[i]\n            else:\n                totals[idx] = sig.samples[i]\n\n    indices = sorted(totals.keys())\n    samples = [totals[idx] for idx in indices]\n    name = "+".join([s.name for s in signals])\n    return Signal(name, indices, samples)',
        },
        {
            k: 'ul',
            items: [
                '`totals` قاموس مفتاحه رقم العينة، مش قايمة. السبب إن الإشارتين ممكن يبدأوا من أرقام مختلفة (وحتى سالبة)، فالجمع بالترتيب (`samples[i] + samples[i]`) كان هيجمع عينة عند 0 مع عينة عند 1000 ويطلع نتيجة ملهاش معنى.',
                '`sorted(totals.keys())` بعد الجمع، لأن القاموس مش بيحفظ الترتيب، والإشارة لازم تطلع مرتبة تصاعدي في أرقامها عشان التست والرسم.',
                'الناتج بيشيل الأرقام الحقيقية مش `0 .. N-1`، فأول عينة فيه بتبقى نفس أول رقم في المدخلات. ده اللي بيخلي `Signal1 + Signal2` يطابق ملف المعيد.',
                'الفحص `len(signals) < 2` بيمنع جمع إشارة واحدة مع نفسها بالغلط من غير ما تحس.',
                'الاسم بيتكتب بـ `+` بين الأسماء، وده سبب إن `subtract_signals` لازم تغيّره بعدها.',
            ],
        },
        {
            k: 'code',
            t: 'Signal1  (0,0) (1,1) (2,2)\nSignal2  (0,1000) (1,1001) (2,1002)\nadd -> (0,1000) (1,1002) (2,1004)',
        },
        { k: 'stage', t: 'multiply_signal و subtract_signals' },
        {
            k: 'p',
            t: 'الضرب في ثابت بيضرب كل عينة في رقم، والطرح هو جمع مع ضرب في -1.',
        },
        {
            k: 'code',
            t: 'def multiply_signal(sig, c):\n    samples = [x * c for x in sig.samples]\n    return Signal(sig.name + " x " + fmt(c),\n                  list(sig.indices), samples,\n                  sig.signal_type,\n                  sig.is_periodic)',
        },
        {
            k: 'ul',
            items: [
                '`list(sig.indices)` بتعمل نسخة، مش بتمرّر نفس القايمة. لو اتمررت نفسها، أي تعديل بعدين على إشارة كان هيعدّل التانية، لأن القوايم في بايثون بتتمرر بالمرجع.',
                '`signal_type` و `is_periodic` بيتنقلوا زي ما هم، لأن الضرب في ثابت مش بيغير نوع الإشارة ولا دوريتها.',
                '`subtract_signals` مش فيها طرح مكتوب من الأول: هي `add_signals([a, -1 * b])`. ده بيضمن إن الطرح بياخد نفس منطق الأرقام والترتيب بتاع الجمع.',
                '`result.name` بيتكتب تاني بعد الجمع، لأن `add_signals` كانت هتسميها `A + B x -1`، والاسم لازم يعبّر عن الطرح.',
            ],
        },
        {
            k: 'note',
            title: 'فخ الطرح في التست',
            t: '`subtract_signals(Signal2, Signal1)` هو اللي بيطابق ملف `signal1-signal2.txt` (قيمته +1000). لو عملتها بالعكس هتطلع -1000 والتست يفشل، والسبب إن اسم الملف مش بيقول الترتيب.',
            tone: 'warning',
        },
        { k: 'stage', t: 'square_signal و accumulate_signal' },
        {
            k: 'p',
            t: 'التربيع بيضرب كل عينة في نفسها، والـ accumulate بيجمع تراكمي: كل عينة بتبقى مجموع اللي قبلها معاها.',
        },
        {
            k: 'code',
            t: 'def square_signal(sig):\n    samples = [x * x for x in sig.samples]\n    return Signal(sig.name + "^2",\n                  list(sig.indices), samples,\n                  sig.signal_type,\n                  sig.is_periodic)',
        },
        {
            k: 'ul',
            items: [
                'التربيع `x * x` مش `x ** 2`، والفرق إن الاتنين بيدّوا نفس النتيجة للأرقام العادية، بس الأول أسرع ومش بيعمل مشاكل مع الأنواع.',
                '`total` متغير واحد برة اللوب وبيزيد جوّه: ده تعريف المجموع التراكمي، ولو كان اتحسب في لوب جديد كل مرة كان هيبقى `O(N²)`.',
                'الطول والأرقام مش بيتغيروا في الدالتين، فالـ indices بتتنقل زي ما هي.',
                '`[1, 2, 3, 4]` بتطلع `[1, 3, 6, 10]`، وده اللي التست بيقارنه بملف `output accumulation for signal1.txt`.',
            ],
        },
        { k: 'stage', t: 'normalize_signal' },
        {
            k: 'p',
            t: 'بتنقل الإشارة من مداها الحالي لمدى تحدده انت: من 0 لـ 1، أو من -1 لـ 1.',
        },
        {
            k: 'code',
            t: 'def normalize_signal(sig, low, high):\n    mn = min(sig.samples)\n    mx = max(sig.samples)\n    samples = []\n    for x in sig.samples:\n        if mx == mn:\n            samples.append(low)\n        else:\n            step = (x - mn) * (high - low)\n            samples.append(low + step / (mx - mn))\n    name = sig.name + " norm["\n    name += fmt(low) + "," + fmt(high) + "]"\n    return Signal(name, list(sig.indices), samples,\n                  sig.signal_type,\n                  sig.is_periodic)',
        },
        {
            k: 'ul',
            items: [
                'المعادلة دي بالظبط التحويل الخطي اللي بيبعت `mn` لـ `low` و `mx` لـ `high`: لو حطيت `x = mn` الطرف التاني بيبقى صفر فتبقى `low`، ولو حطيت `x = mx` الكسر بيبقى واحد فتبقى `high`.',
                'الفحص `mx == mn` مش شكليات: إشارة ثابتة (كل عيناتها نفس القيمة) بتخلي المقام صفر، والقسمة على صفر في بايثون بترمي `ZeroDivisionError`، فالفحص بيرجّع `low` لكل العينات بدل ما يقع.',
                '`(high - low) / (mx - mn)` هي نسبة التحجيم، و`(x - mn)` هي الإزاحة. الفصل بينهم هو اللي بيخلي نفس الدالة تنفع للمدى (0,1) و (-1,1) من غير كود تاني.',
                'الاسم بيشيل المدى (`norm[-1,1]`) عشان تعرف من القايمة أي نسخة معاك.',
            ],
        },
        {
            k: 'code',
            t: 'x = [2, 4, 6]   min 2, max 6\nnormalize to (0,1):   (2-2)*1/4 = 0\n                      (4-2)*1/4 = 0.5\n                      (6-2)*1/4 = 1',
        },
    ],
    tasks: [
{
            n: 3,
            title: 'Task 3 · Frequency Domain',
            blocks: [
                { k: 'stage', t: 'بنود شيت Task 3 — Frequency Domain' },
                {
                    k: 'note',
                    title: 'مصدر البنود',
                    t: 'البنود الخمسة دي منقولة زي ما هي من شيت التاسك، والكود اللي معمول لها كله في `Task7_Final`. الصفحة ماشية على البنود بنفس ترتيب الشيت، وكل بند تحته الدالة اللي بتنفذه والكود بتاعها.',
                    tone: 'note',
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
                        ['1', 'on_dft -> compute_dft -> dft, normalized_amps', 'app.py, frequency_domain.py'],
                        ['2', 'on_dominant -> dominant_frequencies', 'app.py, frequency_domain.py'],
                        ['3', 'on_modify -> modify_component', 'app.py, frequency_domain.py'],
                        ['4', 'on_remove_dc_freq -> remove_dc_freq', 'app.py, frequency_domain.py'],
                        ['5', 'on_idft -> reconstruct_signal -> idft', 'app.py, frequency_domain.py'],
                    ],
                    caption: 'كل بند وله زرار في قايمة Frequency Domain، والزرار بينده دالة واحدة. الطيف بيظهر في نافذة FreqWindow، والأمبليتيود بيتطبع بعد التطبيع بين 0 و 1.',
                },
                { k: 'stage', t: 'FFT مقابل DFT — شريحة المحاضرة' },
                {
                    k: 'p',
                    t: 'شريحة المحاضرة بتحط الـ DFT المكتوب بالإيد جنب `fft` الجاهزة، والأرقام اللي عليها: Implemented DFT حوالي 120 ms، و Implemented FFT حوالي 16 ms، و Numpy FFT حوالي 40 μs، و Scipy FFT حوالي 12 μs. الأرقام دي بتاعة جهاز الشريحة، والمهم فيها النسبة مش الرقم.',
                },
                {
                    k: 'p',
                    t: 'السبب في الفرق إن الـ DFT بياخد `N²` عملية: حلقتين متداخلتين، كل `k` بيمر على كل عينة. الـ FFT بيقسم الإشارة لنصين (زوجي وفردي) ويكرر، فالشغل بيبقى `N log₂ N`. عند `N = 3000` الفرق `9,000,000` مقابل `34,652`، يعني حوالي 260 مرة أقل.',
                },
                {
                    k: 'code',
                    t: 'N = 3000\nN^2      = 9,000,000\nN log2 N = 34,652\nratio    = 259.7',
                },
                {
                    k: 'note',
                    title: 'الـ fft الجاهزة للمقارنة بس',
                    t: 'قانون المشروع إن الـ DFT يتكتب بالإيد، فـ `dft` و`compute_dft` هما اللي بيتحققوا في التست. الـ `numpy.fft` و`scipy.fftpack` اللي على الشريحة بيحسبوا نفس التعريف، والفرق بينهم وبين `dft` سرعة مش نتيجة: على أول 64 عينة من إشارة 3000 عينة، الفرق بين `dft(x)` و`np.fft.fft(x)` هو `4.4e-15`، وده تقريب الآلة. لكن مينفعش تحط `fft` مكان `dft` في المشروع وتعتبر البند متحقق.',
                    tone: 'warning',
                },
                { k: 'stage', t: 'كود الشريحة — Amplitude (سلايد 3)' },
                {
                    k: 'code',
                    t: 'from numpy.fft import fft, ifft\nX = fft(x)\nN = len(X)          # 3000\nn = np.arange(N)\nT = N / sr\nfreq = n / T\nplt.subplot(121)\nplt.stem(freq, np.abs(X))\nplt.xlabel(\'Freq (Hz)\')\nplt.ylabel(\'FFT Amplitude\')\nplt.xlim(0, 10)\nplt.subplot(122)\nplt.plot(t, ifft(X))',
                },
                {
                    k: 'ul',
                    items: [
                        '`X = fft(x)` بترجع `N` عدد مركب، واحد لكل تردد. الطول `abs(X)` والزاوية `angle(X)`، وده بالظبط اللي `compute_dft` بتحسبه سطر بسطر.',
                        '`N = len(X)` طول التحويل، وعلى الشريحة `3000` عينة.',
                        '`n = np.arange(N)` أرقام المكوّنات `0 .. N-1`، ودي نفس `k` في القانون.',
                        '`T = N / sr` الطول الكلي للإشارة بالثواني، لأن `sr` عينات في الثانية.',
                        '`freq = n / T` بتحوّل رقم المكوّن لتردد بالهرتز، وهي نفس `k · fs / N` اللي في `compute_dft`: القسمة على `T` زي الضرب في `sr / N`.',
                        '`plt.stem(freq, np.abs(X))` بترسم خط لكل تردد وطوله هو الأمبليتيود، فالشكل اللي بيطلع هو الطيف. `plot` كانت هتوصل النقط ببعضها وتخلي الطيف يبان كأنه إشارة.',
                        '`plt.xlim(0, 10)` بتقص الرسم على أول 10 هرتز: الإشارة فيها 10 هرتز و120 هرتز، فالمهم في المقارنة الجزء الواطي.',
                        '`plt.plot(t, ifft(X))` بترجع الطيف للزمن تاني، ومكانها في السكشن التاني من الرسم.',
                    ],
                },
                {
                    k: 'note',
                    title: 'اللوحتين مش نفس الحاجة',
                    t: 'الرسم اللي على يمين السلايد محور السينات فيه `Time (s)` من 0 لـ 1، والمحور الصادي `Amplitude` من -4.5 لـ 4.5. يعني منحنى في الزمن، مش طيف أمبليتيود. فالسلايد بيحط طيف (stem) جنب إشارة زمنية، ومينفعش يتقرأ اليمين كأنه الأمبليتيود بتاع الطيف. الرسم الشمال هو الطيف، واليمين إشارة في الزمن.',
                    tone: 'warning',
                },
                { k: 'stage', t: 'كود الشريحة — Phase (سلايد 4)' },
                {
                    k: 'p',
                    t: 'سلايد 4 بيرسم الفايز بنفس الطريقة: تحويل، وبعدها `phase` من زاوية العدد المركب، وبعدها تحويل لدرجات في سطر اسمه `degree`، وبعدها `plt.stem(freq, phase)` مع تسميات المحاور. جزء كبير من كود السلايد مستخبي ورا الرسم، فالمكتوب هنا هو اللي ظاهر منه بس.',
                },
                {
                    k: 'ul',
                    items: [
                        '`np.angle(X)` هي نفس `math.atan2(imag, real)` اللي في `compute_dft`، فالزاوية هي الفايز اللي في `FreqData.phases`.',
                        'المحور الصادي في الرسم متدرج من -3 لـ 3، يعني القيم معروضة بالراديان. فالسطر اللي بيحوّل للدرجات موجود في الكود، بس الرسم اللي على الشريحة بالقيم اللي قبل التحويل.',
                    ],
                },
                { k: 'stage', t: 'Frequency Domain — الفكرة' },
                {
                    k: 'p',
                    t: 'في الزمن عندك قيمة عند كل لحظة. الـ DFT بيعمل العكس: بيقولك كل تردد موجود في الإشارة بمقدار قد إيه وبأي زاوية. الرقم اللي بيطلع لكل `k` عدد مركب، وطوله هو الأمبليتيود وزاويته هي الفايز.',
                },
                {
                    k: 'code',
                    t: 'X(k) = sum x(n) (cos(2πkn/N) - j sin(2πkn/N))\n     n = 0 .. N-1,  k = 0 .. N-1\n\nf_k   = k * fs / N\nΔf    = fs / N        # resolution\nf_max = fs / 2        # at k = N/2',
                },
                {
                    k: 'p',
                    t: 'الـ DFT في المشروع مكتوب بالقانون بحلقتين متداخلتين، من غير أي دالة FFT جاهزة، لأن الدكتور مشدد على كده. التمن إن الحساب `N × N` عملية، فالإشارة الطويلة بتاخد كام ثانية.',
                },
                { k: 'stage', t: 'شرح الكود — frequency_domain.py' },
                { k: 'stage', t: 'بند 1 · الحوار اللي بيسأل عن fs' },
                {
                    k: 'p',
                    t: 'الشيت بيقول "after asking the user for the sampling frequency in Hz"، والحوار ده جوه `on_dft` في `app.py`. من غير `fs` مفيش طريقة تحوّل رقم `k` لتردد بالهرتز، فالسؤال بييجي قبل أي حساب.',
                },
                {
                    k: 'code',
                    t: 'sig = self.get_one("Fourier Transform")\nif sig is None:\n    return\nfs = simpledialog.askfloat(\n    "Fourier Transform",\n    "Sampling frequency in Hz:",\n    minvalue=0.001)\nif fs is None:\n    return\nself.freq = compute_dft(sig, fs)\nself.show_freq()',
                },
                {
                    k: 'ul',
                    items: [
                        '`get_one` بترجّع الإشارة المختارة، ولو مفيش ولا واحدة مختارة بترجّع `None` فالدالة بتخرج. نفس الحكاية مع `fs`: لو المستخدم قفل الحوار بيرجع `None`، و`if fs is None: return` بيمنع `compute_dft` إنها تشتغل على `None`.',
                        '`minvalue=0.001` بيمنع صفر أو رقم سالب، لأن `fs` بيقسم عليه في `read_freq_file` وفي `time_delay`، و`fs = 0` بيطلع قسمة على صفر.',
                        '`self.freq` هو اللي كل بنود الطيف بتقرا منه، فلو الحساب ما اتعملش باقي الأزرار بتقول للمستخدم "Apply the Fourier transform to a signal first".',
                    ],
                },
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
                'الجدول فيه `n` زاوية بس (من 0 لـ `2π`)، مع إن الشغل كله `n × n` زاوية. السبب إن الزوايا في الـ DFT كلها من الشكل `2π·m/n`، فأي `k·i` بيتحول لزاوية واحدة من دول بـ `% n`، فالجدول بيكفي.',
                'الجدول بيتحسب مرة واحدة لكل إشارة، ولو كان اتحسب جوه الحلقة كان الحساب بقى `N²` استدعاء لـ `cos` و `sin`، وده اللي بيخلي الإشارة الطويلة تاخد دقايق بدل ثواني.',
                'الدالة بترجع الاتنين في نفس الوقت (`return cos_table, sin_table`)، واللي بينادي بيفكهم في سطر واحد.',
            ],
        },
        { k: 'stage', t: 'بند 1 · dft' },
        {
            k: 'p',
            t: 'بتحسب `X(k)` لكل `k` بالقانون، وبترجع الجزء الحقيقي والتخيلي مش الأمبليتيود.',
        },
        {
            k: 'code',
            t: 'def dft(samples):\n    n = len(samples)\n    cos_table, sin_table = make_tables(n)\n    real = []\n    imag = []\n    for k in range(n):\n        re = 0\n        im = 0\n        for i in range(n):\n            m = (k * i) % n\n            re += samples[i] * cos_table[m]\n            im -= samples[i] * sin_table[m]\n        real.append(re)\n        imag.append(im)\n    return real, imag',
        },
        {
            k: 'ul',
            items: [
                '`m = (k * i) % n` هي قلب الدالة: الزاوية المطلوبة `2π·k·i/n`، ولو `k·i` عدّى `n` بيترجع من الأول بـ `%`. ده صحيح رياضيًا لأن `cos` و `sin` دوريين كل `2π`، وبيخلي الجدول يكفي.',
                '`im -=` بالإشارة السالبة مش الموجبة، لأن القانون فيه `-j` (من `e^(-j2πkn/N)`). لو خدت الإشارة بالموجب، الفايز هيطلع معكوس والـ IDFT مش هترجّع الإشارة الأصلية.',
                '`re` و `im` بيتصفّروا في أول كل `k`، لأن كل `k` مكوّن مستقل بيتبني من الصفر.',
                'الحلقتين المتداخلتين هما سبب `N²` عملية: لكل `k` بنلف على كل العينات. مفيش FFT هنا عن قصد، لأن الدكتور مشدد على التنفيذ بالقانون.',
                'الدالة بترجع `real` و `imag` منفصلين، مش أرقام مركبة، لأن باقي المشروع بيمسك أمبليتيود وفايز مش عدد مركب، فالفصل بيوفر تحويلات.',
            ],
        },
        {
            k: 'note',
            title: 'لو نسيت `% n`',
            t: 'الزاوية هتطلع أكبر من `2π` وهتخرج عن حدود الجدول، فيطلع `IndexError`. ولو حسبت الزاوية بـ `math.cos` مباشرة بدل الجدول، النتيجة صح بس الوقت بيطول جدًا على الإشارات الطويلة.',
            tone: 'warning',
        },
        { k: 'stage', t: 'بند 1 · compute_dft' },
        {
            k: 'p',
            t: 'بتحوّل مخرج `dft` لإشارة ترددية كاملة: ترددات، وأمبليتيود، وفايز، وتردد العينات.',
        },
        {
            k: 'code',
            t: 'def compute_dft(sig, fs):\n    n = sig.length()\n    real, imag = dft(sig.samples)\n    freqs = []\n    amps = []\n    phases = []\n    for k in range(n):\n        freqs.append(k * fs / n)\n        amps.append(math.sqrt(\n            real[k] ** 2 + imag[k] ** 2))\n        phases.append(\n            math.atan2(imag[k], real[k]))\n    return FreqData(sig.name, freqs, amps,\n                    phases, fs)',
        },
        {
            k: 'ul',
            items: [
                '`freqs.append(k * fs / n)` بتحوّل رقم المكوّن `k` لتردد بالهرتز. من غير `fs` مفيش طريقة تعرف التردد الحقيقي، وده سبب إن البرنامج بيسألك على الـ sampling frequency قبل التحويل.',
                '`amps` = `sqrt(re² + im²)`، وده طول العدد المركب، يعني مقدار التردد ده في الإشارة.',
                '`math.atan2(imag, real)` مش `atan(imag/real)`، لأن `atan2` بتعرف الربع من إشارة الاتنين: مكوّن في الربع التاني والتالت بيطلعوا زاوية صح، و`atan` لوحدها بتلخبطهم.',
                '`FreqData` بتشيل `fs` معاها، لأن `reconstruct_signal` والرسم محتاجينه بعدين من غير ما تسأل تاني.',
                'مثال: `[1,2,3,4]` بـ `fs = 4` بتطلع `amps = [10, 2.8284, 2, 2.8284]` و `phases = [0, 2.3562, -3.1416, -2.3562]`.',
            ],
        },
        { k: 'stage', t: 'بند 1 · normalized_amps — التطبيع بين 0 و 1' },
        {
            k: 'p',
            t: 'بتحوّل الأمبليتيود لقيم من 0 لـ 1 عشان الرسم يبقى مقروء.',
        },
        {
            k: 'code',
            t: 'def normalized_amps(freq):\n    biggest = max(freq.amps)\n    if biggest == 0:\n        return [0 for a in freq.amps]\n    return [a / biggest for a in freq.amps]',
        },
        {
            k: 'ul',
            items: [
                'القسمة على `max` مش على المجموع، عشان أعلى مكوّن يبقى 1 بالظبط، والرسم يبقى نسبي لأقوى تردد.',
                'الفحص `biggest == 0` بيحمي من إشارة كلها أصفار (القسمة على صفر)، وبيرجّع أصفار بدل ما يقع.',
                'الـ `dominant_frequencies` بتستخدم الدالة دي، فمعيار الـ 0.5 معناها نص أعلى مكوّن.',
            ],
        },
        { k: 'stage', t: 'بند 2 · dominant_frequencies' },
        {
            k: 'p',
            t: 'بترجّع المكوّنات اللي أمبليتيودها المطبّعة أكبر من حد معيّن (0.5 افتراضيًا).',
        },
        {
            k: 'code',
            t: 'def dominant_frequencies(freq, limit=0.5):\n    norm = normalized_amps(freq)\n    result = []\n    for k in range(freq.length()):\n        if norm[k] > limit:\n            result.append(\n                (k, freq.freqs[k], norm[k]))\n    return result',
        },
        {
            k: 'ul',
            items: [
                'المقارنة `> limit` مش `>=`، فمكوّن أمبليتيوده المطبّع 0.5 بالظبط مش بيتحسب، وده اللي التست بيعتمد عليه.',
                'الرجوع تلاتة مع بعض `(k, freq, amp)` مش رقم واحد، لأن اللي بيترسم أو يتكتب في الرسالة محتاج التلاتة.',
                'بترجّع قايمة ممكن تبقى فاضية، والبرنامج بيتعامل مع الحالة دي برسالة "No component has amplitude > 0.5" بدل ما يقع.',
            ],
        },
        { k: 'stage', t: 'بند 3 · modify_component' },
        {
            k: 'p',
            t: 'بتغيّر أمبليتيود أو فايز مكوّن واحد، وبتغيّر معاه مكوّنه المرايا عشان الإشارة تفضل حقيقية.',
        },
        {
            k: 'code',
            t: 'def modify_component(freq, k, new_amp=None,\n                      new_phase=None):\n    n = freq.length()\n    if k < 0 or k >= n:\n        raise ValueError(\n            "Component index must be 0 to "\n            + str(n - 1))\n\n    mirror = n - k\n    has_mirror = (k != 0 and mirror != k)\n\n    if new_amp is not None:\n        freq.amps[k] = new_amp\n        if has_mirror:\n            freq.amps[mirror] = new_amp\n    if new_phase is not None:\n        freq.phases[k] = new_phase\n        if has_mirror:\n            freq.phases[mirror] = -new_phase',
        },
        {
            k: 'ul',
            items: [
                '`mirror = n - k` لأن المكوّن المرايا للتردد `k` هو `N - k`: نفس التردد من الناحية التانية في اللف الدوري.',
                'الأمبليتيود بتتنقل للمرايا **بنفس القيمة**، والفايز **بالسالب**. السبب إن الإشارة الحقيقية شرطها `X(N-k) = X*(k)`، يعني نفس الطول وزاوية معكوسة. لو نسيت السالب، الإشارة اللي راجعة من الـ IDFT بتبقى مركبة وفيها جزء تخيلي، والرسم بيطلع مقلوب.',
                '`has_mirror = (k != 0 and mirror != k)` بيمنع حالتين: `k = 0` (الـ DC ملوش مرايا، ولو عدّلته بـ `N - 0 = N` هتطلع برة القايمة)، و`k = N/2` لما `N` تبقى زوجية (المرايا هي نفسها، فتعديلها مرتين بيلغي التعديل في الفايز).',
                'الفحص `k < 0 or k >= n` بيرمي رسالة مفهومة بدل `IndexError` غامض.',
                'التست بيتأكد: بعد `modify_component(f, 1, new_amp=5, new_phase=0.5)` لازم `amps[3] = 5` و `phases[3] = -0.5`.',
            ],
        },
        { k: 'stage', t: 'بند 4 · remove_dc_freq' },
        {
            k: 'p',
            t: 'بتصفّر المكوّن صفر، يعني تشيل المتوسط من الإشارة.',
        },
        {
            k: 'code',
            t: 'def remove_dc_freq(freq):\n    freq.amps[0] = 0\n    freq.phases[0] = 0',
        },
        {
            k: 'ul',
            items: [
                'بتصفّر الأمبليتيود والفايز مع بعض: الأمبليتيود لوحدها كفاية رياضيًا، بس الفايز بيفضل قدام في الجدول والرسم ويلخبط.',
                'بعد الـ IDFT، الإشارة بتطلع `x - mean` بالظبط. مثال: `[1,2,3,4]` متوسطها 2.5، فالنتيجة `[-1.5, -0.5, 0.5, 1.5]`، وهي نفس نتيجة `remove_dc_time`.',
            ],
        },
        { k: 'stage', t: 'بند 5 · idft' },
        {
            k: 'p',
            t: 'بترجّع الإشارة الزمنية من الأمبليتيود والفايز.',
        },
        {
            k: 'code',
            t: 'def idft(amps, phases):\n    n = len(amps)\n    cos_table, sin_table = make_tables(n)\n    real = []\n    imag = []\n    for k in range(n):\n        real.append(amps[k]\n                    * math.cos(phases[k]))\n        imag.append(amps[k]\n                    * math.sin(phases[k]))\n\n    for i in range(n):\n        total = 0\n        for k in range(n):\n            m = (k * i) % n\n            total += (real[k] * cos_table[m]\n                      - imag[k] * sin_table[m])\n        samples.append(total / n)',
        },
        {
            k: 'ul',
            items: [
                'أول لوب بترجّع العدد المركب من شكله القطبي: `amp·cos(phase)` هو الجزء الحقيقي و `amp·sin(phase)` هو التخيلي. ده عكس اللي `compute_dft` عملته بـ `sqrt` و `atan2`.',
                'الطرح `real·cos - imag·sin` هو فك `X(k)·e^(+j2πkn/N)`، وعلامة الموجب في الأس هي الفرق بين الـ IDFT والـ DFT.',
                'القسمة على `n` في الآخر هي `1/N` في قانون الـ IDFT. من غيرها الإشارة اللي راجعة بتطلع مكبّرة `N` مرة، والتست `IDFT gives the original signal` بيفشل.',
                'بترجع `samples` لوحدها مش `Signal`، لأن `reconstruct_signal` هي اللي بتبني الإشارة وتدّيها أرقام.',
            ],
        },
        {
            k: 'note',
            title: 'الفرق بين الاتنين في سطر',
            t: 'الـ DFT فيه `-j` ومفيش قسمة. الـ IDFT فيه `+j` وقسمة على `N`. أي غلط في واحدة من الاتنين بيخلي `IDFT` ما ترجّعش الأصل، والتست بيمسكها.',
            tone: 'warning',
        },
        { k: 'stage', t: 'بند 5 · reconstruct_signal' },
        {
            k: 'p',
            t: 'بتبني إشارة زمنية من بيانات التردد الحالية.',
        },
        {
            k: 'code',
            t: 'def reconstruct_signal(freq):\n    samples = idft(freq.amps, freq.phases)\n    indices = list(range(freq.length()))\n    return Signal(freq.name + " IDFT",\n                  indices, samples)',
        },
        {
            k: 'ul',
            items: [
                'بتاخد الأمبليتيود والفايز الحاليين، فأي تعديل عملته بـ `modify_component` أو `remove_dc_freq` بيظهر في الإشارة اللي بترجع. ده اللي بيخليك تشوف أثر التعديل.',
                'الأرقام `0 .. N-1`، لأن بيانات التردد مش شايلة أرقام العينات الأصلية، والـ IDFT بيرجّع إشارة من أول الصفر.',
                'الاسم بياخد `IDFT` عشان تفرقها في القايمة عن الأصل.',
            ],
        },
        { k: 'stage', t: 'حفظ وقراءة الطيف — مش بند، بس التستات بتستخدمه' },
        {
            k: 'p',
            t: 'قراءة وكتابة ملفات التردد: نفس فكرة ملفات الزمن بس كل سطر فيه تردد وأمبليتيود وفايز.',
        },
        {
            k: 'code',
            t: 'def read_freq_file(path):\n    data = read_text_lines(path)\n    if int(data[0]) != 1:\n        raise ValueError(\n            "This is not a frequency domain"\n            " file (first line must be 1)")\n\n    for line in data[3:3 + count]:\n        parts = line.split()\n        freqs.append(float(parts[0]))\n        amps.append(float(parts[1]))\n        phases.append(float(parts[2]))\n\n    fs = 0\n    if count > 1:\n        fs = count * (freqs[1] - freqs[0])\n    return FreqData(name, freqs, amps,\n                    phases, fs)',
        },
        {
            k: 'ul',
            items: [
                'الفحص `int(data[0]) != 1` بيرفض أي ملف زمن (أوله 0) بدل ما يقرا ترددات غلط ويطلع رسم ملهوش معنى.',
                '`fs = count * (freqs[1] - freqs[0])` بيرجّع تردد العينات من المسافة بين أول ترددين. السبب إن المسافة بين مكوّنين متتاليين هي `fs / N` بالظبط، فعكسها بيطلع `fs`. لو الملف فيه مكوّن واحد، مفيش مسافة تحسب منها فبترجع صفر.',
                'كل سطر لازم 3 قيم (`freq amp phase`)، والفحص `len(parts) < 3` بيرمي رسالة بتقول شكل السطر الصح.',
                '`write_freq_file` بتكتب `1` في أول سطر (نوع تردد)، و`0` للتانية (مش دورية)، وبعدها العدد، وبعدها `freq amp phase` لكل مكوّن. نفس الترتيب اللي `read_freq_file` بتقراه.',
            ],
        },
                { k: 'stage', t: 'مثال بالإيد' },
                {
                    k: 'calc',
                    title: 'الـ DFT لإشارة [1, 2, 3, 4] بتردد عينات 4',
                    given: ['الإشارة `x = [1, 2, 3, 4]` يعني `N = 4`', 'الـ sampling frequency `fs = 4`'],
                    wanted: 'الترددات، والأمبليتيود، والفايز، والترددات المسيطرة، والإشارة بعد إزالة الـ DC',
                    steps: [
                        {
                            do: '`Δf = fs / N = 4 / 4 = 1`، فالترددات 0 و 1 و 2 و 3.',
                            why: 'تردد المكوّن `k` هو `k · fs / N`، وده اللي بيتكتب في جدول المكوّنات.',
                        },
                        {
                            do: '`X(0) = 1 + 2 + 3 + 4 = 10`، والفايز صفر.',
                            why: 'عند `k = 0` الكوساين واحد والجايب صفر، فالـ DFT بيرجع مجموع العينات، وده الـ DC.',
                        },
                        {
                            do: '`X(1)`: الحقيقي `1·1 + 2·0 + 3·(-1) + 4·0 = -2`، والتخيلي `-(1·0 + 2·1 + 3·0 + 4·(-1)) = 2`.',
                            why: 'الزوايا `2πkn/N` عند `k = 1` هي 0 و `π/2` و `π` و `3π/2`، وقيم الكوساين والجايب عندها من دايرة الوحدة.',
                        },
                        {
                            do: '`amp = sqrt(4 + 4) = 2.8284`، و `phase = atan2(2, -2) = 2.3562` rad يعني 135 درجة.',
                            why: 'الطول من فيثاغورس، والزاوية من `atan2` لأنها بتفرّق بين الأرباع.',
                        },
                        {
                            do: '`X(2)`: الحقيقي `1 - 2 + 3 - 4 = -2`، والتخيلي صفر، فـ `amp = 2` والفايز `-3.1416` rad يعني -180 درجة.',
                            why: 'الجايب عند مضاعفات `π` مش صفر بالظبط في حساب الفلوت، فـ `atan2` بترجع `-π` بدل `+π`. نفس الزاوية.',
                        },
                        {
                            do: '`X(3)` هي مرايا `X(1)`: `amp = 2.8284` و `phase = -2.3562`.',
                            why: 'الإشارة حقيقية، فأمبليتيود المكوّنات متماثلة حول `N/2` والفايز معكوسة الإشارة.',
                        },
                        {
                            do: 'الأمبليتيود المطبّعة = الأمبليتيود ÷ 10، فتبقى 1 و 0.2828 و 0.2 و 0.2828، والترددات المسيطرة مكوّن واحد هو `k = 0`.',
                            why: '`normalized_amps` بتقسم على أكبر قيمة، و`dominant_frequencies` بتاخد اللي أكبر من `0.5`.',
                        },
                        {
                            do: 'إزالة الـ DC: `X(0) = 0`، وبعد الـ IDFT الإشارة بتبقى `-1.5, -0.5, 0.5, 1.5`.',
                            why: 'المتوسط `(1+2+3+4)/4 = 2.5`، وطرح المتوسط من كل عينة بيدي نفس الناتج.',
                        },
                    ],
                    answer: 'الترددات `[0, 1, 2, 3]`، والأمبليتيود `[10, 2.8284, 2, 2.8284]`، والفايز `[0, 2.3562, -3.1416, -2.3562]`، والمسيطر `k = 0`، وإزالة الـ DC بترجّع `[-1.5, -0.5, 0.5, 1.5]`.',
                    mistakes: [
                        'تطبّع على المجموع بدل أكبر قيمة، فأعلى مكوّن ما يبقاش 1.',
                        'تعدّل مكوّن وتسيب مرايته `N - k`، فالإشارة اللي راجعة مش حقيقية.',
                        'تعتبر `X(0)` مكوّن ترددي عادي، وهو الـ DC يعني متوسط الإشارة مضروب في `N`.',
                    ],
                },
                {
                    k: 'code',
                    t: 'x = Signal("x", [0,1,2,3], [1,2,3,4])\nf = compute_dft(x, 4)\nf.freqs    # [0.0, 1.0, 2.0, 3.0]\nf.amps     # [10.0, 2.8284, 2.0, 2.8284]\nf.phases   # [0.0, 2.3562, -3.1416, -2.3562]\nnormalized_amps(f)\n# [1.0, 0.2828, 0.2, 0.2828]\ndominant_frequencies(f)\n# [(0, 0.0, 1.0)]\n\nmodify_component(f, 1, new_amp=5, new_phase=0.5)\nf.amps[3], f.phases[3]    # (5, -0.5)\n\nremove_dc_freq(f)\nreconstruct_signal(f).samples\n# [-1.5, -0.5, 0.5, 1.5]',
                },
                { k: 'stage', t: 'خصائص مهمة (ممكن المعيد يسألك عليها)' },
                {
                    k: 'ul',
                    items: [
                        'التماثل: تغيير `amp` عند `k` بيغيّر `N - k` بنفس القيمة، وتغيير `phase` بيغيّره بالسالب. الشرط ده هو اللي بيخلي الإشارة اللي راجعة من الـ IDFT حقيقية.',
                        '`X(0)` هو الـ DC، وقيمته مجموع العينات = المتوسط × `N`. إزالة الـ DC في التردد = طرح المتوسط في الزمن، والاتنين بيدّوا نفس النتيجة.',
                        'الأمبليتيود اللي بيترسم مطبّعة بين 0 و 1 (على أكبر قيمة)، لكن اللي بيتعدّل في `Modify` هي الأمبليتيود الحقيقية، والفايز بالراديان.',
                        'الـ DFT مش FFT: الحساب `N × N` عملية، والترددات اللي بتترسم من `k = 0` لـ `N/2` هي المفيدة، والباقي مرايا.',
                        'ملف الفريكونسي (`signal_type = 1`) مش محتاج DFT، لأن `read_freq_file` بتقراه ترددات جاهزة.',
                        'مفيش ملفات اختبار DFT من المعيد، فالاختبارات بتقارن بإشارة صغيرة `[1, 2, 3, 4]` وقيم محسوبة بالإيد جوه `run_tests.py`.',
                    ],
                },
                { k: 'stage', t: 'إزاي تستخدمها من البرنامج' },
                {
                    k: 'ol',
                    items: [
                        '**Open...** واختار `Signal1.txt` من فولدر `input`، الإشارة بتتعرض continuous و discrete.',
                        '**Frequency Domain > Apply Fourier Transform...**، واكتب الـ sampling frequency بالهرتز. بتظهر نافذة فيها رسم frequency vs amplitude (معياري من 0 لـ 1) ورسم frequency vs phase وجدول بكل المكوّنات.',
                        '**Frequency Domain > Dominant Frequencies**: بيطلع رسالة بالترددات اللي الأمبليتيود المطبّعة بتاعتها أكبر من 0.5، ومعاها رقم المكوّن `k`.',
                        '**Frequency Domain > Modify Component...**: اكتب رقم المكوّن، واختار Amplitude أو Phase أو Both، واكتب القيمة الجديدة. الفايز بالراديان، والمرايا بتتعدّل معاه.',
                        '**Frequency Domain > Remove DC Component (F(0))**: بيصفّر المكوّن صفر.',
                        '**Frequency Domain > Reconstruct Signal (IDFT)**: بيرجّع إشارة زمنية من البيانات الحالية وبيضيفها للقايمة، فتقدر ترسمها وتقارنها بالأصل.',
                        '**File > Save Selected Signal...** لو عايز تحفظ الناتج في `results/`، و**Frequency Domain > Save Frequency Domain Data...** لو عايز تحفظ الترددات نفسها.',
                    ],
                },
            ],
        },
        {
            n: 4,
            title: 'Task 4 · Time Domain',
            blocks: [
                { k: 'stage', t: 'بنود شيت Task 4 — Time Domain' },
                {
                    k: 'note',
                    title: 'مصدر البنود وترقيمها',
                    t: 'الستة بنود دي منقولة زي ما هي من شيت Time Domain. الشيت بيسميه Task 4، والمشروع وتستاته بيحطوا الجزء الزمني جوه Task 3 والـ convolution هو Task 4، فالصفحة سايبة ترقيم المشروع ومكتوب هنا اسم الشيت. لو الترقيم مطلوب زي الشيت بالحرف، الصفحة بتتقسم لصفحتين.',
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
                        ['1', 'on_moving_average -> moving_average', 'app.py, operations.py'],
                        ['2', 'on_first_derivative, on_second_derivative', 'app.py, operations.py'],
                        ['3', 'on_shift -> shift_signal', 'app.py, operations.py'],
                        ['4', 'on_fold -> fold_signal', 'app.py, operations.py'],
                        ['5', 'shift_signal(fold_signal(sig), k)', 'app.py, operations.py'],
                        ['6', 'on_remove_dc_time -> remove_dc_time', 'app.py, operations.py'],
                    ],
                    caption: 'بند 5 مش دالة تانية: هو fold بعدها shift، وده سبب إن طول الإشارة ونقط بدايتها بيتحسبوا من الدالتين. وبند 2 هو سبب إن المخرج أقصر من الدخل بعينة أو عينتين، لأن القانون نفسه بيقارن العينة باللي قبلها أو باللي قبلها واللي بعدها.',
                },
                { k: 'stage', t: 'Time Domain — الفكرة' },
                {
                    k: 'p',
                    t: 'العمليتين هنا متعاكستين ومقصودين كده: الـ smoothing بيحافظ على الترددات المنخفضة فبيشيل التغيّر الحاد، والـ sharpening بيحافظ على الترددات العالية فبيبيّن الحواف. ونفس العمليتين في التردد هما low pass و high pass.',
                },
                {
                    k: 'code',
                    t: 'moving average  y(n) = mean of w samples\nfirst deriv.    y(n) = x(n) - x(n-1)\nsecond deriv.   y(n) = x(n+1) - 2x(n) + x(n-1)\nshift           y(n) = x(n - k), k>0 delay\nfold            y(n) = x(-n)\nremove DC       y(n) = x(n) - mean(x)',
                },
                { k: 'stage', t: 'مثال بالإيد' },
                {
                    k: 'calc',
                    title: 'المتوسط المتحرك بـ w = 3 على إشارة من 6 عينات',
                    given: ['الإشارة `x = [1, 3, 2, 5, 4, 6]` والـ indices من 0 لـ 5', 'حجم النافذة `w = 3`'],
                    wanted: 'الناتج وطوله والـ indices بتاعته',
                    steps: [
                        {
                            do: 'عدد النوافذ `N - w + 1 = 6 - 3 + 1 = 4`، فالناتج 4 عينات.',
                            why: 'آخر نافذة بتبدأ عند `N - w` يعني 3، لأن كل نافذة بتاخد 3 عينات.',
                        },
                        {
                            do: 'النافذة الأولى `(1 + 3 + 2) / 3 = 2`.',
                            why: 'القسمة على `w` مش على `w - 1`، لأن `w - 1` بتاعة الانحراف المعياري مش المتوسط.',
                        },
                        {
                            do: 'التانية `(3 + 2 + 5) / 3 = 3.3333`، والتالتة `(2 + 5 + 4) / 3 = 3.6667`، والرابعة `(5 + 4 + 6) / 3 = 5`.',
                            why: 'النافذة بتتزحزح عينة واحدة كل مرة، مش `w` عينات.',
                        },
                        {
                            do: 'الـ indices هي `0, 1, 2, 3`.',
                            why: 'الكود بياخد `sig.indices[:len(samples)]`، يعني الناتج متحاذي مع بداية أول نافذة.',
                        },
                    ],
                    answer: '`[(0, 2.0), (1, 3.3333), (2, 3.6667), (3, 5.0)]`',
                    mistakes: [
                        'تقسّم على `w - 1`.',
                        'تبدأ من `n = 0` وتفترض إن اللي قبل الصفر أصفار، فالقيم الأولى تطلع غلط.',
                        'تحسب 4 عينات صح وترجّعهم بـ indices `2 .. 5`.',
                    ],
                },
                {
                    k: 'code',
                    t: 'x = [1, 3, 2, 5, 4, 6]  on indices 0..5\n\nmoving_average(x, 3)\n# (0,2.0) (1,3.3333) (2,3.6667) (3,5.0)\nfirst_derivative(x)\n# (1,2) (2,-1) (3,3) (4,-1) (5,2)\nsecond_derivative(x)\n# (1,-3) (2,4) (3,-4) (4,3)\nshift_signal(x, 2)\n# (2,1) (3,3) (4,2) (5,5) (6,4) (7,6)\nshift_signal(x, -1)\n# (-1,1) (0,3) (1,2) (2,5) (3,4) (4,6)\nfold_signal(x)\n# (-5,6) (-4,4) (-3,5) (-2,2) (-1,3) (0,1)\nremove_dc_time(x)\n# (0,-2.5) (1,-0.5) (2,-1.5)\n# (3,1.5) (4,0.5) (5,2.5)',
                },
                { k: 'stage', t: 'شرح الكود — operations.py (الزمن)' },
{ k: 'stage', t: 'بند 1 · moving_average' },
        {
            k: 'p',
            t: 'بتاخد متوسط كل `w` عينة متتالية، فبتنعّم الإشارة وتشيل التغيّر السريع.',
        },
        {
            k: 'code',
            t: 'def moving_average(sig, w):\n    if w < 1 or w > sig.length():\n        raise ValueError(\n            "Window size must be 1 to length")\n\n    samples = []\n    for i in range(sig.length() - w + 1):\n        total = 0\n        for j in range(w):\n            total += sig.samples[i + j]\n        samples.append(total / w)\n\n    indices = sig.indices[:len(samples)]\n    return Signal(sig.name + " avg" + str(w),\n                  indices, samples,\n                  sig.signal_type,\n                  sig.is_periodic)',
        },
        {
            k: 'ul',
            items: [
                'الحد `sig.length() - w + 1` هو سبب إن الناتج أقصر بـ `w - 1`: آخر نافذة كاملة بتبدأ عند `N - w`، فعدد النوافذ `N - w + 1`. لو لفيت لـ `N` كانت آخر `w - 1` نافذة هتخرج برة الإشارة.',
                '`sig.indices[:len(samples)]` هي اللي بتخلي الناتج بنفس رقم البداية بدل ما يبدأ من صفر. الناتج متحاذي مع **بداية** كل نافذة، مش مع آخرها.',
                'القسمة على `w` هي المتوسط الحسابي. `w - 1` بتاعة الانحراف المعياري، ولو استخدمتها النتيجة أصغر من الصح وبتفشل التست.',
                'مفيش حشو بأصفار في الأول: النافذة الأولى لازم تكون كاملة، فالإشارة بتقصر من الأول بدل ما تتلوث بأصفار مش موجودة أصلًا.',
                '`j` من 0 لـ `w-1` بيقرا `samples[i + j]`، فالـ `i` بيمثل بداية النافذة، وده اللي بيخلي `indices[:len]` متحاذي معاه.',
            ],
        },
        {
            k: 'note',
            title: 'لو بدأت من n = 0 وحسبت بأصفار',
            t: 'لو افترضت إن اللي قبل أول عينة أصفار، أول قيم هتطلع أصغر من الصح، والـ indices هتفضل `0 .. N-1` وتبقى غلط. التست بيقارن القيم والأرقام مع ملف `OutMovAvgTest1.txt`.',
            tone: 'warning',
        },
        { k: 'stage', t: 'بند 2 · first_derivative' },
        {
            k: 'p',
            t: 'بتحسب الفرق بين كل عينة والعينة اللي قبلها، فبتبرز التغيّر المفاجئ.',
        },
        {
            k: 'code',
            t: 'def first_derivative(sig):\n    indices = []\n    samples = []\n    for i in range(1, sig.length()):\n        indices.append(sig.indices[i])\n        samples.append(\n            sig.samples[i] - sig.samples[i - 1])\n    return Signal(sig.name + " d1",\n                  indices, samples)',
        },
        {
            k: 'ul',
            items: [
                'اللوب بيبدأ من `i = 1` لأن أول عينة ملهاش عينة قبلها، فمفيش فرق تتحسبه. ده سبب إن الناتج أقصر بعينة واحدة بالظبط.',
                '`sig.indices[i]` مش `i`: الناتج بياخد رقم العينة الحقيقي، فأول رقم في الناتج هو `indices[1]`، وده اللي التست بيقارنه.',
                '`samples[i] - samples[i - 1]` هو `x(n) - x(n-1)` من القانون، والطرح بالترتيب ده هو اللي بيدي إشارة الميل.',
                'الناتج `Signal` جديد من غير `signal_type` و `is_periodic`، فبيرجعوا للقيمة الافتراضية (0 و 0)، لأن المشتقة مش إشارة دورية أصلًا.',
            ],
        },
        { k: 'stage', t: 'بند 2 · second_derivative' },
        {
            k: 'p',
            t: 'بتحسب الفرق بين العينة اللي بعدها والعينة اللي قبلها ناقص ضعف العينة نفسها، يعني مشتقة المشتقة.',
        },
        {
            k: 'code',
            t: 'def second_derivative(sig):\n    for i in range(1, sig.length() - 1):\n        indices.append(sig.indices[i])\n        samples.append(sig.samples[i + 1]\n                       - 2 * sig.samples[i]\n                       + sig.samples[i - 1])',
        },
        {
            k: 'ul',
            items: [
                'اللوب من 1 لـ `length - 1` (مش شاملها)، لأن كل عينة محتاجة جارتها اليمين وجارتها الشمال. أول وآخر عينة ملهمش الاتنين، فالناتج أقصر بعينتين.',
                '`- 2 * samples[i]` هو معامل العينة نفسها في القانون `x(n+1) - 2x(n) + x(n-1)`. لو استخدمت `- samples[i]` بس، دي مشتقة أولى مش تانية.',
                'المشتقة التانية بتضخّم التغيّر السريع أكتر من الأولى، وده اللي بيخليها حسّاسة للضوضاء: كل فرق بيضخّم الفرق اللي قبله.',
                'مثال على `[1, 3, 2, 5, 4, 6]`: الناتج `(1,-3) (2,4) (3,-4) (4,3)`، يعني 4 عينات من 6.',
            ],
        },
        { k: 'stage', t: 'بند 3 · shift_signal' },
        {
            k: 'p',
            t: 'بتأخر الإشارة أو تقدّمها: بتحرّك أرقام العينات وتسيب القيم زي ما هي.',
        },
        {
            k: 'code',
            t: 'def shift_signal(sig, k):\n    indices = [i + k for i in sig.indices]\n    if k >= 0:\n        name = sig.name + " delay" + str(k)\n    else:\n        name = sig.name + " advance" + str(-k)\n    return Signal(name, indices,\n                  list(sig.samples),\n                  sig.signal_type,\n                  sig.is_periodic)',
        },
        {
            k: 'ul',
            items: [
                'التأخير في الزمن معناه إن نفس القيمة بتحصل بعدين، فالقيم بتفضل في مكانها وأرقام العينات هي اللي بتزيد. لو حرّكت القيم بدل الأرقام كنت هتغيّر الإشارة نفسها مش موقعها.',
                '`k` موجب تأخير و`s` سالب تقديم، وده اللي البرنامج بيطبّقه لما تختار Delay أو Advance: بيسألك على `k` موجب وبعدين بيحوّله لسالب في حالة التقديم.',
                'الطول مش بيتغير، لأن مفيش عينات بتتشال ولا بتتضاف.',
                'الاسم بيفرّق بين delay و advance، و`str(-k)` بتخلي الرقم موجب في الاسم حتى لو `k` سالب.',
            ],
        },
        { k: 'stage', t: 'بند 4 · fold_signal' },
        {
            k: 'p',
            t: 'بتقلب الإشارة حوالين الصفر: `x(n)` تبقى `x(-n)`.',
        },
        {
            k: 'code',
            t: 'def fold_signal(sig):\n    indices = []\n    samples = []\n    for i in range(sig.length() - 1, -1, -1):\n        indices.append(-sig.indices[i])\n        samples.append(sig.samples[i])',
        },
        {
            k: 'ul',
            items: [
                'اللوب بيمشي بالعكس (`length - 1` لـ 0) لأن القلب بيقلب الترتيب: آخر عينة هي أول واحدة بعد القلب.',
                '`-sig.indices[i]` هو القلب نفسه: العينة اللي عند 5 بتبقى عند -5. من غير السالب الإشارة هتفضل في مكانها.',
                'النتيجة أرقامها بتطلع مرتبة تصاعدي تلقائيًا، لأن اللف بالعكس مع السالب بيرتّبهم.',
                'مثال على إشارة من 0 لـ 5: الناتج من -5 لـ 0، وأول عينة فيه هي آخر عينة من الأصل. لو رجّعت الأرقام `0 .. N-1` الرسم هيطلع مقلوب في المكان الغلط.',
            ],
        },
        { k: 'stage', t: 'بند 6 · remove_dc_time' },
        {
            k: 'p',
            t: 'بتشيل المتوسط من كل عينة، فالإشارة بتبقى حوالين الصفر.',
        },
        {
            k: 'code',
            t: 'def remove_dc_time(sig):\n    mean = sum(sig.samples) / sig.length()\n    samples = [x - mean for x in sig.samples]\n    return Signal(sig.name + " noDC",\n                  list(sig.indices), samples,\n                  sig.signal_type,\n                  sig.is_periodic)',
        },
        {
            k: 'ul',
            items: [
                'المتوسط بيتحسب مرة واحدة قبل اللوب، مش جوه، لأنه رقم ثابت للإشارة كلها.',
                '`x - mean` لكل عينة بيخلّي مجموع الناتج صفر تقريبًا، وده معنى إزالة الـ DC. التست بيتأكد إن `sum(samples)` قريب من صفر.',
                'النتيجة نفس نتيجة `remove_dc_freq` بالظبط، والاتنين بيتستوا في `run_tests.py` على نفس الإشارة.',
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
                    caption: 'الطول والـ indices بيتغيروا مع كل دالة، والتست بيقارن الاتنين مش القيم بس',
                },
                {
                    k: 'ul',
                    items: [
                        'الـ smoothing بيحافظ على الترددات المنخفضة فبيشيل الضوضاء الحادة، والـ sharpening بيحافظ على الترددات العالية فبيبيّن الحواف.',
                        'إزالة الـ DC في الزمن (طرح المتوسط) وفي التردد (`F(0) = 0`) بيدّوا نفس النتيجة بالظبط.',
                        'المشتقة التانية بتقوّي الضوضاء أكتر من الأولى، لأن كل مشتقة عملية high pass بتضخّم التغيّر السريع.',
                        'ملف تعليمات الـ moving average طلب `CompareSignals` بس الدالة ما اتبعتتش، فالمشروع استخدم `SignalSamplesAreEqual` بدالها.',
                    ],
                },
                { k: 'stage', t: 'إزاي تستخدمها من البرنامج' },
                {
                    k: 'ol',
                    items: [
                        '**Open...** واختار الإشارة من فولدر `input`.',
                        '**Time Domain > Smoothing (Moving Average)...** واكتب عدد النقط `w`، الناتج بيتضاف للقايمة وبيتعرض.',
                        '**Time Domain > Sharpening: First Derivative** و **Sharpening: Second Derivative**، اختار إشارة ودوس على العنصر من القايمة.',
                        '**Time Domain > Delay / Advance...**: اختار Delay أو Advance واكتب عدد الخطوات `k`. و**Delay / Advance Folded Signal...** بيعمل fold الأول وبعدين shift.',
                        '**Time Domain > Fold** لقلب الإشارة، و**Remove DC Component** لطرح المتوسط.',
                        'للتأكد: **Tests > Run Test Cases** واتأكد إن سطور `Moving average` و `Derivative` و `Shift_Fold_Signal` كلها `passed successfully`.',
                    ],
                },
                { k: 'stage', t: 'اللي اتعدل في المشروع' },
                {
                    k: 'table',
                    head: ['الملف', 'التعديل'],
                    rows: [
                        ['operations.py', 'moving_average و first_derivative و second_derivative و shift_signal و fold_signal و remove_dc_time'],
                        ['frequency_domain.py', 'dft و idft و compute_dft و normalized_amps و dominant_frequencies و modify_component و remove_dc_freq و reconstruct_signal وقراءة وكتابة الملفات الترددية'],
                        ['app.py', 'قايمة Frequency Domain (5 عناصر) وقايمة Time Domain (7 عناصر) وكل دوال `on_...` بتاعتهم، و`show_freq` للرسم والجدول'],
                        ['run_tests.py', 'اختبارات المتوسط والمشتقتين والـ fold والـ shift + اختبارات الـ DFT والـ IDFT والـ dominant والـ modify وإزالة الـ DC'],
                        ['Shift_Fold_Signal.py · DerivativeSignal.py', 'اختبارات المعيد لـ Task 3 (التاني اتعدل عشان يشتغل)'],
                    ],
                },
            ],
            fix: 'الـ DFT بيرجع تردد وأمبليتيود وفايز، وتعديل مكوّن بيعدّل مرايته. وفي الزمن كل دالة بتغيّر الطول أو الـ indices، فخد الناتج من الدالة زي ما هو.',
        },

{
            n: 5,
            title: 'Task 5 · الـ Convolution',
            blocks: [
                { k: 'stage', t: 'بنود شيت Task 5 — Convolution' },
                {
                    k: 'note',
                    title: 'مصدر البند',
                    t: 'الشيت سطر واحد، منقول زي ما هو. البند الواحد ده هو المكان اللي فيه كل قواعد الـ convolution، فالصفحة هنا بتفصّلها: الطول، وأول وآخر index، وشرط الـ indices، وسبب البداية من `i + j`، والخصائص اللي بتتسأل في التست، وتشغيل `ConvTest` رقم برقم.',
                    tone: 'note',
                },
                {
                    k: 'ol',
                    items: ['Add to your framework: The ability to convolve two signals.'],
                },
                {
                    k: 'table',
                    ltr: true,
                    head: ['بند', 'الدالة', 'المكان'],
                    rows: [['1', 'on_convolve -> convolve_signals', 'app.py, operations.py']],
                    caption: 'البند بيتحقق بالكامل في `convolve_signals`، والتست بتاعه `ConvTest` في `run_tests.py`.',
                },
                { k: 'stage', t: 'الفكرة' },
                {
                    k: 'p',
                    t: 'الـ convolution طريقة بنطلّع بيها إشارة خروج `y` من إشارتين: إشارة الدخل `x`، وإشارة تانية `h` اسمها الـ impulse response وهي اللي بتوصف السيستم، يعني بتقول السيستم هيرد إزاي على نبضة واحدة. كل عينة من `x` بتعمل نسخة من `h` متحركة لمكانها ومضروبة في قيمة العينة، وبعدين بنجمع كل النسخ على بعض.',
                },
                { k: 'stage', t: 'القانون' },
                {
                    k: 'code',
                    t: 'y(n) = sum x(k) h(n - k)\n       k over all samples of x',
                },
        {
            k: 'ul',
            items: [
                'عدد العينات: `N1 + N2 − 1`، ومثال المعيد `4 + 6 − 1 = 9`.',
                'أول index: أول index في x + أول index في h، ومثال المعيد `-2 + 0 = -2`.',
                'آخر index: آخر index في x + آخر index في h، ومثال المعيد `1 + 5 = 6`.',
            ],
        },
                { k: 'stage', t: 'مثال بالإيد' },
                {
                    k: 'calc',
                    title: 'الـ convolution اللي في ConvTest.py',
                    given: ['`x = [1, 2, 1, 1]` من index -2', '`h = [1, -1, 0, 0, 1, 1]` من index 0'],
                    wanted: '`y = x * h` بالـ indices والـ samples',
                    steps: [
                        {
                            do: 'الطول `4 + 6 - 1 = 9`، وأول index `-2 + 0 = -2`، فالناتج من -2 لـ 6.',
                            why: 'الطول مجموع الطولين ناقص واحد، والبداية مجموع أول index في الاتنين.',
                        },
                        {
                            do: '`y[0] = x0·h0 = 1 × 1 = 1`.',
                            why: 'عند أول إزاحة مفيش غير زوج واحد بيتقابل، فالناتج ضربة واحدة.',
                        },
                        {
                            do: '`y[1] = x0·h1 + x1·h0 = 1×(-1) + 2×1 = 1`.',
                            why: 'كل ما نتقدم خطوة، زوج جديد يدخل من الشمال وزوج يخرج من اليمين.',
                        },
                        {
                            do: '`y[2] = x0·h2 + x1·h1 + x2·h0 = 0 + 2×(-1) + 1×1 = -1`.',
                            why: 'الزوج اللي فيه `h2` قيمته صفر فمش بيضيف حاجة، لكنه لسه بيتحسب في الطول.',
                        },
                        {
                            do: '`y[3] = x0·h3 + x1·h2 + x2·h1 + x3·h0 = 0 + 0 + 1×(-1) + 1×1 = 0`.',
                            why: 'أكبر عدد أزواج بيتقابل في النص، وبعده بيقل واحد كل خطوة.',
                        },
                    ],
                    answer: '`[1, 1, -1, 0, 0, 3, 3, 2, 1]` من index -2 لـ 6، وده نفس اللي في ConvTest.py.',
                    mistakes: [
                        'ترجّع الناتج بنفس طول المدخلات.',
                        'تبدأ الـ indices من صفر لما المدخلات أصلًا عندها indices سالبة.',
                        'تخلط بينه وبين الـ correlation: الـ convolution بيقلب الإشارة، والـ correlation لأ.',
                    ],
                },
                { k: 'stage', t: 'شرح الكود — convolve_signals' },
{ k: 'stage', t: 'convolve_signals' },
        {
            k: 'p',
            t: 'بتحسب خرج النظام من دخله ومن استجابته للنبضة، بالقانون `y(n) = Σ x(k)·h(n-k)`.',
        },
        {
            k: 'code',
            t: 'def convolve_signals(a, b):\n    for sig in (a, b):\n        for i in range(1, sig.length()):\n            gap = (sig.indices[i]\n                   - sig.indices[i - 1])\n            if gap != 1:\n                raise ValueError(\n                    "Indices of " + sig.name\n                    + " must increase by 1")\n\n    n1 = a.length()\n    n2 = b.length()\n    length = n1 + n2 - 1\n    start = a.indices[0] + b.indices[0]\n\n    for i in range(length):\n        indices.append(start + i)\n        samples.append(0)\n\n    for i in range(n1):\n        for j in range(n2):\n            samples[i + j] += (a.samples[i]\n                               * b.samples[j])',
        },
        {
            k: 'ul',
            items: [
                'الفحص الأول بيرفض أي إشارة أرقامها مش بتزيد بواحد. السبب إن القانون بيفترض إن العينة اللي بعد `k` هي `k + 1`، فلو فيه فجوة (زي `0, 1, 3`) يبقى `h(n-k)` مش هيلاقي العينة الصح، والنتيجة تطلع غلط من غير ما تحس. الرسالة بتقول اسم الإشارة الغلطانة.',
                '`length = n1 + n2 - 1`: كل عينة من `a` بتتقابل مع كل عينة من `b`، وأول تقابل عند أول رقم وآخر تقابل عند آخر رقم، فالمدى كله طوله مجموع الطولين ناقص واحد.',
                '`start = a.indices[0] + b.indices[0]` لأن أول ضربة بتحصل عند أول عينة في الاتنين مع بعض، وده أول رقم في الناتج. مثال المعيد: `-2 + 0 = -2`.',
                '`samples.append(0)` قبل الحساب: الناتج لازم يبقى موجود بأصفار عشان `+=` تلاقي خانة تزوّد عليها. من غير التصفير كانت هتطلع `IndexError`.',
                '`samples[i + j] += ...` لأن حاصل ضرب العينة `i` من `a` والعينة `j` من `b` لازم يقعد في المكان اللي بيمثل مجموع موقعهما. `+=` مش `=` لأن خانة واحدة بتستقبل ضربات كتير من أزواج مختلفة، والجمع هو اللي بيعمل القانون.',
                'الحلقتين المتداخلتين بيعملوا اللي المحاضرة بتعمله بالقلب والزحلقة: كل عينة من `b` بتتقابل مع كل عينة من `a` مرة واحدة، فالنتيجة نفسها من غير خطوة القلب.',
                'التعقيد `N1 × N2`، زي الـ DFT، لأن كل زوج بيتزرع مرة.',
            ],
        },
        {
            k: 'note',
            title: 'الغلطة اللي الكود بيمنعها',
            t: 'لو شلت الفحص بتاع الأرقام، إشارة فيها فجوة هتطلع نتيجة بأرقام مرتبة صح وقيم غلط، والتست هيفشل برسالة `different values` من غير ما تعرف السبب. الفحص بيرجّع المشكلة لأصلها.',
            tone: 'warning',
        },
        {
            k: 'code',
            t: 'a: (0,1) (1,2)   b: (0,1) (1,-1)\nstart = 0 + 0 = 0, length = 2 + 2 - 1 = 3\n\npairs: a0b0 -> slot 0   1*1  = 1\na0b1 -> slot 1   1*-1 = -1\na1b0 -> slot 1   2*1  = +2\na1b1 -> slot 2   2*-1 = -2\nresult: (0,1) (1,1) (2,-2)',
        },
        { k: 'stage', t: 'بند 1 و 2 · cross_correlation' },
        {
            k: 'p',
            t: 'بتقيس التشابه بين إشارتين عند كل إزاحة، والقيمة المطبّعة بين -1 و 1.',
        },
        {
            k: 'code',
            t: 'def cross_correlation(a, b, normalized=True):\n    if a.length() == b.length():\n        n = a.length()\n    else:\n        n = a.length() + b.length() - 1\n    x = list(a.samples) + [0] * (n - a.length())\n    y = list(b.samples) + [0] * (n - b.length())\n\n    for j in range(n):\n        total = 0\n        for i in range(n):\n            total += x[i] * y[(i + j) % n]\n        samples.append(total / n)\n\n    if normalized:\n        energy_x = sum(v * v for v in x)\n        energy_y = sum(v * v for v in y)\n        scale = (energy_x * energy_y) ** 0.5 / n\n        if scale == 0:\n            raise ValueError(\n                "Cannot normalize: one of"\n                " the signals is all zeros")\n        samples = [v / scale for v in samples]',
        },
        {
            k: 'ul',
            items: [
                '`n = a.length()` لما الطولين متساويين، و `n1 + n2 - 1` لما يختلفوا. السبب إن الـ correlation الدوري محتاج طول مشترك؛ لما الطولين مختلفين، أطول ناتج ممكن هو مجموع الطولين ناقص واحد، وده اللي ملفات `Corr_Test2` (4 و 3) أكدته: الناتج 6.',
                '`x = list(a.samples) + [0] * (n - a.length())` بيحشو الأقصر بأصفار. من غير الحشو، `y[(i + j) % n]` كانت هتخرج برة القايمة لما `n` تبقى أكبر من طول الإشارة.',
                '`(i + j) % n` هو اللف الدوري: عند إزاحة `j`، العينة `i` من `x` بتتقابل مع العينة `i + j` من `y`، ولما تعدّي آخر عينة بترجع لأول واحدة. ده اللي بيخلي الإشارة تتعامل كأنها متكررة، وهو المطلوب في بند الـ periodic signals.',
                'القسمة على `n` في `total / n` هي متوسط الضرب على عدد العينات، وده اللي بيخلي القيمة مستقلة عن طول الإشارة.',
                '`energy_x` و `energy_y` مجموع مربعات العينات، و `scale = sqrt(Ex·Ey)/n` هو أكبر قيمة ممكنة للضرب المتبادل. القسمة عليه بتحط الناتج بين -1 و 1، وأعلى قيمة 1 معناها تطابق تام. لو شلت التطبيع، المقارنة بين إشارتين بطاقتين مختلفتين تبقى بلا معنى.',
                'الفحص `if scale == 0` بيمنع القسمة على صفر لما إشارة كلها أصفار، ويرمي رسالة مفهومة بدل `ZeroDivisionError`.',
                'الأرقام الناتجة `list(range(n))` يعني `0 .. n-1`، لأن الناتج دالة في الإزاحة `j` مش في الزمن.',
            ],
        },
        {
            k: 'code',
            t: 'a = [2,1,0,0,3]   b = [3,2,1,1,5]\nr(0) = 2*3+1*2+0*1+0*1+3*5 = 23\nr(0)/n = 23/5 = 4.6\nEx = 14, Ey = 40\nscale = sqrt(560)/5 = 4.7329\nrho(0) = 4.6/4.7329 = 0.9719',
        },
                { k: 'stage', t: 'خصائص مهمة (ممكن المعيد يسألك عليها)' },
                {
                    k: 'ul',
                    items: [
                        '**Commutative:** `a * b = b * a`، والترتيب مش فارق، وده متأكد منه في `run_tests.py` في سطر لوحده.',
                        '**الطول:** مهما اختلف طول الإشارتين، الناتج دايمًا `N1 + N2 − 1`.',
                        '**التعقيد:** حلقتين متداخلتين يعني `N1 × N2` عملية، زي الـ DFT.',
                        'لو `h` نبضة واحدة `[1]`، الناتج هو `x` نفسها، لأن النبضة هي العنصر المحايد في الـ convolution.',
                        'الـ convolution في الزمن = ضرب في التردد (`Y(k) = X(k)·H(k)`)، وده اللي بيخلي الفلترة في التردد أسهل.',
                    ],
                },
                { k: 'stage', t: 'إزاي تستخدمها من البرنامج' },
                {
                    k: 'ol',
                    items: [
                        '**Open...** وافتح `Input_conv_Sig1.txt` و `Input_conv_Sig2.txt` من فولدر `input`.',
                        'اختار الإشارتين مع بعض بـ `Ctrl + click`.',
                        'دوس زرار **Convolve** أو من قايمة **Convolution > Convolve Two Signals**.',
                        'الناتج بيتضاف للقايمة وبيتعرض، ولو عايز تتأكد دوس **Tests > Run Test Cases** وشوف `Conv Test case passed successfully`.',
                    ],
                },
                { k: 'stage', t: 'اللي اتعدل في المشروع' },
                {
                    k: 'table',
                    head: ['الملف', 'التعديل'],
                    rows: [
                        ['operations.py', 'دالة `convolve_signals` في الآخر'],
                        ['app.py', 'import للدالة + قايمة Convolution + زرار Convolve + دالة `on_convolve`'],
                        ['run_tests.py', 'import لـ `ConvTest` + اختبار الـ convolution + اختبار الـ commutative'],
                        ['ConvTest.py', 'ملف المعيد زي ما هو'],
                        ['input/', '`Input_conv_Sig1.txt` و `Input_conv_Sig2.txt`'],
                    ],
                },
            ],
            fix: 'الطول N1 + N2 − 1، والبداية مجموع أول index، وكل حاصل ضرب بيروح مكان i + j. الـ indices لازم تزيد بواحد.',
        },
        {
            n: 6,
            title: 'Task 6 · الـ Correlation وتحليل التأخير',
            blocks: [
                { k: 'stage', t: 'بنود شيت Task 6 — Correlation' },
                {
                    k: 'note',
                    title: 'مصدر البنود',
                    t: 'التلاتة بنود منقولين زي ما هم من الشيت. وكل سطر كود في الصفحة متاخد من `operations.py` في `Task7_Final` مش من أي نسخة مكتوبة بالإيد: نسخة `n = max(a.length(), b.length())` مش موجودة في الملف، والملف بيستخدم فرع الطولين المختلفين اللي تحت.',
                    tone: 'warning',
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
                        ['1', 'on_correlate -> cross_correlation, auto_correlation', 'app.py, operations.py'],
                        ['2', 'نفس cross_correlation: فرع الطولين المختلفين', 'operations.py'],
                        ['3', 'on_time_delay -> time_delay', 'app.py, operations.py'],
                    ],
                    caption: 'بند 1 وبند 2 نفس الدالة. الفرق إن بند 1 بيتحقق بالطول المتساوي والتطبيع، وبند 2 بيتحقق بفرع N = N1 + N2 - 1 والـ % n اللي بيلف حول الإشارة، وهو اللي بيخلي Corr_Test2 (4 عينات و 3 عينات) تطلع 6 عينات.',
                },
                { k: 'stage', t: 'الفكرة' },
                {
                    k: 'p',
                    t: 'الـ correlation بيقيس مدى التشابه بين إشارتين لما نزحلق واحدة قدام التانية عينة عينة. في كل إزاحة `j` بنضرب العينات المتقابلة ونجمعها: لو الإشارتين شبه بعض عند الإزاحة دي الناتج بيطلع كبير، ولو مختلفين بيطلع صغير. ولما بنقارن إشارة بنفسها اسمها auto-correlation.',
                },
                { k: 'stage', t: 'القانون' },
                {
                    k: 'code',
                    t: 'r(j)  = (1/N) sum x1(n) x2((n + j) mod N)\n        j = 0 .. N-1\n\nrho(j) = r(j) / scale\nscale = sqrt(sum x1^2 * sum x2^2) / N\n\nN = length       same length signals\nN = N1 + N2 - 1  different lengths (zero padded)',
                },
                {
                    k: 'ul',
                    items: [
                        'الـ `mod N` معناه إن الإشارة دورية: لما نطلع برا آخر عينة بنرجع لأول عينة، وده المطلوب في بند الـ periodic signals.',
                        'القسمة على `sqrt(Σx1² · Σx2²) / N` هي الـ normalization، وبتخلي القيمة دايمًا بين -1 و 1 (1 يعني تطابق تام).',
                        'لو الطولين مختلفين، الاتنين بيتكملوا بأصفار لحد `N = N1 + N2 − 1`، وده اللي المعيد عامله في الاختبار التاني: 4 و 3 ← 6 عينات.',
                        'الـ auto-correlation هي نفس الدالة بس `x2 = x1`، وأول قيمة فيها `ρ(0) = 1` دايمًا وهي الأكبر.',
                    ],
                },
                { k: 'stage', t: 'مثال بالإيد' },
                {
                    k: 'calc',
                    title: 'أول قيمة في الـ correlation المطبّعة (Corr_Test1)',
                    given: ['الإشارة الأولى `x1 = [2, 1, 0, 0, 3]`', 'الإشارة التانية `x2 = [3, 2, 1, 1, 5]`', 'الطول `N = 5`'],
                    wanted: 'قيمة `ρ(0)` وباقي القيم',
                    steps: [
                        {
                            do: 'عند `j = 0` الضرب عينة بعينة: `2·3 + 1·2 + 0·1 + 0·1 + 3·5 = 6 + 2 + 0 + 0 + 15 = 23`.',
                            why: '`(i + 0) mod N = i`، فمفيش إزاحة، وده التشابه من غير أي تأخير.',
                        },
                        {
                            do: 'القسمة على `N`: `23 / 5 = 4.6`.',
                            why: 'كل قيمة في الـ correlation مقسومة على `N`.',
                        },
                        {
                            do: 'الطاقة: `Σx1² = 4 + 1 + 0 + 0 + 9 = 14`، و `Σx2² = 9 + 4 + 1 + 1 + 25 = 40`.',
                            why: 'الطاقة مجموع مربعات العينات، وهي اللي بتحدد حجم الإشارة.',
                        },
                        {
                            do: '`scale = sqrt(14 × 40) / 5 = sqrt(560) / 5 = 23.6643 / 5 = 4.7329`.',
                            why: 'ده معامل التطبيع، وهو أكبر قيمة ممكنة للضرب المتبادل، فالقسمة عليه بتحط الناتج بين -1 و 1.',
                        },
                        {
                            do: '`ρ(0) = 4.6 / 4.7329 = 0.9719`.',
                            why: 'أقل من واحد لأن الإشارتين مش متطابقتين، وقريبة من واحد لأنهم متشابهين.',
                        },
                    ],
                    answer: '`ρ(0) = 0.9719`، وباقي القيم `0.5916` و `0.3803` و `0.4226` و `0.6761`، وهي نفس القيم اللي في `Corr_Test1_Output.txt`.',
                    mistakes: [
                        'تنسى التطبيع، فالمقارنة بين إشارتين بطاقتين مختلفتين تبقى بلا معنى.',
                        'تنسى القسمة على `N` قبل التطبيع.',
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
                    t: 'لو `b` هي `a` متأخرة بـ `d` عينة، الـ correlation بيوصل لأعلى قيمة عند `j = d`، لأن عندها الإشارتين بيتطابقوا. فبنلاقي الإزاحة اللي عندها أكبر قيمة، والتأخير بالثواني هو الـ lag مضروب في `Ts`.',
                },
                {
                    k: 'code',
                    t: 'delay (seconds) = lag * Ts\n\nlag > N/2  ->  negative lag  ->  lag - N\n\n# b is a delayed by 3 samples, Ts = 0.1\n# lag = 3    delay = 0.3 s\n# reversed: lag = -3   delay = -0.3 s',
                },
                {
                    k: 'p',
                    t: 'الإشارة السالبة معناها إن `b` جاية قبل `a`. والبرنامج بيعرض الاتنين في الرسالة: رقم الإزاحة عند الـ peak، والمعادل الدوري لو الـ lag سالب، وهما وصف لنفس الحاجة.',
                },
                { k: 'stage', t: 'شرح الكود — operations.py (الكوريلاشن)' },
{ k: 'stage', t: 'بند 1 · auto_correlation' },
        {
            k: 'p',
            t: 'نفس الـ correlation بس الإشارة مع نفسها، فبتقيس تشابهها مع نسخة متزحزحة منها.',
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
                'أول قيمة دايمًا 1 (تطابق تام مع النفس عند إزاحة صفر)، وهي أكبر قيمة في الناتج، والتست بيتأكد من الاتنين.',
                'مثال `[2,1,0,0,3]`: الناتج `[1.0, 0.5714, 0.2143, 0.2143, 0.5714]`، ومتماثل حوالين الصفر زي أي auto-correlation.',
            ],
        },
        { k: 'stage', t: 'بند 3 · time_delay' },
        {
            k: 'p',
            t: 'بتطلّع التأخير بين إشارتين: الـ lag بالعينات، والتأخير بالثواني، وإشارة الكوريلاشن.',
        },
        {
            k: 'code',
            t: 'def time_delay(a, b, sampling_period):\n    corr = cross_correlation(a, b)\n    n = corr.length()\n    best = 0\n    for j in range(1, n):\n        if corr.samples[j] > corr.samples[best]:\n            best = j\n    if best <= n // 2:\n        lag = best\n    else:\n        lag = best - n\n    return lag, lag * sampling_period, corr',
        },
        {
            k: 'ul',
            items: [
                'البحث بيبدأ من `j = 1` لأن `best` متعرّف من الأول على 0، فمقارنة `j = 0` بنفسه ملهاش معنى.',
                '`>` مش `>=`، فأول إزاحة بتوصل لأعلى قيمة هي اللي بتتكسب. لو استخدمت `>=` كانت آخر واحدة تكسب، وفي إشارة دورية فيه أكتر من قمة بنفس القيمة، فالنتيجة كانت تتغير.',
                '`lag = best if best <= n // 2 else best - n`: لأن الإشارة دورية، فالإزاحة 5 في إشارة طولها 8 هي نفسها -3. الشرط `n // 2` هو نص الطول، وأي إزاحة أكبر منه معناها إن `b` جاية قبل `a` مش بعدها.',
                '`lag * sampling_period` بيحوّل من عينات لثواني. من غير `Ts` مفيش طريقة تعرف التأخير الحقيقي، وده سبب إن البرنامج بيسألك عليه.',
                'بترجع إشارة الكوريلاشن كمان، فالبرنامج بيرسمها فتشوف القمة بنفسك.',
                'مثال: `lag = 3` و `Ts = 0.1` بيدّي `0.3` ثانية. والعكس `lag = -3` و `-0.3` ثانية، والاتنين وصف لنفس الحالة.',
            ],
        },
                { k: 'stage', t: 'خصائص مهمة (ممكن المعيد يسألك عليها)' },
                {
                    k: 'ul',
                    items: [
                        'القيمة المطبّعة بين -1 و 1، وده اللي بيفرق الـ normalized عن العادي.',
                        'في الـ auto-correlation: `ρ(0) = 1` دايمًا وهي أكبر قيمة، والإشارة متماثلة حوالي الصفر.',
                        'مختلفة عن الـ convolution: في الـ convolution الإشارة التانية بتتقلب `h(n−k)`، وفي الـ correlation لأ `x2(n+j)`.',
                        'الـ correlation مش commutative بالمعنى الحرفي: `corr(a, b)` مش لازم تساوي `corr(b, a)`، لكن إزاحتها بتتعكس.',
                        'التعقيد `N × N` عملية، زي الـ convolution والـ DFT، لأنها حلقتين متداخلتين.',
                        'الطولين المختلفين بيتكملوا بأصفار لحد `N1 + N2 − 1`، وده اللي أكدته ملفات `Corr_Test2` (4 و 3 ← 6).',
                    ],
                },
                { k: 'stage', t: 'إزاي تستخدمها من البرنامج' },
                {
                    k: 'ol',
                    items: [
                        '**Open...** وافتح الإشارات اللي عايزها من فولدر `input` (`Corr_Test1_input_signal1.txt` و `Corr_Test1_input_signal2.txt`).',
                        '**Cross-Correlation**: اختار إشارتين بـ `Ctrl + click` ودوس زرار **Cross-Correlation** أو من قايمة **Correlation > Normalized Cross-Correlation**.',
                        '**Auto-Correlation**: اختار إشارة واحدة ودوس زرار **Auto-Correlation**، وأول عينة في الناتج لازم تبقى 1.',
                        '**Time Delay**: اختار إشارتين ودوس **Time Delay...** واكتب الـ sampling period `Ts` بالثواني، بتظهر رسالة فيها الـ lag بالعينات والتأخير بالثواني، وبيتضاف رسم الـ correlation للقايمة.',
                        'للتأكد: **Tests > Run Test Cases** وشوف سطور الـ correlation والـ time delay كلها `passed successfully`.',
                    ],
                },
                { k: 'stage', t: 'اللي اتعدل في المشروع' },
                {
                    k: 'table',
                    head: ['الملف', 'التعديل'],
                    rows: [
                        ['operations.py', 'cross_correlation و auto_correlation و time_delay في الآخر'],
                        ['app.py', 'import للدوال + قايمة Correlation بـ 3 عناصر + 3 أزرار + `on_cross_corr` و `on_auto_corr` و `on_time_delay`'],
                        ['run_tests.py', 'اختبارين ملفات المعيد بـ `CompareSignal.py` + اختبارات cross و auto والأطوال المختلفة والتأخير الموجب والسالب'],
                        ['CompareSignal.py', 'ملف المعيد زي ما هو'],
                        ['input/ و output/', '`Corr_Test1/2_input_signal1/2.txt` و `Corr_Test1_Output.txt` و `Corr_Test2_Output.txt`'],
                    ],
                },
            ],
            fix: 'الكوريلاشن مقسومة على N ومطبّعة بجزر حاصل ضرب الطاقتين. التأخير هو مكان أكبر قيمة × Ts، والسالب بيتصلّح بـ best − N.',
        },

{
            n: 7,
            title: 'Task 7 · فلاتر FIR بطريقة الـ Window',
            blocks: [
                { k: 'stage', t: 'نفس الشغل بـ scipy (شريحة الفلترة)' },
                {
                    k: 'p',
                    t: 'شريحة المحاضرة بتعمل فلتر بـ `scipy.signal` في تلات سطور، والمشروع بيعمل نفس الحاجة بالخطوات اللي الشيت طالبها. الاتنين بيطلعوا معاملات `h(n)` وبيطبقوها بالـ convolution، والفرق في مين اللي بيحسب.',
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
                    caption: 'كل وسيط في firwin ليه مقابل في الـ spec، إلا الطول: firwin بتاخد n جاهز، و design_fir بتحسبه من عرض الـ window مقسوم على delta = transition / fs.',
                },
                {
                    k: 'note',
                    title: 'الفرق الحقيقي في n',
                    t: 'بنفس أرقام الشريحة (fc = 30، transition = 500، fs = 1000، Hamming) الـ design_fir بتطلع N = 7 مش 101: عرض الـ Hamming هو 3.3 و`delta = 500 / 1000 = 0.5`، فـ `ceil(3.3 / 0.5) = 7`. رقم 101 اللي على الشريحة رقم اختاره كاتب الشريحة، مش حاجة بتطلع من الـ specification. كمان `width` في firwin بتتقرا كعرض منطقة الانتقال، ومش هي اللي بتحدد طول الفلتر: الطول هو `n` اللي بيديه المستخدم.',
                    tone: 'warning',
                },
                {
                    k: 'p',
                    t: 'وده سبب وجود الاتنين: الشيت بيطلب إن `N` تتحسب من `attenuation` و`transition`، فـ `design_fir` هي اللي بتنفذ ده، والـ `firwin` تبقى للمقارنة. المعيد ممكن يسأل السؤال ده بالحرف، والإجابة إن الفلتر واحد والفرق مين اللي بيختار `N`.',
                },
                { k: 'stage', t: 'بنود شيت Task 7 — Filtering' },
                {
                    k: 'note',
                    title: 'مصدر البنود',
                    t: 'البند والملاحظات الأربعة منقولين زي ما هم من الشيت. كل ملاحظة منهم بتقع على سطر معين في `fir_filter.py`، والجدول اللي تحت بيقول أي سطر، والشرح جنب كل دالة بيشرح السطر ده.',
                    tone: 'note',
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
                    caption: 'كل ملاحظة من الأربعة ليها سطر واحد مسؤول عنها، والتستات بتتحقق من الناتج بعد الأربعة مع بعض.',
                },
                {
                    k: 'note',
                    title: 'الشيت بيقول infinite impulse response',
                    t: 'الشيت مكتوب فيه "the appropriate infinite impulse response h(n)"، والفلتر المطلوب FIR يعني finite impulse response. اللي بيحصل في الكود إن `h(n)` النظري (`ideal_value`) طوله لا نهائي فعلاً، والـ window بتقصه عند `N` عينة، فالمعاملات اللي بتتحسب وتتحفظ هي الـ `N` عينة بس. يعني الشيت بيوصف الـ `hd(n)` قبل القص، والكود بيحسب بعد القص.',
                    tone: 'warning',
                },
                {
                    k: 'p',
                    t: 'الشيت بيحط الفلترة تحت قايمة Time Domain، والبرنامج بيعمل نفس الحاجة: `Filter` جوه منيو Time Domain، لأن الفلترة شغل على الإشارة في الزمن عن طريق الـ convolution، مش على الطيف.',
                },
                { k: 'stage', t: 'الفكرة' },
                {
                    k: 'p',
                    t: 'بنصمّم فلتر FIR (Low أو High أو Band pass أو Band stop) من الـ specifications: نختار الـ window من الـ stop band attenuation، ونحسب `N` من عرض الـ transition band، ونحسب المعاملات `h(n) = hd(n) · w(n)`، وبعدين نطبّق الفلتر بالـ convolution ونحفظ المعاملات. السبب إننا بنقص الـ ideal impulse response بـ window إن الـ `hd(n)` المثالي طوله لا نهائي، و`N` محدود، والقص المفاجئ بيعمل ripples، فالـ window بتلطّف القص.',
                },
                { k: 'stage', t: 'الخطوات' },
                {
                    k: 'ol',
                    items: [
                        'حدد الـ ideal filter `hd(n)` حسب النوع (الجدول تحت).',
                        'اختار الـ window `w(n)` حسب الـ stop band attenuation المطلوبة (الجدول تحت).',
                        'احسب `N = (رقم الـ window) / Δf`، و `Δf = TransitionBand / FS`، وقرّب لفوق، ولو طلع زوجي زوّد 1.',
                        'حرّك الترددات بنص الـ transition band، وبعدين اقسم على `FS`.',
                        'اضرب: `h(n) = hd(n) · w(n)` لـ `n` من `-(N-1)/2` لـ `(N-1)/2`.',
                        'طبّق الفلتر بالـ convolution، وارسم، واحفظ المعاملات في ملف.',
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
            caption: 'الترددات f1 و f2 بعد التعديل والقسمة على FS',
        },
                {
                    k: 'table',
                    head: ['الفلتر', 'تعديل الترددات (قبل القسمة على FS)'],
                    rows: [
                        ['Low pass', 'fc + TB/2'],
                        ['High pass', 'fc − TB/2'],
                        ['Band pass', 'f1 − TB/2 و f2 + TB/2'],
                        ['Band stop', 'f1 + TB/2 و f2 − TB/2'],
                    ],
                    caption: 'الـ window بتلوي الحافة، فبنحط الـ cutoff في نص الـ transition band',
                },
                { k: 'stage', t: 'مثال بالإيد (Low pass)' },
                {
                    k: 'calc',
                    title: 'الفلتر الأول: fs = 8000، fc = 1500، TB = 500، attenuation = 50 dB',
                    given: ['ملف `LPF_Filter_Specifications.txt`: FS = 8000، FC = 1500، StopBandAttenuation = 50، TransitionBand = 500'],
                    wanted: 'الـ window، و N، والـ cutoff المعدّلة، وأول معاملين',
                    steps: [
                        {
                            do: '50 dB أكبر من 44 وأقل من 53، فالتختار Hamming، ورقمها في الجدول 3.3.',
                            why: 'بنختار أول window بتوفّر attenuation أكبر من أو تساوي المطلوب. Blackman كانت هتوفي بس بـ `N` أكبر.',
                        },
                        {
                            do: '`Δf = 500 / 8000 = 0.0625`.',
                            why: 'عرض الـ transition لازم يبقى مطبّع على `FS` زي باقي الترددات.',
                        },
                        {
                            do: '`N = 3.3 / 0.0625 = 52.8`، بنقرّب لفوق تبقى 53، وفردية أصلًا فمفيش زيادة. الـ indices من -26 لـ 26.',
                            why: 'الـ type 1 محتاج `N` فردية عشان التماثل يبقى حول نقطة واحدة، وده اللي بيدي linear phase.',
                        },
                        {
                            do: '`fc` المعدّلة = `1500 + 250 = 1750`، وبعد القسمة على `FS`: `0.21875`.',
                            why: 'بنزوّد نص الـ transition للـ low pass عشان الفلتر يعدي لحد الـ passband ويقف عند الـ stopband.',
                        },
                        {
                            do: 'عند `n = 0`: `hd(0) = 2 × 0.21875 = 0.4375`، و `w(0) = 1`، فـ `h(0) = 0.4375`.',
                            why: 'الحد المركزي هو أعلى قيمة، وفيه بناخد `2f` بدل القسمة على صفر.',
                        },
                        {
                            do: 'عند `n = 1`: `hd(1) = sin(2π × 0.21875) / π = 0.31219`، و `w(1) = 0.54 + 0.46 cos(2π/53) = 0.9968`، فـ `h(1) = 0.31119`.',
                            why: '`part(f)` عند `n = 1` بتبقى `sin(2πf)/π`، والـ window بتقرّب من الواحد عند النص وتقل عند الأطراف.',
                        },
                        {
                            do: 'مجموع المعاملات `0.9996`، والمعاملات متماثلة حول `h(26)`.',
                            why: 'مجموع قريب من الواحد معناه إن الفلتر بيعدّي الـ DC من غير ما يكبّر أو يصغّر، والتماثل هو الـ linear phase.',
                        },
                    ],
                    answer: 'Hamming، `N = 53`، الـ indices من -26 لـ 26، `h(0) = 0.4375`، `h(1) = 0.31119`، والمجموع 0.9996. وده مطابق لـ `LPFCoefficients.txt`.',
                    mistakes: [
                        'تنسى القسمة على `FS`، فتدخّل 1500 على طول وتطلع أرقام ملهاش معنى.',
                        'تنسى نص الـ transition band، فالفلتر يبقى مزحزح والحافة تغلط.',
                        'تطلع `N` زوجية.',
                        'تعمل الـ convolution مع `hd` من غير الـ window، فده مش فلتر، ده استجابة مثالية مقطوعة بريبلز كبيرة.',
                    ],
                },
                { k: 'stage', t: 'الأربع فلاتر اللي في المشروع' },
        {
            k: 'code',
            t: 'LPF  Hamming  N=53   h(0)=0.4375  sum=0.9996\n     fs 8000, fc 1500, TB 500, 50 dB\n     ECG out 452 samples\nHPF  Blackman N=89   h(0)=0.6875  sum=0\n     fs 8000, fc 1500, TB 500, 70 dB\n     ECG out 488 samples\nBPF  Blackman N=111  h(0)=0.3     sum=0\n     fs 1000, f1 150, f2 250, TB 50, 60 dB\n     ECG out 510 samples\nBSF  Blackman N=111  h(0)=0.9     sum=1\n     fs 1000, f1 150, f2 250, TB 50, 60 dB\n     ECG out 510 samples',
            caption: 'مخرجة من تشغيل design_fir و apply_fir على ملفات input/، ومطابقة لملفات output/',
        },
                {
                    k: 'ul',
                    items: [
                        'الـ HPF: attenuation 70 أكبر من 53، فـ Blackman، و `N = 5.5 / 0.0625 = 88` زوجية فبقت 89.',
                        'الـ BPF والـ BSF: `Δf = 50 / 1000 = 0.05`، و `N = 5.5 / 0.05 = 110` زوجية فبقت 111.',
                        'مجموع المعاملات قريب من 1 في الـ low pass والـ band stop (بيعدّيوا الـ DC)، وقريب من صفر في الـ high pass والـ band pass (بيمنعوا الـ DC).',
                        'طول الإشارة المفلترة = 400 + N − 1، وأول index فيها = 0 + (−(N−1)/2)، لأن التطبيق convolution.',
                    ],
                },
                { k: 'stage', t: 'شرح الكود — fir_filter.py' },
{ k: 'stage', t: 'بند i · read_filter_spec' },
        {
            k: 'p',
            t: 'بتقرا ملف الـ specifications وتحوّله قاموس فيه نوع الفلتر وتردد العينات والـ attenuation والـ transition، والترددات اللي النوع بيحددها.',
        },
        {
            k: 'code',
            t: 'def read_filter_spec(path):\n    for line in f:\n        if "=" not in line:\n            continue\n        key, value = line.split("=", 1)\n        key = key.strip().lower()\n        key = key.replace(" ", "").replace("_", "")\n        spec[key] = value.strip()\n\n    kind = spec.get("filtertype", "")\n    kind = kind.strip().lower().replace("-", " ")\n    for t in FILTER_TYPES:\n        if t.lower() == kind:\n            chosen = t\n    if chosen is None:\n        raise ValueError("FilterType must be one of: ...")',
        },
        {
            k: 'ul',
            items: [
                '`key.lower().replace(" ", "").replace("_", "")` هو اللي بيخلي `StopBandAttenuation` و `stop band attenuation` و `stop_band_attenuation` كلهم نفس المفتاح. من غير التطبيع ده، أي ملف مكتوب بشكل مختلف كان هيفشل.',
                '`split("=", 1)` بتقسم على أول `=` بس، فاللي بعده بيفضل في القيمة. لو قسّمت على كل `=` كانت أي قيمة فيها `=` هتتقسم غلط.',
                '`if "=" not in line: continue` بتتجاهل السطور الفاضية وسطور التعليق، فالملف يقدر يكون فيه فراغات من غير ما يقع.',
                'النوع بيتطابق مع قايمة `FILTER_TYPES` بالحروف الصغيرة، فـ `Low pass` و `low pass` و `Low-Pass` كلهم مقبولين، وأي نوع تاني بيرمي رسالة بتعدّد الأنواع الصح.',
                '`number()` بتدوّر على أكتر من اسم لنفس القيمة (`stopbandattenuation` أو `attenuation`)، لأن ملفات المعيد مش كلها بنفس التسمية. لو ملقتهاش بترمي `Missing value` باسم أول احتمال.',
                'الترددات: `Low pass` و `High pass` بياخدوا `FC`، و`Band pass` و `Band stop` بياخدوا `F1` و `F2`. الفرق ده هو اللي بيحدد الحقول اللي بتظهر في نافذة الفلتر بعدين.',
            ],
        },
        { k: 'stage', t: 'بند 1 · choose_window' },
        {
            k: 'p',
            t: 'بتختار أرخص window بتوفّر الـ stop band attenuation المطلوبة.',
        },
        {
            k: 'code',
            t: 'WINDOWS = [("Rectangular", 21, 0.9),\n           ("Hanning", 44, 3.1),\n           ("Hamming", 53, 3.3),\n           ("Blackman", 74, 5.5)]',
        },
        {
            k: 'ul',
            items: [
                'القايمة مرتبة تصاعدي في الـ attenuation، وده اللي بيخلي `return` الأول هو أرخص window تكفي. لو الترتيب اتغير، الفلتر هيختار window أقوى من اللازم و`N` تكبر بلا داعي.',
                'بترجع الاتنين مع بعض: اسم الـ window، ورقمها في الجدول (`width`) اللي هيتقسم عليه عرض الـ transition. الرقم ده هو اللي بيحدد `N`.',
                'الشرط `attenuation <= max_att` شامل الطرفين: طلب 53 dB بالظبط بياخد Hamming، مش Blackman. وطلب 70 بياخد Blackman، وطلب 80 بيرمي خطأ لأن مفيش window بتوصل لـ 80.',
                'الرقم 74 هو أقصى حاجة في الجدول، فالرسالة بتقول الحد الأقصى بدل ما ترجع None.',
            ],
        },
        { k: 'stage', t: 'بند 1 · window_value' },
        {
            k: 'p',
            t: 'بتحسب قيمة الـ window عند رقم عينة واحد، والقانون حسب نوع الـ window.',
        },
        {
            k: 'code',
            t: 'def window_value(name, n, size):\n    if name == "Rectangular":\n        return 1\n    if name == "Hanning":\n        return 0.5 + 0.5 * math.cos(\n            2 * math.pi * n / size)\n    if name == "Hamming":\n        return 0.54 + 0.46 * math.cos(\n            2 * math.pi * n / size)\n    return (0.42 + 0.5 * math.cos(\n                2 * math.pi * n / (size - 1))\n            + 0.08 * math.cos(\n                4 * math.pi * n / (size - 1)))',
        },
        {
            k: 'ul',
            items: [
                '`n` هنا بيتحرك من `-(N-1)/2` لـ `(N-1)/2`، يعني حوالين الصفر، وده اللي بيخلي الـ window أعلى قيمة عند النص وتقل عند الطرفين.',
                'Hamming و Hanning بيقسموا على `size` (يعني `N`)، وBlackman بيقسم على `size - 1`. الفرق جاي من إن الاتنين الأولانيين بيتعاملوا كـ periodic window والـ Blackman كـ symmetric، والقانون في السلايد مكتوب كده.',
                'الـ Blackman فيها تيرم تاني `cos(4πn/(N-1))` بمعامل 0.08. الزيادة دي هي اللي بتوصل الـ attenuation لـ 74 dB بدل 53.',
                '`Rectangular` بترجع 1، يعني مفيش window خالص: الإشارة بتتقص فجأة، وده سبب إن attenuation بتاعتها 21 dB بس.',
                'مثال عند `n = 1` و `N = 53`: `w = 0.54 + 0.46·cos(2π/53) = 0.9968`، يعني قريبة من الواحد عند النص.',
            ],
        },
        { k: 'stage', t: 'بند iii · ideal_value — الترددات المطبَّعة' },
        {
            k: 'p',
            t: 'بتحسب `hd(n)` للفلتر المثالي عند رقم عينة، والقانون حسب نوع الفلتر.',
        },
        {
            k: 'code',
            t: 'def ideal_value(kind, n, f1, f2):\n    if n == 0:\n        if kind == "Low pass":\n            return 2 * f1\n        if kind == "High pass":\n            return 1 - 2 * f1\n        if kind == "Band pass":\n            return 2 * (f2 - f1)\n        return 1 - 2 * (f2 - f1)\n\n    def part(f):\n        w = 2 * math.pi * f\n        return 2 * f * math.sin(n * w) / (n * w)\n\n    if kind == "Low pass":\n        return part(f1)\n    if kind == "High pass":\n        return -part(f1)\n    if kind == "Band pass":\n        return part(f2) - part(f1)\n    return part(f1) - part(f2)',
        },
        {
            k: 'ul',
            items: [
                '`n == 0` ليها فرع لوحده لأن قانون `part` فيه قسمة على `n`، وعند الصفر بتبقى قسمة على صفر. القيمة عندها هي النهاية، وهي مكتوبة في الجدول: `2f` للـ low pass و `1 - 2f` للـ high pass.',
                '`part(f) = 2f·sin(nω)/(nω)` و `ω = 2πf`. الدالة الداخلية دي مكتوبة مرة واحدة وبتتستخدم في الأربع أنواع، بدل ما القانون يتكرر أربع مرات.',
                'الـ high pass هو سالب الـ low pass (`-part(f1)`)، لأن اللي بيعدّي في الـ low بيمنع في الـ high.',
                'الـ band pass هو فرق فلترين: `part(f2) - part(f1)`، وده منطقي لأن الباند بين ترددين هو اللي بيعدّي بينهم.',
                'مثال الـ low pass عند `n = 1` و `f1 = 0.21875`: `part = 2(0.21875)·sin(2π·0.21875)/(2π·0.21875) = sin(2π·0.21875)/π = 0.31219`.',
            ],
        },
        { k: 'stage', t: 'بند ii و iv · design_fir' },
        {
            k: 'p',
            t: 'بتحوّل الـ specifications لمعاملات فلتر جاهزة، بالخطوات الأربعة بالترتيب.',
        },
        {
            k: 'code',
            t: 'def design_fir(spec):\n    fs = spec["fs"]\n    if fs <= 0 or spec["transition"] <= 0:\n        raise ValueError(\n            "Sampling frequency and"\n            " transition band must be"\n            " positive")\n    kind = spec["type"]\n    window, width = choose_window(\n        spec["attenuation"])\n\n    delta = spec["transition"] / fs\n    size = int(math.ceil(width / delta - 1e-9))\n    if size % 2 == 0:\n        size += 1\n\n    half = spec["transition"] / 2\n    if kind == "Low pass":\n        f1, f2 = (spec["fc"] + half) / fs, 0\n    elif kind == "High pass":\n        f1, f2 = (spec["fc"] - half) / fs, 0\n    elif kind == "Band pass":\n        f1 = (spec["f1"] - half) / fs\n        f2 = (spec["f2"] + half) / fs\n    else:\n        f1 = (spec["f1"] + half) / fs\n        f2 = (spec["f2"] - half) / fs\n    if kind in ("Band pass", "Band stop") \\\n            and f1 >= f2:\n        raise ValueError(\n            "F1 must be smaller than F2"\n            " (after adjusting with the"\n            " transition band)")\n    if f1 <= 0 or max(f1, f2) >= 0.5:\n        raise ValueError(\n            "The cut off frequencies must"\n            " stay between 0 and FS/2")\n\n    last = (size - 1) // 2\n    indices = []\n    samples = []\n    for n in range(-last, last + 1):\n        indices.append(n)\n        samples.append(\n            ideal_value(kind, n, f1, f2)\n            * window_value(window, n, size))\n\n    sig = Signal(kind + " FIR (" + window\n                 + ", N=" + str(size) + ")",\n                 indices, samples, 0, 0)\n    sig.window = window\n    sig.size = size\n    return sig',
        },
        {
            k: 'ul',
            items: [
                '`delta = transition / fs` هي عرض الـ transition مطبّع على `fs`. كل الترددات في التصميم لازم تبقى مطبّعة، ولو دخلت 500 على طول بدل 0.0625، الـ `N` هتطلع رقم صغير جدًا والفلتر مش هيشتغل.',
                '`- 1e-9` جوه الـ `ceil` بتمنع غلطة الفلوت: `5.5 / 0.0625` ممكن تطلع `88.00000000000001`، و`ceil` بتاعت الرقم ده تبقى 89 بدل 88. الطرح الصغير ده بيرجّعها 88 ويخلي الزيادة للفردي هي اللي تحصل.',
                '`if size % 2 == 0: size += 1` لأن التماثل حول نقطة واحدة محتاج `N` فردية (type 1). لو `N` زوجية، مركز الفلتر يبقى بين عينتين والـ linear phase يتغير.',
                '`half = transition / 2` وبعدها `fc + half` للـ low pass و `fc - half` للـ high pass: الـ window بتلوي الحافة وتوسّع الانتقال من الجهتين، فبنحط الـ cutoff في نص الـ transition.',
                'القسمة على `fs` بعد التعديل بتحوّل الترددات لوحدات مطبّعة، وده اللي `ideal_value` بتتوقعه.',
                'الفحص `f1 >= f2` في الـ band pass والـ band stop بيمسك حالة إن التعديل بنص الـ transition قلب ترتيب الترددين، والفحص `max(f1, f2) >= 0.5` بيمسك تردد طلع فوق `fs/2`.',
                'اللوب من `-last` لـ `last` هو اللي بيدي الـ indices سالبة وموجبة حوالين الصفر، وده اللي بيخلي المعاملات متماثلة (`h(-n) = h(n)`) و`apply_fir` تطلع أول index سالب.',
                '`kind = spec["type"]` هي اللي بتحدد الفرع، و`fs` بيتقرا من الـ spec نفسه، فالدالة مش بتاخد أي رقم من بره: كل اللي محتاجاه موجود في الملف اللي المستخدم كتبه.',
                '`if kind in ("Band pass", "Band stop") and f1 >= f2: raise` بتمسك الحالة اللي الـ transition band قلب فيها الترتيب: لو `f1 + TB/2` بقى أكبر من `f2 - TB/2` في band stop، مفيش نطاق توقف أصلاً، وبدل ما الفلتر يطلع غلط في صمت البرنامج بيقول السبب.',
                '`if f1 <= 0 or max(f1, f2) >= 0.5: raise` بتمنع ترددات بره المدى المسموح: 0.5 هي `fs/2` بعد التطبيع، وأي حاجة فوقها اسمها aliasing مش فلتر.',
                '`Signal(kind + " FIR (" + window + ", N=" + str(size) + ")", indices, samples, 0, 0)` بترجّع `h(n)` كإشارة فيها الـ indices والـ samples، فالفلتر بيتحفظ ويتعرض ويتحسب بيه بنفس أدوات الإشارات، واسمه بيقول نوعه وويندو وطوله.',
                '`sig.window` و`sig.size` بيتخزنوا على الإشارة نفسها عشان التقرير والرسم يقدروا يكتبوا `N` والـ window من غير ما يعيدوا الحساب.',
            ],
        },
        {
            k: 'note',
            title: 'الأرقام الأربعة اللي في المشروع',
            t: 'LPF: Hamming و `N = 53`، و `h(0) = 0.4375`. HPF: Blackman و `N = 89` (لأن `5.5/0.0625 = 88` زوجية). BPF: Blackman و `N = 111`، و `h(0) = 0.3`. BSF: Blackman و `N = 111`، و `h(0) = 0.9`. التست بيتأكد من الأربعة، ومن التماثل، ومن مجموع المعاملات.',
            tone: 'note',
        },
        { k: 'stage', t: 'بند 1 · apply_fir' },
        {
            k: 'p',
            t: 'بتطبّق الفلتر على الإشارة، وده convolution بين الإشارة والمعاملات.',
        },
        {
            k: 'code',
            t: 'def apply_fir(sig, coefficients):\n    result = convolve_signals(sig,\n                             coefficients)\n    result.name = sig.name + " filtered"\n    return result',
        },
        {
            k: 'ul',
            items: [
                'بتستخدم `convolve_signals` بتاعة Task 4 نفسها بدل ما تكتب convolution تاني، فالقانون موجود في مكان واحد.',
                'النتيجة طولها `400 + N - 1`: للـ LPF `400 + 53 - 1 = 452` عينة، وأول index فيها `0 + (-26) = -26`، وده مطابق لملف `ecg_low_pass_filtered.txt`.',
                'الاسم بيتغير لـ `filtered` بعد النداء، لأن `convolve_signals` بتسمي الناتج `X conv h`.',
                'مفيش أي معالجة زيادة بعد الـ convolution: الفلتر هو المعاملات، والتطبيق هو الـ convolution، وأي حاجة تانية (رسم أو حفظ) بتتعمل في الواجهة.',
            ],
        },
                { k: 'stage', t: 'خصائص مهمة (ممكن المعيد يسألك عليها)' },
                {
                    k: 'ul',
                    items: [
                        '`N` لازم فردية (type 1) عشان المعاملات تبقى متماثلة حول `(N-1)/2`، وده اللي بيدي linear phase: كل الترددات بتتأخر بنفس المقدار.',
                        'الـ window بتتاختار بالـ attenuation، و`N` بيتحسب من عرض الـ transition، والاتنين مستقلين: لو عايز transition أضيق، `N` بتكبر.',
                        'تعديل الـ cutoff بنص الـ transition مش اختياري: الـ window بتلوي الحافة وتوسّع الانتقال من الجهتين.',
                        '`hd(n)` المثالي طوله لا نهائي، والـ `N` بتاعة الفلتر محدودة، فالقص بيعمل ripples والـ window هي اللي بتقللها.',
                        'الـ FIR مستقر دايمًا لأن مفيش feedback، والتمن إنه محتاج `N` أكبر من الـ IIR لنفس المواصفات.',
                        'تطبيق الفلتر هو نفسه الـ convolution بتاع Task 4، فطول الخرج `400 + N − 1` وأول index `−(N−1)/2`.',
                    ],
                },
                { k: 'stage', t: 'إزاي تستخدمها من البرنامج' },
                {
                    k: 'ol',
                    items: [
                        '**Open...** وافتح `ecg400.txt` من فولدر `input`، واختاره في القايمة.',
                        '**Time Domain > FIR Filter...** بتفتح نافذة فيها Filter type و FS و FC و F1 و F2 و Stop band attenuation و Transition band.',
                        'دوس **Load specification file...** واختار `LPF_Filter_Specifications.txt` (أو HPF أو BPF أو BSF)، فالحقول بتتملى لوحدها. أو اكتب المواصفات بإيدك واختار النوع من القايمة.',
                        'دوس **OK**: بتظهر رسالة فيها الـ window و `N`، والمعاملات والإشارة المفلترة بيتضافوا للقايمة وبيترسموا.',
                        '**File > Save Selected Signal...** عشان تحفظ المعاملات في ملف txt (بيتحفظ في `results/`)، وقارنه باللي في `output/`.',
                    ],
                },
                { k: 'stage', t: 'اللي اتعدل في المشروع' },
                {
                    k: 'table',
                    head: ['الملف', 'التعديل'],
                    rows: [
                        ['fir_filter.py', 'ملف جديد فيه كل الحساب: `read_filter_spec` و `choose_window` و `window_value` و `ideal_value` و `design_fir` و `apply_fir`'],
                        ['app.py', 'عنصر **FIR Filter...** في قايمة Time Domain + كلاس `FIRDialog` + دالة `on_fir`'],
                        ['run_tests.py', 'اختبارات الأربع فلاتر: المعاملات مع ملفات الـ coefficients، والإشارة المفلترة مع ملفات الـ ECG، واختبارات الـ window و `N` و `h(0)`'],
                        ['CompareSignal.py', 'ملف المعيد، آخر نسخة'],
                        ['input/ و output/', '`LPF/HPF/BPF/BSF_Filter_Specifications.txt` و `ecg400.txt`، ومعاملات الأربع فلاتر والإشارات المفلترة'],
                    ],
                },
            ],
            fix: 'الفلتر بيتبني بأربع خطوات: window من الـ attenuation، N من الـ transition، cutoff مزحزح بنص الـ transition، وضرب في الـ window. والتطبيق convolution.',
        },
    ],
    gotchas: [
        'No module named matplotlib ← ناقص باكيج: pip install matplotlib numpy.',
        'No module named tkinter ← على لينكس: sudo apt install python3-tk.',
        'NameError ← غالبًا نسيت تضيف اسم الدالة في الـ import.',
        'رسالة "Select exactly one signal" ← الإشارة مش مختارة، لازم تبقى ملوّنة في القايمة.',
        'IndentationError ← المسافات: كل سطر جوه الدالة مزاح بنفس القدر.',
        'Test case failed, different length ← الطول غلط: المتوسط N - w + 1، والـ convolution N1 + N2 - 1، والإشارة المفلترة 400 + N - 1.',
        'Test case failed, different indices ← الأرقام صح والـ indices غلط: خد الـ indices من الدالة نفسها ومتصلّحهاش بإيدك.',
        'Test case failed, different values ← فرق أكبر من 0.01، أو تعديل على مكوّن من غير مرايته N - k.',
        'ValueError: Indices of ... must increase by 1 ← الإشارة الداخلة للـ convolution فيها فجوة في الـ indices.',
        'ValueError: This looks like a Word file ← الملف مش txt، انسخ المحتوى في ملف نصي جديد.',
        'ValueError: Stop band attenuation is too high (maximum is 74 dB) ← المطلوب أكبر من الـ Blackman، فمفيش window تكفي.',
        'ValueError: F1 must be smaller than F2 ← بعد تعديل الـ band pass بنص الـ transition الترتيب اتقلب.',
        'ValueError: The cut off frequencies must stay between 0 and FS/2 ← التعديل طلّع التردد برا المدى، راجع FS والـ transition.',
    ],
};
