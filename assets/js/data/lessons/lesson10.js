const raw = String.raw;

export default {
  id: 10,
  slug: 'future-of-artificial-intelligence',
  title: 'The Future of Artificial Intelligence',
  categoryId: 'future',
  duration: 40,
  level: 'Synthesis',
  description:
    'AGI, scientific discovery, medicine, robotics and astronomy — and a final activity that asks you to explain an AI concept from first principles.',
  essentialQuestion: 'What kind of future do we want to build with AI — and what will it take to get there responsibly?',
  objectives: [
    'Explain why “artificial general intelligence” is contested and difficult to measure.',
    'Describe real and emerging applications of AI in science, medicine, robotics and astronomy.',
    'Identify the limitations and human responsibilities that accompany each application.',
    'Connect an AI concept to its mathematics, history, applications and risks in a final presentation.',
  ],
  sections: [
    {
      id: 'agi',
      title: 'Artificial General Intelligence: Promise and Definitions',
      teach: [
        'AGI refers to a hypothetical system that can learn and perform across a wide range of cognitive tasks, not just one narrow domain.',
        'There is no agreed definition or test. Different definitions emphasise economic performance, flexible learning, autonomy or human-like understanding.',
        'Current systems combine impressive breadth with serious gaps in reliability, memory, embodiment and continual learning.',
        'Predictions about AGI timelines are speculative; ask what definition and evidence a claim relies on.',
      ],
      body: raw`
        <p class="lead">The first lesson distinguished narrow AI from general AI. At the end of the course it is worth returning to that question with a sharper understanding of what is actually hard.</p>

        <p><strong>Artificial General Intelligence (AGI)</strong> is a hypothetical system that can learn and perform well across a wide range of cognitive tasks, transferring knowledge from one domain to another in the flexible way people do. It is not a single agreed technical milestone. One definition focuses on matching or exceeding humans on most economically valuable work; another on the ability to learn any new task from little experience; another on autonomy and open-ended goal pursuit. Because the definitions differ, claims that AGI is “five years away” or “already here” are difficult to evaluate.</p>

        <h3>What current systems can and cannot do</h3>
        <p>Large language and multimodal models display a breadth that earlier narrow systems lacked: they can explain a physics concept, translate a poem, write code and discuss a medical case. That breadth comes from training on vast amounts of data with a general objective. Yet the same systems also forget information outside their context window, cannot reliably learn from a single new experience in the way a child does, make confident errors and lack a grounded, persistent model of the physical and social world.</p>

        <p>Researchers have proposed challenging benchmarks for generalisation, such as the Abstraction and Reasoning Corpus (ARC), which tests novel visual reasoning with very few examples. Every benchmark has limits: once a task is measured, training on similar tasks or optimising for the benchmark can inflate scores without producing general ability.</p>

        <div class="callout callout--note">
          <div class="callout__label">Question the frame</div>
          <p>“AGI” is a useful shorthand for discussing broad, flexible intelligence, but it is not a precise scientific quantity like mass or temperature. When you hear a prediction, ask: which capabilities are included? What evidence would count for or against? What would the system have to do that today’s systems cannot?</p>
        </div>
      `,
    },
    {
      id: 'ai-for-science',
      title: 'AI as a Scientific Instrument',
      image: {
        src: 'assets/images/alphafold-protein.png',
        alt: 'Ribbon model of a protein structure predicted by AlphaFold, mostly blue with a small orange region.',
        caption: 'A protein structure predicted by AlphaFold. Predictions like this must still be checked experimentally.',
        credit: 'AlphaFold · Public domain',
        creditUrl: 'https://commons.wikimedia.org/wiki/File:AlphaFold_predicted_structure_of_human_G3BP1.png',
      },
      teach: [
        'AI is becoming a tool for scientific discovery: finding patterns in data, predicting structures and guiding experiments.',
        'AlphaFold predicted protein structures with high accuracy and received the 2024 Nobel Prize in Chemistry (with protein design work by David Baker).',
        'AI is also used in materials discovery, weather forecasting, mathematics and the control of experiments.',
        'Predictions are not proof. Experimental validation, domain expertise and uncertainty quantification remain essential.',
      ],
      body: raw`
        <p class="lead">Some of the most consequential uses of AI are not chatbots or recommendation feeds but scientific instruments: systems that help researchers see patterns too complex or too large to analyse by hand.</p>

        <h3>Proteins: from decades to minutes</h3>
        <p>Proteins are chains of amino acids that fold into intricate three-dimensional shapes, and their shape largely determines their function. Predicting that shape from the amino-acid sequence was a grand challenge for more than fifty years. <strong>AlphaFold</strong>, developed by DeepMind, made a dramatic leap at the CASP14 assessment in 2020, predicting many protein structures with accuracy comparable to experimental methods. The 2024 Nobel Prize in Chemistry was awarded to David Baker for computational protein design and to Demis Hassabis and John Jumper for protein structure prediction.</p>

        <p>AlphaFold’s success came from combining deep learning with biological knowledge and the Protein Data Bank, decades of experimentally determined structures. Its predictions still require experimental checks, and some regions of proteins and some complexes are harder than others, yet the tool has been used by millions of researchers and has changed how structural biology is done.</p>

        <h3>Other scientific frontiers</h3>
        <ul>
          <li><strong>Materials:</strong> graph neural networks such as GNoME have predicted millions of potentially stable crystal structures, narrowing the search for better batteries and solar cells. Most candidates still need laboratory synthesis and testing.</li>
          <li><strong>Weather:</strong> learned models such as GraphCast and GenCast can produce medium-range forecasts that compete with or outperform traditional numerical weather prediction at a fraction of the compute, though they depend on reanalysis data produced by those traditional systems.</li>
          <li><strong>Mathematics:</strong> systems combining language models with symbolic search, such as AlphaGeometry and AlphaProof, have solved olympiad-level problems, suggesting a role for AI as a collaborator in mathematical discovery.</li>
          <li><strong>Experimental control:</strong> reinforcement learning has been used to control plasma in tokamak fusion experiments and to automate laboratory experiments, where the model helps decide what to try next.</li>
        </ul>

        <div class="callout callout--warning">
          <div class="callout__label">The scientific method still applies</div>
          <p>A plausible AI prediction is a hypothesis, not a discovery. Science requires testable predictions, independent replication and mechanistic understanding. AI can generate candidates faster, but human domain experts and careful experiments decide which candidates are real.</p>
        </div>
      `,
    },
    {
      id: 'medicine',
      title: 'AI in Medicine',
      teach: [
        'Medical AI is used or studied in imaging, diagnosis support, drug discovery, risk prediction and clinical documentation.',
        'Performance on one hospital’s data may not transfer to another hospital with different equipment, patients or practices.',
        'Bias, privacy, consent, liability and regulatory approval are central concerns.',
        'AI systems should support clinicians and patients, with validation, transparency and routes for appeal.',
      ],
      body: raw`
        <p class="lead">Medicine is one of the highest-stakes domains for AI. A useful system can detect disease earlier or reduce paperwork; a poorly validated one can harm patients at scale.</p>

        <h3>Where AI is making a difference</h3>
        <ul>
          <li><strong>Medical imaging:</strong> deep convolutional networks can detect diabetic retinopathy from retinal photographs, identify fractures and assist radiologists in screening. Several such systems have received regulatory approval in different countries.</li>
          <li><strong>Drug discovery:</strong> machine learning helps screen candidate molecules, predict drug–target interactions and design proteins. AlphaFold’s structures are now used widely in structure-based drug design, though the path from a promising molecule to an approved medicine remains long and expensive.</li>
          <li><strong>Risk prediction and triage:</strong> models estimate the risk of deterioration, readmission or sepsis so clinicians can prioritise attention. Results depend heavily on data quality and on how alerts are integrated into workflows.</li>
          <li><strong>Documentation and access:</strong> speech-to-text and summarisation tools reduce administrative burden, and AI-assisted screening may extend expertise to areas with few specialists.</li>
        </ul>

        <h3>Why deployment is hard</h3>
        <p>A model that performs well in a research paper must still work in a busy hospital. Scanners differ, patient populations differ, and clinical practices change. A widely cited external validation of a commercial sepsis prediction model found substantially worse performance than the developer had reported — a reminder that internal evaluation is not enough.</p>

        <p>Other hurdles include <strong>privacy</strong> (medical data are sensitive and re-identification is a risk), <strong>bias</strong> (under-represented groups may receive worse predictions), <strong>liability</strong> (who is responsible when an AI-informed decision causes harm?), and <strong>automation bias</strong> (clinicians may over-trust a computer’s suggestion). Regulation and post-market monitoring are designed to address some of these risks, but they vary by country.</p>

        <div class="callout callout--discussion">
          <div class="callout__label">Discussion</div>
          <p>Suppose a hospital proposes an AI system that reads chest X-rays and flags urgent cases for a doctor to review. What evidence would you demand before using it? Would your answer change if the system were intended to replace the doctor’s initial reading rather than prioritise it?</p>
        </div>
      `,
    },
    {
      id: 'robotics',
      title: 'AI in Robotics',
      teach: [
        'Robots combine perception, planning and control to act in the physical world.',
        'Deep learning helps robots recognise objects and learn motor skills through demonstration or reinforcement learning.',
        'Simulation is cheap and safe for training, but transferring skills from simulation to the real world (the “sim-to-real gap”) is difficult.',
        'Physical safety, reliability and cost make robotics much harder to deploy than software-only AI.',
      ],
      body: raw`
        <p class="lead">A robot must turn sensor data into physical action, in real time, in a world that does not follow a neat dataset. Robotics is therefore one of the clearest tests of whether AI can cope with reality.</p>

        <h3>The perceive–plan–act loop</h3>
        <p>A robot continuously cycles through three questions: <strong>What is around me?</strong> (perception: cameras, lidar, touch sensors), <strong>What should I do?</strong> (planning: choosing a path or a sequence of actions), and <strong>How do I move?</strong> (control: motors and joints). Machine learning can contribute at every stage: vision models recognise objects and obstacles, learned policies propose actions, and reinforcement learning teaches locomotion and manipulation skills.</p>

        <h3>Learning by doing — in simulation</h3>
        <p>Training a physical robot by trial and error is slow, expensive and sometimes dangerous. Instead, researchers train policies in simulated environments, where thousands of robots can practise in parallel. A four-legged robot can learn to walk or a robotic hand can learn to manipulate objects through reinforcement learning. The challenge is the <strong>sim-to-real gap</strong>: simulations simplify friction, lighting, sensor noise and material flexibility, so a policy that works perfectly in simulation may fail on real hardware. Domain randomisation — varying simulation parameters during training — is one way to make learned skills more robust.</p>

        <h3>Autonomous vehicles</h3>
        <p>Self-driving cars combine deep learning for perception with classical planning and control. They illustrate both the promise and the difficulty of embodied AI: driving is mostly routine, but the rare “long tail” of unusual situations is enormous, and mistakes can be fatal. Safety cases, regulation, liability and public trust are as important as model accuracy.</p>

        <div class="callout callout--ai">
          <div class="callout__label">Software versus atoms</div>
          <p>A language model can be updated with a new version; a robot that makes a mistake may break something or hurt someone. Embodied AI therefore demands rigorous testing, conservative safety limits and clear human oversight.</p>
        </div>
      `,
    },
    {
      id: 'astronomy',
      title: 'AI in Astronomy',
      teach: [
        'Modern telescopes produce enormous data streams that no team can inspect by hand.',
        'Machine learning classifies galaxies and stars, detects transient events, finds exoplanet signals and measures gravitational lensing.',
        'Astronomical data are often imbalanced: rare, important events are hidden among millions of ordinary ones.',
        'Automated detections are followed by human vetting and follow-up observations; the model proposes candidates, nature gives the verdict.',
      ],
      body: raw`
        <p class="lead">Astronomy has become a data-intensive science. Surveys such as the Sloan Digital Sky Survey produced millions of galaxy images; newer facilities such as the Vera C. Rubin Observatory and the Square Kilometre Array will generate billions of sources and alerts. AI helps astronomers cope with the flood.</p>

        <h3>What AI does in astronomy</h3>
        <ul>
          <li><strong>Galaxy morphology:</strong> convolutional networks classify galaxies by shape — spiral, elliptical, merging — and estimate properties such as redshift or star-formation rate from images and spectra.</li>
          <li><strong>Transient detection:</strong> surveys scan the sky repeatedly for objects that change brightness, from supernovae to asteroids. Classifiers triage alerts so telescopes can follow up the most interesting candidates quickly.</li>
          <li><strong>Exoplanets:</strong> machine learning helps search light curves for the tiny dips caused by a planet crossing its star, and helps distinguish real planets from stellar activity and instrumental noise.</li>
          <li><strong>Gravitational lensing and gravitational waves:</strong> deep models detect and measure distorted galaxies and help identify faint signals buried in detector noise.</li>
          <li><strong>Anomaly detection:</strong> when we do not know what we are looking for, models can flag objects that do not fit familiar categories for human inspection.</li>
        </ul>

        <h3>Why astronomy is a good test case</h3>
        <p>Astronomical datasets are large, public and well-documented, which makes them ideal for machine learning. They also show the limits clearly. Classes are extremely imbalanced: a model that labels everything “ordinary galaxy” can achieve high accuracy while missing every supernova. Labels from citizen scientists are noisy. And a statistical detection is only the start — confirming a planet or a new class of object requires follow-up observations and physical reasoning.</p>

        <p>Projects such as Galaxy Zoo have also shown the value of combining human and machine effort: volunteers classify thousands of galaxies, and their labels train models that then extend the work to millions more. AI does not replace the astronomer’s judgement; it changes the scale at which judgement can be applied.</p>

        <div class="callout callout--note">
          <div class="callout__label">The common pattern</div>
          <p>Across medicine, robotics and astronomy, the same pattern repeats: AI is strongest when it is embedded in a careful workflow with domain experts, validation and feedback. The question is not “Can AI do the whole job?” but “Which part of the job can it do reliably, and how do we check?”</p>
        </div>
      `,
    },
    {
      id: 'other-frontiers',
      title: 'Other Frontiers and Research Directions',
      teach: [
        'Research is pushing toward more capable, efficient, multimodal and trustworthy AI systems.',
        'Key directions include multimodal models, tool-using agents, long-context and memory systems, and small efficient models.',
        'Alignment and interpretability research aims to make powerful systems behave as intended and be understood.',
        'Open science, evaluation standards and international cooperation shape how quickly and safely progress translates into real benefits.',
      ],
      body: raw`
        <p class="lead">AI research is broad. Beyond scaling up today’s models, several directions are likely to shape the next decade.</p>

        <div class="info-grid">
          <div class="info-card">
            <div class="info-card__meta">More modalities</div>
            <h4>Multimodal and embodied models</h4>
            <p>Systems that combine text, images, audio, video and action. Connecting language to vision and robotics could make assistants more useful in the physical world, while raising new safety questions.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">More autonomy</div>
            <h4>Agents and tool use</h4>
            <p>Instead of producing one answer, an AI agent can plan a task, call search engines, calculators or code interpreters, inspect the results and revise its plan. Reliability and oversight become even more important when systems take actions.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">More memory</div>
            <h4>Long context and continual learning</h4>
            <p>Current models have a fixed context window and do not update their weights from experience. Research on long-context attention, external memory and continual learning aims to address this limitation.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">More efficiency</div>
            <h4>Small, specialised and efficient models</h4>
            <p>Distillation, quantisation and better architectures can bring capable models to phones and laptops, lowering cost, latency and energy use — and reducing dependence on a few large providers.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">More trust</div>
            <h4>Alignment, evaluation and interpretability</h4>
            <p>How do we specify what we want an AI system to do, test whether it does so under pressure, and understand its internal computations? These problems sit at the intersection of computer science, mathematics, philosophy and the social sciences.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">More participation</div>
            <h4>Open models and public oversight</h4>
            <p>Open-weight models allow researchers and small organisations to inspect, adapt and run models locally. They also create dual-use risks. Governance debates concern how to share benefits while limiting misuse and concentration of power.</p>
          </div>
        </div>

        <p>None of these directions is guaranteed to succeed on a predictable schedule. Scientific progress is uneven, and engineering constraints often surprise us. What is certain is that choices made by researchers, companies, governments and citizens will influence which directions are pursued and who benefits.</p>
      `,
    },
    {
      id: 'social-ethical',
      title: 'Social and Ethical Considerations',
      teach: [
        'AI will change work, education, healthcare, information and public institutions; it will not simply “add AI” without changing those systems.',
        'Benefits and risks are unevenly distributed across countries, communities and generations.',
        'Ethical questions about privacy, fairness, accountability, creativity and autonomy require public deliberation, not only technical fixes.',
        'As students, you will shape how these tools are used. Understanding how they work is a prerequisite for using them wisely.',
      ],
      body: raw`
        <p class="lead">The future of AI is not determined by mathematics alone. It depends on institutions, incentives, laws and the choices of ordinary people. This section is not a list of predictions; it is a list of questions worth asking.</p>

        <h3>Work and education</h3>
        <p>AI changes tasks before it changes whole jobs. Automation may remove some routine tasks, augment others and create new roles. The risk is not simply “machines take all jobs”; it is that gains may be concentrated while costs fall on particular workers and communities. In education, AI tutors can offer personalised practice, but they can also make it easier to outsource thinking. The goal should be to use AI to deepen understanding, not replace it.</p>

        <h3>Information, trust and creativity</h3>
        <p>Generative models lower the cost of producing plausible text, images, audio and video. This can support creativity and access, and also enable fraud, impersonation and misinformation. Questions of copyright and consent remain unsettled: should creators be able to opt out of training, and how should their work be credited or compensated? There are reasonable disagreements, and the answers will differ across legal systems.</p>

        <h3>Global inequality and the environment</h3>
        <p>Most frontier AI compute is concentrated in a small number of companies and countries. Lower-income regions may lack the infrastructure to develop or benefit from AI, while bearing costs such as extraction of minerals, electronic waste and the energy demands of data centres. Access to powerful tools, data and skills is becoming a new dimension of inequality.</p>

        <h3>Autonomy and human dignity</h3>
        <p>Some decisions carry moral weight that many people believe should not be delegated to machines: deciding who receives a transplant, whether to go to war, or how to punish a child. Even where AI is used as a tool, human institutions must remain accountable. The principle of meaningful human control is widely discussed in fields from medicine to weapons, although its precise meaning is contested.</p>

        <div class="callout callout--discussion">
          <div class="callout__label">Discussion</div>
          <p>You are on a student committee advising your school on AI use. Propose three rules for students and three rules for teachers. For each rule, explain what problem it prevents. Then decide which rule is hardest to enforce and why.</p>
        </div>
      `,
    },
    {
      id: 'course-synthesis',
      title: 'The Whole Course in One Page',
      teach: [
        'AI is built from mathematics: functions, vectors, matrices, probability, derivatives and optimisation.',
        'Machine learning fits parameters to data by reducing a loss, but generalisation is the real test.',
        'Neural networks and Transformers are layered functions trained by gradient descent and backpropagation.',
        'History shows both genuine progress and repeated hype; society must decide how the technology is used.',
      ],
      body: raw`
        <p class="lead">At the start of this course, AI may have looked like a single mysterious technology. Now you have seen the pieces. Here is the entire course as one connected idea.</p>

        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Lesson</th><th>Central idea</th><th>How it connects</th></tr></thead>
            <tbody>
              <tr><td>01 · Birth of AI</td><td>Questions about thinking machines became a scientific field.</td><td>Turing’s behavioural question still frames debates about language models.</td></tr>
              <tr><td>02 · Mathematical foundations</td><td>Functions, lines, vectors, matrices and probability describe relationships.</td><td>Every model in the course is written in this language.</td></tr>
              <tr><td>03 · Linear regression</td><td>Fit a line by minimising squared error.</td><td>Introduces predictions, parameters and loss.</td></tr>
              <tr><td>04 · Optimisation</td><td>Use derivatives to walk downhill on the loss landscape.</td><td>Gradient descent trains everything that follows.</td></tr>
              <tr><td>05 · Artificial neurons</td><td>Weighted sums plus non-linear activation make decisions.</td><td>The perceptron is the building block of networks.</td></tr>
              <tr><td>06 · Neural networks</td><td>Layers learn representations; backpropagation assigns blame.</td><td>Matrix calculus turns a neuron into a deep network.</td></tr>
              <tr><td>07 · Modern AI history</td><td>Progress came through cycles of hype, winter and breakthroughs.</td><td>Explains why deep learning succeeded when data and compute arrived.</td></tr>
              <tr><td>08 · Transformers</td><td>Self-attention lets every token weigh every other token.</td><td>Softmax, dot products and matrix multiplication at scale.</td></tr>
              <tr><td>09 · Limitations</td><td>Generalisation, bias, hallucination and reliability are hard.</td><td>Shows why impressive demos are not the same as trustworthy systems.</td></tr>
              <tr><td>10 · The future</td><td>AI is a scientific tool and a social choice.</td><td>Understanding how it works is the basis for using it well.</td></tr>
            </tbody>
          </table>
        </div>

        <p>If you remember only one sentence, make it this: <strong>AI is mathematics plus data plus computing power, shaped by human choices.</strong> The mathematics does not decide what we build it for, and the data does not speak for itself. That part is up to people — including you.</p>
      `,
    },
    {
      id: 'final-activity',
      title: 'Final Activity: Explain an AI Concept',
      teach: [
        'Choose one AI concept and explain what it is, how it works, the mathematics it uses, its history, applications and limitations.',
        'Use at least two credible sources and cite them.',
        'Present in a format that suits you: a five-minute talk with slides, a two-page explainer or an annotated poster.',
        'The goal is understanding, not programming. A strong project makes a complex idea clear to a non-expert.',
      ],
      body: raw`
        <p class="lead">The final activity asks you to become the teacher. Choose one AI concept from the course and explain it clearly, accurately and critically. No programming is required. You may present live to the class or submit a written explainer or poster.</p>

        <h3>Choose your concept</h3>
        <p>Possible topics include: linear regression, gradient descent, the perceptron, backpropagation, convolutional neural networks, self-attention, tokenisation and embeddings, how a large language model is trained, overfitting, hallucination, AlphaFold, or AI bias in a specific application. You may propose another concept from the course with your teacher’s approval.</p>

        <h3>Your explanation must cover</h3>
        <ol class="steps">
          <li><span>What it is.</span> Define the concept in plain language and in precise terms.</li>
          <li><span>How it works.</span> Explain the mechanism step by step, using a diagram or worked example.</li>
          <li><span>Mathematics.</span> Present at least one relevant formula, explain every symbol and include a numerical example.</li>
          <li><span>Historical development.</span> Describe who developed it and how it connects to at least two events on the timeline.</li>
          <li><span>Practical applications.</span> Give real examples and distinguish demonstrated uses from speculative ones.</li>
          <li><span>Limitations.</span> Explain at least two weaknesses, risks or open questions.</li>
        </ol>

        <div class="callout callout--note">
          <div class="callout__label">Formats and timing</div>
          <p><strong>Presentation:</strong> 5 minutes plus 2 minutes of questions, with slides or a poster. <strong>Written explainer:</strong> two pages (about 800–1,000 words) with diagrams and a reference list. <strong>Annotated poster:</strong> one A2 or two A3 sheets covering all six requirements; be ready to explain it in a two-minute walkthrough and answer questions.</p>
        </div>

        <h3>Assessment rubric</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Criterion</th><th>Weight</th><th>What success looks like</th></tr></thead>
            <tbody>
              <tr><td>Explanation of the concept</td><td>25%</td><td>Accurate, clear definition and mechanism; a non-expert could follow it. Uses an effective diagram or worked example.</td></tr>
              <tr><td>Mathematical principles</td><td>20%</td><td>Relevant formula with every symbol explained, a correct numerical example and an explanation of why the mathematics matters.</td></tr>
              <tr><td>Historical development</td><td>15%</td><td>Accurate dates, people and connections to the timeline; distinguishes documented facts from simplified stories.</td></tr>
              <tr><td>Applications</td><td>15%</td><td>Specific, credible examples; distinctions between real deployments, prototypes and speculation.</td></tr>
              <tr><td>Limitations and critical reflection</td><td>15%</td><td>At least two substantive limitations, risks or open questions, with reasoning about who might be affected.</td></tr>
              <tr><td>Communication and references</td><td>10%</td><td>Well organised within the time or length limit; visuals aid understanding; at least two credible sources cited.</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Planning checklist</h3>
        <ul class="check-list">
          <li>I chose a focused concept, not an entire field.</li>
          <li>I can explain how it works without reading from my notes.</li>
          <li>Every symbol in my formula is defined and I checked my numerical example.</li>
          <li>My historical claims have dates and sources; I checked them against at least two references.</li>
          <li>I gave real applications and said clearly what they can and cannot do.</li>
          <li>I explained limitations honestly rather than ending with hype.</li>
          <li>Someone else read or watched my draft and pointed out one thing to improve.</li>
        </ul>

        <div class="callout callout--discussion">
          <div class="callout__label">Final reflection</div>
          <p>After completing your project, write three sentences: one thing you now understand that you did not at the start of the course, one question you still cannot answer, and one way you will use AI differently because you understand how it works.</p>
        </div>
      `,
    },
  ],
  demo: {
    section: 'final-activity',
    lab: 'planner',
  },
  knowledgeCheck: [
    {
      id: 'k1',
      question: 'Why is “AGI” difficult to define as a precise scientific milestone?',
      options: [
        'Because no one has ever built a computer that can play chess.',
        'Because definitions differ and there is no agreed test or set of capabilities that everyone accepts as the threshold.',
        'Because AGI has already been achieved, so the term is unnecessary.',
        'Because it refers only to the number of parameters in a model.',
      ],
      answer: 1,
      explanation:
        'Some definitions emphasise economic performance, others flexible learning, autonomy or human-like understanding. Without an agreed operational definition, claims about AGI are hard to test.',
    },
    {
      id: 'k2',
      question: 'Which statement best describes the scientific status of AlphaFold’s protein structure predictions?',
      options: [
        'They are mathematically proven to be correct and need no experimental check.',
        'They are highly accurate predictions that have transformed structural biology, but experimental validation and expert judgement remain important.',
        'They are random guesses that happen to look convincing.',
        'They replace the need for biology entirely.',
      ],
      answer: 1,
      explanation:
        'AlphaFold achieved remarkable accuracy and is widely used, but its predictions are hypotheses that can still be wrong in some regions or complexes. Experimental validation and domain expertise remain essential.',
    },
    {
      id: 'k3',
      question: 'A hospital wants to deploy an AI system that performed very well in one hospital’s internal evaluation. What is the most important next step before wider use?',
      options: [
        'Publish a press release announcing the result.',
        'Validate performance externally on other hospitals or populations and monitor subgroup error rates.',
        'Increase the number of parameters until accuracy reaches 100%.',
        'Remove human review to make the process faster.',
      ],
      answer: 1,
      explanation:
        'Hospitals differ in equipment, patients and workflows. External validation and subgroup analysis test whether the model generalises and whether some groups are disadvantaged.',
    },
    {
      id: 'k4',
      question: 'In the lesson’s “perceive–plan–act” description of robotics, which challenge is specifically about transferring skills learned in simulation to real hardware?',
      options: ['The context window', 'The sim-to-real gap', 'Overfitting the test set', 'Tokenisation'],
      answer: 1,
      explanation:
        'Simulations simplify real-world physics and sensing. Policies trained in simulation may fail on real robots because of this sim-to-real gap.',
    },
    {
      id: 'k5',
      question: 'Which sentence best captures the course’s central claim about AI?',
      options: [
        'AI is magic that cannot be understood by non-experts.',
        'AI is mathematics plus data plus computing power, shaped by human choices.',
        'AI is only about writing prompts for chatbots.',
        'AI will inevitably make all human decisions.',
      ],
      answer: 1,
      explanation:
        'The course shows that AI systems are mathematical models trained on data using computation, and that human decisions shape what they are built for, who benefits and how they are governed.',
    },
  ],
  summary: [
    'AGI is a contested concept with no agreed definition or test; predictions about it should be evaluated critically.',
    'AI is already a powerful scientific instrument in biology, materials, weather, mathematics and astronomy, but predictions require validation.',
    'In medicine and robotics, real-world deployment depends on generalisation, safety, human oversight and accountability.',
    'Astronomy shows both the power of machine learning on large datasets and the need for human vetting and follow-up.',
    'The future of AI is a social choice as much as a technical trajectory. Work, education, information, inequality and autonomy all require public deliberation.',
    'The final activity asks you to connect concept, mechanism, mathematics, history, applications and limitations in one clear explanation.',
  ],
  furtherReading: [
    {
      title: 'Scientific discovery in the age of artificial intelligence',
      authors: 'Hanchen Wang et al.',
      source: 'Nature, 620, 47–60 (2023)',
      url: 'https://doi.org/10.1038/s41586-023-06221-2',
      note: 'A review of how AI is being used across the sciences, with balanced discussion of opportunities and limitations.',
    },
    {
      title: 'Highly accurate protein structure prediction with AlphaFold',
      authors: 'John Jumper et al.',
      source: 'Nature, 596, 583–589 (2021)',
      url: 'https://doi.org/10.1038/s41586-021-03819-2',
      note: 'The paper describing AlphaFold2, one of the clearest examples of AI as a scientific instrument.',
    },
    {
      title: 'AI in health and medicine',
      authors: 'Pranav Rajpurkar, Eamonn Chen, Oishi Banerjee and Eric J. Topol',
      source: 'Nature Medicine, 28, 31–38 (2022)',
      url: 'https://doi.org/10.1038/s41591-021-01614-0',
      note: 'An overview of clinical AI applications, evaluation challenges and implementation issues.',
    },
    {
      title: 'Machine Learning in Astronomy: A Practical Overview',
      authors: 'Dalya Baron',
      source: 'arXiv:1904.07248 (2019)',
      url: 'https://arxiv.org/abs/1904.07248',
      note: 'A practical survey of machine-learning applications and pitfalls in astronomical data analysis.',
    },
    {
      title: 'EU Artificial Intelligence Act',
      authors: 'European Commission',
      source: 'Official policy page',
      url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
      note: 'Official overview of the EU’s risk-based AI regulation, which entered into force in August 2024.',
    },
    {
      title: 'The AI Index Report',
      authors: 'Stanford Institute for Human-Centered Artificial Intelligence',
      source: 'Annual report',
      url: 'https://aiindex.stanford.edu/report/',
      note: 'Independent data and trends on AI research, investment, policy and public opinion.',
    },
  ],
  worksheet: {
    title: 'Worksheet 10 · Final Activity Planner',
    instructions:
      'Use this sheet to plan your final explanation of one AI concept. Complete each section in note form first, then use your notes to build your presentation, explainer or poster.',
    tasks: [
      {
        prompt: '<strong>1. My concept.</strong> State the AI concept you have chosen and write a one-sentence definition in plain language. Why did you choose it?',
        lines: 4,
        answer: 'Planning task — answers will vary. A strong choice is focused (for example “self-attention in a Transformer”) rather than a whole field (“AI”). The plain-language definition should be accurate and understandable to a non-expert.',
      },
      {
        prompt: '<strong>2. How it works.</strong> Explain the mechanism step by step. Sketch or describe a diagram that shows the main components and how information flows between them.',
        lines: 6,
        answer: 'Planning task. The explanation should use a concrete worked example or flow diagram. For example, gradient descent: start with a parameter → compute the loss → compute the derivative → update the parameter → repeat.',
      },
      {
        prompt: '<strong>3. Mathematics.</strong> Write one key formula for your concept. Define every symbol, then create and solve a small numerical example.',
        lines: 6,
        answer: 'Planning task. Check that the formula is correct, every symbol is defined and the numerical example is arithmetically accurate. For example, for the perceptron: z = Σwᵢxᵢ + b and y = step(z), with a full substitution.',
      },
      {
        prompt: '<strong>4. Historical development.</strong> List at least two dated events or papers connected to your concept and the people involved. Explain how one development led to the next.',
        lines: 5,
        answer: 'Planning task. Use the timeline and at least one primary or credible secondary source. A strong answer distinguishes documented events from simplified narratives.',
      },
      {
        prompt: '<strong>5. Applications and limitations.</strong> Describe two real applications (saying whether each is deployed, experimental or speculative) and two substantive limitations or risks.',
        lines: 6,
        answer: 'Planning task. Strong answers are specific and balanced: they do not present demos as deployments, and they explain who could be affected by each limitation.',
      },
      {
        prompt: '<strong>6. Sources and self-check.</strong> List at least two credible sources in a consistent format. Then write one question you still have about the concept and one thing you will check with a classmate before presenting.',
        lines: 4,
        answer: 'Planning task. Sources should be real and verifiable (for example a paper DOI, a textbook, an official documentation page or a reputable encyclopedia). Checking a draft with a classmate helps catch unclear explanations and unsupported claims.',
      },
    ],
  },
};
