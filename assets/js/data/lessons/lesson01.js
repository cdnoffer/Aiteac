const raw = String.raw;

export default {
  id: 1,
  slug: 'birth-of-artificial-intelligence',
  title: 'The Birth of Artificial Intelligence',
  categoryId: 'history',
  duration: 40,
  level: 'Foundations',
  description:
    "From Turing's question to the Dartmouth workshop: how the idea of intelligent machines became a scientific field.",
  essentialQuestion: 'Can a machine genuinely think, or can it only imitate intelligent behaviour?',
  objectives: [
    'Define artificial intelligence and distinguish narrow AI from general AI.',
    'Explain the purpose of Turing’s imitation game and what it does — and does not — measure.',
    'Describe why the 1956 Dartmouth workshop is treated as the founding event of AI.',
    'Identify the contributions of Turing, McCarthy, Minsky and Shannon.',
    'Trace early symbolic AI from logic and search to its strengths and limitations.',
  ],
  sections: [
    {
      id: 'what-is-ai',
      title: 'What Is Artificial Intelligence?',
      teach: [
        'AI is the field of building systems that perform tasks we associate with human intelligence: perceiving, reasoning, learning, using language and acting.',
        'AI is not one technology. It includes rule-based systems, search algorithms, statistical machine learning and neural networks.',
        'Narrow AI is built for a specific task. General AI — a system that can learn across many domains — remains a research goal.',
        'The question of whether machines can genuinely think is still open; what can be tested is behaviour.',
      ],
      body: raw`
        <p class="lead">Artificial intelligence is the field of computer science that builds systems able to perform tasks that normally require human intelligence. Those tasks include recognising a face, translating a sentence, recommending a film, proving a theorem, planning a route or playing a game.</p>

        <div class="callout callout--definition">
          <div class="callout__label">Working definition</div>
          <p><strong>Artificial intelligence (AI)</strong> is the study and engineering of systems that perceive an environment, reason about it and take actions that are likely to achieve a goal. The definition is deliberately broad because the field spans many methods.</p>
        </div>

        <p>It helps to separate four things an intelligent system might do. <strong>Perception</strong> turns raw signals — pixels, sound waves, words — into useful representations. <strong>Reasoning</strong> combines information to draw conclusions or make plans. <strong>Learning</strong> improves performance from experience or data. <strong>Action</strong> turns a decision into behaviour, whether that is writing a reply or moving a robot arm.</p>

        <h3>AI is a field, not a single technology</h3>
        <p>A chess engine that searches millions of positions, a spam filter that estimates probabilities and a large language model that predicts the next word all count as AI, but they work in very different ways. Some systems follow hand-written rules. Others discover patterns from data. Many combine both.</p>

        <p>For that reason, saying that something “uses AI” tells us very little. A better question is: <em>what is the system trying to do, what method does it use, what data or rules does it rely on, and how do we know whether it works?</em> This course is organised around answering those questions.</p>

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

        <p>Most of the systems you meet today are <strong>narrow AI</strong>, even when they feel broad. A language model can discuss chemistry, poetry and football, but it learned to do so through one objective — predicting text — and it cannot necessarily act reliably in the physical world or remember what it learned yesterday. The distinction between narrow and general intelligence will return throughout this course.</p>

        <div class="try-it">
          <div class="try-it__label">Think about it</div>
          <p>Sort these into “narrow” or “possibly general”: a system that detects tumours in X-rays; a robot that can learn any household chore after watching one demonstration; a voice assistant that sets timers and answers questions; a system that writes, plans and conducts original scientific experiments across many fields.</p>
          <details>
            <summary>Check your reasoning</summary>
            <div class="try-it__answer">
              <p>X-ray detection and voice assistants are narrow AI: each is engineered for a limited set of tasks. The household-chore robot and the autonomous scientist are imagined general systems — they would need to transfer learning across new tasks, which current AI cannot do reliably.</p>
            </div>
          </details>
        </div>
      `,
    },
    {
      id: 'dream-of-thinking-machines',
      title: 'The Dream of Thinking Machines',
      teach: [
        'Long before computers, philosophers and mathematicians asked whether reasoning could be reduced to rules.',
        'Leibniz imagined a universal language of thought; Babbage and Lovelace built and analysed mechanical computing.',
        'In the 1930s–1940s, mathematical logic and early computers made “thinking machines” seem newly possible.',
        'McCulloch and Pitts (1943) turned the neuron into a mathematical model — a key ancestor of neural networks.',
      ],
      body: raw`
        <p class="lead">The idea of an artificial thinker is older than the computer. For centuries, philosophers asked whether human reasoning follows rules that could be reproduced by a machine.</p>

        <div class="callout callout--history">
          <div class="callout__label">Historical context</div>
          <p>In the seventeenth century, <strong>Gottfried Wilhelm Leibniz</strong> dreamed of a <em>characteristica universalis</em>: a universal symbolic language in which disputes could be settled by calculation. In the nineteenth century, <strong>Charles Babbage</strong> designed mechanical computing engines, and <strong>Ada Lovelace</strong> saw that such a machine might manipulate symbols — music, not just numbers — if it could be programmed.</p>
        </div>

        <p>Lovelace also raised an objection that still echoes. The Analytical Engine, she argued, “has no pretensions whatever to originate anything”; it can only do what we know how to order it to perform. The modern version of this objection is that a computer merely follows instructions and therefore cannot be genuinely creative or intelligent.</p>

        <h3>Logic turns thought into symbols</h3>
        <p>In the late nineteenth and early twentieth centuries, logicians such as Gottlob Frege, Bertrand Russell and Alfred North Whitehead tried to put mathematics on a rigorous logical foundation. They represented statements as symbols and showed how valid conclusions could be derived by formal rules. This was a powerful idea: if reasoning can be written as symbol manipulation, perhaps a machine could do it.</p>

        <p>The dream ran into limits. In 1931, <strong>Kurt Gödel</strong> proved that in any sufficiently powerful formal system there are true statements that cannot be proved within the system. This did not end the project of formal reasoning, but it showed that logic alone could not capture everything. Meanwhile, in 1936, <strong>Alan Turing</strong> described an abstract machine — now called a Turing machine — that could carry out any computation that can be specified by a finite set of rules.</p>

        <h3>The first artificial neurons</h3>
        <p>In 1943, the neurophysiologist <strong>Warren McCulloch</strong> and the logician <strong>Walter Pitts</strong> published a model of a neuron as a simple threshold unit. Each unit receives inputs, adds them up and “fires” if the total reaches a threshold. They showed that networks of such units could compute logical operations.</p>

        <p>This was not a claim that a brain is a digital circuit. Real neurons are far more complex. But it gave researchers a mathematical object that could be analysed and built. The same weighted-sum-then-threshold idea reappears in the perceptron and in every modern artificial neural network.</p>

        <div class="callout callout--note">
          <div class="callout__label">Fact and interpretation</div>
          <p>It is accurate to say that philosophers, logicians and engineers prepared the intellectual ground for AI. It is too simple to say that one person “invented the idea of AI”. The field grew from several traditions: formal logic, cybernetics (the study of feedback and control), neuroscience, information theory and the invention of electronic computers.</p>
        </div>
      `,
    },
    {
      id: 'alan-turing',
      title: 'Alan Turing and the Imitation Game',
      teach: [
        'Alan Turing (1912–1954) helped invent computer science, worked on codebreaking at Bletchley Park and asked how machines could learn.',
        'His 1950 paper replaced “Can machines think?” with a practical test: the imitation game, now called the Turing Test.',
        'A human interrogator uses text to question a hidden human and a hidden machine; if they cannot be reliably distinguished, the machine passes.',
        'Turing did not claim the test proves consciousness. He proposed it as a way to make the question scientifically testable.',
      ],
      body: raw`
        <p class="lead">Alan Turing was one of the founders of computer science. In 1936 he introduced the abstract “Turing machine” to study what can be computed. During the Second World War he led work at Bletchley Park on breaking the German Enigma cipher. After the war he worked on early computers, including the Manchester Mark 1, and on the question of machine intelligence.</p>

        <div class="callout callout--history">
          <div class="callout__label">The 1950 paper</div>
          <p>In 1950, Turing published <em>“Computing Machinery and Intelligence”</em> in the journal <em>Mind</em>. It begins: “I propose to consider the question, ‘Can machines think?’” He immediately replaces that question with a more precise game.</p>
        </div>

        <h3>How the imitation game works</h3>
        <p>Originally, Turing described a party game called the imitation game: a man and a woman are hidden from an interrogator, who tries to identify them through written questions. Turing then proposed replacing one of them with a computer:</p>

        <ol class="steps">
          <li><span>An interrogator sits in one room and communicates by text.</span> They cannot see or hear either participant.</li>
          <li><span>In another room are a human and a computer.</span> Both try to convince the interrogator that they are a human being.</li>
          <li><span>After a fixed period of questioning,</span> the interrogator must decide which participant is human.</li>
          <li><span>Turing’s prediction:</span> within about fifty years, computers would be able to play the game so well that an average interrogator would have no more than a 70% chance of identifying the machine correctly after five minutes.</li>
        </ol>

        <p>The test deliberately avoids physical appearance. A machine does not need a face or a voice; it only has to produce text that is indistinguishable from a human’s. In this way, Turing shifted the question from <em>what a machine is made of</em> or <em>whether it is conscious</em> to <em>what it can do</em>.</p>

        <h3>Turing’s predictions and objections</h3>
        <p>Turing anticipated many objections. Some people said thinking requires a soul or consciousness. Others argued that mathematics places limits on what machines can prove. The most prescient objection was Lady Lovelace’s: machines can only do what we program them to do. Turing’s reply was that machines could be <strong>learning machines</strong>: instead of programming all the rules, we could build a machine that learns from experience, much as a child does.</p>

        <p>He imagined teaching a “child machine” through rewards and penalties, and even suggested that an intelligent machine might eventually compete in human activities such as chess. These ideas make the 1950 paper more than a philosophical puzzle; it is also a research programme for machine learning.</p>

        <div class="callout callout--warning">
          <div class="callout__label">Common misunderstanding</div>
          <p>Passing the imitation game is sometimes described as “proving” that a machine can think. Turing did not claim that. He treated the question “Can machines think?” as too vague to answer directly and offered the imitation game as a replacement. A system can imitate human conversation without having human experiences, intentions or understanding.</p>
        </div>
      `,
    },
    {
      id: 'turing-test-legacy',
      title: 'What the Turing Test Measures — and What It Does Not',
      teach: [
        'The test measures observable conversational behaviour, not inner experience or truthfulness.',
        'People easily attribute understanding to systems that produce fluent language — the “ELIZA effect”.',
        'Searle’s Chinese Room argument (1980) claims symbol manipulation alone is not understanding.',
        'Modern chatbots make the test feel outdated as a benchmark, but the philosophical question remains live.',
      ],
      body: raw`
        <p class="lead">The Turing Test is best understood as a thought experiment about evidence. If a machine’s behaviour is indistinguishable from a human’s in conversation, what should we conclude?</p>

        <h3>Behaviour versus experience</h3>
        <p>Turing’s test is <strong>behavioural</strong>. It looks only at what the machine says and does. That is its strength: behaviour can be observed and compared. It is also its limitation: identical behaviour could in principle come from very different internal processes.</p>

        <p>In 1966, Joseph Weizenbaum’s ELIZA program imitated a psychotherapist using simple pattern-matching rules. Many users became emotionally engaged and credited ELIZA with understanding they knew it could not have. This tendency to read minds into machines is now called the <strong>ELIZA effect</strong>. It is even stronger with modern language models, which generate fluent, context-sensitive text at enormous scale.</p>

        <div class="callout callout--history">
          <div class="callout__label">The Chinese Room</div>
          <p>In 1980, the philosopher John Searle imagined a person in a room who does not understand Chinese but follows a rule book to manipulate Chinese symbols. Outside the room, the replies look like those of a Chinese speaker. Searle argued that the system manipulates symbols without understanding them. Critics reply that understanding might belong to the whole system, not the person inside. The debate is still unresolved.</p>
        </div>

        <h3>Why the test is debated today</h3>
        <p>Turing’s prediction was about a five-minute text conversation, a narrow and short interaction. Modern chatbots can often be convincing in short conversations, yet they also make factual errors, lose track of context and can be fooled by unusual questions. Passing a short imitation game therefore does not establish general intelligence, reliability or wisdom.</p>

        <p>At the same time, dismissing the test would miss its deeper point. If we cannot tell the difference between a system that understands and one that only mimics understanding, on what basis do we attribute understanding to other people? We infer other minds from behaviour too. The Turing Test forces us to ask what kind of evidence would actually count.</p>

        <div class="callout callout--discussion">
          <div class="callout__label">Discussion question</div>
          <p><strong>Can a machine genuinely think, or can it only imitate intelligent behaviour?</strong> Before you answer, decide what you mean by “genuinely think”. Does thinking require consciousness, feelings or a body? Or is it enough to solve problems, use language and adapt to new situations? Write one sentence defining “think”, then argue for or against the claim using that definition.</p>
        </div>

        <div class="try-it">
          <div class="try-it__label">Try it yourself</div>
          <p>Design three questions you would ask in a Turing Test to expose a machine that only imitates human conversation. Explain what each question is meant to reveal.</p>
          <details>
            <summary>Check your reasoning</summary>
            <div class="try-it__answer">
              <p>Good questions test consistency, embodiment and reasoning rather than trivia. For example: (1) Ask the hidden participant to describe a physical sensation they had today, then ask follow-up questions that require a coherent body and memory; (2) give a novel logic puzzle and ask them to explain their reasoning; (3) ask them to keep track of an object across several sentences and then move it. No single question proves anything, but together they probe whether the answers come from a coherent model of the situation.</p>
            </div>
          </details>
        </div>
      `,
    },
    {
      id: 'dartmouth',
      title: 'The Dartmouth Workshop of 1956',
      teach: [
        'The 1955 proposal by McCarthy, Minsky, Rochester and Shannon named the field “artificial intelligence”.',
        'The summer 1956 workshop at Dartmouth College brought together logic, neural networks, automata and cybernetics.',
        'It is treated as the founding event of AI as a named research field, not as the moment a single algorithm was invented.',
        'The founders were wildly optimistic about timescales — a pattern that has repeated ever since.',
      ],
      body: raw`
        <p class="lead">By the mid-1950s, researchers in logic, computing, psychology and neuroscience were circling the same questions. The event that gave their efforts a shared name was a small summer workshop at Dartmouth College in New Hampshire.</p>

        <div class="callout callout--history">
          <div class="callout__label">The proposal</div>
          <p>In 1955, <strong>John McCarthy</strong> (then at Dartmouth), <strong>Marvin Minsky</strong> (Harvard), <strong>Nathaniel Rochester</strong> (IBM) and <strong>Claude Shannon</strong> (Bell Labs) proposed a “Summer Research Project on Artificial Intelligence” to be held at Dartmouth in 1956. The proposal contains the first published use of the term <em>artificial intelligence</em>.</p>
        </div>

        <p>The proposal’s central conjecture was bold: that every aspect of learning or intelligence could, in principle, be described so precisely that a machine could simulate it. It listed topics including how computers could use language, form abstractions and concepts, solve problems reserved for humans and improve themselves.</p>

        <h3>What happened at the workshop?</h3>
        <p>The workshop ran for about eight weeks in the summer of 1956. It was small and loosely organised, with participants coming and going. It did not produce a single breakthrough paper. Its importance was the people it connected and the research programme it named. Among the visitors and participants were Allen Newell and Herbert Simon, who had already built a program called the Logic Theorist that proved theorems in Whitehead and Russell’s <em>Principia Mathematica</em>, and Arthur Samuel, who was developing a checkers-playing program at IBM.</p>

        <p>After Dartmouth, “artificial intelligence” became a recognised label for a research community with its own problems, conferences, laboratories and funding. McCarthy went on to invent the LISP programming language in 1958 and co-found the MIT AI Laboratory with Minsky in 1959. Minsky became a central figure in symbolic AI and in the theory of computation.</p>

        <div class="callout callout--warning">
          <div class="callout__label">Don’t over-simplify the founding</div>
          <p>Dartmouth is conventionally called the birthplace of AI, but the idea did not begin there. McCulloch and Pitts had modelled neurons in 1943, Turing had published his imitation game in 1950, and Newell and Simon had a working reasoning program before the workshop. Dartmouth’s significance is that it <em>named and organised</em> a field.</p>
        </div>

        <h3>Claude Shannon: from information to machines</h3>
        <p>Claude Shannon is best known for his 1948 paper “A Mathematical Theory of Communication”, which founded information theory. He showed how messages could be measured in bits and transmitted reliably over noisy channels — ideas that underlie digital communication and, indirectly, how we measure uncertainty in machine learning. At Bell Labs he also built maze-solving electromechanical mice, such as Theseus (1950), and he co-authored the Dartmouth proposal.</p>

        <p>The founders’ confidence was extraordinary. Their 1955 proposal suggested that significant progress might be made in a summer. In reality, the problems turned out to be far deeper than anyone expected. That gap between ambition and delivery would shape the next seventy years of AI history.</p>
      `,
    },
    {
      id: 'symbolic-ai',
      title: 'Early Symbolic AI: Rules, Logic and Search',
      teach: [
        'Early AI mostly represented knowledge as symbols, logical statements and rules, then searched for solutions.',
        'Programs such as the Logic Theorist and General Problem Solver tried to model human problem-solving.',
        'Symbolic methods excel when a problem can be stated precisely and the search space is manageable.',
        'They struggle with common sense, noisy perception and combinatorial explosion.',
      ],
      body: raw`
        <p class="lead">For roughly the first thirty years of AI, the dominant approach was <strong>symbolic AI</strong>. Intelligence was seen as the manipulation of symbols according to rules.</p>

        <h3>The Physical Symbol System hypothesis</h3>
        <p>In 1976, Allen Newell and Herbert Simon proposed that “a physical symbol system has the necessary and sufficient means for general intelligent action.” In other words, intelligence consists of creating, modifying and comparing symbol structures. Their earlier programs put this idea into practice.</p>

        <ul>
          <li><strong>Logic Theorist (1956)</strong> proved theorems in symbolic logic by searching through possible proof steps.</li>
          <li><strong>General Problem Solver (1957)</strong> tried to solve problems by breaking them into subgoals and reducing the difference between the current state and the goal state.</li>
          <li><strong>Samuel’s checkers program (1950s)</strong> used search and evaluation to play checkers and improve through experience.</li>
          <li><strong>SHRDLU (late 1960s)</strong> manipulated a small block world using natural-language commands, showing how language, reasoning and action could be linked in a restricted domain.</li>
          <li><strong>MYCIN (1970s)</strong> used hundreds of if–then rules to advise on bacterial infections — an early expert system.</li>
        </ul>

        <h3>Strengths of the symbolic approach</h3>
        <p>Symbolic systems are transparent. If a program reaches a conclusion through a chain of rules, we can inspect the chain. They can also handle precisely defined domains well: mathematics, puzzles, configuration tasks and board games. Deep Blue’s victory over Garry Kasparov in 1997 was a later triumph of search plus carefully engineered evaluation functions.</p>

        <h3>Why it was not enough</h3>
        <p>Symbolic AI ran into three stubborn problems. First, <strong>combinatorial explosion</strong>: the number of possible rule applications grows explosively, so searching for a solution can become impossibly slow. Second, the <strong>knowledge acquisition bottleneck</strong>: someone has to write down all the relevant facts and rules, and experts often cannot articulate what they know. Third, <strong>brittleness</strong>: a system that works in a tidy “block world” or a textbook disease list may fail completely when the real world is messy, ambiguous or surprising.</p>

        <p>Common-sense knowledge is especially hard to encode. We know that water is wet, that people generally do not fly, that a cup falls if you let go of it, and that a joke can depend on tone. Writing all of this as explicit rules is enormous, and rules interact in unexpected ways. This limitation helped motivate the shift toward systems that learn patterns from data instead.</p>

        <div class="callout callout--ai">
          <div class="callout__label">Connection to later lessons</div>
          <p>Symbolic AI did not disappear. Modern systems often combine learned components with explicit rules, search and tools. A chess engine still searches, a theorem prover still manipulates symbols, and a language model may call a calculator. Understanding the strengths of both symbolic and data-driven approaches is part of understanding AI.</p>
        </div>
      `,
    },
    {
      id: 'narrow-vs-general',
      title: 'Narrow AI and General AI',
      teach: [
        'Narrow AI is designed for a specific task. Its skill does not automatically transfer to other tasks.',
        'General AI would need flexible learning, reasoning and transfer across many domains.',
        'Every deployed AI system today is narrow in some important sense, even when it looks broad.',
        '“AGI” has no single agreed definition or test, so predictions about it should be read with care.',
      ],
      body: raw`
        <p class="lead">“AI” can mean a spam filter or a scientific discovery system. The distinction between narrow and general intelligence helps us describe what a system can and cannot do.</p>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Feature</th><th>Narrow AI</th><th>Artificial General Intelligence (hypothetical)</th></tr>
            </thead>
            <tbody>
              <tr><td>Scope</td><td>One task or a limited family of tasks</td><td>Wide range of cognitive tasks</td></tr>
              <tr><td>Transfer</td><td>Usually poor outside the training setting</td><td>Would transfer knowledge flexibly to new problems</td></tr>
              <tr><td>Examples</td><td>Face unlock, translation, game engines, recommender systems</td><td>No confirmed examples</td></tr>
              <tr><td>Evaluation</td><td>Task-specific benchmarks</td><td>No agreed benchmark or definition</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Why “narrow” is not the same as “simple”</h3>
        <p>Narrow systems can be astonishingly capable within their domain. AlphaGo defeated the world’s best Go players, yet it cannot make breakfast or understand a poem. A large language model can write code and explain history, but it does so through next-token prediction over text and may confidently state falsehoods. Breadth of conversation is not the same as general reliability or understanding.</p>

        <p>Researchers sometimes call the hypothetical next step <strong>Artificial General Intelligence (AGI)</strong>. Definitions differ. Some focus on matching or exceeding humans on most economically valuable work; others on the ability to learn any new task from limited experience; others on autonomous open-ended learning. Because the definitions differ, claims that “AGI is near” are difficult to evaluate. Always ask which definition and which evidence are being used.</p>

        <div class="callout callout--note">
          <div class="callout__label">A useful habit</div>
          <p>When you hear a claim about AI, replace the word “intelligent” with a description of the actual task. “This system is intelligent” might become “this system classifies skin lesions from photographs with 92% accuracy on one dataset.” The second sentence is less exciting — and much more useful.</p>
        </div>

        <p>In Lesson 10 we return to AGI, its possible routes and the social questions it raises. For now, the key idea is that “AI” names a diverse field, and that impressive narrow performance should not be confused with general thinking.</p>
      `,
    },
    {
      id: 'interactive-timeline',
      title: 'Interactive: Explore the Early Timeline',
      teach: [
        'Click each milestone to reveal its background, people and scientific significance.',
        'As you explore, look for the shift from a theoretical idea to an organised research field.',
        'Ask: which event made the biggest difference — a paper, a machine, a person or a meeting?',
      ],
      body: raw`
        <p class="lead">The timeline below shows four milestones that turned the dream of intelligent machines into a research field. Open each event and read the “fact and interpretation” note.</p>

        <p>Before you click, predict the order of these four developments: McCulloch and Pitts’ neuron model, Turing’s imitation game, Rosenblatt’s perceptron, and the Dartmouth workshop. Then use the timeline to check.</p>
      `,
    },
    {
      id: 'discussion',
      title: 'Discussion: Can a Machine Think?',
      teach: [
        'Argument A: If a machine behaves intelligently in every observable way, we have as much evidence of thought as we do for other people.',
        'Argument B: Imitating the outputs of thought is not the same as understanding, consciousness or having reasons.',
        'A strong conclusion distinguishes between what can be tested and what remains a philosophical question.',
      ],
      body: raw`
        <p class="lead">The question Turing set aside has never gone away. It is also a good model of how to discuss an idea in science: make your assumptions explicit, define your terms and separate evidence from speculation.</p>

        <h3>Structured classroom discussion</h3>
        <ol class="steps">
          <li><span>Define.</span> Each group writes a one-sentence definition of “think”. Circle the key word: consciousness, understanding, reasoning, learning, feeling or something else.</li>
          <li><span>Argue “yes”.</span> Give the strongest reason why a machine that passes a rigorous imitation game should count as thinking.</li>
          <li><span>Argue “no”.</span> Give the strongest reason why imitation is insufficient. Use examples such as ELIZA, the Chinese Room or a fluent but unreliable chatbot.</li>
          <li><span>Synthesise.</span> Which disagreements are about facts that could be tested, and which are about the meaning of words or values?</li>
        </ol>

        <h3>Arguments to consider</h3>
        <div class="info-grid">
          <div class="info-card">
            <div class="info-card__meta">For the “yes” side</div>
            <h4>Behaviour is our evidence</h4>
            <p>We cannot directly observe anyone else’s thoughts. We infer intelligence from behaviour, learning and communication. If a machine matches humans on all of these, refusing to call it intelligent may be arbitrary species bias.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">For the “no” side</div>
            <h4>Performance is not understanding</h4>
            <p>A system can produce the right words without knowing what they mean. Fluent imitation does not guarantee truthfulness, a model of the world, intentions or subjective experience.</p>
          </div>
        </div>

        <p>A mature answer does not have to declare a winner. It can say: “If ‘think’ means X, then the evidence suggests Y; if it means Z, then we do not yet know how to test it.” That is exactly the kind of clarity Turing was asking for in 1950.</p>

        <div class="callout callout--discussion">
          <div class="callout__label">Exit ticket</div>
          <p>In three sentences: (1) What did Turing’s imitation game test? (2) Why is the Dartmouth workshop important? (3) What is one difference between narrow and general AI?</p>
        </div>
      `,
    },
  ],
  demo: {
    section: 'interactive-timeline',
    lab: 'timeline-early',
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
      question: 'Why is the 1956 Dartmouth workshop usually described as the founding event of AI?',
      options: [
        'It produced the first working artificial neural network.',
        'It was the first time a computer defeated a human world champion.',
        'It named the field, brought key researchers together and defined an ambitious research programme.',
        'It proved that symbolic AI could solve every problem.',
      ],
      answer: 2,
      explanation:
        'Dartmouth did not produce a single breakthrough algorithm. Its importance was institutional and conceptual: the 1955 proposal introduced the term “artificial intelligence”, and the workshop connected researchers around a shared set of questions.',
    },
    {
      id: 'k3',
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
      id: 'k4',
      question: 'Why did symbolic AI struggle with real-world problems such as understanding everyday language?',
      options: [
        'Computers were not fast enough to store any symbols.',
        'It required all knowledge to be written as explicit rules, and real-world knowledge is ambiguous, enormous and full of exceptions.',
        'Symbolic AI could not play board games.',
        'Researchers refused to use logic.',
      ],
      answer: 1,
      explanation:
        'Symbolic systems depend on explicit rules. The number of rules and possible combinations explodes, experts cannot always articulate their knowledge, and the resulting systems are brittle when they meet situations outside their narrow domain.',
    },
    {
      id: 'k5',
      question: 'Which statement best reflects the relationship between behaviour and thinking in the Turing Test debate?',
      options: [
        'Passing the test is proof of consciousness.',
        'Fluent behaviour is irrelevant to intelligence.',
        'Behaviour can be tested, but identical behaviour does not settle whether a system understands or is conscious.',
        'Only humans can imitate behaviour.',
      ],
      answer: 2,
      explanation:
        'The test is behavioural: it tells us about observable performance. It cannot, by itself, prove inner experience or understanding. That gap is exactly what the Chinese Room argument and modern debates about large language models explore.',
    },
  ],
  summary: [
    'Artificial intelligence is a diverse field, not a single technology. Nearly all deployed systems are narrow AI.',
    'Ideas about machine reasoning grew from philosophy, logic, cybernetics and early computing. McCulloch and Pitts (1943) gave the artificial neuron a mathematical form.',
    'Turing’s 1950 imitation game replaced “Can machines think?” with a testable behavioural question, without claiming that imitation proves consciousness.',
    'The 1955 Dartmouth proposal named artificial intelligence, and the 1956 workshop helped turn it into an organised research field.',
    'Early symbolic AI used rules, logic and search. It was transparent but brittle and suffered from combinatorial explosion.',
    'The same tension — impressive performance within a narrow task versus genuine general understanding — still defines debates about AI today.',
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
      title: 'The Turing Test',
      authors: 'Stanford Encyclopedia of Philosophy',
      source: 'Encyclopedia entry',
      url: 'https://plato.stanford.edu/entries/turing-test/',
      note: 'A clear, detailed survey of the test, its objections and its interpretations.',
    },
    {
      title: 'Artificial Intelligence',
      authors: 'Stanford Encyclopedia of Philosophy',
      source: 'Encyclopedia entry',
      url: 'https://plato.stanford.edu/entries/artificial-intelligence/',
      note: 'Background on the history, goals and philosophical questions of AI.',
    },
    {
      title: 'A Logical Calculus of the Ideas Immanent in Nervous Activity',
      authors: 'Warren S. McCulloch and Walter Pitts',
      source: 'Bulletin of Mathematical Biophysics, 5, 115–133 (1943)',
      url: 'https://doi.org/10.1007/BF02478259',
      note: 'The original artificial-neuron model. Mathematically dense, but historically essential.',
    },
  ],
  worksheet: {
    title: 'Worksheet 01 · The Birth of Artificial Intelligence',
    instructions:
      'Answer in full sentences where a written explanation is asked. For calculation or ordering questions, show your reasoning. You may use the lesson text for reference.',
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
        prompt: '<strong>3. Order the milestones.</strong> Put these events in chronological order: Rosenblatt’s perceptron; Dartmouth workshop; Turing’s “Computing Machinery and Intelligence”; McCulloch and Pitts’ neuron model. Then state one reason the Dartmouth workshop is considered the founding event of AI as a field.',
        lines: 4,
        answer: 'McCulloch and Pitts (1943) → Turing (1950) → Dartmouth workshop (1956) → Rosenblatt’s perceptron (1958). Dartmouth gave the field its name, connected key researchers and set out a shared research programme. The 1955 proposal introduced the term “artificial intelligence”.',
      },
      {
        prompt: '<strong>4. Symbolic AI.</strong> Explain one strength and one weakness of symbolic AI, using an example such as a theorem prover or an expert system.',
        lines: 4,
        answer: 'Strength: conclusions can be traced through explicit rules, so the system is transparent and works well in precise, narrow domains. Weakness: someone must write all the rules, the number of possible combinations can explode, and the system is brittle when it meets situations outside its rules.',
      },
      {
        prompt: '<strong>5. Discussion.</strong> “If a machine can imitate intelligent behaviour perfectly, there is no meaningful difference between imitating and thinking.” Do you agree? Write a short paragraph that defines “thinking” and uses at least one idea from the lesson (for example the Chinese Room or the ELIZA effect).',
        lines: 7,
        answer: 'Answers will vary. A strong answer defines thinking precisely, takes a clear position and considers the strongest opposing argument. For example, a behavioural definition (“thinking is solving problems and communicating appropriately”) supports the statement, while an understanding-based definition (“thinking requires knowing what one’s words refer to”) challenges it. Mentioning that fluent imitation does not guarantee truth or understanding earns credit.',
      },
    ],
  },
};
