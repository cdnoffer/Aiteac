const raw = String.raw;

export default {
  id: 7,
  slug: 'history-of-modern-ai',
  title: 'The History of Modern AI',
  categoryId: 'history',
  duration: 40,
  level: 'Core',
  description:
    'From the first AI winter and expert systems to ImageNet, AlphaGo and Transformers — the booms, busts and breakthroughs that created modern AI.',
  essentialQuestion: 'Why has AI alternated between bursts of excitement and periods of disappointment — and what made the recent rise different?',
  objectives: [
    'Explain the causes and consequences of the first and second AI winters.',
    'Describe how expert systems worked and why they were both successful and fragile.',
    'Identify the contributions of Rosenblatt, Hinton, LeCun and Bengio.',
    'Explain why the ImageNet result in 2012 was a turning point for deep learning.',
    'Connect the Transformer architecture to the rise of modern large language models.',
  ],
  sections: [
    {
      id: 'from-optimism-to-winter',
      title: 'From Dartmouth Optimism to the First Winter',
      teach: [
        'After 1956, AI labs flourished with ambitious projects in theorem proving, games, robotics and language.',
        'Early programs worked in small, tidy domains but struggled with the complexity of the real world.',
        'The 1973 Lighthill Report criticised AI’s failure to meet its grand promises, especially the problem of combinatorial explosion.',
        'Funding cuts in Britain and the United States contributed to the first AI winter, roughly 1974–1980.',
      ],
      body: raw`
        <p class="lead">The decades after Dartmouth were a period of intense optimism. Researchers built programs that played checkers and chess, proved theorems, solved algebra problems, controlled robot arms and held simple conversations. Funding flowed from universities, defence agencies and governments.</p>

        <p>Some of these systems were genuinely impressive in their chosen worlds. <strong>SHRDLU</strong> (late 1960s) could follow instructions about coloured blocks in a toy world and answer questions about what it had done. <strong>MYCIN</strong> (developed at Stanford in the 1970s) used several hundred rules to advise doctors on bacterial infections. <strong>ELIZA</strong> showed how simple pattern matching could create a convincing illusion of conversation.</p>

        <h3>The world outside the toy box</h3>
        <p>The trouble was that toy worlds are carefully bounded. Real scenes contain unknown objects, messy lighting and unexpected events. Real language is full of ambiguity, context and implied knowledge. Symbolic programs needed all relevant knowledge written down explicitly, and search spaces grew explosively as problems became more realistic.</p>

        <div class="callout callout--history">
          <div class="callout__label">The Lighthill Report (1973)</div>
          <p>At the request of the UK Science Research Council, the mathematician Sir James Lighthill reviewed the state of AI research. His report concluded that the field had failed to achieve its “grandiose objectives” and highlighted the <strong>combinatorial explosion</strong>: methods that worked on small examples became hopelessly slow on realistic ones. The report contributed to severe cuts in UK AI funding.</p>
        </div>

        <p>In the United States, defence funding also became more targeted. The Mansfield Amendment of 1969 pushed DARPA toward mission-oriented research, and by the mid-1970s support for open-ended AI work had fallen. The result is conventionally called the <strong>first AI winter</strong>, usually dated 1974–1980.</p>

        <div class="callout callout--warning">
          <div class="callout__label">Fact and interpretation</div>
          <p>“AI winter” is a metaphor for reduced funding and confidence, not a period when all research stopped. Historians continue to debate how uniform the freeze was; some point out that the AI research community kept growing through the 1970s even as high-profile funding was cut. What is clear is that inflated expectations met hard limits, and funders pulled back.</p>
        </div>
      `,
    },
    {
      id: 'expert-systems',
      title: 'Expert Systems and the 1980s Boom',
      teach: [
        'An expert system stores knowledge as explicit if–then rules in a knowledge base and applies them with an inference engine.',
        'XCON, a system for configuring VAX computers at Digital Equipment Corporation, reportedly saved tens of millions of dollars.',
        'Expert systems were narrow but valuable: they captured specialist knowledge in a well-defined domain.',
        'They were expensive to build and maintain, brittle outside their domain and unable to learn from new cases.',
      ],
      body: raw`
        <p class="lead">If general-purpose intelligence was too hard, perhaps highly specialised expertise could be captured instead. That was the promise of <strong>expert systems</strong>, and for a time in the 1980s it transformed the AI industry.</p>

        <p>An expert system has three main parts. A <strong>knowledge base</strong> contains facts and if–then rules written by human specialists and “knowledge engineers”. An <strong>inference engine</strong> applies those rules to the facts about a new case, often chaining rules together to reach a conclusion. An <strong>explanation module</strong> can show which rules led to the answer — a transparency advantage over many neural networks.</p>

        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Rule</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>IF the organism is gram-positive AND its shape is coccus AND it grows in chains</td><td>THEN there is suggestive evidence that the organism is streptococcus</td></tr>
              <tr><td>IF an order requires two disk drives AND the cabinet slot is full</td><td>THEN add an expansion cabinet</td></tr>
            </tbody>
          </table>
        </div>

        <p>These simplified examples show the style: knowledge is written as rules, and the system reasons by matching and chaining them. MYCIN advised on infections; DENDRAL helped identify chemical structures from mass spectra; XCON (also called R1), developed at Carnegie Mellon for Digital Equipment Corporation, configured VAX computer orders. XCON was the commercial showcase of the boom, reportedly saving DEC tens of millions of dollars per year.</p>

        <h3>Why the boom happened</h3>
        <p>By the mid-1980s, corporations were spending billions on AI, much of it on in-house expert-system departments. Specialised LISP workstations from companies such as Symbolics and LISP Machines Inc. sold for high prices, because they were optimised to run the LISP programming language used by many AI systems. Japan’s Fifth Generation Computer project (launched in 1982) aimed to build powerful logic-based machines and prompted similar national programmes elsewhere.</p>

        <h3>Why expert systems were fragile</h3>
        <ul>
          <li><strong>Knowledge acquisition bottleneck:</strong> experts often cannot explain exactly how they make a judgement, so extracting and organising rules is slow and costly.</li>
          <li><strong>Maintenance:</strong> every change in the domain may require editing hundreds of interacting rules. DEC eventually needed dozens of staff simply to maintain its expert-system infrastructure.</li>
          <li><strong>Brittleness:</strong> outside the narrow domain, the system has no common sense and may give absurd answers with confidence.</li>
          <li><strong>No learning:</strong> a classic expert system does not improve automatically from new examples; someone must update the rules.</li>
        </ul>

        <p>These weaknesses did not make expert systems useless — rule-based systems are still used in configuration, compliance and medicine. But they could not deliver the broad, self-improving intelligence that the hype had promised.</p>
      `,
    },
    {
      id: 'second-winter',
      title: 'The Second AI Winter',
      teach: [
        'In 1987 the market for specialised LISP-machine hardware collapsed as cheaper general-purpose workstations became powerful enough.',
        'Expert systems proved costly to maintain and were abandoned in many companies.',
        'Funding and commercial investment fell sharply in the second AI winter, usually dated 1987–1993.',
        'Even during this downturn, connectionist research on neural networks continued and backpropagation gained influence.',
      ],
      body: raw`
        <p class="lead">The 1980s boom rested on fragile economics. By the late 1980s, the limits of expert systems were becoming clear, and the specialist hardware they depended on was being overtaken by ordinary computers.</p>

        <p>In 1987 the market for LISP machines collapsed. Workstations from companies such as Sun Microsystems, and later powerful desktop computers, could run LISP software at a fraction of the cost. An entire specialised hardware industry, worth hundreds of millions of dollars, shrank rapidly. At the same time, DARPA’s Strategic Computing Initiative scaled back some of its most ambitious projects, and Japan’s Fifth Generation project did not meet its original goals.</p>

        <p>Expert systems themselves were becoming a maintenance burden. Companies that had built large rule bases found that updating them required scarce, expensive specialists, and the systems could not adapt to changing conditions or learn from experience. Many were quietly retired. The field entered the <strong>second AI winter</strong>, conventionally dated 1987–1993, with lingering effects into the late 1990s.</p>

        <div class="callout callout--history">
          <div class="callout__label">Neural networks kept working</div>
          <p>In the same period, connectionist research quietly advanced. In 1986, Rumelhart, Hinton and Williams published their influential account of backpropagation, following earlier work by Linnainmaa, Werbos and others. Yann LeCun’s convolutional networks in the late 1980s and 1990s could recognise handwritten digits. The “winter” froze funding and public enthusiasm, not all progress.</p>
        </div>

        <div class="callout callout--note">
          <div class="callout__label">A pattern worth remembering</div>
          <p>Both booms followed a similar script: a narrow success was presented as a step toward general intelligence, investment rushed in, reality fell short of the inflated expectations, and funding collapsed. The lesson is not that AI is worthless; it is that we should separate <em>real capability</em> from <em>projected capability</em>.</p>
        </div>
      `,
    },
    {
      id: 'statistical-turn',
      title: 'The Statistical Turn',
      teach: [
        'In the 1990s and 2000s, AI increasingly shifted from hand-written rules toward statistical machine learning.',
        'Methods such as support vector machines, decision trees, random forests and Bayesian networks learned patterns from data.',
        'IBM’s Deep Blue defeated Garry Kasparov in 1997 using massive search and chess-specific evaluation — not machine learning as we now know it.',
        'The new emphasis was on generalisation: performing well on unseen data, measured by benchmarks.',
      ],
      body: raw`
        <p class="lead">After the second winter, the centre of gravity moved from encoded rules to statistical inference. Instead of asking experts to write down what they knew, researchers asked algorithms to estimate patterns from examples.</p>

        <p>This was not an entirely new idea — Rosenblatt’s perceptron and Samuel’s checkers program had learned from data decades earlier — but the 1990s brought a wave of powerful, well-understood methods:</p>

        <ul>
          <li><strong>Support vector machines (SVMs)</strong> found decision boundaries with the largest possible margin between classes and became popular for classification in the 1990s.</li>
          <li><strong>Decision trees and ensembles</strong> such as random forests combined many simple rules learned from data, improving accuracy by averaging many models.</li>
          <li><strong>Bayesian networks</strong> represented uncertain relationships between variables as probability distributions.</li>
          <li><strong>Reinforcement learning</strong> matured as a framework for learning actions from rewards, notably with TD-Gammon’s strong backgammon play in the early 1990s.</li>
        </ul>

        <p>Machine learning developed its own rigorous culture of evaluation: split data into training and test sets, compare methods on shared benchmarks, and measure generalisation rather than just fitting the training examples. This culture — and the statistical tools behind it — remains central to AI today.</p>

        <div class="callout callout--history">
          <div class="callout__label">Deep Blue (1997)</div>
          <p>IBM’s Deep Blue defeated world chess champion Garry Kasparov 3½–2½ in a six-game match. Deep Blue combined specialised chess chips, parallel search of many positions per second and evaluation functions tuned with chess grandmasters. It was a triumph of engineering and search, not of deep learning. Its narrow, hand-crafted brilliance anticipated later debates about whether specialised superhuman performance amounts to general intelligence.</p>
        </div>
      `,
    },
    {
      id: 'deep-learning-revival',
      title: 'The Neural Revival: Rosenblatt to AlexNet',
      teach: [
        'Frank Rosenblatt created the perceptron (1958). Geoffrey Hinton, Yann LeCun and Yoshua Bengio later pioneered modern neural networks and deep learning.',
        'LeCun’s LeNet-5 (1998) showed convolutional networks could recognise handwritten digits end to end.',
        'In 2006, Hinton and colleagues helped revive interest in deep networks; large datasets and GPUs soon followed.',
        'In 2012, AlexNet won ImageNet by a huge margin, convincing the field that deep learning worked at scale.',
      ],
      body: raw`
        <p class="lead">The deepest roots of today’s AI lie in connectionism: the idea that intelligence can emerge from many simple units whose connection strengths are learned. Four researchers are especially associated with the long path from the perceptron to modern deep learning.</p>

        <div class="info-grid">
          <div class="info-card">
            <div class="info-card__meta">1928–1971</div>
            <h4>Frank Rosenblatt</h4>
            <p>Psychologist and computer scientist at Cornell. His 1958 perceptron was the first widely known trainable artificial neuron, and the Mark I Perceptron made the idea physical.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">Born 1947</div>
            <h4>Geoffrey Hinton</h4>
            <p>A central figure in backpropagation (1986), deep belief networks (2006) and AlexNet (2012). He shared the 2024 Nobel Prize in Physics for foundational discoveries enabling machine learning with artificial neural networks.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">Born 1960</div>
            <h4>Yann LeCun</h4>
            <p>Developed convolutional neural networks and LeNet-5 for handwritten digit and document recognition, establishing the template for modern computer vision.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">Born 1964</div>
            <h4>Yoshua Bengio</h4>
            <p>Pioneered neural probabilistic language models, word embeddings and deep learning methods. His work helped connect neural networks with the statistical study of language.</p>
          </div>
        </div>

        <p>These researchers did not work alone; each led large groups and collaborated with many students and colleagues. Nor was the revival a single event. In 1998, LeCun and colleagues published LeNet-5, showing that a convolutional network trained end to end with backpropagation could read handwritten characters more accurately than hand-engineered systems. LeNet used small learned filters that slide across an image — a <strong>convolution</strong> — so the same feature detector can be reused at every position.</p>

        <p>In 2006, Hinton, Osindero and Teh showed that deep belief networks could be trained layer by layer, and related work by Bengio and others renewed confidence that deep networks were trainable. But the decisive demonstration came when three trends met.</p>

        <h3>ImageNet and AlexNet (2012)</h3>
        <p>Fei-Fei Li and colleagues built ImageNet, a large labelled image database, and launched the ImageNet Large Scale Visual Recognition Challenge (ILSVRC). In 2012, a deep convolutional network from the University of Toronto — Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton, often called <strong>AlexNet</strong> — won the challenge by a stunning margin. The winning ensemble achieved a top-5 error rate of 15.3%, compared with 26.2% for the second-best entry.</p>

        <div class="callout callout--warning">
          <div class="callout__label">Fact and interpretation</div>
          <p>The famous 15.3% figure belongs to an ensemble of seven networks, two of which were pre-trained on additional ImageNet data. The single AlexNet described in the paper scored 18.2% top-5 error on validation. Both numbers were far ahead of non-deep methods. The real significance is not one precise score but that a general recipe — deep networks + big data + GPUs + backpropagation — clearly outperformed hand-engineered features.</p>
        </div>

        <p>AlexNet used ReLU activations, dropout regularisation and a GPU implementation of convolutions. Its success was followed by rapid progress: deeper convolutional networks for vision, recurrent networks and attention for sequences, and eventually the Transformer.</p>
      `,
    },
    {
      id: 'transformers-to-generative',
      title: 'From Transformers to Generative AI',
      teach: [
        'AlphaGo (2016) combined deep networks with search and reinforcement learning to defeat a top Go player.',
        'The Transformer (2017) replaced recurrence with self-attention, making it practical to train very large language models.',
        'Pre-trained models such as BERT and GPT (2018), GPT-3 (2020) and ChatGPT (2022) made language AI a mainstream tool.',
        'Since 2023, multimodal systems and open-weight models have made the ecosystem broader and more contested.',
      ],
      body: raw`
        <p class="lead">The deep-learning revolution that began in computer vision soon reached games, language and ultimately the general public.</p>

        <h3>2016: AlphaGo</h3>
        <p>Go is far harder than chess for search-based programs because the number of possible positions is astronomically large. In March 2016, DeepMind’s <strong>AlphaGo</strong> defeated Lee Sedol, one of the world’s strongest players, four games to one. AlphaGo combined deep neural networks, which estimated promising moves and the value of positions, with Monte Carlo tree search. It learned first from human games and then improved by playing against itself through reinforcement learning. Its successor, AlphaGo Zero, learned from self-play alone.</p>

        <h3>2017: The Transformer</h3>
        <p>In 2017, Vaswani and colleagues at Google published <em>“Attention Is All You Need”</em>. They introduced the <strong>Transformer</strong>, an architecture built around <strong>self-attention</strong>: every token in a sequence can weigh its relationship to every other token, and the calculation can be performed in parallel across the whole sequence. This was far better suited to modern GPUs than earlier recurrent networks, which processed words one at a time. Lesson 08 explains the mathematics in detail.</p>

        <h3>2018–2022: Pre-training at scale</h3>
        <ul>
          <li><strong>2018:</strong> BERT (Google) and GPT (OpenAI) showed that pre-training a Transformer on large text corpora and then fine-tuning it could achieve strong results across many language tasks.</li>
          <li><strong>2020:</strong> GPT-3 scaled the approach to 175 billion parameters. The paper showed that a large enough language model could perform new tasks from a few examples in its prompt, without weight updates.</li>
          <li><strong>30 November 2022:</strong> OpenAI released ChatGPT, a conversational interface built on a GPT-3.5-series model and fine-tuned with human feedback. It reached a mass audience within weeks and triggered a global wave of investment, products and public debate.</li>
        </ul>

        <h3>2023 onwards</h3>
        <p>The field diversified. GPT-4 (March 2023) was described as a large multimodal model accepting image and text inputs. Open-weight models such as Meta’s Llama 2 (July 2023) made capable language models widely available for research and local use. Image, audio and video generation improved rapidly. At the same time, the EU AI Act entered into force in August 2024, and the 2024 Nobel Prizes recognised foundational work on neural networks (Physics) and protein structure prediction (Chemistry).</p>

        <div class="callout callout--warning">
          <div class="callout__label">Separate capability from hype</div>
          <p>Modern systems are genuinely remarkable at pattern recognition, translation, coding assistance and text generation. They are also prone to confident errors, reflect biases in their training data and require enormous computing resources. Historical perspective helps us ask better questions: What is the actual capability? What evidence supports the claim? Who benefits, and who bears the risk?</p>
        </div>
      `,
    },
    {
      id: 'interactive-timeline',
      title: 'Interactive: The Full Timeline',
      teach: [
        'Use the era buttons to filter the timeline, then click any event to reveal its people, discovery, significance and connection to later work.',
        'Each entry separates documented facts from historical interpretation in the “Fact and interpretation” note.',
      ],
      body: raw`
        <p class="lead">Explore the complete timeline below. Every event includes the people involved, what was discovered, why it mattered and how it connects to later developments.</p>
        <p><strong>Investigation task:</strong> choose one AI winter and one breakthrough. For each, write a sentence explaining what changed in the technology and a sentence explaining what changed in public or funder confidence. Then compare the two.</p>
      `,
    },
    {
      id: 'history-lessons',
      title: 'What History Teaches Us',
      teach: [
        'AI has repeatedly moved from narrow success to inflated expectations, followed by disappointment and reduced funding.',
        'Progress depended on the combination of better algorithms, more data and faster hardware — not on any single idea.',
        'Narrow systems can be superhuman in one domain while lacking common sense and flexibility elsewhere.',
        'History is written by participants and shaped by hindsight. Distinguish documented events from simplified stories.',
      ],
      body: raw`
        <p class="lead">History is not just a list of dates. It helps us recognise patterns that are still operating in today’s AI debates.</p>

        <h3>Three recurring patterns</h3>
        <div class="info-grid">
          <div class="info-card">
            <div class="info-card__meta">Pattern 1</div>
            <h4>Hype cycles</h4>
            <p>Early results in a narrow setting are presented as signs of general intelligence. When the wider world proves harder, support collapses. Both AI winters followed this pattern, and today’s claims about near-term superintelligence deserve similar scrutiny.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">Pattern 2</div>
            <h4>Ingredients, not miracles</h4>
            <p>Breakthroughs came when algorithms, data and computing power were ready together. AlexNet needed convolutional networks, GPUs and ImageNet; ChatGPT needed attention, huge text corpora, large-scale training and human feedback.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">Pattern 3</div>
            <h4>Narrow strength, broad limits</h4>
            <p>From XCON to Deep Blue to AlphaGo, AI has excelled in bounded domains while failing to transfer common sense. General flexibility remains a research problem, not an established property of current systems.</p>
          </div>
        </div>

        <h3>Facts, interpretations and hindsight</h3>
        <p>Popular histories sometimes compress messy collaborations into stories of lone geniuses or “the moment AI was born”. Good history is more careful. Dartmouth did not create AI by itself; backpropagation was not invented in 1986 alone; AlexNet’s headline score came from an ensemble. These nuances do not diminish the achievements — they make them more honest and more interesting.</p>

        <div class="callout callout--discussion">
          <div class="callout__label">Discussion</div>
          <p>Which is more dangerous: overestimating AI or underestimating it? Overestimation can waste money and create unrealistic expectations; underestimation can miss real risks or benefits. Use evidence from at least two periods in this lesson to support your view.</p>
        </div>
      `,
    },
  ],
  demo: {
    section: 'interactive-timeline',
    lab: 'timeline-modern',
  },
  knowledgeCheck: [
    {
      id: 'k1',
      question: 'Which development is most closely associated with the start of the first AI winter?',
      options: [
        'The publication of the Lighthill Report (1973) and subsequent funding cuts',
        'The release of ChatGPT',
        'The invention of the Transformer',
        'Rosenblatt’s construction of the Mark I Perceptron',
      ],
      answer: 0,
      explanation:
        'The Lighthill Report criticised AI’s failure to meet its ambitious goals and highlighted combinatorial explosion. It contributed to UK funding cuts, and cuts in the US followed, leading to the first AI winter of roughly 1974–1980.',
    },
    {
      id: 'k2',
      question: 'What was a major weakness of 1980s expert systems such as XCON?',
      options: [
        'They required GPUs that did not exist yet.',
        'They were costly to maintain, brittle outside their narrow domain and unable to learn from new data.',
        'They could not represent knowledge as rules.',
        'They were less accurate than random guessing in every domain.',
      ],
      answer: 1,
      explanation:
        'Expert systems encoded knowledge as rules and succeeded in narrow domains, but the rule bases were expensive to update, the systems lacked common sense and they did not learn automatically from experience.',
    },
    {
      id: 'k3',
      question: 'Why is AlexNet’s 2012 ImageNet result considered a turning point for deep learning?',
      options: [
        'It was the first neural network ever built.',
        'It defeated Garry Kasparov at chess.',
        'A deep convolutional network, trained on a large dataset using GPUs, beat non-deep methods by a huge margin.',
        'It introduced the perceptron learning rule.',
      ],
      answer: 2,
      explanation:
        'AlexNet showed that deep convolutional networks trained with backpropagation on large datasets and GPUs clearly outperformed hand-engineered feature pipelines. Its contest-winning ensemble achieved 15.3% top-5 error against 26.2% for second place.',
    },
    {
      id: 'k4',
      question: 'What was the key architectural idea of the 2017 Transformer?',
      options: [
        'It processed words strictly one at a time using recurrent connections.',
        'It replaced hand-written rules with a large knowledge base.',
        'It was built around self-attention, letting every token weigh its relationship to every other token in parallel.',
        'It used reinforcement learning to play Go.',
      ],
      answer: 2,
      explanation:
        '“Attention Is All You Need” introduced the Transformer, built around self-attention rather than recurrence or convolution. Parallel processing made it practical to train very large language models.',
    },
    {
      id: 'k5',
      question: 'Which statement best reflects the principle “separate capability from projected capability”?',
      options: [
        'A system’s performance on a narrow benchmark proves it has general intelligence.',
        'A system’s demonstrated ability on specific tasks should be distinguished from claims about what it might soon be able to do.',
        'Funding should always increase when a field promises a breakthrough.',
        'Historical AI winters prove that AI research never produces useful results.',
      ],
      answer: 1,
      explanation:
        'AI history shows repeated cycles in which narrow successes were treated as proof of broad, imminent intelligence. Careful evaluation separates what has been demonstrated from speculation about future capability.',
    },
  ],
  summary: [
    'Early symbolic AI achieved impressive results in narrow domains but struggled with common sense and combinatorial explosion.',
    'The first AI winter (roughly 1974–1980) followed the Lighthill Report and funding cuts. Expert systems such as XCON powered the 1980s boom.',
    'The second AI winter (roughly 1987–1993) followed the collapse of the LISP-machine market and the maintenance failures of expert systems.',
    'Statistical machine learning shifted the field toward learning from data and measuring generalisation.',
    'LeCun, Hinton and Bengio helped sustain and revive neural-network research; AlexNet’s 2012 ImageNet win demonstrated deep learning at scale.',
    'The Transformer (2017) enabled pre-trained language models, leading to GPT-3 (2020), ChatGPT (2022) and today’s multimodal generative AI.',
  ],
  furtherReading: [
    {
      title: 'How the AI Boom Went Bust',
      authors: 'Thomas Haigh',
      source: 'Communications of the ACM (2024)',
      url: 'https://cacm.acm.org/opinion/how-the-ai-boom-went-bust/',
      note: 'A historian’s revisionist account of the 1970s and 1980s AI booms and the winter that followed.',
    },
    {
      title: 'History of AI Winters',
      authors: 'Actuaries Institute',
      source: 'Research article (2018)',
      url: 'https://www.actuaries.asn.au/research-analysis/history-of-ai-winters',
      note: 'A concise overview of the Lighthill Report, XCON, LISP machines and the two winters.',
    },
    {
      title: 'ImageNet Classification with Deep Convolutional Neural Networks',
      authors: 'Alex Krizhevsky, Ilya Sutskever and Geoffrey E. Hinton',
      source: 'NeurIPS (2012)',
      url: 'https://proceedings.neurips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf',
      note: 'The AlexNet paper, including the exact top-5 error figures and a clear description of GPU training.',
    },
    {
      title: 'Attention Is All You Need',
      authors: 'Ashish Vaswani et al.',
      source: 'NeurIPS (2017)',
      url: 'https://arxiv.org/abs/1706.03762',
      note: 'The paper that introduced the Transformer architecture.',
    },
    {
      title: 'Deep Learning',
      authors: 'Yann LeCun, Yoshua Bengio and Geoffrey Hinton',
      source: 'Nature, 521, 436–444 (2015)',
      url: 'https://doi.org/10.1038/nature14539',
      note: 'A review of deep learning written on the eve of the Transformer era.',
    },
    {
      title: 'Interactive timeline: AI history',
      authors: 'AI Foundations',
      source: 'This website',
      url: '#/timeline',
      note: 'The full expandable timeline with every event, source and fact-versus-interpretation note.',
    },
  ],
  worksheet: {
    title: 'Worksheet 07 · The History of Modern AI',
    instructions:
      'Use specific historical examples and dates where possible. For explanation questions, aim for three or four precise sentences.',
    tasks: [
      {
        prompt: '<strong>1. Compare the winters.</strong> Complete a table with one cause and one consequence for the first AI winter (1974–1980) and the second AI winter (1987–1993).',
        lines: 6,
        answer: 'First: causes include the Lighthill Report (1973), funding cuts and combinatorial explosion limiting early programs; consequences include reduced UK and US AI funding and the collapse of many ambitious research programmes. Second: causes include the 1987 collapse of the LISP-machine market, the cost and brittleness of expert systems and disappointment with projects such as the Fifth Generation project; consequences include falling commercial investment, abandoned expert systems and the field’s shift toward statistical machine learning.',
      },
      {
        prompt: '<strong>2. Expert systems.</strong> Explain one reason XCON was valuable and two reasons expert systems became difficult to sustain.',
        lines: 5,
        answer: 'XCON captured specialist configuration knowledge in if–then rules and reportedly saved DEC tens of millions of dollars. Expert systems were difficult to sustain because (1) updating large, interacting rule bases required scarce and expensive experts, and (2) they were brittle outside their narrow domain and could not learn automatically from new cases.',
      },
      {
        prompt: '<strong>3. Three ingredients.</strong> Explain how data, computing power and algorithms each contributed to the deep-learning breakthrough around 2012. Use ImageNet and AlexNet as examples.',
        lines: 5,
        answer: 'Data: ImageNet provided over a million labelled training images for 1,000 categories. Computing power: GPUs made it practical to train large convolutional networks. Algorithms: deep convolutional networks with ReLU activations and dropout, trained with backpropagation, could learn useful features directly from images. Together they produced AlexNet’s decisive 2012 ImageNet win.',
      },
      {
        prompt: '<strong>4. Fact or interpretation?</strong> Read each statement and label it <em>F</em> (supported fact) or <em>I</em> (interpretation or over-simplification). Correct any false statements in a sentence. (a) “Minsky and Papert proved in 1969 that neural networks can never work.” (b) “AlexNet’s contest-winning top-5 error in 2012 was 15.3%.” (c) “The Transformer was invented in 2017 and replaced all other AI methods overnight.”',
        lines: 5,
        answer: '(a) I — they proved limits of single-layer perceptrons, not all neural networks. (b) F — the winning ensemble achieved 15.3% top-5 error; a single AlexNet scored 18.2% on validation. (c) I — the Transformer was introduced in 2017, but other methods continued and it became dominant over time through scaling and adaptation.',
      },
      {
        prompt: '<strong>5. Explain the pattern.</strong> Describe the recurring pattern of “boom, disappointment, winter” in AI history. Do you think it can still happen today? Give one reason for your answer.',
        lines: 5,
        answer: 'Answers will vary. The pattern: a narrow success generates excitement and promises of general capability; investment and expectations rise; real-world complexity proves harder than expected; disappointment leads to funding cuts and reduced confidence. It can still happen: current generative AI is genuinely useful but faces high costs, reliability problems and hype, so a gap between promises and delivery could reduce investment. It may also differ from earlier winters because today’s systems have widespread commercial deployment and massive infrastructure investment.',
      },
    ],
  },
};
