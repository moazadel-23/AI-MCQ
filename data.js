// Source: attached "AI" PDF, Part 1 (MCQs 1-100). Format: [question, [A,B,C,D], correctLetter]
const RAW = [
["Artificial Intelligence primarily aims to:",["Replace all human thinking","Add intelligence to machines","Increase hardware speed","Reduce memory usage"],"B"],
["The field that studies how to make computers do tasks that require human intelligence is:",["Machine Theory","Artificial Intelligence","Mechatronics","Computational Design"],"B"],
["The term \"Artificial Intelligence\" was first introduced in:",["1960","1943","1956","1972"],"C"],
["AI systems are expected to:",["Follow pre-coded instructions only","Think and act rationally","Store more data than humans","Replace all software engineers"],"B"],
["A machine that mimics human intelligence is called:",["Robotic arm","Humanized computer","Intelligent agent","Neuro-machine"],"C"],
["AI is mainly concerned with:",["Human-like behavior","Biological systems","Hardware processing","Mechanical automation"],"A"],
["The main idea behind AI is:",["Creating systems that learn and reason","Building large datasets","Increasing hardware capacity","Reducing computation"],"A"],
["A machine that solves problems without human intervention is called:",["Autonomous system","Static system","Manual device","Deterministic machine"],"A"],
["One of the motivations for AI is:",["To remove all human roles","To create expensive systems","To perform tasks humans cannot do easily","To reduce software development"],"C"],
["AI differs from traditional programming because it:",["Uses fixed rules only","Learns from data and experiences","Eliminates the need for data","Works only on small machines"],"B"],
["Which of the following is a major branch of AI?",["Mathematical Logic","Natural Language Processing","Software Testing","Network Simulation"],"B"],
["The branch of AI that enables machines to understand human speech is:",["Computer Vision","NLP","Deep Learning","Cybernetics"],"B"],
["Machine Learning focuses on:",["Hard-coded rules","Learning from data","Reducing memory","Writing simple programs"],"B"],
["Expert Systems are designed to:",["Replace robots","Imitate a human expert's decision making","Play games only","Diagnose hardware issues"],"B"],
["Which AI branch deals with enabling computers to \"see\"?",["NLP","Robotics","Computer Vision","Bayesian Analysis"],"C"],
["Robotics integrates AI with:",["Graphics","Physical movement and sensors","Web development","Semiconductors"],"B"],
["The AI field that focuses on planning and achieving goals is:",["Problem Solving","ML","Vision","NLP"],"A"],
["Knowledge Representation is used to:",["Store data in tables","Encode facts about the world","Design websites","Compile code"],"B"],
["Machine Perception helps computers:",["Manipulate text","Understand sensory input","Create networks","Write HTML"],"B"],
["The branch combining neuroscience with AI models is known as:",["Neural Networks","Robotics","Natural Language Processing","Semantic Analysis"],"A"],
["Intelligence is generally defined as the ability to:",["Speak many languages","Think, learn, and adapt","Store large memory","Perform fast calculations"],"B"],
["Which of the following is NOT a characteristic of intelligence?",["Reasoning","Learning","Sensitivity to emotions","Hardware manufacturing"],"D"],
["A key component of AI that allows systems to improve performance over time is:",["Rule-based coding","Machine Learning","CPU processing","Database indexing"],"B"],
["Perception in AI involves:",["Writing rules","Understanding sensory input","Hardware configuration","Logical errors"],"B"],
["Reasoning helps AI to:",["Make logical decisions","Move objects","Compress data","Test hardware"],"A"],
["Problem solving in AI includes:",["Guessing outcomes","Searching for solutions","Removing memory","Printing data"],"B"],
["Learning from past experiences is known as:",["Generalization","Decomposition","Selection","Augmentation"],"A"],
["In AI, planning refers to:",["Data storage","Choosing actions to reach goals","Understanding languages","Interfacing with hardware"],"B"],
["An intelligent agent interacts with:",["Databases","Its environment","Users only","Code editors"],"B"],
["The cycle of an intelligent agent is:",["Input → Halt","Sense → Think → Act","Learn → Reset","Start → Stop"],"B"],
["The use of AI in medical diagnosis typically involves:",["Computer graphics","Expert systems","HTML processing","Hardware simulations"],"B"],
["Self-driving cars use AI primarily for:",["Entertainment systems","Customer support","Perception and decision-making","Social media integration"],"C"],
["Which application of AI involves understanding user requests in natural language?",["Robotics","NLP-based assistants","Network security","Data warehousing"],"B"],
["AI is used in finance mostly for:",["Making banknotes","Predictive analytics and fraud detection","ATM hardware design","Customer surveys"],"B"],
["Chatbots classify as:",["Pattern recognition systems","NLP applications","Hardware devices","Data mining tools"],"B"],
["Facial recognition uses:",["Robotics","Computer Vision","Software testing","Compiler design"],"B"],
["AI in agriculture helps mainly with:",["Server security","Climate prediction and crop analysis","Laser cutting","Increasing internet speed"],"B"],
["Recommendation systems (Netflix, YouTube) use:",["Guessing logic","Machine Learning algorithms","Manual suggestions","Database triggers"],"B"],
["AI-based intrusion detection systems (IDS) detect:",["Weather changes","Network attacks","Hardware failures","Programming errors"],"B"],
["AI in education can:",["Replace teachers","Personalize learning content","Change textbooks","Manufacture computers"],"B"],
["An AI technique aims to:",["Improve hardware performance","Make programs intelligent","Increase memory","Remove risk"],"B"],
["AI technique involves the use of knowledge that is:",["Accurate, complete, and quickly accessible","Hidden and unstructured","Random","Hardware dependent"],"A"],
["The term \"symbolic AI\" refers to:",["Neural computing","Manipulating knowledge in symbolic form","Data encryption","Hardware circuits"],"B"],
["Heuristic search means:",["Exhaustive search","Searching based on rules and experience","Random selection","Hardware mapping"],"B"],
["Which AI technique simulates the human brain?",["Expert systems","Neural networks","Decision tables","Semantic networks"],"B"],
["Knowledge representation deals with:",["Storing raw data","Encoding facts and rules","Building compilers","Designing circuits"],"B"],
["A \"production system\" refers to:",["Hardware assembler","System of rules (IF-THEN)","Image classifier","NLP toolkit"],"B"],
["One of the main goals of AI techniques is to:",["Make computations slow","Achieve generalization","Replace memory","Reduce algorithms"],"B"],
["Which of the following is a knowledge-based system?",["Prolog program","Expert system","Data storage unit","CPU management tool"],"B"],
["A good AI technique should:",["Be slow but accurate","Manipulate large knowledge efficiently","Use no memory","Avoid learning"],"B"],
["A problem in AI is defined by:",["Hardware limitations only","Initial state, goal state, and operators","Software licenses","Programming language used"],"B"],
["The \"state space\" refers to:",["Memory locations","All possible states a problem can be in","Hardware registers","File system"],"B"],
["A problem-solving agent:",["Ignores its environment","Uses search to reach a goal","Follows fixed responses only","Stores data without reasoning"],"B"],
["The initial state represents:",["The starting point of the agent","The final goal","System errors","Intermediate steps only"],"A"],
["Operators are:",["Hardware instructions","Actions that move the agent between states","Programming languages","Data structures"],"B"],
["The goal state represents:",["Unreachable states","Desired condition to be achieved","First possible outcome","Longest path"],"B"],
["A well-defined problem must have:",["Unknown operators","Clear states and actions","No constraints","Unclear goal"],"B"],
["Problem formulation means:",["Coding the solution","Describing the problem precisely","Writing pseudocode","Installing hardware"],"B"],
["In AI, a solution is:",["A path from initial to goal state","Hardware replacement","Memory dump","Bug-free code"],"A"],
["Problem-solving in AI relies heavily on:",["Search","Hardware speed","File systems","Screen resolution"],"A"],
["A state space consists of:",["Hardware memory","All possible configurations of the problem","Only goal states","Only initial states"],"B"],
["Search strategies are used to:",["Decrease data size","Explore state space efficiently","Generate random results","Change programming languages"],"B"],
["Uninformed search is also known as:",["Blind search","Directed search","Greedy search","Heuristic search"],"A"],
["Breadth-First Search (BFS) expands:",["Deepest node first","Most cost-effective node","The shallowest unexpanded node","Random nodes"],"C"],
["DFS is not optimal because:",["It uses a queue","It may get stuck in deep paths","It always expands the best path","It uses heuristics"],"B"],
["A heuristic function is used to:",["Guarantee optimality","Estimate cost to goal","Reset the agent","Reduce memory"],"B"],
["Greedy Best-First Search chooses the node that:",["Has lowest path cost","Appears closest to the goal","Is most recently visited","Has largest branching factor"],"B"],
["A search tree represents:",["All operations only","The exploration of the state space","Hardware structure","Database entries"],"B"],
["Uniform Cost Search expands the node with:",["Lowest heuristic value","Highest cost first","Lowest path cost","Most branches"],"C"],
["A solution path is:",["Random state sequence","A sequence of actions leading to the goal","A set of deleted states","A reversed search"],"B"],
["Graph search differs from tree search because it:",["Revisits nodes","Avoids revisiting already explored nodes","Uses hardware circuits","Searches randomly"],"B"],
["In graph search, the \"explored set\" stores:",["Nodes not allowed","Already visited states","Goal states","Operators"],"B"],
["A cycle in graph search can cause:",["Faster solutions","Infinite loops","Heuristic improvement","Data compression"],"B"],
["The branching factor refers to:",["The number of connected edges from a node","Amount of memory each node uses","CPU cycles needed","Depth of tree"],"A"],
["A weighted graph search considers:",["Only depth","Only parent nodes","Edge costs","Hardware loads"],"C"],
["Dijkstra's algorithm finds the:",["Longest path","Cheapest path","Deepest path","Random path"],"B"],
["In A* search, the evaluation function is:",["g(n)","h(n)","f(n) = g(n) + h(n)","Cost × heuristic"],"C"],
["A heuristic is admissible if it:",["Overestimates the optimal cost","Never overestimates the true cost","Never underestimates","Is always perfect"],"B"],
["Graph search is more efficient than tree search because it:",["Uses more memory","Does not expand repeated states","Expands all nodes","Ignores heuristics"],"B"],
["A search graph represents:",["Nodes as states and edges as actions","Hardware units","Memory allocation","Programming functions"],"A"],
["An algorithm must always:",["Use recursion","Be finite","Run in O(1)","Require heuristics"],"B"],
["Determinism in an algorithm means:",["It may produce different outputs","It produces the same output for a given input","It runs randomly","It ignores input"],"B"],
["Completeness means the algorithm:",["Always finds a solution if one exists","Stops early","Ignores optimality","Uses loops only"],"A"],
["An optimal algorithm:",["Guarantees the highest-cost solution","Always finds the least-cost solution","Uses random selection","Runs the fastest"],"B"],
["Time complexity measures:",["Hardware size","How fast a program executes","Memory allocation","AI accuracy"],"B"],
["Space complexity measures:",["CPU load","Memory used by the algorithm","Data loss","Number of nodes visited only"],"B"],
["An algorithm is effective if:",["Its steps can be performed exactly","It uses infinite operations","It runs without inputs","It changes hardware"],"A"],
["A \"well-defined\" algorithm must have:",["Precise instructions","Random instructions","Hardware commands","Changing steps"],"A"],
["A termination condition ensures that algorithms:",["Never stop","Stop after finite steps","Continue forever","Delete memory"],"B"],
["Algorithm correctness means:",["It runs without bugs","Output satisfies the specification","It uses minimum memory","All steps are long"],"B"],
["Knowledge Representation deals with:",["Storing raw memory","Structuring knowledge so machines can use it","Hardware design","Web development"],"B"],
["Declarative knowledge represents:",["How-to procedures","Facts about the world","Hardware connections","Graph algorithms"],"B"],
["Procedural knowledge represents:",["Static facts","Sequences and methods","Object memory","Images"],"B"],
["Semantic networks represent:",["Only images","Relationships between concepts","Rules only","Hardware data"],"B"],
["Frames in AI represent:",["Web pages","Structured knowledge with slots and fillers","ABC diagrams","Memory cycles"],"B"],
["The main requirement of knowledge representation is:",["Flexibility and efficiency","Fixed hardware mapping","Humans only interpret","No abstraction"],"A"],
["Inference refers to:",["Storing facts","Deduction of new facts from existing knowledge","Deleting old rules","Running compilers"],"B"],
["A knowledge base is:",["CPU instructions","A repository of facts and rules","Software memory","Algorithms only"],"B"],
["Logical representation uses:",["Propositional and predicate logic","Hardware signals","HTTP protocols","Random codes"],"A"],
["Good knowledge representation must be:",["Ambiguous","Expressive and unambiguous","Very slow","Hardware-only"],"B"]
];

const RAW_AR = [
["يهدف الذكاء الاصطناعي بشكل أساسي إلى:",["استبدال كل التفكير البشري","إضافة الذكاء إلى الآلات","زيادة سرعة العتاد (الهاردوير)","تقليل استهلاك الذاكرة"]],
["المجال الذي يدرس كيفية جعل الحواسيب تؤدي مهام تتطلب ذكاءً بشرياً هو:",["نظرية الآلات","الذكاء الاصطناعي","الميكاترونيكس","التصميم الحاسوبي"]],
["تم تقديم مصطلح \"الذكاء الاصطناعي\" لأول مرة في عام:",["1960","1943","1956","1972"]],
["يُتوقع من أنظمة الذكاء الاصطناعي أن:",["تتبع التعليمات المبرمجة مسبقاً فقط","تفكر وتتصرف بعقلانية","تخزن بيانات أكثر من البشر","تستبدل جميع مهندسي البرمجيات"]],
["الآلة التي تحاكي الذكاء البشري تُسمى:",["ذراع روبوتية","حاسوب مؤنسن","وكيل ذكي (Intelligent Agent)","آلة عصبية"]],
["يهتم الذكاء الاصطناعي بشكل رئيسي بـ:",["السلوك الشبيه بالبشر","الأنظمة البيولوجية","معالجة العتاد (الهاردوير)","الأتمتة الميكانيكية"]],
["الفكرة الرئيسية وراء الذكاء الاصطناعي هي:",["إنشاء أنظمة تتعلم وتستنتج","بناء مجموعات بيانات ضخمة","زيادة سعة العتاد (الهاردوير)","تقليل العمليات الحسابية"]],
["الآلة التي تحل المشكلات دون تدخل بشري تُسمى:",["نظام مستقل (Autonomous System)","نظام ثابت","جهاز يدوي","آلة حتمية"]],
["أحد دوافع الذكاء الاصطناعي هو:",["إلغاء جميع الأدوار البشرية","إنشاء أنظمة باهظة الثمن","أداء مهام لا يستطيع البشر القيام بها بسهولة","تقليل تطوير البرمجيات"]],
["يختلف الذكاء الاصطناعي عن البرمجة التقليدية لأنه:",["يستخدم قواعد ثابتة فقط","يتعلم من البيانات والتجارب","يلغي الحاجة إلى البيانات","يعمل على الأجهزة الصغيرة فقط"]],
["أي مما يلي يُعد فرعاً رئيسياً من فروع الذكاء الاصطناعي؟",["المنطق الرياضي","معالجة اللغة الطبيعية (NLP)","اختبار البرمجيات","محاكاة الشبكات"]],
["فرع الذكاء الاصطناعي الذي يمكّن الآلات من فهم كلام البشر هو:",["الرؤية الحاسوبية (Computer Vision)","معالجة اللغة الطبيعية (NLP)","التعلم العميق (Deep Learning)","السيبرنطيقا (Cybernetics)"]],
["يركز تعلم الآلة (Machine Learning) على:",["القواعد المبرمجة الثابتة","التعلم من البيانات","تقليل الذاكرة","كتابة برامج بسيطة"]],
["صُممت الأنظمة الخبيرة (Expert Systems) لـ:",["استبدال الروبوتات","محاكاة اتخاذ القرار لدى الخبير البشري","لعب الألعاب فقط","تشخيص أعطال العتاد"]],
["أي فرع من الذكاء الاصطناعي يهتم بتمكين الحواسيب من \"الرؤية\"؟",["معالجة اللغة الطبيعية (NLP)","الروبوتات","الرؤية الحاسوبية (Computer Vision)","التحليل البايزي"]],
["يدمج علم الروبوتات الذكاء الاصطناعي مع:",["الرسوميات","الحركة الفيزيائية والمستشعرات","تطوير الويب","أشباه الموصلات"]],
["مجال الذكاء الاصطناعي الذي يركز على التخطيط وتحقيق الأهداف هو:",["حل المشكلات (Problem Solving)","تعلم الآلة (ML)","الرؤية","معالجة اللغة الطبيعية (NLP)"]],
["يُستخدم تمثيل المعرفة (Knowledge Representation) لـ:",["تخزين البيانات في جداول","ترميز الحقائق حول العالم","تصميم المواقع الإلكترونية","ترجمة الشيفرة البرمجية (Compile)"]],
["يساعد الإدراك الآلي (Machine Perception) الحواسيب على:",["معالجة النصوص","فهم المدخلات الحسية","إنشاء الشبكات","كتابة HTML"]],
["الفرع الذي يجمع بين علم الأعصاب ونماذج الذكاء الاصطناعي يُعرف بـ:",["الشبكات العصبية (Neural Networks)","الروبوتات","معالجة اللغة الطبيعية","التحليل الدلالي"]],
["يُعرَّف الذكاء عموماً بأنه القدرة على:",["التحدث بعدة لغات","التفكير والتعلم والتكيف","تخزين ذاكرة كبيرة","إجراء عمليات حسابية سريعة"]],
["أي مما يلي ليس من خصائص الذكاء؟",["الاستدلال (التفكير المنطقي)","التعلم","الحساسية للمشاعر","تصنيع العتاد (الهاردوير)"]],
["أحد المكونات الأساسية للذكاء الاصطناعي التي تسمح للأنظمة بتحسين أدائها بمرور الوقت هو:",["البرمجة القائمة على القواعد","تعلم الآلة (Machine Learning)","معالجة وحدة المعالجة المركزية (CPU)","فهرسة قواعد البيانات"]],
["يتضمن الإدراك (Perception) في الذكاء الاصطناعي:",["كتابة القواعد","فهم المدخلات الحسية","تهيئة العتاد (الهاردوير)","الأخطاء المنطقية"]],
["يساعد الاستدلال (Reasoning) الذكاء الاصطناعي على:",["اتخاذ قرارات منطقية","تحريك الأجسام","ضغط البيانات","اختبار العتاد"]],
["يشمل حل المشكلات في الذكاء الاصطناعي:",["تخمين النتائج","البحث عن الحلول","إزالة الذاكرة","طباعة البيانات"]],
["التعلم من التجارب السابقة يُعرف بـ:",["التعميم (Generalization)","التفكيك (Decomposition)","الاختيار (Selection)","التعزيز/الزيادة (Augmentation)"]],
["في الذكاء الاصطناعي، يشير التخطيط (Planning) إلى:",["تخزين البيانات","اختيار الإجراءات للوصول إلى الأهداف","فهم اللغات","التواصل مع العتاد"]],
["يتفاعل الوكيل الذكي (Intelligent Agent) مع:",["قواعد البيانات","بيئته","المستخدمين فقط","محررات الأكواد"]],
["دورة عمل الوكيل الذكي هي:",["إدخال ← توقف","استشعار ← تفكير ← تصرف (Sense → Think → Act)","تعلم ← إعادة ضبط","بدء ← إيقاف"]],
["يتضمن استخدام الذكاء الاصطناعي في التشخيص الطبي عادةً:",["رسوميات الحاسوب","الأنظمة الخبيرة (Expert Systems)","معالجة HTML","محاكاة العتاد"]],
["تستخدم السيارات ذاتية القيادة الذكاء الاصطناعي بشكل أساسي لـ:",["أنظمة الترفيه","دعم العملاء","الإدراك واتخاذ القرار","التكامل مع وسائل التواصل الاجتماعي"]],
["أي تطبيق من تطبيقات الذكاء الاصطناعي يتضمن فهم طلبات المستخدم باللغة الطبيعية؟",["الروبوتات","المساعدات القائمة على معالجة اللغة الطبيعية (NLP)","أمن الشبكات","مستودعات البيانات"]],
["يُستخدم الذكاء الاصطناعي في المجال المالي غالباً لـ:",["صناعة الأوراق النقدية","التحليلات التنبؤية واكتشاف الاحتيال","تصميم عتاد أجهزة الصراف الآلي","استطلاعات آراء العملاء"]],
["تُصنَّف روبوتات المحادثة (Chatbots) على أنها:",["أنظمة التعرف على الأنماط","تطبيقات معالجة اللغة الطبيعية (NLP)","أجهزة عتادية","أدوات تنقيب البيانات"]],
["يستخدم التعرف على الوجوه:",["الروبوتات","الرؤية الحاسوبية (Computer Vision)","اختبار البرمجيات","تصميم المترجمات (Compilers)"]],
["يساعد الذكاء الاصطناعي في الزراعة بشكل رئيسي في:",["أمن الخوادم","التنبؤ بالمناخ وتحليل المحاصيل","القطع بالليزر","زيادة سرعة الإنترنت"]],
["تستخدم أنظمة التوصية (مثل نتفليكس ويوتيوب):",["منطق التخمين","خوارزميات تعلم الآلة","الاقتراحات اليدوية","مشغلات قواعد البيانات (Triggers)"]],
["تكتشف أنظمة كشف التسلل القائمة على الذكاء الاصطناعي (IDS):",["التغيرات الجوية","الهجمات الشبكية","أعطال العتاد","الأخطاء البرمجية"]],
["يمكن للذكاء الاصطناعي في التعليم أن:",["يستبدل المعلمين","يُخصّص محتوى التعلم حسب كل طالب","يغيّر الكتب الدراسية","يصنّع الحواسيب"]],
["تهدف تقنية الذكاء الاصطناعي إلى:",["تحسين أداء العتاد","جعل البرامج ذكية","زيادة الذاكرة","إزالة المخاطر"]],
["تتضمن تقنية الذكاء الاصطناعي استخدام معرفة تكون:",["دقيقة وكاملة وسريعة الوصول","مخفية وغير مهيكلة","عشوائية","معتمدة على العتاد"]],
["يشير مصطلح \"الذكاء الاصطناعي الرمزي\" (Symbolic AI) إلى:",["الحوسبة العصبية","معالجة المعرفة في صورة رمزية","تشفير البيانات","الدوائر العتادية"]],
["يعني البحث الاستدلالي/الإرشادي (Heuristic Search):",["البحث الشامل","البحث اعتماداً على القواعد والخبرة","الاختيار العشوائي","تخطيط العتاد"]],
["أي تقنية من تقنيات الذكاء الاصطناعي تحاكي الدماغ البشري؟",["الأنظمة الخبيرة","الشبكات العصبية","جداول القرار","الشبكات الدلالية"]],
["يهتم تمثيل المعرفة بـ:",["تخزين البيانات الخام","ترميز الحقائق والقواعد","بناء المترجمات","تصميم الدوائر الإلكترونية"]],
["يشير \"نظام الإنتاج\" (Production System) إلى:",["مجمّع العتاد","نظام من القواعد (إذا - فإن / IF-THEN)","مصنّف صور","أدوات معالجة اللغة الطبيعية"]],
["أحد الأهداف الرئيسية لتقنيات الذكاء الاصطناعي هو:",["إبطاء العمليات الحسابية","تحقيق التعميم (Generalization)","استبدال الذاكرة","تقليل الخوارزميات"]],
["أي مما يلي يُعد نظاماً قائماً على المعرفة؟",["برنامج بلغة Prolog","النظام الخبير (Expert System)","وحدة تخزين بيانات","أداة إدارة المعالج (CPU)"]],
["يجب أن تتميز تقنية الذكاء الاصطناعي الجيدة بأنها:",["بطيئة ولكن دقيقة","تتعامل مع المعرفة الكبيرة بكفاءة","لا تستخدم أي ذاكرة","تتجنب التعلم"]],
["تُعرَّف المشكلة في الذكاء الاصطناعي من خلال:",["قيود العتاد فقط","الحالة الابتدائية، وحالة الهدف، والمؤثرات (الإجراءات)","تراخيص البرمجيات","لغة البرمجة المستخدمة"]],
["يشير \"فضاء الحالات\" (State Space) إلى:",["مواقع الذاكرة","جميع الحالات الممكنة التي يمكن أن تكون عليها المشكلة","سجلات العتاد (Registers)","نظام الملفات"]],
["الوكيل القادر على حل المشكلات (Problem-Solving Agent):",["يتجاهل بيئته","يستخدم البحث للوصول إلى الهدف","يتبع استجابات ثابتة فقط","يخزن البيانات دون استدلال"]],
["تمثل الحالة الابتدائية (Initial State):",["نقطة البداية للوكيل","الهدف النهائي","أخطاء النظام","الخطوات الوسيطة فقط"]],
["المؤثرات (Operators) هي:",["تعليمات العتاد","الإجراءات التي تنقل الوكيل بين الحالات","لغات البرمجة","هياكل البيانات"]],
["تمثل حالة الهدف (Goal State):",["حالات لا يمكن الوصول إليها","الحالة المرغوب تحقيقها","أول نتيجة ممكنة","أطول مسار"]],
["يجب أن تحتوي المشكلة المحددة جيداً على:",["مؤثرات غير معروفة","حالات وإجراءات واضحة","عدم وجود قيود","هدف غير واضح"]],
["تعني صياغة المشكلة (Problem Formulation):",["كتابة كود الحل","وصف المشكلة بدقة","كتابة الشيفرة الوهمية (Pseudocode)","تثبيت العتاد"]],
["في الذكاء الاصطناعي، الحل هو:",["مسار من الحالة الابتدائية إلى حالة الهدف","استبدال العتاد","تفريغ الذاكرة","كود خالٍ من الأخطاء"]],
["يعتمد حل المشكلات في الذكاء الاصطناعي بشكل كبير على:",["البحث (Search)","سرعة العتاد","أنظمة الملفات","دقة الشاشة"]],
["يتكون فضاء الحالات (State Space) من:",["ذاكرة العتاد","جميع التهيئات/الأوضاع الممكنة للمشكلة","حالات الهدف فقط","الحالات الابتدائية فقط"]],
["تُستخدم استراتيجيات البحث لـ:",["تقليل حجم البيانات","استكشاف فضاء الحالات بكفاءة","توليد نتائج عشوائية","تغيير لغات البرمجة"]],
["يُعرف البحث غير المُوجَّه (Uninformed Search) أيضاً باسم:",["البحث الأعمى (Blind Search)","البحث المُوجَّه","البحث الجشع (Greedy Search)","البحث الاستدلالي (Heuristic Search)"]],
["يقوم البحث بالعرض أولاً (BFS) بتوسيع:",["أعمق عقدة أولاً","العقدة الأقل تكلفة","أقل عقدة غير موسّعة عمقاً (الأقرب للجذر)","عقد عشوائية"]],
["البحث بالعمق أولاً (DFS) ليس مثالياً (Optimal) لأنه:",["يستخدم طابوراً (Queue)","قد يعلق في مسارات عميقة","يوسّع دائماً أفضل مسار","يستخدم دوال استدلالية"]],
["تُستخدم الدالة الاستدلالية (Heuristic Function) لـ:",["ضمان المثالية","تقدير التكلفة للوصول إلى الهدف","إعادة ضبط الوكيل","تقليل الذاكرة"]],
["يختار البحث الجشع للأفضل أولاً (Greedy Best-First Search) العقدة التي:",["لها أقل تكلفة مسار","تبدو الأقرب إلى الهدف","تمت زيارتها مؤخراً","لها أكبر معامل تفرع"]],
["تمثل شجرة البحث (Search Tree):",["جميع العمليات فقط","استكشاف فضاء الحالات","بنية العتاد","مدخلات قاعدة البيانات"]],
["يوسّع البحث ذو التكلفة الموحدة (Uniform Cost Search) العقدة ذات:",["أقل قيمة استدلالية","أعلى تكلفة أولاً","أقل تكلفة مسار","أكبر عدد من الفروع"]],
["مسار الحل (Solution Path) هو:",["تسلسل عشوائي للحالات","تسلسل من الإجراءات يؤدي إلى الهدف","مجموعة من الحالات المحذوفة","بحث معكوس"]],
["يختلف بحث الرسم البياني (Graph Search) عن بحث الشجرة (Tree Search) لأنه:",["يعيد زيارة العقد","يتجنب إعادة زيارة العقد التي تم استكشافها بالفعل","يستخدم دوائر عتادية","يبحث بشكل عشوائي"]],
["في بحث الرسم البياني، تخزن \"مجموعة المستكشفات\" (Explored Set):",["العقد غير المسموح بها","الحالات التي تمت زيارتها بالفعل","حالات الهدف","المؤثرات"]],
["قد تتسبب الدورة/الحلقة (Cycle) في بحث الرسم البياني في:",["حلول أسرع","حلقات لا نهائية (Infinite Loops)","تحسين الاستدلال","ضغط البيانات"]],
["يشير معامل التفرع (Branching Factor) إلى:",["عدد الحواف/الفروع المتصلة بعقدة ما","مقدار الذاكرة التي تستخدمها كل عقدة","دورات المعالج المطلوبة","عمق الشجرة"]],
["يأخذ بحث الرسم البياني الموزون (Weighted Graph Search) في الاعتبار:",["العمق فقط","العقد الأب فقط","تكاليف الحواف (Edge Costs)","أحمال العتاد"]],
["تجد خوارزمية ديكسترا (Dijkstra):",["أطول مسار","أقل مسار تكلفة (الأرخص)","أعمق مسار","مساراً عشوائياً"]],
["في بحث A*، دالة التقييم هي:",["g(n)","h(n)","f(n) = g(n) + h(n)","التكلفة × القيمة الاستدلالية"]],
["تكون الدالة الاستدلالية مقبولة (Admissible) إذا كانت:",["تبالغ في تقدير التكلفة المثلى","لا تبالغ أبداً في تقدير التكلفة الحقيقية","لا تقلل أبداً من التقدير","مثالية دائماً"]],
["بحث الرسم البياني أكثر كفاءة من بحث الشجرة لأنه:",["يستخدم ذاكرة أكبر","لا يوسّع الحالات المكررة","يوسّع جميع العقد","يتجاهل الدوال الاستدلالية"]],
["يمثل رسم البحث البياني (Search Graph):",["العقد كحالات والحواف كإجراءات","وحدات العتاد","تخصيص الذاكرة","الدوال البرمجية"]],
["يجب أن تكون الخوارزمية دائماً:",["تستخدم التكرار الذاتي (Recursion)","منتهية (تتوقف بعد عدد محدود من الخطوات)","تعمل بزمن O(1)","تتطلب دوال استدلالية"]],
["تعني الحتمية (Determinism) في الخوارزمية أنها:",["قد تنتج مخرجات مختلفة","تنتج نفس المخرج لنفس المدخل المعطى","تعمل بشكل عشوائي","تتجاهل المدخلات"]],
["يعني الاكتمال (Completeness) أن الخوارزمية:",["تجد حلاً دائماً إذا كان هناك حل موجود","تتوقف مبكراً","تتجاهل المثالية","تستخدم الحلقات فقط"]],
["الخوارزمية المثالية (Optimal Algorithm):",["تضمن الحل الأعلى تكلفة","تجد دائماً الحل الأقل تكلفة","تستخدم الاختيار العشوائي","تعمل بأسرع وقت"]],
["يقيس التعقيد الزمني (Time Complexity):",["حجم العتاد","مدى سرعة تنفيذ البرنامج","تخصيص الذاكرة","دقة الذكاء الاصطناعي"]],
["يقيس التعقيد المكاني (Space Complexity):",["حمل المعالج (CPU)","الذاكرة المستخدمة بواسطة الخوارزمية","فقدان البيانات","عدد العقد التي تمت زيارتها فقط"]],
["تكون الخوارزمية فعّالة (Effective) إذا:",["أمكن تنفيذ خطواتها بدقة وبشكل عملي","استخدمت عمليات لا نهائية","عملت دون مدخلات","غيّرت العتاد"]],
["يجب أن تحتوي الخوارزمية \"المحددة جيداً\" (Well-defined) على:",["تعليمات دقيقة وواضحة","تعليمات عشوائية","أوامر عتادية","خطوات متغيرة"]],
["يضمن شرط التوقف (Termination Condition) أن الخوارزميات:",["لا تتوقف أبداً","تتوقف بعد عدد محدود من الخطوات","تستمر إلى الأبد","تحذف الذاكرة"]],
["تعني صحة الخوارزمية (Algorithm Correctness):",["أنها تعمل دون أخطاء برمجية","أن المخرجات تحقق المواصفات المطلوبة","أنها تستخدم أقل قدر من الذاكرة","أن جميع الخطوات طويلة"]],
["يهتم تمثيل المعرفة (Knowledge Representation) بـ:",["تخزين الذاكرة الخام","هيكلة المعرفة بحيث تستطيع الآلات استخدامها","تصميم العتاد","تطوير الويب"]],
["تمثل المعرفة التصريحية (Declarative Knowledge):",["إجراءات كيفية التنفيذ","حقائق حول العالم","توصيلات العتاد","خوارزميات الرسوم البيانية"]],
["تمثل المعرفة الإجرائية (Procedural Knowledge):",["الحقائق الثابتة","التسلسلات والطرق (كيفية الأداء)","ذاكرة الكائنات","الصور"]],
["تمثل الشبكات الدلالية (Semantic Networks):",["الصور فقط","العلاقات بين المفاهيم","القواعد فقط","بيانات العتاد"]],
["تمثل الأُطُر (Frames) في الذكاء الاصطناعي:",["صفحات الويب","معرفة مهيكلة تحتوي على خانات وقيم (Slots & Fillers)","مخططات ABC","دورات الذاكرة"]],
["المتطلب الرئيسي لتمثيل المعرفة هو:",["المرونة والكفاءة","ربط ثابت بالعتاد","تفسيرها من قبل البشر فقط","عدم وجود تجريد"]],
["يشير الاستدلال/الاستنتاج (Inference) إلى:",["تخزين الحقائق","استنتاج حقائق جديدة من المعرفة الموجودة","حذف القواعد القديمة","تشغيل المترجمات"]],
["قاعدة المعرفة (Knowledge Base) هي:",["تعليمات المعالج (CPU)","مستودع للحقائق والقواعد","ذاكرة البرمجيات","خوارزميات فقط"]],
["يستخدم التمثيل المنطقي (Logical Representation):",["منطق القضايا ومنطق المحمولات (Propositional & Predicate Logic)","إشارات العتاد","بروتوكولات HTTP","أكواد عشوائية"]],
["يجب أن يكون تمثيل المعرفة الجيد:",["غامضاً","معبّراً وواضحاً غير غامض","بطيئاً جداً","مقتصراً على العتاد فقط"]]
];

const QUESTIONS = RAW.map((r, i) => ({
  id: i + 1,
  text: r[0],
  textAr: RAW_AR[i] ? RAW_AR[i][0] : "",
  options: r[1].map((t, j) => ({ letter: "ABCD"[j], text: t, textAr: RAW_AR[i] ? RAW_AR[i][1][j] : "" })),
  answer: r[2],
  explanation: null // the source file provides no per-question explanations for the MCQs
}));

// Source: attached "AI" PDF, BONUS EXAM (Pages 20-24) — Solved with explanations & Arabic translations
const BONUS_RAW_A = [
  [
    "Which of the following best describes an autonomous AI agent?",
    [
      "One that works without sensors",
      "One that can operate independently in an environment",
      "One that only follows manual instructions",
      "One that ignores performance measures"
    ],
    "B",
    "An autonomous agent relies on its own perceptions and experience to operate independently in its environment without constant human intervention.",
    "يعتمد الوكيل المستقل على إدراكه وتجاربه للعمل بشكل مستقل داخل بيئته دون الحاجة إلى تدخل بشري مستمر."
  ],
  [
    "Which branch of AI focuses on enabling computers to detect and interpret human emotions in speech?",
    [
      "Neural networks",
      "Affective computing",
      "Computer vision",
      "Robotics"
    ],
    "B",
    "Affective computing (Emotion AI) focuses on detecting, interpreting, and responding to human emotions from speech, text, or facial cues.",
    "الحوسبة العاطفية (Affective Computing) هي فرع الذكاء الاصطناعي المختص باكتشاف المشاعر البشرية وتفسيرها من الكلام أو النص أو تعبيرات الوجه."
  ],
  [
    "Which element is NOT part of the agent function?",
    [
      "Sensors",
      "Actuators",
      "Performance measure",
      "Hardware clock speed"
    ],
    "D",
    "Sensors, actuators, and performance measures are core elements of agent design (PEAS), whereas hardware clock speed is a low-level hardware specification.",
    "المستشعرات والمشغّلات ومقياس الأداء عناصر أساسية في تصميم الوكيل (PEAS)، بينما سرعة ساعة المعالج مواصفة عتادية وليست جزءاً من دالة الوكيل."
  ],
  [
    "Goal-based agents differ from simple reflex agents because they:",
    [
      "Ignore the goal state",
      "Consider future consequences of actions",
      "React only to immediate stimuli",
      "Cannot use search"
    ],
    "B",
    "Simple reflex agents react only to the current percept using condition-action rules, while goal-based agents use search and planning to evaluate future consequences of actions.",
    "الوكيل الانعكاسي البسيط يستجيب للمُدرَك الحالي فقط، أما الوكيل القائم على الأهداف فيأخذ في الاعتبار النتائج المستقبلية لأفعاله لتحقيق الهدف."
  ],
  [
    "In problem-solving, a successor function defines:",
    [
      "The initial condition",
      "The actions available from a state",
      "The cost of reaching the goal",
      "The number of paths"
    ],
    "B",
    "A successor function takes a state and returns the set of valid actions available from that state along with the resulting next states.",
    "تحدد دالة التابع (Successor Function) الإجراءات المتاحة انطلاقاً من حالة معينة والحالات التالية الناتجة عنها."
  ],
  [
    "Which search strategy uses both heuristic value and path cost?",
    [
      "Greedy search",
      "DFS",
      "A* search",
      "Random search"
    ],
    "C",
    "A* search uses f(n) = g(n) + h(n), combining the path cost so far g(n) with the heuristic estimate to the goal h(n).",
    "يستخدم بحث A* دالة التقييم f(n) = g(n) + h(n) التي تجمع بين تكلفة المسار الفعلية g(n) والقيمة الاستدلالية h(n)."
  ],
  [
    "Which type of learning requires labeled data?",
    [
      "Reinforcement learning",
      "Supervised learning",
      "Unsupervised learning",
      "Evolutionary learning"
    ],
    "B",
    "Supervised learning trains models on labeled input-output pairs so the system can predict labels for unseen inputs.",
    "يعتمد التعلم الخاضع للإشراف (Supervised Learning) على بيانات مُعنونة (مدخلات مع مخرجاتها الصحيحة) لتدريب النموذج على التنبؤ."
  ],
  [
    "In knowledge representation, \"expressiveness\" means:",
    [
      "The system must use minimal memory",
      "The representation can capture complex relationships",
      "The knowledge must be vague",
      "Only numeric data can be used"
    ],
    "B",
    "Expressiveness measures how richly and accurately a knowledge representation formalism can capture complex facts, concepts, and relationships.",
    "تعني القوة التعبيرية (Expressiveness) قدرة نظام تمثيل المعرفة على التعبير عن الحقائق والعلاقات المعقدة بدقة ووضوح."
  ],
  [
    "A node is expanded when:",
    [
      "It is evaluated but not removed",
      "It is removed from the frontier and its successors are generated",
      "It becomes the goal",
      "It reaches maximum depth"
    ],
    "B",
    "Expanding a node removes it from the frontier (open list) and applies the successor function to generate all of its child nodes.",
    "توسيع العقدة يعني إزالتها من قائمة الحدود (Frontier) وتوليد جميع العقد التابعة لها باستخدام دالة التابع."
  ],
  [
    "The main role of the \"transition model\" is to describe:",
    [
      "How operators transform one state into another",
      "The initial configuration",
      "The cost of the path",
      "The memory required"
    ],
    "A",
    "The transition model RESULT(s, a) specifies the new state produced when a specific operator/action is applied to a state.",
    "يصف نموذج الانتقال (Transition Model) كيفية تحويل المؤثرات/الإجراءات لحالة معينة إلى حالة أخرى."
  ],
  [
    "A knowledge-based system must include:",
    [
      "A knowledge base and an inference engine",
      "A neural network and sensors",
      "A compiler",
      "A genetic algorithm"
    ],
    "A",
    "Every knowledge-based system (KBS) consists of a Knowledge Base (facts and rules) and an Inference Engine (reasoning mechanism).",
    "يتكون أي نظام قائم على المعرفة أساساً من قاعدة معرفة (Knowledge Base) ومحرك استدلال (Inference Engine)."
  ],
  [
    "Which best describes the frame problem in AI?",
    [
      "Choosing the largest frame size",
      "Determining what changes and what remains unchanged after an action",
      "Representing pictures",
      "Selecting the shortest path"
    ],
    "B",
    "The frame problem is the challenge of efficiently representing the effects of actions without explicitly stating every unaffected fact in the world.",
    "مشكلة الإطار (Frame Problem) هي تحدي تحديد ما يتغير وما يبقى ثابتاً دون تغيير في البيئة بعد تنفيذ إجراء معين دون كتابة عدد هائل من القواعد."
  ],
  [
    "Semantic networks are mainly used to represent:",
    [
      "Statistical data",
      "Concepts and their relationships",
      "Hardware functions",
      "Memory limitations"
    ],
    "B",
    "Semantic networks use graphs where nodes denote concepts/objects and labeled edges denote relationships (such as is-a and has-a).",
    "تُستخدم الشبكات الدلالية لتمثيل المفاهيم كعُقد والعلاقات بينها كروابط/حواف موجهة (مثل is-a و has-a)."
  ],
  [
    "A rational agent selects actions that:",
    [
      "Minimize time always",
      "Maximize expected performance",
      "Explore the largest state space",
      "Use the smallest number of operators"
    ],
    "B",
    "A rational agent chooses the action expected to maximize its performance measure given its percept history and knowledge.",
    "يختار الوكيل العقلاني الإجراءات التي تُعظّم مقياس الأداء المتوقع بناءً على ما أدركه ومعرفته."
  ],
  [
    "A property of uninformed search is that it:",
    [
      "Requires no domain knowledge",
      "Always uses heuristics",
      "Guarantees optimal solutions",
      "Uses semantic rules"
    ],
    "A",
    "Uninformed (blind) search algorithms only use the problem definition and require no domain-specific heuristic information.",
    "لا يتطلب البحث غير المُوجَّه (الأعمى) أي معرفة إضافية خاصة بالمجال أو دوال استدلالية، بل يعتمد على تعريف المشكلة فقط."
  ],
  [
    "In AI, noise typically refers to:",
    [
      "Hardware sound levels",
      "Irrelevant or incorrect data in perception",
      "Memory overflow",
      "Unused operators"
    ],
    "B",
    "Noise refers to random errors, distortions, or irrelevant/corrupted information in sensor inputs or training datasets.",
    "يشير الضجيج (Noise) في الذكاء الاصطناعي إلى البيانات الخاطئة أو المشوَّشة أو غير ذات الصلة في الإدراك أو مجموعات البيانات."
  ],
  [
    "Which AI system relies heavily on perception-action cycles?",
    [
      "Expert systems",
      "Reactive robots",
      "Knowledge-based systems",
      "NLP chatbots"
    ],
    "B",
    "Reactive robots operate via tight, continuous perception-action loops that map sensor readings directly into physical responses.",
    "تعتمد الروبوتات التفاعلية (Reactive Robots) بشكل كبير على دورات مستمرة وسريعة من الإدراك الحسي والاستجابة الفورية."
  ],
  [
    "A node's evaluation function in greedy search depends on:",
    [
      "g(n)",
      "h(n)",
      "f(n)",
      "Path depth only"
    ],
    "B",
    "Greedy Best-First Search evaluates each node solely by its heuristic estimate to the goal: f(n) = h(n).",
    "تعتمد دالة التقييم في البحث الجشع (Greedy Search) على الدالة الاستدلالية h(n) فقط لتقدير القرب من الهدف."
  ],
  [
    "Which machine learning approach tries to identify hidden structure?",
    [
      "Reinforcement learning",
      "Supervised learning",
      "Unsupervised learning",
      "Deep reasoning"
    ],
    "C",
    "Unsupervised learning discovers hidden patterns, clusters, and underlying structure in unlabeled data.",
    "يسعى التعلم غير الخاضع للإشراف (Unsupervised Learning) إلى اكتشاف الأنماط والبنية الخفية داخل البيانات غير المُعنونة."
  ],
  [
    "A search algorithm is complete if it:",
    [
      "Finds the least-cost solution",
      "Finds the deepest solution",
      "Finds a solution if one exists",
      "Expands all nodes"
    ],
    "C",
    "Completeness guarantees that the search algorithm will always find a valid solution whenever at least one solution exists.",
    "يكون البحث مكتملاً (Complete) إذا كان يضمن العثور على حل دائماً طالما أن هناك حلاً موجوداً بالفعل."
  ]
];

const BONUS_RAW_A_AR = [
  ["أي مما يلي يصف الوكيل الذكي المستقل (Autonomous AI Agent) بأفضل شكل؟",["وكيل يعمل بدون مستشعرات","وكيل يمكنه العمل بشكل مستقل في بيئته","وكيل يتبع التعليمات اليدوية فقط","وكيل يتجاهل مقاييس الأداء"]],
  ["أي فرع من الذكاء الاصطناعي يركز على تمكين الحواسيب من اكتشاف وتفسير المشاعر البشرية في الكلام؟",["الشبكات العصبية","الحوسبة العاطفية (Affective Computing)","الرؤية الحاسوبية","الروبوتات"]],
  ["أي عنصر مما يلي ليس جزءاً من دالة/تصميم الوكيل (Agent Function)؟",["المستشعرات (Sensors)","المشغّلات (Actuators)","مقياس الأداء (Performance Measure)","سرعة ساعة المعالج (Hardware Clock Speed)"]],
  ["يختلف الوكيل القائم على الأهداف (Goal-based) عن الوكيل الانعكاسي البسيط (Simple Reflex) لأنه:",["يتجاهل حالة الهدف","يأخذ في الاعتبار النتائج المستقبلية للأفعال","يستجيب فقط للمؤثرات الفورية","لا يستطيع استخدام البحث"]],
  ["في حل المشكلات، تحدد دالة التابع (Successor Function):",["الشرط الابتدائي","الإجراءات المتاحة من حالة معينة","تكلفة الوصول إلى الهدف","عدد المسارات"]],
  ["أي استراتيجية بحث تستخدم كلاً من القيمة الاستدلالية وتكلفة المسار؟",["البحث الجشع (Greedy Search)","البحث بالعمق أولاً (DFS)","بحث A*","البحث العشوائي"]],
  ["أي نوع من التعلم يتطلب بيانات مُعنونة (Labeled Data)؟",["التعلم المعزز (Reinforcement Learning)","التعلم الخاضع للإشراف (Supervised Learning)","التعلم غير الخاضع للإشراف (Unsupervised Learning)","التعلم التطوري"]],
  ["في تمثيل المعرفة، تعني \"القوة التعبيرية\" (Expressiveness):",["أن النظام يجب أن يستخدم أقل ذاكرة","أن التمثيل قادر على التعبير عن العلاقات المعقدة","أن تكون المعرفة غامضة","أنه يمكن استخدام البيانات الرقمية فقط"]],
  ["يتم توسيع العقدة (Node Expansion) عندما:",["يتم تقييمها دون إزالتها","تُزال من قائمة الحدود (Frontier) وتُولَّد العقد التابعة لها","تصبح هي الهدف","تصل إلى أقصى عمق"]],
  ["الدور الرئيسي لنموذج الانتقال (Transition Model) هو وصف:",["كيف تحوّل المؤثرات حالة إلى أخرى","التهيئة الابتدائية","تكلفة المسار","الذاكرة المطلوبة"]],
  ["يجب أن يحتوي النظام القائم على المعرفة (KBS) على:",["قاعدة معرفة ومحرك استدلال","شبكة عصبية ومستشعرات","مترجم برمجي (Compiler)","خوارزمية جينية"]],
  ["أي مما يلي يصف مشكلة الإطار (Frame Problem) في الذكاء الاصطناعي بأفضل شكل؟",["اختيار أكبر حجم للإطار","تحديد ما يتغير وما يبقى دون تغيير بعد تنفيذ إجراء","تمثيل الصور","اختيار أقصر مسار"]],
  ["تُستخدم الشبكات الدلالية (Semantic Networks) بشكل أساسي لتمثيل:",["البيانات الإحصائية","المفاهيم والعلاقات بينها","وظائف العتاد","قيود الذاكرة"]],
  ["يختار الوكيل العقلاني (Rational Agent) الإجراءات التي:",["تقلل الوقت دائماً","تعظّم الأداء المتوقع","تستكشف أكبر فضاء حالات","تستخدم أقل عدد من المؤثرات"]],
  ["من خصائص البحث غير المُوجَّه (Uninformed Search) أنه:",["لا يتطلب معرفة خاصة بالمجال","يستخدم دوال استدلالية دائماً","يضمن حلولاً مثالية دائماً","يستخدم قواعد دلالية"]],
  ["في الذكاء الاصطناعي، يشير الضجيج (Noise) عادةً إلى:",["مستويات صوت العتاد","بيانات غير ذات صلة أو خاطئة في الإدراك","امتلاء الذاكرة (Memory Overflow)","المؤثرات غير المستخدمة"]],
  ["أي نظام ذكاء اصطناعي يعتمد بشكل كبير على دورات الإدراك والفعل (Perception-Action Cycles)؟",["الأنظمة الخبيرة","الروبوتات التفاعلية (Reactive Robots)","الأنظمة القائمة على المعرفة","روبوتات المحادثة (NLP Chatbots)"]],
  ["تعتمد دالة تقييم العقدة في البحث الجشع (Greedy Search) على:",["g(n)","h(n)","f(n)","عمق المسار فقط"]],
  ["أي نهج من مناهج تعلم الآلة يحاول اكتشاف البنية الخفية في البيانات؟",["التعلم المعزز","التعلم الخاضع للإشراف","التعلم غير الخاضع للإشراف","الاستدلال العميق"]],
  ["تكون خوارزمية البحث مكتملة (Complete) إذا كانت:",["تجد الحل الأقل تكلفة","تجد أعمق حل","تجد حلاً إذا كان هناك حل موجود","توسّع جميع العقد"]]
];

const BONUS_SECTION_B = [
  {
    id: 1,
    q: "What is meant by the \"environment\" of an intelligent agent?",
    qAr: "ما المقصود بـ \"بيئة\" (Environment) الوكيل الذكي؟",
    a: "The external world or context in which an intelligent agent operates, perceives inputs through its sensors, and executes actions through its actuators to achieve its goals.",
    aAr: "العالم الخارجي أو السياق الذي يعمل فيه الوكيل الذكي، حيث يستقبل المدخلات عبر مستشعراته وينفذ الأفعال عبر مشغّلاته لتحقيق أهدافه."
  },
  {
    id: 2,
    q: "Describe one difference between supervised and unsupervised learning.",
    qAr: "اذكر فرقاً واحداً بين التعلم الخاضع للإشراف والتعلم غير الخاضع للإشراف.",
    a: "Supervised learning uses labeled datasets (input-output pairs) to learn how to predict known targets, whereas unsupervised learning works on unlabeled data to discover hidden patterns or clusters automatically.",
    aAr: "يستخدم التعلم الخاضع للإشراف بيانات مُعنونة (مدخلات ومخرجات معروفة) للتنبؤ بالنتائج، بينما يعمل التعلم غير الخاضع للإشراف على بيانات غير مُعنونة لاكتشاف الأنماط والتجمعات الخفية تلقائياً."
  },
  {
    id: 3,
    q: "What is a goal test in a search problem?",
    qAr: "ما هو اختبار الهدف (Goal Test) في مسألة البحث؟",
    a: "A condition or boolean function that evaluates whether a given state satisfies the required criteria to be considered a goal state.",
    aAr: "شرط أو دالة منطقية تتحقق مما إذا كانت حالة معينة تحقق المعايير المطلوبة لتُعتبر حالة هدف (Goal State)."
  },
  {
    id: 4,
    q: "Define the term \"frontier\" in search algorithms.",
    qAr: "عرّف مصطلح \"الحدود\" (Frontier) في خوارزميات البحث.",
    a: "The frontier (also called the open list or fringe) is the collection of all generated nodes that have not yet been expanded, separating the explored region from the unexplored state space.",
    aAr: "الحدود (وتُعرف أيضاً بالقائمة المفتوحة Open List) هي مجموعة جميع العقد التي تم توليدها ولم يتم توسيعها بعد، وتفصل بين الجزء المستكشف وغير المستكشف من فضاء الحالات."
  },
  {
    id: 5,
    q: "What is a percept sequence?",
    qAr: "ما هو تسلسل المُدرَكات (Percept Sequence)؟",
    a: "The complete chronological history of all sensory inputs (percepts) that an intelligent agent has ever received from its environment up to the current time.",
    aAr: "السجل التاريخي الكامل لجميع المدخلات الحسية (المُدرَكات) التي استقبلها الوكيل الذكي من بيئته حتى اللحظة الحالية."
  },
  {
    id: 6,
    q: "Explain the purpose of the transition model in problem-solving.",
    qAr: "اشرح الغرض من نموذج الانتقال (Transition Model) في حل المشكلات.",
    a: "The transition model defines the effect of each action via RESULT(s, a), specifying which new state is reached when a given action is applied to a state, enabling the agent to simulate and search paths.",
    aAr: "يحدد نموذج الانتقال تأثير كل إجراء عبر الدالة RESULT(s, a)، أي يبيّن الحالة الجديدة التي نصل إليها عند تطبيق إجراء معين على حالة حالية، مما يمكّن الوكيل من محاكاة المسارات والبحث فيها."
  },
  {
    id: 7,
    q: "What is a feature vector in machine learning?",
    qAr: "ما هو متجه الخصائص (Feature Vector) في تعلم الآلة؟",
    a: "An ordered numerical array representing the measurable attributes (features) of a single data sample, used as the mathematical input for machine learning algorithms.",
    aAr: "مصفوفة رقمية مرتبة تمثل السمات أو الخصائص القابلة للقياس لعينة بيانات واحدة، وتُستخدم كمدخل رياضي لخوارزميات تعلم الآلة."
  },
  {
    id: 8,
    q: "Describe the advantage of using structured representations like frames.",
    qAr: "اذكر ميزة استخدام التمثيلات المهيكلة مثل الأُطُر (Frames).",
    a: "Frames group related attributes into organized slots and fillers, supporting hierarchical inheritance, default values, and fast, intuitive knowledge retrieval and reasoning.",
    aAr: "تنظّم الأُطُر المعرفة المرتبطة في خانات وقيم (Slots & Fillers) بشكل هرمي، مما يدعم الوراثة والقيم الافتراضية ويسهّل استرجاع المعرفة والاستدلال بسرعة وكفاءة."
  },
  {
    id: 9,
    q: "What does it mean for a search algorithm to be optimal?",
    qAr: "ماذا يعني أن تكون خوارزمية البحث مثالية (Optimal)؟",
    a: "A search algorithm is optimal if it is guaranteed to find the lowest-cost (best) solution path among all valid solutions to the problem.",
    aAr: "تكون خوارزمية البحث مثالية إذا كانت تضمن العثور على مسار الحل الأقل تكلفة (الأفضل) من بين جميع الحلول الممكنة للمشكلة."
  },
  {
    id: 10,
    q: "What is the purpose of inference in knowledge-based systems?",
    qAr: "ما الغرض من الاستدلال (Inference) في الأنظمة القائمة على المعرفة؟",
    a: "Inference applies logical rules to existing facts and rules in the knowledge base to derive new conclusions, answer queries, and support rational decisions.",
    aAr: "يقوم الاستدلال بتطبيق القواعد المنطقية على الحقائق والقواعد المخزنة في قاعدة المعرفة لاستنتاج حقائق جديدة والإجابة عن الاستفسارات ودعم اتخاذ القرار العقلاني."
  }
];

const BONUS_SECTION_C = [
  {
    id: 1,
    q: "Discuss different types of intelligent agents (simple reflex, model-based, goal-based, utility-based). Explain how each handles decision-making.",
    qAr: "ناقش الأنواع المختلفة للوكلاء الأذكياء (الانعكاسي البسيط، القائم على النموذج، القائم على الأهداف، القائم على المنفعة)، واشرح كيف يتخذ كل منها قراراته.",
    points: [
      "Simple Reflex Agent: Selects actions using direct condition-action (IF-THEN) rules based solely on the current percept; ignores history and works best in fully observable environments.",
      "Model-Based Reflex Agent: Maintains an internal state (world model) tracking unobservable aspects of the environment using percept history and knowledge of how actions change the world.",
      "Goal-Based Agent: Combines its world model with explicit goal information, using search and planning to evaluate future consequences of actions and pick paths that achieve the goal.",
      "Utility-Based Agent: Uses a utility function to assign a numerical desirability score to states, selecting actions that maximize expected utility when multiple goals or trade-offs (e.g., speed vs. safety) exist."
    ],
    pointsAr: [
      "الوكيل الانعكاسي البسيط (Simple Reflex): يختار الإجراء عبر قواعد شرطية مباشرة (IF-THEN) اعتماداً على المُدرَك الحالي فقط دون تاريخ سابق، ويناسب البيئات القابلة للملاحظة بالكامل.",
      "الوكيل القائم على النموذج (Model-Based): يحتفظ بحالة داخلية (نموذج للعالم) لتتبع الأجزاء غير المرئية من البيئة اعتماداً على تاريخ المُدرَكات وتأثير الأفعال.",
      "الوكيل القائم على الأهداف (Goal-Based): يدمج نموذج العالم مع معلومات الهدف، ويستخدم البحث والتخطيط لتقييم العواقب المستقبلية للأفعال واختيار المسار المحقق للهدف.",
      "الوكيل القائم على المنفعة (Utility-Based): يستخدم دالة منفعة لتقييم مدى جودة كل حالة رقمياً، ويختار الإجراء الذي يعظّم المنفعة المتوقعة عند وجود أهداف متعددة أو مفاضلات (مثل السرعة مقابل الأمان)."
    ]
  },
  {
    id: 2,
    q: "Explain uninformed vs informed search strategies. Compare examples such as BFS, DFS, UCS, greedy search, and A*.",
    qAr: "اشرح الفرق بين استراتيجيات البحث غير المُوجَّه والبحث المُوجَّه، وقارن بين أمثلة مثل BFS و DFS و UCS والبحث الجشع و A*.",
    points: [
      "Uninformed (Blind) Search: Uses only the problem definition without domain-specific heuristics to guide exploration.",
      "• BFS (Breadth-First Search): Expands shallowest nodes first (queue). Complete and optimal for uniform step costs, but high memory O(b^d).",
      "• DFS (Depth-First Search): Expands deepest nodes first (stack). Memory efficient O(b·m), but incomplete in infinite/cyclic spaces and not optimal.",
      "• UCS (Uniform Cost Search): Expands lowest path cost g(n) first (priority queue). Complete and optimal for positive edge costs.",
      "Informed (Heuristic) Search: Uses a domain-specific heuristic h(n) estimating distance to the goal to search much more efficiently.",
      "• Greedy Best-First Search: Uses f(n) = h(n). Fast in practice, but neither complete (without cycle checks) nor optimal.",
      "• A* Search: Uses f(n) = g(n) + h(n). Complete and optimal when h(n) is admissible (tree search) or consistent (graph search)."
    ],
    pointsAr: [
      "البحث غير المُوجَّه (الأعمى): يعتمد فقط على تعريف المشكلة دون أي دالة استدلالية لتوجيه البحث.",
      "• BFS (البحث بالعرض أولاً): يوسّع العقد الأقل عمقاً أولاً (طابور). مكتمل ومثالي عند تساوي تكلفة الخطوات لكنه يستهلك ذاكرة كبيرة.",
      "• DFS (البحث بالعمق أولاً): يوسّع العقد الأعمق أولاً (مكدس). موفر للذاكرة، لكنه غير مكتمل في المسارات اللانهائية وغير مثالي.",
      "• UCS (البحث بالتكلفة الموحدة): يوسّع العقدة ذات أقل تكلفة مسار g(n). مكتمل ومثالي عندما تكون التكاليف موجبة.",
      "البحث المُوجَّه (الاستدلالي): يستخدم دالة استدلالية h(n) لتقدير المسافة للهدف مما يسرّع الوصول للحل.",
      "• البحث الجشع (Greedy): يعتمد على f(n) = h(n) فقط؛ سريع لكنه غير مثالي.",
      "• بحث A*: يجمع التكلفة الفعلية والتقديرية f(n) = g(n) + h(n)؛ مكتمل ومثالي بشرط أن تكون الدالة الاستدلالية مقبولة (Admissible)."
    ]
  },
  {
    id: 3,
    q: "Describe how semantic networks represent knowledge. Construct a small semantic network for the concept \"Car.\"",
    qAr: "اشرح كيف تمثّل الشبكات الدلالية المعرفة، وقم ببناء شبكة دلالية صغيرة لمفهوم \"سيارة\" (Car).",
    points: [
      "How Semantic Networks Work: Knowledge is represented as a directed graph where nodes denote concepts, objects, or values, and labeled edges represent semantic relationships (such as is-a for inheritance and has-a for attributes/parts).",
      "Inheritance: Sub-concepts automatically inherit properties from parent concepts (e.g., Sedan inherits wheels and engine from Car and Vehicle).",
      "Semantic Network for \"Car\":",
      "  [Vehicle] ◄──(is-a)── [Car] ◄──(is-a)── [Sedan / Electric Car]",
      "                         ├──(has-a)──► [Engine]",
      "                         ├──(has-a)──► [4 Wheels]",
      "                         ├──(uses)───► [Fuel / Electricity]",
      "                         └──(used-for)► [Transportation]"
    ],
    pointsAr: [
      "آلية العمل: تمثل الشبكة الدلالية المعرفة كرسم بياني موجه تكون فيه العقد هي المفاهيم أو الكائنات، وتكون الحواف الموسومة هي العلاقات بينها مثل (is-a للوراثة و has-a للمكونات والخصائص).",
      "الوراثة: ترث المفاهيم الفرعية خصائص المفاهيم الأعلى تلقائياً (مثلاً سيارة السيدان ترث العجلات والمحرك من السيارة والمركبة).",
      "مثال شبكة دلالية لمفهوم \"Car\" (سيارة):",
      "  Car ──(is-a)──► Vehicle (مركبة)",
      "  Sedan ──(is-a)──► Car (سيارة)",
      "  Car ──(has-a)──► Engine (محرك) & 4 Wheels (4 عجلات)",
      "  Car ──(uses)──► Fuel / Electricity (وقود أو كهرباء)",
      "  Car ──(used-for)──► Transportation (النقل)"
    ]
  },
  {
    id: 4,
    q: "Explain how reinforcement learning works. Include concepts of reward, policy, and learning through interaction.",
    qAr: "اشرح كيف يعمل التعلم المعزز (Reinforcement Learning) مع توضيح مفاهيم المكافأة والسياسة والتعلم عبر التفاعل.",
    points: [
      "Learning Through Interaction: An agent interacts continuously with an environment in discrete steps—observing the current state (s), taking an action (a), transitioning to a new state (s'), and receiving feedback without labeled training examples.",
      "Reward Signal (r): A scalar numerical feedback value indicating how good or bad an action was (positive for desirable outcomes, negative/penalty for mistakes). The agent's objective is to maximize cumulative long-term reward.",
      "Policy (π): The agent's decision-making strategy that maps states to actions—telling the agent which action to take in any given state.",
      "Exploration vs. Exploitation: The agent balances trying new actions (exploration) with choosing known high-reward actions (exploitation) to converge on an optimal policy π* (e.g., via Q-learning)."
    ],
    pointsAr: [
      "التعلم عبر التفاعل: يتفاعل الوكيل باستمرار مع البيئة عبر خطوات متتابعة؛ يلاحظ الحالة الحالية (s)، ينفذ إجراءً (a)، ينتقل لحالة جديدة (s')، ويحصل على تقييم فوري دون بيانات مُعنونة مسبقاً.",
      "المكافأة (Reward): قيمة رقمية تعكس جودة الإجراء (موجبة للسلوك المرغوب وسالبة كعقوبة للخطأ)، وهدف الوكيل تعظيم مجموع المكافآت على المدى الطويل.",
      "السياسة (Policy π): الاستراتيجية التي تحدد الإجراء المناسب الذي يجب على الوكيل اتخاذه في كل حالة.",
      "الاستكشاف مقابل الاستغلال: يوازن الوكيل بين تجربة أفعال جديدة (Exploration) واستغلال الأفعال المعروفة بمكافآتها العالية (Exploitation) للوصول إلى السياسة المثلى π*."
    ]
  },
  {
    id: 5,
    q: "Discuss the differences between fact-based and procedure-based knowledge representation. Give examples.",
    qAr: "ناقش الفروق بين تمثيل المعرفة القائم على الحقائق (التصريحي) والقائم على الإجراءات (الإجرائي) مع ذكر أمثلة.",
    points: [
      "Fact-Based (Declarative) Knowledge: Represents \"knowing what\"—static facts, concepts, and relationships about the world, stored separately from how they are used. Easy to update, share, and reason over logically, though inference can be slower.",
      "• Example: \"Cairo is the capital of Egypt\", logic predicate Capital(Cairo, Egypt), or a semantic network node stating Bird(Penguin).",
      "Procedure-Based (Procedural) Knowledge: Represents \"knowing how\"—step-by-step instructions, methods, algorithms, or IF-THEN production rules for performing tasks. Fast and efficient to execute, but harder to modify or inspect.",
      "• Example: Steps to sort an array (QuickSort), a recipe for baking bread, or a rule: IF temperature > 38°C THEN turn on cooling fan."
    ],
    pointsAr: [
      "المعرفة القائمة على الحقائق (التصريحية / Declarative): تعبّر عن \"معرفة ماذا\" أي الحقائق والعلاقات الثابتة حول العالم، وتكون مفصولة عن طريقة استخدامها؛ يسهل تحديثها ومشاركتها لكن الاستدلال فيها قد يكون أبطأ.",
      "• مثال: \"القاهرة عاصمة مصر\" أو تمثيلها منطقياً Capital(Cairo, Egypt).",
      "المعرفة القائمة على الإجراءات (الإجرائية / Procedural): تعبّر عن \"معرفة كيف\" أي الخطوات والخوارزميات وقواعد (IF-THEN) لتنفيذ المهام؛ سريعة وفعالة في التنفيذ لكن تعديلها وفهمها أصعب.",
      "• مثال: خطوات خوارزمية الترتيب، أو قاعدة: إذا زادت الحرارة عن 38° شغّل المروحة."
    ]
  },
  {
    id: 6,
    q: "Describe how a problem is represented in AI using states, operators, and goal tests. Use a suitable example such as the water jug problem.",
    qAr: "اشرح كيف يتم تمثيل المشكلة في الذكاء الاصطناعي باستخدام الحالات والمؤثرات واختبار الهدف، مع مثال مثل مسألة إبريق الماء (Water Jug Problem).",
    points: [
      "Problem Formulation Components: (1) State Space (all valid configurations), (2) Initial State (starting point), (3) Operators / Actions (rules transforming one state into another), (4) Goal Test (checks if target is reached), and (5) Path Cost.",
      "Example — Water Jug Problem (4-gallon jug X, 3-gallon jug Y; goal: get exactly 2 gallons in jug X):",
      "• State Representation: Ordered pair (x, y) where 0 ≤ x ≤ 4 and 0 ≤ y ≤ 3.",
      "• Initial State: (0, 0) — both jugs empty.",
      "• Operators: Fill X → (4, y); Fill Y → (x, 3); Empty X → (0, y); Empty Y → (x, 0); Pour Y into X until X is full or Y is empty; Pour X into Y until Y is full or X is empty.",
      "• Goal Test: Any state (2, y) where jug X contains exactly 2 gallons.",
      "• Sample Solution Path: (0,0) → (0,3) → (3,0) → (3,3) → (4,2) → (0,2) → (2,0)."
    ],
    pointsAr: [
      "مكونات صياغة المشكلة: (1) فضاء الحالات، (2) الحالة الابتدائية، (3) المؤثرات/الإجراءات التي تنقل بين الحالات، (4) اختبار الهدف، (5) تكلفة المسار.",
      "مثال — مسألة إبريقي الماء (إبريق سعة 4 لتر X وإبريق سعة 3 لتر Y، والهدف الحصول على 2 لتر في الإبريق X):",
      "• تمثيل الحالة: زوج مرتب (x, y) بحيث 0 ≤ x ≤ 4 و 0 ≤ y ≤ 3.",
      "• الحالة الابتدائية: (0, 0) كلا الإبريقين فارغان.",
      "• المؤثرات: ملء X، ملء Y، تفريغ X، تفريغ Y، صب من Y إلى X، أو صب من X إلى Y.",
      "• اختبار الهدف: الوصول لأي حالة من الشكل (2, y).",
      "• مسار حل نموذجي: (0,0) ← (0,3) ← (3,0) ← (3,3) ← (4,2) ← (0,2) ← (2,0)."
    ]
  },
  {
    id: 7,
    q: "Explain the concept of \"admissible heuristics\" and why they are essential for optimal search.",
    qAr: "اشرح مفهوم \"الدوال الاستدلالية المقبولة\" (Admissible Heuristics) ولماذا هي ضرورية لضمان البحث المثالي.",
    points: [
      "Definition: A heuristic function h(n) is admissible if it never overestimates the true minimum cost h*(n) to reach the goal from node n; formally, 0 ≤ h(n) ≤ h*(n) for every node n (optimistic estimate).",
      "Example: Straight-line (Euclidean) distance between two cities on a map is admissible because no road path can be shorter than a straight line.",
      "Why Essential for Optimality (in A*): In A*, f(n) = g(n) + h(n). Because h(n) never overestimates, f(n) along the true optimal path never exceeds the optimal goal cost C*. Therefore, A* will expand every node on the optimal path before expanding any suboptimal goal node with cost > C*.",
      "Risk of Inadmissible Heuristics: If h(n) overestimates the true cost on the optimal path, A* may delay exploring it and mistakenly return a more expensive (suboptimal) solution first."
    ],
    pointsAr: [
      "التعريف: تكون الدالة الاستدلالية h(n) مقبولة (Admissible) إذا لم تبالغ أبداً في تقدير التكلفة الحقيقية الدنيا h*(n) للوصول للهدف، أي 0 ≤ h(n) ≤ h*(n) دائماً (تقدير متفائل).",
      "مثال: المسافة المستقيمة بين مدينتين على الخريطة دالة مقبولة لأنه لا يوجد طريق فعلي أقصر من الخط المستقيم.",
      "أهميتها للمثالية في A*: بما أن h(n) لا تبالغ في التقدير، فإن f(n) = g(n) + h(n) على المسار الأمثل لن تتجاوز أبداً التكلفة المثلى C*، مما يضمن أن A* سيكتشف الحل الأمثل قبل قبول أي حل آخر أعلى تكلفة.",
      "خطر عدم القبول: إذا بالغت الدالة في التقدير فقد يتجاهل A* المسار الأمثل مؤقتاً ويعيد حلاً غير مثالي أولاً."
    ]
  },
  {
    id: 8,
    q: "Discuss the architecture of knowledge-based systems (KBS) and the role of the inference engine.",
    qAr: "ناقش بنية الأنظمة القائمة على المعرفة (KBS) ودور محرك الاستدلال (Inference Engine).",
    points: [
      "Core Architecture of a KBS:",
      "• Knowledge Base (KB): Central repository storing domain-specific facts and IF-THEN rules.",
      "• Inference Engine: The reasoning brain that matches facts against rules to deduce new knowledge and reach conclusions.",
      "• Working Memory: Stores current session facts, inputs, and intermediate conclusions.",
      "• User Interface & Explanation Facility: Lets users enter queries/data and explains WHY a question is asked or HOW a conclusion was reached.",
      "• Knowledge Acquisition Module: Helps domain experts add, edit, and validate rules.",
      "Role of the Inference Engine: Separates reasoning control from domain knowledge and applies strategies such as Forward Chaining (data-driven: facts → conclusions) and Backward Chaining (goal-driven: hypothesis → supporting facts)."
    ],
    pointsAr: [
      "البنية الأساسية للنظام القائم على المعرفة (KBS):",
      "• قاعدة المعرفة (Knowledge Base): المستودع المركزي لحقائق المجال وقواعد (IF-THEN).",
      "• محرك الاستدلال (Inference Engine): العقل المنطقي الذي يطابق الحقائق مع القواعد لاستنتاج معارف وقرارات جديدة.",
      "• الذاكرة العاملة (Working Memory): تخزن حقائق الجلسة الحالية والنتائج الوسيطة.",
      "• واجهة المستخدم ووحدة التفسير: تتيح التفاعل مع المستخدم وشرح كيف ولماذا تم التوصل إلى النتيجة.",
      "• وحدة اكتساب المعرفة: تمكّن الخبراء من إضافة وتحديث القواعد.",
      "دور محرك الاستدلال: يفصل آلية التفكير عن المعرفة المخزنة، ويطبق استراتيجيات مثل التسلسل الأمامي (Forward Chaining من البيانات للنتائج) والتسلسل الخلفي (Backward Chaining من الهدف للتحقق من الحقائق)."
    ]
  },
  {
    id: 9,
    q: "Compare semantic networks, frames, and logical representations in terms of structure and usability.",
    qAr: "قارن بين الشبكات الدلالية (Semantic Networks) والأُطُر (Frames) والتمثيل المنطقي (Logical Representation) من حيث البنية وسهولة الاستخدام.",
    points: [
      "Semantic Networks — Structure: Directed graph of concept nodes and labeled relationship edges (is-a, has-a). Usability: Very intuitive and visual with natural inheritance, but lacks formal semantics for quantifiers, negation, and complex logic.",
      "Frames — Structure: Object-oriented record structures containing slots (attributes) and fillers (values, defaults, or attached procedures). Usability: Excellent for organizing stereotypical/structured domain knowledge with inheritance and defaults, though less expressive for general theorem proving.",
      "Logical Representations (Propositional & Predicate Logic) — Structure: Formal mathematical syntax with predicates, variables, quantifiers (∀, ∃), and connectives. Usability: Highest expressiveness, precision, and sound formal inference, but harder for humans to author/visualize and computationally expensive at large scale."
    ],
    pointsAr: [
      "الشبكات الدلالية — البنية: رسم بياني موجه من العقد (المفاهيم) والحواف (العلاقات مثل is-a و has-a). الاستخدام: بصرية وبديهية وتدعم الوراثة بسهولة، لكنها ضعيفة في تمثيل النفي والمُكمّمات والمنطق المعقد.",
      "الأُطُر (Frames) — البنية: هياكل شبيهة بالكائنات تحتوي على خانات (Slots) وقيم أو إجراءات وقيم افتراضية (Fillers). الاستخدام: ممتازة لتنظيم المعرفة المهيكلة والنمطية مع الوراثة، لكنها أقل ملاءمة للإثبات المنطقي العام.",
      "التمثيل المنطقي (منطق القضايا والمحمولات) — البنية: صيغ رياضية دقيقة تستخدم المحمولات والمتغيرات والمُكمّمات (∀, ∃) والروابط المنطقية. الاستخدام: أعلى دقة وقوة تعبيرية واستدلال سليم، لكنه أصعب في الكتابة والفهم البشري وأكثر كلفة حسابياً."
    ]
  },
  {
    id: 10,
    q: "Describe sources of uncertainty in AI environments and methods for handling uncertainty (rule-based probability, heuristics, or fuzzy logic).",
    qAr: "اشرح مصادر عدم اليقين (Uncertainty) في بيئات الذكاء الاصطناعي وطرق التعامل معه (الاحتمالات القائمة على القواعد، الدوال الاستدلالية، أو المنطق الضبابي).",
    points: [
      "Sources of Uncertainty: (1) Partial observability (hidden state variables), (2) Sensor noise and measurement errors, (3) Incomplete or unreliable domain knowledge, (4) Non-deterministic / stochastic environment outcomes, and (5) Vague or ambiguous natural language terms (e.g., \"tall\", \"warm\").",
      "Probabilistic Methods (Rule-Based Probability / Bayesian Reasoning): Assigns numerical probabilities (0 to 1) to events and updates beliefs using Bayes' theorem and Bayesian networks as new evidence arrives.",
      "Heuristics & Certainty Factors: Uses experience-based rules of thumb or confidence scores (e.g., MYCIN certainty factors) to guide practical decisions quickly when exact models are unavailable.",
      "Fuzzy Logic: Handles vagueness by allowing degrees of truth between 0 and 1 (partial membership in sets like \"slightly hot\" = 0.7), widely used in control systems like washing machines and climate controllers."
    ],
    pointsAr: [
      "مصادر عدم اليقين: (1) القابلية الجزئية للملاحظة، (2) ضجيج المستشعرات وأخطاء القياس، (3) نقص المعرفة أو عدم موثوقيتها، (4) الطبيعة العشوائية غير الحتمية للبيئة، (5) غموض المصطلحات البشرية (مثل \"حار\" أو \"سريع\").",
      "الطرق الاحتمالية (الاحتمالات ونظرية بايز): تعيين احتمالات رقمية بين 0 و 1 للأحداث وتحديث المعتقدات باستمرار عند توفر أدلة جديدة (مثل الشبكات البايزية).",
      "الدوال الاستدلالية وعوامل اليقين (Heuristics & Certainty Factors): استخدام قواعد خبرة أو درجات ثقة لتوجيه القرارات عملياً بسرعة عند صعوبة النمذجة الدقيقة.",
      "المنطق الضبابي (Fuzzy Logic): يتعامل مع الغموض عبر السماح بدرجات حقيقة مستمرة بين 0 و 1 (انتماء جزئي للمجموعات)، ويُستخدم بكثرة في أنظمة التحكم الذكية."
    ]
  }
];

const BONUS_EXAM = {
  sectionA: BONUS_RAW_A.map((r, i) => ({
    id: i + 1,
    text: r[0],
    textAr: BONUS_RAW_A_AR[i] ? BONUS_RAW_A_AR[i][0] : "",
    options: r[1].map((t, j) => ({ letter: "ABCD"[j], text: t, textAr: BONUS_RAW_A_AR[i] ? BONUS_RAW_A_AR[i][1][j] : "" })),
    answer: r[2],
    explanation: r[3],
    explanationAr: r[4]
  })),
  sectionB: BONUS_SECTION_B,
  sectionC: BONUS_SECTION_C
};

if (typeof module !== "undefined") module.exports = { QUESTIONS, BONUS_EXAM };
