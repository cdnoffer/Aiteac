// Historical timeline data.
// Dates and claims were checked against the primary papers, publisher records,
// and the reference works linked in each entry's `source` field (December 2026).
// Each event separates the documented discovery from the historical interpretation.

export const TIMELINE_ERAS = [
  'Foundations',
  'Early AI',
  'Winters & expert systems',
  'Machine learning & deep learning',
  'Generative AI',
];

export const TIMELINE = [
  {
    id: '1943-mcculloch-pitts',
    year: 1943,
    sortYear: 1943,
    yearLabel: '1943',
    era: 'Foundations',
    title: 'A mathematical model of the neuron',
    people: 'Warren S. McCulloch and Walter Pitts',
    discovery:
      'McCulloch, a neurophysiologist, and Pitts, a logician, published “A Logical Calculus of the Ideas Immanent in Nervous Activity”. They modelled a neuron as a simple threshold unit: it receives inputs, adds them, and fires if the total reaches a threshold. Networks of these units can compute logical functions.',
    importance:
      'This was one of the first precise bridges between nervous systems and computation. It gave later researchers a mathematical object — the artificial neuron — that could be analysed and built.',
    connection:
      'The weighted-sum-and-threshold idea leads directly to the perceptron (1958) and to the artificial neurons used in today’s neural networks.',
    caution:
      'The model is a radical simplification: real neurons are not simple on/off threshold gates. It is best read as a mathematical idealisation, not a complete description of the brain.',
    source: {
      label: 'McCulloch & Pitts (1943), Bulletin of Mathematical Biophysics',
      url: 'https://doi.org/10.1007/BF02478259',
    },
  },
  {
    id: '1950-turing',
    year: 1950,
    sortYear: 1950,
    yearLabel: '1950',
    era: 'Foundations',
    title: 'Turing asks: “Can machines think?”',
    people: 'Alan M. Turing',
    discovery:
      'In “Computing Machinery and Intelligence”, Turing replaced the vague question “Can machines think?” with a practical imitation game. A human interrogator exchanges text messages with a hidden human and a hidden machine. If the interrogator cannot reliably tell them apart, Turing argued we should not dismiss the machine’s claim to think.',
    importance:
      'The paper framed machine intelligence as something that could be investigated scientifically. It also anticipated objections — from theology to consciousness — and proposed the idea that a machine could learn by being “educated” rather than programmed by hand.',
    connection:
      'The Turing Test became the public benchmark for the field’s first decades. The question behind it — is imitation the same as understanding? — still shapes debates about large language models.',
    caution:
      'Turing did not claim that passing the test proves consciousness. He offered the imitation game as a replacement for an unanswerable philosophical question, not as a definition of thought.',
    source: {
      label: 'Turing (1950), Mind 59(236), 433–460',
      url: 'https://doi.org/10.1093/mind/LIX.236.433',
    },
  },
  {
    id: '1956-dartmouth',
    year: 1956,
    sortYear: 1956,
    yearLabel: '1956',
    era: 'Early AI',
    title: 'The Dartmouth Summer Research Project',
    people: 'John McCarthy, Marvin Minsky, Nathaniel Rochester and Claude Shannon',
    discovery:
      'A small group of mathematicians, engineers and philosophers gathered at Dartmouth College for a summer workshop. Their proposal, written in 1955, introduced the term “artificial intelligence” and conjectured that every aspect of learning or intelligence could in principle be described precisely enough for a machine to simulate it.',
    importance:
      'The workshop is conventionally treated as the founding event of AI as a named research field. It brought together symbolic logic, neural networks, automata theory and cybernetics under one ambitious research programme.',
    connection:
      'Participants and visitors — including McCarthy, Minsky, Shannon, Newell and Simon — shaped the next two decades of symbolic AI, from logic-based reasoning to early programs that played games and proved theorems.',
    caution:
      'Dartmouth did not produce a single breakthrough algorithm. Its importance is mainly institutional and conceptual: it named and organised a field. The famous 1955 proposal is more reliable evidence for the founders’ ambitions than later stories about the workshop itself.',
    source: {
      label: 'McCarthy, Minsky, Rochester & Shannon (1955), Dartmouth proposal',
      url: 'https://www-formal.stanford.edu/jmc/history/dartmouth/dartmouth.html',
    },
  },
  {
    id: '1958-rosenblatt',
    year: 1958,
    sortYear: 1958,
    yearLabel: '1958',
    era: 'Early AI',
    title: 'Rosenblatt’s perceptron',
    people: 'Frank Rosenblatt',
    discovery:
      'Rosenblatt published a probabilistic model of a learning machine called the perceptron. It adjusted the strengths of connections between input units and output units so that it could learn to classify simple patterns. A hardware version, the Mark I Perceptron, was built at Cornell Aeronautical Laboratory and publicly demonstrated in 1958.',
    importance:
      'The perceptron turned the artificial neuron into a trainable classifier. Its learning rule — increase weights for correct associations and decrease them for errors — was an early, concrete example of learning from data.',
    connection:
      'The perceptron is the ancestor of the artificial neuron in Lesson 05. Multi-layer networks (Lesson 06) overcome the limitation that a single perceptron can only separate classes with a straight line or plane.',
    caution:
      'Early press reports were far more excited than the evidence justified, describing the machine as an “electronic brain”. The Mark I was a specialised pattern-recognition device, not a general-purpose thinking machine.',
    source: {
      label: 'Rosenblatt (1958), Psychological Review 65(6), 386–408',
      url: 'https://doi.org/10.1037/h0042519',
    },
  },
  {
    id: '1959-samuel',
    year: 1959,
    sortYear: 1959,
    yearLabel: '1959',
    era: 'Early AI',
    title: 'Checkers, learning and the phrase “machine learning”',
    people: 'Arthur L. Samuel, IBM',
    discovery:
      'Samuel published work on a checkers-playing program that improved its play through experience, including self-play. His widely cited 1959 paper, “Some Studies in Machine Learning Using the Game of Checkers”, helped popularise the term “machine learning”.',
    importance:
      'It showed that a program could improve at a task without being explicitly programmed with every rule of good play. Samuel avoided claiming that the program thought like a human.',
    connection:
      'The idea of improving performance through feedback from experience is the core of modern machine learning (Lessons 03 and 04).',
    caution:
      'Samuel’s program did not learn in the same way as a modern deep network: it used hand-designed features and a form of rote learning. It is the concept of learning from experience that connects it to today.',
    source: {
      label: 'Samuel (1959), IBM Journal of Research and Development 3(3), 210–229',
      url: 'https://doi.org/10.1147/rd.33.0210',
    },
  },
  {
    id: '1966-eliza',
    year: 1966,
    sortYear: 1966,
    yearLabel: '1966',
    era: 'Early AI',
    title: 'ELIZA and the illusion of understanding',
    people: 'Joseph Weizenbaum, MIT',
    discovery:
      'Weizenbaum’s ELIZA program simulated a conversation by matching patterns in typed text and applying simple transformation rules. Its most famous script, DOCTOR, imitated a Rogerian psychotherapist by turning many statements into questions.',
    importance:
      'ELIZA showed how easily people read understanding into a system that only manipulates symbols. Weizenbaum later became a prominent critic of treating such programs as genuinely intelligent.',
    connection:
      'ELIZA anticipates two recurring themes: natural language processing (Lesson 08) and the danger of mistaking fluent output for comprehension or reliability (Lesson 09).',
    caution:
      'ELIZA had no model of meaning or world knowledge. Its responses came from a relatively small set of pattern-matching rules and templates.',
    source: {
      label: 'Weizenbaum (1966), Communications of the ACM 9(1), 36–45',
      url: 'https://doi.org/10.1145/365153.365168',
    },
  },
  {
    id: '1969-perceptrons',
    year: 1969,
    sortYear: 1969,
    yearLabel: '1969',
    era: 'Early AI',
    title: 'Perceptrons: the limits of a single layer',
    people: 'Marvin Minsky and Seymour Papert',
    discovery:
      'Their book Perceptrons gave a rigorous mathematical analysis of what single-layer perceptrons can and cannot compute. In particular, it showed that such a machine cannot represent functions like exclusive-OR (XOR) unless the inputs are first transformed into a richer representation.',
    importance:
      'The result clarified a real mathematical limitation rather than proving that all neural networks were hopeless. It helped shift funding and attention away from connectionist networks during the 1970s.',
    connection:
      'The limitation is solved by adding hidden layers (Lesson 06). A multi-layer network can represent XOR because its hidden layer learns a new representation of the inputs.',
    caution:
      'The common story that Minsky and Papert “killed” neural networks is too simple. They analysed single-layer perceptrons; multi-layer networks with effective learning algorithms became prominent later.',
    source: {
      label: 'Minsky & Papert (1969), Perceptrons, MIT Press',
      url: 'https://mitpress.mit.edu/9780262631112/perceptrons/',
    },
  },
  {
    id: '1973-lighthill',
    year: 1973,
    sortYear: 1973,
    yearLabel: '1973',
    era: 'Winters & expert systems',
    title: 'The Lighthill Report',
    people: 'Sir James Lighthill, commissioned by the UK Science Research Council',
    discovery:
      'Lighthill reviewed the state of AI research in Britain and concluded that the field had not delivered on its large promises. He singled out the “combinatorial explosion” — the way the number of possibilities grows explosively in real-world problems.',
    importance:
      'The report led to major cuts in UK AI funding and contributed to doubts among funders elsewhere. It is a key marker of the start of the first AI winter.',
    connection:
      'The lesson — that solving small “toy” problems does not automatically scale to open-ended reality — remains central to evaluating AI claims today (Lesson 09).',
    caution:
      'Historians debate how uniform the “winter” was. University AI groups lost funding and some labs closed, but the research community continued to grow in other places and fields.',
    source: {
      label: 'Overview: History of AI Winters, Actuaries Institute (2018)',
      url: 'https://www.actuaries.asn.au/research-analysis/history-of-ai-winters',
    },
  },
  {
    id: '1974-first-winter',
    year: 1974,
    sortYear: 1974.4,
    yearLabel: '1974–1980',
    era: 'Winters & expert systems',
    title: 'The first AI winter',
    people: 'Research funders, governments and AI laboratories',
    discovery:
      'Funding for AI research was sharply reduced in the mid-1970s, especially after the Lighthill Report and changes to defence research funding in the United States. Early promises of general-purpose intelligent machines had not been met, and progress on real-world problems was slower and harder than expected.',
    importance:
      'The episode established a pattern that still repeats in technology: inflated expectations, disappointment, then reduced investment. It also pushed researchers toward narrower, more demonstrable problems.',
    connection:
      'Expert systems and later statistical machine learning promised more realistic, domain-specific results. Today’s AI boom is also shaped by questions about hype and real capability.',
    caution:
      '“AI winter” is a metaphor, not a single event. Research did not stop everywhere, and some historians argue the 1970s cutbacks were less severe than the traditional story suggests.',
    source: {
      label: 'Lessons Learned from Historical Failures of AI/ML (NCBI Bookshelf, 2024)',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK610545/',
    },
  },
  {
    id: '1980-xcon',
    year: 1980,
    sortYear: 1980,
    yearLabel: '1980',
    era: 'Winters & expert systems',
    title: 'Expert systems deliver commercial value',
    people: 'John McDermott and colleagues at Carnegie Mellon; Digital Equipment Corporation',
    discovery:
      'XCON (also called R1) was a rule-based expert system that configured orders for Digital Equipment Corporation’s VAX computer systems. It captured the knowledge of human configuration experts in hundreds of if–then rules and reportedly saved DEC tens of millions of dollars.',
    importance:
      'XCON became the flagship proof that narrow AI could be commercially valuable. It triggered a wave of investment in expert systems and specialised LISP machines during the 1980s.',
    connection:
      'Expert systems are a clear example of symbolic AI: knowledge is written as rules and applied by an inference engine. Their later maintenance problems contributed to the second AI winter.',
    caution:
      'XCON was narrow and brittle: it worked in a specific product-configuration domain. It could not learn from new cases or handle arbitrary situations, and its rule base was expensive to maintain.',
    source: {
      label: 'Haigh (2024), “How the AI Boom Went Bust”, Communications of the ACM',
      url: 'https://cacm.acm.org/opinion/how-the-ai-boom-went-bust/',
    },
  },
  {
    id: '1982-fifth-generation',
    year: 1982,
    sortYear: 1982,
    yearLabel: '1982',
    era: 'Winters & expert systems',
    title: 'Japan’s Fifth Generation Computer project',
    people: 'Japan’s Ministry of International Trade and Industry (MITI); ICOT',
    discovery:
      'Japan launched a ten-year national project to build advanced computers based on logic programming and parallel inference. It aimed to create machines that could reason and understand natural language.',
    importance:
      'The project boosted AI funding and prestige in Japan and prompted competing programmes in the United States and Britain. It symbolised the 1980s belief that symbolic reasoning would power the next generation of computers.',
    connection:
      'The project did not meet its most ambitious goals, and its end in the early 1990s coincided with the second AI winter. Its mixed legacy shows how national research programmes can both energise and overpromise.',
    caution:
      'The project produced useful research and some commercial spin-offs; it was not simply a failure. Judgements depend on whether its original grand goals or its narrower outcomes are used as the benchmark.',
    source: {
      label: 'Feigenbaum & McCorduck (1983), The Fifth Generation; project histories',
      url: '',
    },
  },
  {
    id: '1986-backpropagation',
    year: 1986,
    sortYear: 1986,
    yearLabel: '1986',
    era: 'Winters & expert systems',
    title: 'Backpropagation popularised',
    people: 'David Rumelhart, Geoffrey Hinton and Ronald Williams (building on earlier work by others)',
    discovery:
      'Rumelhart, Hinton and Williams published a clear, influential account of learning by backpropagating error through the layers of a neural network. The same idea had appeared earlier in different forms, including work by Seppo Linnainmaa (1970) and Paul Werbos (1974).',
    importance:
      'Backpropagation made it practical to train networks with hidden layers by showing how each weight contributed to the final error. It gave neural networks a general-purpose learning algorithm.',
    connection:
      'Backpropagation is the algorithm behind modern deep learning (Lesson 06). Together with larger datasets and faster hardware, it made the deep learning revolution of the 2010s possible.',
    caution:
      'The mathematics of reversing derivatives was not invented in 1986. The 1986 paper is famous because it demonstrated the method clearly and convinced many researchers of its power.',
    source: {
      label: 'Rumelhart, Hinton & Williams (1986), Nature 323, 533–536',
      url: 'https://doi.org/10.1038/323533a0',
    },
  },
  {
    id: '1987-second-winter',
    year: 1987,
    sortYear: 1987,
    yearLabel: '1987–1993',
    era: 'Winters & expert systems',
    title: 'The second AI winter',
    people: 'AI industry, research funders and expert-system vendors',
    discovery:
      'In 1987 the market for specialised LISP-machine hardware collapsed as cheaper general-purpose workstations caught up. Expert systems proved costly to maintain and brittle outside narrow domains. Funding and commercial investment in AI fell sharply.',
    importance:
      'The second winter cooled the field until the late 1990s, even as statistical machine learning and neural-network research continued in universities and labs.',
    connection:
      'The 1990s shift toward probabilistic and statistical methods — and later toward data-driven deep learning — was partly a response to the limits of hand-written rules.',
    caution:
      'Some accounts extend the winter into the early 2000s or call it a longer “AI winter”. The phrase “second AI winter” most often refers to the downturn from 1987 through about 1993, with lingering effects for years afterward.',
    source: {
      label: 'Lessons Learned from Historical Failures of AI/ML (NCBI Bookshelf, 2024)',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK610545/',
    },
  },
  {
    id: '1997-deep-blue',
    year: 1997,
    sortYear: 1997,
    yearLabel: '1997',
    era: 'Machine learning & deep learning',
    title: 'Deep Blue defeats Garry Kasparov',
    people: 'IBM Deep Blue team; world chess champion Garry Kasparov',
    discovery:
      'IBM’s Deep Blue defeated reigning world champion Garry Kasparov in a six-game match, winning 3½–2½. Deep Blue combined specialised chess hardware, parallel search and evaluation functions tuned with grandmasters.',
    importance:
      'It was the first time a reigning world chess champion lost a match to a computer under standard tournament conditions. It showed how powerful search plus domain-specific engineering could be.',
    connection:
      'Deep Blue was primarily a search-and-evaluation system, not a learning system like AlphaGo (2016). The contrast helps distinguish symbolic engineering from machine learning.',
    caution:
      'Deep Blue did not “think” like a human chess player and was not a general intelligence. Its strength came from searching many positions very quickly within a narrow domain.',
    source: {
      label: 'IBM History: Deep Blue',
      url: 'https://www.ibm.com/history/deep-blue',
    },
  },
  {
    id: '1998-lenet',
    year: 1998,
    sortYear: 1998,
    yearLabel: '1998',
    era: 'Machine learning & deep learning',
    title: 'LeNet-5 and gradient-based document recognition',
    people: 'Yann LeCun, Léon Bottou, Yoshua Bengio and Patrick Haffner',
    discovery:
      'LeCun and colleagues published “Gradient-Based Learning Applied to Document Recognition”. Their convolutional neural network, LeNet-5, learned to recognise handwritten digits and other characters by learning filters directly from images.',
    importance:
      'It demonstrated that a single end-to-end neural network, trained with backpropagation, could outperform hand-engineered feature pipelines on a real-world task. Convolutional networks became the foundation of modern computer vision.',
    connection:
      'LeNet’s convolutional idea — reusing small learned filters across an image — scales up in AlexNet (2012) and in today’s vision systems.',
    caution:
      'LeNet-5 was small and trained on relatively modest datasets, and its deployment required careful engineering. It was an important proof of concept, not the start of today’s large-scale deep learning era.',
    source: {
      label: 'LeCun, Bottou, Bengio & Haffner (1998), Proceedings of the IEEE 86(11)',
      url: 'https://doi.org/10.1109/5.726791',
    },
  },
  {
    id: '2006-deep-belief-nets',
    year: 2006,
    sortYear: 2006,
    yearLabel: '2006',
    era: 'Machine learning & deep learning',
    title: 'Renewed interest in deep neural networks',
    people: 'Geoffrey Hinton, Simon Osindero and Yee-Whye Teh',
    discovery:
      'Hinton and colleagues showed that deep belief networks — stacks of restricted Boltzmann machines — could be trained layer by layer in a way that found useful representations. Their paper helped revive interest in deep, multi-layer neural networks.',
    importance:
      'For years, many researchers believed deep networks were too hard to train. This work, together with related results, helped make “deep learning” a credible research direction again.',
    connection:
      'The ideas and people behind this revival later contributed to AlexNet (2012) and the broader deep learning revolution.',
    caution:
      'The 2006 papers used a particular generative pre-training strategy. Today’s networks are usually trained end-to-end with backpropagation, dropout and other regularisation methods. The revival had many contributors, not one single cause.',
    source: {
      label: 'Hinton, Osindero & Teh (2006), Neural Computation 18(7), 1527–1554',
      url: 'https://doi.org/10.1162/neco.2006.18.7.1527',
    },
  },
  {
    id: '2009-imagenet',
    year: 2009,
    sortYear: 2009,
    yearLabel: '2009',
    era: 'Machine learning & deep learning',
    title: 'ImageNet creates a large-scale visual benchmark',
    people: 'Jia Deng, Wei Dong, Richard Socher, Li-Jia Li, Kai Li and Fei-Fei Li',
    discovery:
      'The ImageNet team built a large, hierarchically organised image database using crowdsourced labelling. The associated ImageNet Large Scale Visual Recognition Challenge (ILSVRC) began in 2010, using roughly 1,000 object classes and over a million training images.',
    importance:
      'ImageNet provided the scale needed to test deep learning on realistic visual recognition. It also created a shared scoreboard that made progress easy to compare.',
    connection:
      'AlexNet’s decisive win in ILSVRC 2012 was measured on ImageNet. Large labelled datasets and GPUs together unlocked deep convolutional networks.',
    caution:
      'ImageNet’s labels come from human annotators and contain errors and biases, and the dataset has been criticised for its category choices and privacy issues. It is a benchmark, not a neutral mirror of the visual world.',
    source: {
      label: 'Deng et al. (2009), CVPR; ImageNet Large Scale Visual Recognition Challenge',
      url: 'https://doi.org/10.1109/CVPR.2009.5206848',
    },
  },
  {
    id: '2012-alexnet',
    year: 2012,
    sortYear: 2012,
    yearLabel: '2012',
    era: 'Machine learning & deep learning',
    title: 'AlexNet wins the ImageNet challenge',
    people: 'Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton, University of Toronto',
    discovery:
      'A deep convolutional neural network, often called AlexNet, won ILSVRC 2012 by a huge margin. The contest-winning ensemble achieved a top-5 error rate of 15.3%, compared with 26.2% for the second-best entry. It was trained on GPUs and used techniques such as dropout and ReLU activations.',
    importance:
      'The result convinced much of the computer-vision community that deep learning, trained on large datasets with fast hardware, could beat carefully engineered feature pipelines. It is often treated as the beginning of the modern deep learning era.',
    connection:
      'AlexNet combined ideas from earlier work — convolutional networks, backpropagation, activation functions, regularisation — at a new scale. Later architectures such as VGG, ResNet and Transformers pushed the same data-plus-compute trend further.',
    caution:
      'The headline 15.3% belongs to an ensemble of seven networks, two pre-trained on extra ImageNet data. A single AlexNet scored 18.2% top-5 error on validation. The deeper lesson is the dramatic gap over non-deep methods, not the exact number.',
    source: {
      label: 'Krizhevsky, Sutskever & Hinton (2012), NeurIPS',
      url: 'https://proceedings.neurips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf',
    },
  },
  {
    id: '2016-alphago',
    year: 2016,
    sortYear: 2016,
    yearLabel: '2016',
    era: 'Machine learning & deep learning',
    title: 'AlphaGo defeats Lee Sedol',
    people: 'DeepMind AlphaGo team; professional Go player Lee Sedol',
    discovery:
      'AlphaGo defeated Lee Sedol, one of the strongest Go players in the world, four games to one. It combined deep neural networks for policy and value estimation with Monte Carlo tree search, and learned from both human games and self-play reinforcement learning.',
    importance:
      'Go has far more possible positions than chess, so brute-force search is impossible. AlphaGo showed that learned intuition-like evaluation plus search and reinforcement learning could master an open-ended board game.',
    connection:
      'AlphaGo and its successor AlphaZero demonstrated the power of combining deep learning with reinforcement learning. The same ingredients — neural networks, data, search and feedback — recur across modern AI. Lesson 07 explains how reinforcement learning works.',
    caution:
      'AlphaGo was a specialised Go system, not a general reasoner. Its later versions relied less on human data, but its rules and objective were still carefully designed by humans.',
    source: {
      label: 'Silver et al. (2016), Nature 529, 484–489',
      url: 'https://doi.org/10.1038/nature16961',
    },
  },
  {
    id: '2017-transformer',
    year: 2017,
    sortYear: 2017,
    yearLabel: '2017',
    era: 'Generative AI',
    title: 'The Transformer architecture',
    people: 'Ashish Vaswani and colleagues at Google Research and Google Brain',
    discovery:
      '“Attention Is All You Need” introduced the Transformer, a neural network built around self-attention rather than recurrence or convolution. Self-attention lets every token in a sequence weigh its relationship to every other token, and the operation can be computed in parallel.',
    importance:
      'Transformers became the dominant architecture for language, speech, vision and other sequence tasks. Their parallel structure made it practical to train very large models on large datasets.',
    connection:
      'Self-attention is the core of Lesson 08. The Transformer led directly to pre-trained language models such as BERT and GPT, and then to modern large language models.',
    caution:
      'The original Transformer was a machine-translation model, not a chatbot. Modern LLMs adapt the architecture (for example, using decoder-only stacks) and scale it enormously, with many engineering changes.',
    source: {
      label: 'Vaswani et al. (2017), “Attention Is All You Need”',
      url: 'https://arxiv.org/abs/1706.03762',
    },
  },
  {
    id: '2018-pretrained-lms',
    year: 2018,
    sortYear: 2018,
    yearLabel: '2018',
    era: 'Generative AI',
    title: 'Pre-trained language models: GPT and BERT',
    people: 'OpenAI (GPT); Google AI Language (BERT)',
    discovery:
      'Two influential models showed the power of pre-training a Transformer on large amounts of text and then adapting it to specific tasks. GPT learned to predict the next token; BERT learned by predicting masked words from context in both directions.',
    importance:
      'Pre-training followed by fine-tuning or prompting became the standard recipe for natural language processing, replacing many task-specific architectures.',
    connection:
      'GPT-3 (2020) scaled the GPT approach dramatically. BERT’s masked-language objective also appears in modern embedding models.',
    caution:
      '“Understanding” is a contested word here. These models learn statistical patterns in text and can produce fluent, useful outputs without having human-like intentions or a grounded model of the world.',
    source: {
      label: 'Devlin et al. (2018), BERT; Radford et al. (2018), GPT',
      url: 'https://arxiv.org/abs/1810.04805',
    },
  },
  {
    id: '2020-gpt3',
    year: 2020,
    sortYear: 2020,
    yearLabel: '2020',
    era: 'Generative AI',
    title: 'GPT-3 and few-shot learning at scale',
    people: 'Tom Brown and colleagues, OpenAI',
    discovery:
      'GPT-3 was an autoregressive Transformer language model with 175 billion parameters, trained on a very large text corpus. The paper showed that a sufficiently large model could perform new tasks from just a few examples included in its prompt, without changing its weights.',
    importance:
      'It demonstrated that scale plus a simple objective — predict the next token — could produce surprisingly general language abilities. “In-context learning” became a central idea in LLM research.',
    connection:
      'GPT-3’s approach, scaled and refined with instruction tuning and human feedback, led to ChatGPT (2022) and the current generation of language assistants.',
    caution:
      'Few-shot prompting does not update the model’s weights. GPT-3 could also produce false statements and reflect biases in its training text, problems that remain central to Lesson 09.',
    source: {
      label: 'Brown et al. (2020), “Language Models are Few-Shot Learners”',
      url: 'https://arxiv.org/abs/2005.14165',
    },
  },
  {
    id: '2022-chatgpt',
    year: 2022,
    sortYear: 2022.91,
    yearLabel: '30 Nov 2022',
    era: 'Generative AI',
    title: 'ChatGPT brings large language models to the public',
    people: 'OpenAI',
    discovery:
      'OpenAI released ChatGPT as a free research preview: a conversational interface built on a model from its GPT-3.5 series and fine-tuned with techniques including reinforcement learning from human feedback. It reached a very large audience within weeks.',
    importance:
      'ChatGPT made large language models a mainstream tool and triggered a global wave of investment, products, regulation debates and public discussion about AI.',
    connection:
      'It combined the Transformer (2017), large-scale pre-training (GPT-3, 2020) and alignment techniques such as instruction tuning and human feedback. Later systems added image, audio and video understanding and generation.',
    caution:
      'ChatGPT can write confidently and incorrectly. Fluent language is not proof of truth, and the model does not retrieve a verified database of facts by default. Its launch also raised unresolved questions about training data, copyright, labour and energy use.',
    source: {
      label: 'OpenAI (30 November 2022), “Introducing ChatGPT”',
      url: 'https://openai.com/index/chatgpt/',
    },
  },
  {
    id: '2023-multimodal',
    year: 2023,
    sortYear: 2023.2,
    yearLabel: '2023',
    era: 'Generative AI',
    title: 'Multimodal and open-weight generative models',
    people: 'OpenAI, Meta, Google, Anthropic, Mistral and many research groups',
    discovery:
      'Large models moved beyond text. GPT-4 (March 2023) was described as a large multimodal model that could accept image and text inputs; open-weight models such as Meta’s Llama 2 (July 2023) made capable language models widely available for research and local use. Image, audio and video generation also advanced rapidly.',
    importance:
      'Generative AI became an ecosystem rather than a single product. Open-weight models lowered the barrier to experimentation, while multimodal systems began to connect language with images and other media.',
    connection:
      'The Transformer remains the common foundation, but models now differ widely in training, fine-tuning, safety measures, data and deployment. These differences matter for reliability, privacy and cost.',
    caution:
      'Capabilities and risks vary enormously between models and versions. Benchmarks can be gamed or misunderstood, and claims that a system is “as smart as a human” are not scientific statements without precise definitions and evidence.',
    source: {
      label: 'OpenAI (2023), GPT-4 Technical Report; Touvron et al. (2023), Llama 2',
      url: 'https://arxiv.org/abs/2303.08774',
    },
  },
  {
    id: '2024-governance-science',
    year: 2024,
    sortYear: 2024.6,
    yearLabel: '2024',
    era: 'Generative AI',
    title: 'AI governance and scientific recognition',
    people: 'European Union; Nobel Prize committees; AI researchers worldwide',
    discovery:
      'The EU AI Act entered into force in August 2024, creating a risk-based legal framework for AI systems in the European Union. That October, the Nobel Prize in Physics recognised foundational work on artificial neural networks (John Hopfield and Geoffrey Hinton), and the Chemistry prize recognised protein design and structure prediction (David Baker, Demis Hassabis and John Jumper).',
    importance:
      'AI moved further into law, science and public institutions. The prizes highlighted how machine learning had become a tool for discovery in physics, biology and beyond.',
    connection:
      'The future of AI (Lesson 10) depends not only on better mathematics and hardware, but also on governance, scientific validation and decisions about which applications are acceptable.',
    caution:
      'The Nobel Prizes recognised specific contributions, not the whole field of AI, and do not imply that current systems are generally intelligent. Regulation is also evolving: the EU AI Act is being implemented in stages and other countries are pursuing different rules.',
    source: {
      label: 'European Commission: AI Act; NobelPrize.org (2024)',
      url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
    },
  },
];

export function getTimelineEvent(id) {
  return TIMELINE.find((event) => event.id === id);
}
