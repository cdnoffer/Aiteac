const raw = String.raw;

export default {
  id: 1,
  slug: 'history-of-artificial-intelligence',
  title: 'The History of Artificial Intelligence',
  categoryId: 'history',
  duration: 40,
  level: 'Foundations',
  description:
    'From Turing’s question and the Dartmouth workshop to expert systems, AI winters, deep learning and Transformers — how the idea of intelligent machines became a scientific field.',
  essentialQuestion: 'Can a machine genuinely think — and why has the pursuit of that question alternated between bold promise and hard limits?',
  objectives: [
    'Define artificial intelligence and distinguish narrow AI from general AI.',
    'Explain the purpose of Turing’s imitation game and what it does — and does not — measure.',
    'Describe why the 1956 Dartmouth workshop is treated as the founding event of AI and how early symbolic AI worked.',
    'Explain the causes and consequences of the two AI winters and why expert systems rose and fell.',
    'Describe how statistical machine learning and the 2012 ImageNet result revived neural networks.',
    'Connect the 2017 Transformer to today’s generative AI and separate demonstrated capability from hype.',
  ],
  sections: [
    {
      id: 'what-is-ai',
      title: 'What Is Artificial Intelligence?',
      teach: [
        'Artificial intelligence is the field of building systems that perceive, reason, learn, use language and act.',
        'AI is not one technology: it includes rule-based systems, search, statistical machine learning and neural networks.',
        'Narrow AI performs a specific task; general AI — flexible learning across many domains — remains a research goal.',
        'Asking what a system can actually do, and how we know it works, is more useful than asking whether it is “intelligent”.',
      ],
      body: raw`
        <p class="lead">Artificial intelligence is the field of computer science that builds systems able to perform tasks that normally require human intelligence: recognising a face, translating a sentence, recommending a film, proving a theorem, planning a route or playing a game.</p>

        <div class="callout callout--definition">
          <div class="callout__label">Working definition</div>
          <p><strong>Artificial intelligence (AI)</strong> is the study and engineering of systems that perceive an environment, reason about it and take actions that are likely to achieve a goal. The definition is deliberately broad because the field spans many methods.</p>
        </div>

        <p>It helps to separate four things an intelligent system might do. <strong>Perception</strong> turns raw signals — pixels, sound waves, words — into useful representations. <strong>Reasoning</strong> combines information to draw conclusions or make plans. <strong>Learning</strong> improves performance from experience or data. <strong>Action</strong> turns a decision into behaviour, whether that is writing a reply or moving a robot arm.</p>

        <p>AI is not one technology. A chess engine that searches millions of positions, a spam filter that estimates probabilities and a large language model that predicts the next word all count as AI, but they work in very different ways. Some systems follow hand-written rules. Others discover patterns from data. Many combine both.</p>

        <div class="info-grid">
          <div class="info-card">
            <div class="info-card__meta">Built for one task</div>
            <h4>Narrow AI</h4>
            <p>A system that performs a specific task, such as translation, image classification or game playing. Its abilities do not automatically transfer to unrelated problems.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">A research goal</div>
            <h4>General AI</h4>
            <p>A hypothetical system that can learn and reason across a wide range of tasks with human-like flexibility. It has no agreed test and does not yet exist.</p>
          </div>
        </div>

        <p>Most systems you meet today are <strong>narrow AI</strong>, even when they feel broad. A large language model can discuss chemistry, poetry and football, but it learned to do so through one objective — predicting text — and may state confident falsehoods. Breadth of conversation is not the same as general understanding. We return to the contested idea of <strong>artificial general intelligence (AGI)</strong> in Lesson 10.</p>

        <p>For that reason, saying that something “uses AI” tells us very little. A better habit is to replace the word “intelligent” with a description of the actual task. “This system is intelligent” might become “this system classifies skin lesions from photographs with 92% accuracy on one dataset.” The second sentence is less exciting — and much more useful.</p>
      `,
    },
    {
      id: 'dream-of-thinking-machines',
      title: 'The Dream of Thinking Machines',
      teach: [
        'Long before computers, philosophers and mathematicians asked whether reasoning could be reduced to rules.',
        'Leibniz imagined a universal language of thought; Babbage and Lovelace designed and analysed mechanical computation.',
        'Formal logic and Turing’s 1936 abstract machine made “thinking machines” seem newly possible.',
        'McCulloch and Pitts (1943) turned the neuron into a mathematical model — a key ancestor of neural networks.',
      ],
      body: raw`
        <p class="lead">The idea of an artificial thinker is older than the computer. For centuries, philosophers asked whether human reasoning follows rules that could be reproduced by a machine.</p>

        <p>In the seventeenth century, <strong>Gottfried Wilhelm Leibniz</strong> dreamed of a <em>characteristica universalis</em>: a universal symbolic language in which disputes could be settled by calculation. In the nineteenth century, <strong>Charles Babbage</strong> designed mechanical computing engines, and <strong>Ada Lovelace</strong> saw that such a machine might manipulate symbols — music, not just numbers — if it could be programmed.</p>

        <p>Lovelace also raised an objection that still echoes. The Analytical Engine, she argued, “has no pretensions whatever to originate anything”; it can only do what we know how to order it to perform. The modern version of this objection is that a computer merely follows instructions and therefore cannot be genuinely creative or intelligent.</p>

        <h3>Logic turns thought into symbols</h3>
        <p>In the late nineteenth and early twentieth centuries, logicians such as Gottlob Frege, Bertrand Russell and Alfred North Whitehead tried to put mathematics on a rigorous logical foundation. They represented statements as symbols and showed how valid conclusions could be derived by formal rules. If reasoning can be written as symbol manipulation, perhaps a machine could do it.</p>

        <p>The dream ran into limits. In 1931, <strong>Kurt Gödel</strong> proved that in any sufficiently powerful formal system there are true statements that cannot be proved within the system. Meanwhile, in 1936, <strong>Alan Turing</strong> described an abstract machine — now called a Turing machine — that could carry out any computation that can be specified by a finite set of rules.</p>

        <h3>Information and the first artificial neurons</h3>
        <p>In 1948, Claude Shannon’s “A Mathematical Theory of Communication” founded information theory, showing how messages could be measured in bits and transmitted reliably over noisy channels. At Bell Labs he also built maze-solving electromechanical mice such as Theseus (1950). These ideas about feedback, control and communication helped shape the emerging field of cybernetics.</p>

        <p>In 1943, the neurophysiologist <strong>Warren McCulloch</strong> and the logician <strong>Walter Pitts</strong> published a model of a neuron as a simple threshold unit. Each unit receives inputs, adds them up and “fires” if the total reaches a threshold. They showed that networks of such units could compute logical operations.</p>

        <p>This was not a claim that a brain is a digital circuit. Real neurons are far more complex. But it gave researchers a mathematical object that could be analysed and built. The same weighted-sum-then-threshold idea reappears in the perceptron and in every modern artificial neural network.</p>

        <div class="callout callout--note">
          <div class="callout__label">Fact and interpretation</div>
          <p>It is accurate to say that philosophers, logicians and engineers prepared the intellectual ground for AI. It is too simple to say that one person “invented the idea of AI”. The field grew from several traditions: formal logic, cybernetics, neuroscience, information theory and the invention of electronic computers.</p>
        </div>
      `,
    },
    {
      id: 'alan-turing',
      title: 'Alan Turing and the Imitation Game',
      image: {
        src: 'assets/images/alan-turing.jpg',
        alt: 'Black-and-white portrait photograph of Alan Turing in a suit and tie, 1951.',
        caption: 'Alan Turing in 1951, two years after his paper on machine intelligence.',
        credit: 'Elliott & Fry · Public domain',
        creditUrl: 'https://commons.wikimedia.org/wiki/File:Alan_Turing_(1951).jpg',
      },
      teach: [
        'Alan Turing (1912–1954) helped found computer science, worked on codebreaking at Bletchley Park and asked how machines could learn.',
        'His 1950 paper replaced “Can machines think?” with the imitation game, now called the Turing Test.',
        'A human interrogator uses text to question a hidden human and a hidden machine; if they cannot be reliably distinguished, the machine passes.',
        'The test measures observable conversational behaviour — not consciousness, truthfulness or understanding.',
      ],
      body: raw`
        <p class="lead">Alan Turing was one of the founders of computer science. During the Second World War he led work at Bletchley Park on breaking the German Enigma cipher. After the war he worked on early computers, including the Manchester Mark 1, and on the question of machine intelligence.</p>

        <div class="callout callout--history">
          <div class="callout__label">The 1950 paper</div>
          <p>In 1950, Turing published <em>“Computing Machinery and Intelligence”</em> in the journal <em>Mind</em>. It begins: “I propose to consider the question, ‘Can machines think?’” He immediately replaces that question with a more precise game.</p>
        </div>

        <h3>How the imitation game works</h3>
        <p>Originally, Turing described a party game in which a man and a woman are hidden from an interrogator, who tries to identify them through written questions. Turing then proposed replacing one of them with a computer:</p>

        <ol class="steps">
          <li><span>An interrogator sits in one room and communicates by text.</span> They cannot see or hear either participant.</li>
          <li><span>In another room are a human and a computer.</span> Both try to convince the interrogator that they are a human being.</li>
          <li><span>After a fixed period of questioning,</span> the interrogator must decide which participant is human.</li>
          <li><span>Turing’s prediction:</span> within about fifty years, computers would play the game so well that an average interrogator would have no more than a 70% chance of identifying the machine correctly after five minutes.</li>
        </ol>

        <p>The test deliberately avoids physical appearance. A machine does not need a face or a voice; it only has to produce text that is indistinguishable from a human’s. In this way, Turing shifted the question from <em>what a machine is made of</em> or <em>whether it is conscious</em> to <em>what it can do</em>.</p>

        <p>Turing anticipated many objections. Some people said thinking requires a soul or consciousness. The most prescient objection was Lady Lovelace’s: machines can only do what we program them to do. Turing’s reply was that machines could be <strong>learning machines</strong>: instead of programming all the rules, we could build a machine that learns from experience, much as a child does. These ideas make the 1950 paper a research programme for machine learning as well as a philosophical puzzle.</p>

        <div class="callout callout--warning">
          <div class="callout__label">Common misunderstanding</div>
          <p>Passing the imitation game is sometimes described as “proving” that a machine can think. Turing did not claim that. A system can imitate human conversation without having human experiences, intentions or understanding.</p>
        </div>

        <h3>Behaviour, understanding and the ELIZA effect</h3>
        <p>The Turing Test is <strong>behavioural</strong>. That is its strength — behaviour can be observed and compared — and also its limitation: identical behaviour could come from very different internal processes.</p>

        <p>In 1966, Joseph Weizenbaum’s ELIZA program imitated a psychotherapist using simple pattern-matching rules. Many users became emotionally engaged and credited ELIZA with understanding it could not have. This tendency to read minds into machines is now called the <strong>ELIZA effect</strong>. It is even stronger with modern language models, which generate fluent, context-sensitive text at enormous scale.</p>

        <div class="callout callout--history">
          <div class="callout__label">The Chinese Room</div>
          <p>In 1980, the philosopher John Searle imagined a person in a room who does not understand Chinese but follows a rule book to manipulate Chinese symbols. Outside the room, the replies look like those of a Chinese speaker. Searle argued that the system manipulates symbols without understanding them. Critics reply that understanding might belong to the whole system, not the person inside. The debate is still unresolved.</p>
        </div>

        <p>Modern chatbots can often be convincing in short conversations, yet they also make factual errors and lose track of context. Passing a short imitation game therefore does not establish general intelligence, reliability or wisdom. The deeper question remains: what kind of evidence would actually show that a system understands?</p>

        <div class="try-it">
          <div class="try-it__label">Think about it</div>
          <p>Design three questions you would ask in a Turing Test to expose a machine that only imitates human conversation. Explain what each question is meant to reveal.</p>
          <details>
            <summary>Check your reasoning</summary>
            <div class="try-it__answer">
              <p>Good questions test consistency, embodiment and reasoning rather than trivia. For example: (1) ask the hidden participant to describe a physical sensation they had today, then follow up in a way that requires coherent memory; (2) give a novel logic puzzle and ask for the reasoning; (3) ask them to track an object across several sentences. No single question proves anything, but together they probe whether the answers come from a coherent model of the situation.</p>
            </div>
          </details>
        </div>
      `,
    },
    {
      id: 'dartmouth-and-symbolic-ai',
      title: 'Dartmouth 1956 and the Age of Symbolic AI',
      image: {
        src: 'assets/images/eniac.jpg',
        alt: 'Two operators working at ENIAC, an early room-sized electronic computer.',
        caption: 'ENIAC, one of the first general-purpose electronic computers, at the Aberdeen Proving Ground.',
        credit: 'U.S. Army · Public domain',
        creditUrl: 'https://commons.wikimedia.org/wiki/File:Eniac_Aberdeen.jpg',
      },
      teach: [
        'The 1955 proposal by McCarthy, Minsky, Rochester and Shannon named the field “artificial intelligence”.',
        'The summer 1956 workshop at Dartmouth brought key researchers together and is treated as AI’s founding event.',
        'Early symbolic AI represented knowledge as rules and symbols, then searched for proofs, plans and answers.',
        'Symbolic systems were transparent but brittle: they struggled with common sense, noisy perception and combinatorial explosion.',
      ],
      body: raw`
        <p class="lead">By the mid-1950s, researchers in logic, computing, psychology and neuroscience were circling the same questions. The event that gave their efforts a shared name was a small summer workshop at Dartmouth College in New Hampshire.</p>

        <div class="callout callout--history">
          <div class="callout__label">The proposal</div>
          <p>In 1955, <strong>John McCarthy</strong> (then at Dartmouth), <strong>Marvin Minsky</strong> (Harvard), <strong>Nathaniel Rochester</strong> (IBM) and <strong>Claude Shannon</strong> (Bell Labs) proposed a “Summer Research Project on Artificial Intelligence” to be held at Dartmouth in 1956. The proposal contains the first published use of the term <em>artificial intelligence</em>.</p>
        </div>

        <p>The proposal’s central conjecture was bold: that every aspect of learning or intelligence could, in principle, be described so precisely that a machine could simulate it. It listed topics including how computers could use language, form abstractions, solve problems reserved for humans and improve themselves. The workshop ran for about eight weeks in the summer of 1956. It was small and loosely organised and did not produce a single breakthrough paper. Its importance was the people it connected and the research programme it named.</p>

        <p>After Dartmouth, “artificial intelligence” became a recognised label for a research community with its own problems, conferences, laboratories and funding. McCarthy went on to invent the LISP programming language in 1958 and co-found the MIT AI Laboratory with Minsky in 1959. The founders’ confidence was extraordinary: their 1955 proposal suggested that significant progress might be made in a single summer. In reality, the problems turned out to be far deeper than anyone expected.</p>

        <div class="callout callout--warning">
          <div class="callout__label">Don’t over-simplify the founding</div>
          <p>Dartmouth is conventionally called the birthplace of AI, but the idea did not begin there. McCulloch and Pitts had modelled neurons in 1943, Turing had published his imitation game in 1950, and Newell and Simon had a working reasoning program before the workshop. Dartmouth’s significance is that it <em>named and organised</em> a field.</p>
        </div>

        <h3>Early symbolic AI: rules, logic and search</h3>
        <p>For roughly the first thirty years of AI, the dominant approach was <strong>symbolic AI</strong>. Intelligence was seen as the manipulation of symbols according to rules. In 1976, Allen Newell and Herbert Simon proposed that “a physical symbol system has the necessary and sufficient means for general intelligent action.” Their earlier programs put this idea into practice:</p>

        <ul>
          <li><strong>Logic Theorist (1956)</strong> proved theorems in symbolic logic by searching through possible proof steps.</li>
          <li><strong>General Problem Solver (1957)</strong> broke problems into subgoals and reduced the difference between the current state and the goal state.</li>
          <li><strong>Samuel’s checkers program (1950s)</strong> used search and evaluation to play checkers and improve through experience.</li>
          <li><strong>SHRDLU (late 1960s)</strong> manipulated a small block world using natural-language commands, linking language, reasoning and action in a restricted domain.</li>
          <li><strong>MYCIN (1970s)</strong> used hundreds of if–then rules to advise on bacterial infections — an early expert system.</li>
        </ul>

        <p>Symbolic systems are transparent: if a program reaches a conclusion through a chain of rules, we can inspect the chain. They can also handle precisely defined domains well — mathematics, puzzles, configuration tasks and board games. But they ran into three stubborn problems. First, <strong>combinatorial explosion</strong>: the number of possible rule applications grows explosively as problems grow. Second, the <strong>knowledge acquisition bottleneck</strong>: someone has to write down all the relevant facts and rules, and experts often cannot articulate what they know. Third, <strong>brittleness</strong>: a system that works in a tidy “block world” may fail completely when the real world is messy, ambiguous or surprising.</p>

        <p>Common-sense knowledge is especially hard to encode. We know that water is wet, that cups fall if you let go of them, and that a joke can depend on tone. Writing all of this as explicit rules is enormous, and rules interact in unexpected ways. Symbolic AI did not disappear — modern systems often combine learned components with explicit rules, search and tools — but its limits helped motivate the shift toward systems that learn patterns from data.</p>
      `,
    },
    {
      id: 'ai-winters',
      title: 'Hype, Expert Systems and the AI Winters',
      teach: [
        'Early programs impressed in tidy toy domains but failed to scale to the messy real world.',
        'The 1973 Lighthill Report and funding cuts led to the first AI winter, roughly 1974–1980.',
        'Expert systems such as XCON powered the 1980s boom by encoding specialist rules, but were costly to maintain, brittle and unable to learn.',
        'The collapse of the LISP-machine market in 1987 led to the second AI winter, roughly 1987–1993.',
      ],
      body: raw`
        <p class="lead">The decades after Dartmouth were a period of intense optimism. Researchers built programs that played checkers and chess, proved theorems, solved algebra problems, controlled robot arms and held simple conversations. Funding flowed from universities, defence agencies and governments.</p>

        <p>Some of these systems were genuinely impressive in their chosen worlds. <strong>SHRDLU</strong> could follow instructions about coloured blocks and answer questions about what it had done. <strong>MYCIN</strong> advised doctors on bacterial infections. <strong>ELIZA</strong> showed how simple pattern matching could create a convincing illusion of conversation. The trouble was that toy worlds are carefully bounded. Real scenes contain unknown objects, messy lighting and unexpected events; real language is full of ambiguity and implied knowledge. Search spaces grew explosively as problems became more realistic.</p>

        <div class="callout callout--history">
          <div class="callout__label">The Lighthill Report (1973)</div>
          <p>At the request of the UK Science Research Council, the mathematician Sir James Lighthill reviewed the state of AI research. His report concluded that the field had failed to achieve its “grandiose objectives” and highlighted <strong>combinatorial explosion</strong>: methods that worked on small examples became hopelessly slow on realistic ones. The report contributed to severe cuts in UK AI funding. In the United States, the Mansfield Amendment of 1969 had already pushed DARPA toward mission-oriented research, and by the mid-1970s support for open-ended AI work had fallen. The result is conventionally called the <strong>first AI winter</strong>, usually dated 1974–1980.</p>
        </div>

        <h3>Expert systems and the 1980s boom</h3>
        <p>If general-purpose intelligence was too hard, perhaps highly specialised expertise could be captured instead. That was the promise of <strong>expert systems</strong>. An expert system stores knowledge as explicit if–then rules in a <strong>knowledge base</strong> and applies them with an <strong>inference engine</strong>. An explanation module can show which rules led to an answer — a transparency advantage over many neural networks.</p>

        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Rule</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>IF the organism is gram-positive AND its shape is coccus AND it grows in chains</td><td>THEN there is suggestive evidence that the organism is streptococcus</td></tr>
              <tr><td>IF an order requires two disk drives AND the cabinet slot is full</td><td>THEN add an expansion cabinet</td></tr>
            </tbody>
          </table>
        </div>

        <p>MYCIN advised on infections; DENDRAL helped identify chemical structures from mass spectra; XCON (also called R1), developed at Carnegie Mellon for Digital Equipment Corporation, configured VAX computer orders and reportedly saved DEC tens of millions of dollars per year. By the mid-1980s, corporations were spending billions on AI, much of it on in-house expert-system departments. Specialised LISP workstations sold for high prices, and Japan’s Fifth Generation Computer project (launched in 1982) aimed to build powerful logic-based machines.</p>

        <p>Yet expert systems were fragile. The <strong>knowledge acquisition bottleneck</strong> meant extracting and organising rules was slow and costly. <strong>Maintenance</strong> was endless: every change in the domain could require editing hundreds of interacting rules. Outside their narrow domain the systems were <strong>brittle</strong> and lacked common sense, and a classic expert system could not <strong>learn</strong> from new cases without someone updating the rules.</p>

        <h3>The second AI winter</h3>
        <p>By the late 1980s, the limits of expert systems were becoming clear and the specialist hardware they depended on was being overtaken. In 1987 the market for LISP machines collapsed as cheaper general-purpose workstations from companies such as Sun Microsystems could run LISP software at a fraction of the cost. DARPA’s Strategic Computing Initiative scaled back some of its most ambitious projects, and Japan’s Fifth Generation project did not meet its original goals. Many companies quietly retired their rule bases. The field entered the <strong>second AI winter</strong>, conventionally dated 1987–1993.</p>

        <div class="callout callout--note">
          <div class="callout__label">A pattern worth remembering</div>
          <p>“AI winter” is a metaphor for reduced funding and confidence, not a period when all research stopped. Neural-network research quietly advanced in the same years: in 1986 Rumelhart, Hinton and Williams published their influential account of backpropagation, and Yann LeCun’s convolutional networks soon learned to recognise handwritten digits. Both booms followed a similar script — a narrow success was presented as a step toward general intelligence, investment rushed in, reality fell short of expectations, and funding fell. The lesson is to separate <em>real capability</em> from <em>projected capability</em>.</p>
        </div>
      `,
    },
    {
      id: 'statistical-turn-neural-revival',
      title: 'The Statistical Turn and the Neural Revival',
      teach: [
        'In the 1990s and 2000s, AI shifted from hand-written rules toward statistical machine learning from data.',
        'Support vector machines, decision trees, Bayesian networks and reinforcement learning matured; Deep Blue (1997) won by search and hand-tuned evaluation, not deep learning.',
        'Rosenblatt’s perceptron (1958), backpropagation, LeCun’s LeNet-5 and Hinton’s deep-belief work kept neural networks alive.',
        'In 2012 AlexNet combined deep networks, GPUs and ImageNet — a decisive turning point for deep learning.',
      ],
      body: raw`
        <p class="lead">After the second winter, the centre of gravity moved from encoded rules to statistical inference. Instead of asking experts to write down what they knew, researchers asked algorithms to estimate patterns from examples.</p>

        <p>This was not an entirely new idea — Rosenblatt’s perceptron and Samuel’s checkers program had learned from data decades earlier — but the 1990s brought a wave of powerful, well-understood methods. <strong>Support vector machines</strong> found decision boundaries with the largest possible margin between classes. <strong>Decision trees</strong> and ensembles such as random forests combined many simple rules learned from data. <strong>Bayesian networks</strong> represented uncertain relationships between variables as probability distributions. <strong>Reinforcement learning</strong> matured as a framework for learning actions from rewards, notably with TD-Gammon’s strong backgammon play in the early 1990s — the subject of Lesson 07.</p>

        <p>Machine learning also developed a rigorous culture of evaluation: split data into training and test sets, compare methods on shared benchmarks, and measure <strong>generalisation</strong> rather than just fitting the training examples. This culture remains central to AI today.</p>

        <div class="callout callout--history">
          <div class="callout__label">Deep Blue (1997)</div>
          <p>IBM’s Deep Blue defeated world chess champion Garry Kasparov 3½–2½ in a six-game match. It combined specialised chess chips, parallel search of many positions per second and evaluation functions tuned with chess grandmasters. It was a triumph of engineering and search, not of deep learning — a reminder that specialised, narrow brilliance is not the same as general intelligence.</p>
        </div>

        <h3>Neural networks survive and revive</h3>
        <p>The deepest roots of today’s AI lie in <strong>connectionism</strong>: the idea that intelligence can emerge from many simple units whose connection strengths are learned. Frank Rosenblatt’s 1958 <strong>perceptron</strong> was the first widely known trainable artificial neuron, and the Mark I Perceptron made the idea physical. In 1969, however, Minsky and Papert showed that a single-layer perceptron could not compute XOR; adding hidden layers (Lesson 06) would be needed.</p>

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

        <p>These researchers did not work alone; each led large groups and collaborated with many students and colleagues. In 1998, LeCun and colleagues published <strong>LeNet-5</strong>, showing that a convolutional network trained end to end with backpropagation could read handwritten characters more accurately than hand-engineered systems. LeNet used small learned filters that slide across an image — a <strong>convolution</strong> — so the same feature detector can be reused at every position. In 2006, Hinton, Osindero and Teh showed that deep belief networks could be trained layer by layer, and related work by Bengio and others renewed confidence that deep networks were trainable.</p>

        <h3>ImageNet and AlexNet (2012)</h3>
        <p>The decisive demonstration came when three trends met. Fei-Fei Li and colleagues built <strong>ImageNet</strong>, a large labelled image database, and launched the ImageNet Large Scale Visual Recognition Challenge (ILSVRC). In 2012, a deep convolutional network from the University of Toronto — Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton, often called <strong>AlexNet</strong> — won the challenge by a stunning margin. The winning ensemble achieved a top-5 error rate of 15.3%, compared with 26.2% for the second-best entry.</p>

        <div class="callout callout--warning">
          <div class="callout__label">Fact and interpretation</div>
          <p>The famous 15.3% figure belongs to an ensemble of seven networks, two of which were pre-trained on additional ImageNet data. The single AlexNet described in the paper scored 18.2% top-5 error on validation. Both numbers were far ahead of non-deep methods. The real significance is not one precise score but that a general recipe — deep networks + big data + GPUs + backpropagation, with ReLU activations and dropout — clearly outperformed hand-engineered features. It was followed by rapid progress in vision, speech and language, and eventually the Transformer.</p>
        </div>
      `,
    },
    {
      id: 'transformers-to-generative',
      title: 'From AlphaGo to Transformers and Generative AI',
      teach: [
        'AlphaGo (2016) combined deep networks with search and reinforcement learning to defeat a top Go player.',
        'The Transformer (2017) replaced recurrence with self-attention, making very large language models practical to train.',
        'BERT and GPT (2018), GPT-3 (2020) and ChatGPT (2022) brought language AI from research labs to the public.',
        'Since 2023, multimodal and open-weight systems have expanded the field — alongside debate about reliability, law and hype.',
      ],
      body: raw`
        <p class="lead">The deep-learning revolution that began in computer vision soon reached games, language and ultimately the general public.</p>

        <h3>2016: AlphaGo</h3>
        <p>Go is far harder than chess for search-based programs because the number of possible positions is astronomically large. In March 2016, DeepMind’s <strong>AlphaGo</strong> defeated Lee Sedol, one of the world’s strongest players, four games to one. AlphaGo combined deep neural networks, which estimated promising moves and the value of positions, with Monte Carlo tree search. It learned first from human games and then improved by playing against itself through reinforcement learning (Lesson 07). Its successor, AlphaGo Zero, learned from self-play alone.</p>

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
          <p>Modern systems are genuinely remarkable at pattern recognition, translation, coding assistance and text generation. They are also prone to confident errors, reflect biases in their training data and require enormous computing resources. Historical perspective helps us ask better questions: What is the actual capability? What evidence supports the claim? Who benefits, and who bears the risk? Lessons 08–10 examine these questions in depth.</p>
        </div>
      `,
    },
    {
      id: 'interactive-timeline',
      title: 'Interactive: The Full Timeline',
      teach: [
        'Use the era buttons to filter the timeline, then click any event to reveal its people, discovery, significance and connection to later work.',
        'Each entry separates documented facts from historical interpretation in a “Fact and interpretation” note.',
        'Choose one AI winter and one breakthrough, and compare what changed in the technology and in public or funder confidence.',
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
        'Progress came from better algorithms, more data and faster hardware acting together — not from a single idea.',
        'Narrow systems can be superhuman in one domain while lacking common sense and flexibility elsewhere.',
        'Good history separates documented events from hindsight, myths and oversimplified stories of lone geniuses.',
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

        <div class="callout callout--discussion">
          <div class="callout__label">Exit ticket</div>
          <p>In three sentences: (1) What did Turing’s imitation game test, and what could it not prove? (2) Why does the history of AI contain repeated booms and winters? (3) What made the deep-learning breakthrough around 2012 different in kind as well as scale?</p>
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
      question: 'What was Turing’s main purpose in proposing the imitation game in 1950?',
      options: [
        'To prove that machines have conscious experiences',
        'To replace the vague question “Can machines think?” with a testable behavioural question',
        'To show that digital computers could break enemy codes',
        'To define artificial general intelligence precisely',
      ],
      answer: 1,
      explanation:
        'Turing treated “Can machines think?” as too vague to answer directly. The imitation game asks whether a machine’s conversational behaviour can be distinguished from a human’s. Passing it does not prove consciousness.',
    },
    {
      id: 'k2',
      question: 'Which of these is the best example of narrow AI?',
      options: [
        'A hypothetical system that can learn any new mental task from one example',
        'A translation system that works well only for the languages and domains it was trained on',
        'A human scientist using several tools to study a disease',
        'A general-purpose computer that can run any program',
      ],
      answer: 1,
      explanation:
        'Narrow AI is designed for a specific task or limited family of tasks. A translation system is narrow even if it handles many sentences, because its abilities come from training for that task and do not automatically transfer.',
    },
    {
      id: 'k3',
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
      id: 'k4',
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
      id: 'k5',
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
      id: 'k6',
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
  ],
  summary: [
    'Artificial intelligence is a diverse field, not a single technology. Nearly all deployed systems are narrow AI.',
    'Ideas about machine reasoning grew from philosophy, logic, information theory and early computing. Turing’s 1950 imitation game replaced “Can machines think?” with a testable behavioural question.',
    'The 1955 Dartmouth proposal named artificial intelligence, and the 1956 workshop helped turn it into an organised research field. Early symbolic AI used rules, logic and search but was brittle.',
    'The first AI winter (roughly 1974–1980) followed the Lighthill Report and funding cuts. Expert systems such as XCON powered the 1980s boom but were costly to maintain and unable to learn.',
    'The second AI winter (roughly 1987–1993) followed the collapse of the LISP-machine market. Statistical machine learning shifted the field toward learning from data and measuring generalisation.',
    'Rosenblatt, Hinton, LeCun and Bengio helped sustain neural-network research; AlexNet’s 2012 ImageNet win, combining deep networks, GPUs and big data, demonstrated deep learning at scale.',
    'The Transformer (2017) enabled pre-trained language models, leading to GPT-3 (2020), ChatGPT (2022) and today’s generative AI. History shows both genuine progress and repeated hype.',
  ],
  furtherReading: [
    {
      title: 'Computing Machinery and Intelligence',
      authors: 'Alan M. Turing',
      source: 'Mind, 59(236), 433–460 (1950)',
      url: 'https://doi.org/10.1093/mind/LIX.236.433',
      note: 'The original paper introducing the imitation game. Readable and still thought-provoking.',
    },
    {
      title: 'A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence',
      authors: 'John McCarthy, Marvin L. Minsky, Nathaniel Rochester and Claude E. Shannon',
      source: 'Dartmouth College (1955)',
      url: 'https://www-formal.stanford.edu/jmc/history/dartmouth/dartmouth.html',
      note: 'The founding proposal, including the first published use of “artificial intelligence”.',
    },
    {
      title: 'Artificial Intelligence',
      authors: 'Stanford Encyclopedia of Philosophy',
      source: 'Encyclopedia entry',
      url: 'https://plato.stanford.edu/entries/artificial-intelligence/',
      note: 'Background on the history, goals and philosophical questions of AI.',
    },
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
      title: 'Interactive timeline: AI history',
      authors: 'AI Foundations',
      source: 'This website',
      url: '#/timeline',
      note: 'The full expandable timeline with every event, source and fact-versus-interpretation note.',
    },
  ],
  worksheet: {
    title: 'Worksheet 01 · The History of Artificial Intelligence',
    instructions:
      'Use specific historical examples and dates where possible. Answer in full sentences where an explanation is asked, and show your reasoning for ordering or comparison questions.',
    tasks: [
      {
        prompt: '<strong>1. Define and classify.</strong> (a) Write a definition of artificial intelligence in your own words. (b) Label each system as <em>narrow</em> or <em>possibly general</em>: (i) a system that predicts tomorrow’s rainfall from weather data; (ii) a robot that can learn any new household task from a single demonstration; (iii) a program that plays only chess at superhuman level.',
        lines: 4,
        answer: '(a) Accept a definition such as: AI is the field of building systems that perform tasks associated with human intelligence, such as perceiving, reasoning, learning or using language. (b) (i) narrow; (ii) possibly general (hypothetical); (iii) narrow.',
      },
      {
        prompt: '<strong>2. Turing’s imitation game.</strong> Describe how the imitation game works and explain one thing it can measure and one thing it cannot prove.',
        lines: 5,
        answer: 'A human interrogator communicates by text with a hidden human and a hidden machine; if the interrogator cannot reliably identify the machine, it passes. It can measure observable conversational behaviour. It cannot by itself prove consciousness, understanding or truthfulness.',
      },
      {
        prompt: '<strong>3. Order the milestones.</strong> Put these events in chronological order: Rosenblatt’s perceptron; Dartmouth workshop; Turing’s “Computing Machinery and Intelligence”; McCulloch and Pitts’ neuron model. Then state one strength and one weakness of early symbolic AI.',
        lines: 5,
        answer: 'McCulloch and Pitts (1943) → Turing (1950) → Dartmouth workshop (1956) → Rosenblatt’s perceptron (1958). Strength: symbolic systems are transparent and work well in precise, narrow domains because conclusions can be traced through explicit rules. Weakness: someone must write all the rules, the number of possible combinations can explode, and the system is brittle outside its rules.',
      },
      {
        prompt: '<strong>4. Compare the winters.</strong> Complete a table with one cause and one consequence for the first AI winter (1974–1980) and the second AI winter (1987–1993). What role did expert systems play in the second period?',
        lines: 6,
        answer: 'First: causes include the Lighthill Report (1973), funding cuts and combinatorial explosion limiting early programs; consequences include reduced UK and US AI funding and the collapse of many ambitious research programmes. Second: causes include the 1987 collapse of the LISP-machine market, the cost and brittleness of expert systems and disappointment with projects such as the Fifth Generation project; consequences include falling commercial investment, abandoned expert systems and the field’s shift toward statistical machine learning. Expert systems had powered the 1980s commercial boom (for example XCON at DEC), but their maintenance costs, brittleness and inability to learn contributed to the downturn.',
      },
      {
        prompt: '<strong>5. Three ingredients.</strong> Explain how data, computing power and algorithms each contributed to the deep-learning breakthrough around 2012. Use ImageNet and AlexNet as examples, and explain why the headline 15.3% figure needs a careful reading.',
        lines: 5,
        answer: 'Data: ImageNet provided over a million labelled training images for 1,000 categories. Computing power: GPUs made it practical to train large convolutional networks. Algorithms: deep convolutional networks with ReLU activations and dropout, trained with backpropagation, could learn useful features directly from images. Together they produced AlexNet’s decisive 2012 ImageNet win. The 15.3% top-5 error was achieved by an ensemble of seven networks (two pre-trained on extra ImageNet data); a single AlexNet scored 18.2% on validation. Both were far ahead of non-deep methods.',
      },
      {
        prompt: '<strong>6. Explain the pattern.</strong> Describe the recurring pattern of “boom, disappointment, winter” in AI history. Do you think it can still happen today? Give one reason for your answer and use the idea of separating <em>real capability</em> from <em>projected capability</em>.',
        lines: 6,
        answer: 'Answers will vary. The pattern: a narrow success generates excitement and promises of general capability; investment and expectations rise; real-world complexity proves harder than expected; disappointment leads to funding cuts and reduced confidence. It can still happen: current generative AI is genuinely useful but faces high costs, reliability problems and hype, so a gap between promises and delivery could reduce investment. It may differ from earlier winters because today’s systems have widespread commercial deployment and massive infrastructure investment.',
      },
    ],
  },
};
