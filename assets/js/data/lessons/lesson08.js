const raw = String.raw;

export default {
  id: 8,
  slug: 'transformers-large-language-models',
  title: 'Transformers and Large Language Models',
  categoryId: 'modern',
  duration: 40,
  level: 'Advanced',
  description:
    'How text becomes tokens and vectors, how self-attention lets every word weigh every other word, and how Transformers are trained to predict the next token.',
  essentialQuestion: 'How can a network understand relationships between words without reading them one at a time?',
  objectives: [
    'Explain why natural language is difficult for computers and how NLP represents it.',
    'Describe tokenisation and word embeddings.',
    'Explain queries, keys and values in self-attention.',
    'Apply the scaled dot-product attention formula to a small example.',
    'Describe how Transformers and large language models are trained and what their limits are.',
  ],
  sections: [
    {
      id: 'language-as-sequence',
      title: 'Natural Language Processing and Sequences',
      teach: [
        'Natural language processing (NLP) gives computers ways to analyse, represent and generate human language.',
        'Language is ambiguous, context-dependent and structured over long distances: “bank” means different things by the river or on the internet.',
        'Earlier neural networks processed words one at a time, which limited parallel computation and long-range context.',
        'Transformers process all tokens in a sequence together using attention.',
      ],
      body: raw`
        <p class="lead">Language is one of the most natural ways for humans to share ideas, and one of the hardest things to make precise enough for a computer. Natural language processing (NLP) is the branch of AI concerned with that challenge.</p>

        <p>Consider the sentence <em>“The bank by the river was steep.”</em> A reader instantly knows “bank” means the side of a river, not a financial institution, because of the words around it. A computer must learn such context from data. Meaning can depend on a single nearby word, on a clause far earlier in a paragraph, or on background knowledge the text never states.</p>

        <h3>The problem with reading one word at a time</h3>
        <p>Before Transformers, sequence models such as recurrent neural networks (RNNs) read a sentence token by token, updating a hidden state as they went. This had two drawbacks. First, it was hard to parallelise: step 4 had to wait for step 3. Second, information from early words could fade before the network reached the end of a long sentence.</p>

        <p>The Transformer, introduced in 2017, took a different approach. Instead of passing information through a chain, <strong>self-attention</strong> lets every token directly compare itself with every other token in the sequence. The result is a richer, context-dependent representation of each token, computed in parallel.</p>
      `,
    },
    {
      id: 'tokens',
      title: 'Tokenisation: From Text to Tokens',
      teach: [
        'Tokenisation splits text into smaller units called tokens. A token may be a word, a word piece, a punctuation mark or a number.',
        'Each token is mapped to an integer ID from a fixed vocabulary.',
        'Modern models use subword tokenisation so they can represent rare and unseen words as combinations of familiar pieces.',
        'The model sees tokens and IDs, not letters or meanings directly.',
      ],
      body: raw`
        <p class="lead">A neural network cannot read a sentence. It needs numbers. The first step is to divide the text into units called <strong>tokens</strong> and assign each token an ID from a fixed <strong>vocabulary</strong>.</p>

        <p>The simplest idea is to make each word a token: “The”, “cat”, “sat”, “on”, “the”, “mat”. But word-level tokenisation has problems. New words, names, spelling variants and different languages would require an enormous vocabulary, and rare words would get little training data.</p>

        <h3>Subword tokenisation</h3>
        <p>Most modern language models use <strong>subword tokenisation</strong>. Common words stay whole, while rarer words are split into smaller pieces. For example, a tokeniser might represent “unhappiness” as “un”, “happi”, “ness”. A rare name might become several familiar fragments. This keeps the vocabulary manageable while allowing the model to represent almost any string of text.</p>

        <p>A simplified example shows the idea. The sentence</p>
        <p><span class="inline-tokens"><span>“The</span> <span>cat</span> <span>sat</span> <span>on</span> <span>the</span> <span>mat</span> <span>.”</span></span></p>
        <p>might become the token sequence ["The", "cat", "sat", "on", "the", "mat", "."], while “tokenisation” might be split as ["token", "isation"]. Different models use different tokenisers, so the same sentence can produce different token sequences in different systems.</p>

        <div class="callout callout--note">
          <div class="callout__label">Why tokenisation matters</div>
          <p>Token counts determine how much text fits in a model’s <strong>context window</strong>, how much an API call costs and how the model handles tasks like counting letters or reversing words. Because tokens are not the same as words or characters, models can find character-level tasks surprisingly difficult. The model does not “see” spelling unless it is encoded in the tokens it receives.</p>
        </div>
      `,
    },
    {
      id: 'embeddings',
      title: 'Embeddings: Meaning as Vectors',
      teach: [
        'Each token ID is mapped to a dense vector called an embedding.',
        'Embeddings are learned from data. Tokens used in similar contexts end up with similar vectors.',
        'A dot product or cosine similarity between two embeddings measures how related they are.',
        'Transformers produce contextual embeddings: the vector for a token is shaped by the other tokens around it.',
      ],
      formula: {
        tex: raw`\mathbf{e}_i \in \mathbb{R}^{d}`,
        caption: 'Each token is represented by a vector of d real numbers. In real models d is often hundreds or thousands.',
      },
      body: raw`
        <p class="lead">Token IDs are just labels: the ID for “cat” is no more meaningful than the ID for “banana”. To do mathematics with meaning, each token is mapped to a vector called an <strong>embedding</strong>.</p>

        <div class="formula-box">
          <div class="formula-box__label">Token embedding</div>
          \[ \mathbf{e}_i \in \mathbb{R}^{d} \]
          <p class="formula-box__caption">Token \(i\) is represented by a vector of \(d\) numbers. Early layers of a Transformer typically use \(d\) from several hundred to several thousand.</p>
        </div>

        <p>An embedding table contains one vector for every token in the vocabulary. Looking up a token’s ID returns its vector. At initialisation these vectors are random; during training they are adjusted so that tokens appearing in similar contexts develop similar vectors.</p>

        <h3>Similarity between vectors</h3>
        <p>If two words are related in meaning or use, their vectors tend to point in similar directions. The dot product \(\mathbf{a}\cdot\mathbf{b}\) is large and positive when two vectors align. In the classic example, the vector for “cat” is closer to “dog” than to “car”. A famous property of some embedding spaces is that vector arithmetic captures analogies: <em>king − man + woman</em> lands near <em>queen</em>. Real embeddings are much messier than this tidy example, but the geometric idea is genuinely used.</p>

        <div class="callout callout--warning">
          <div class="callout__label">A simplified demonstration</div>
          <p>The interactive model later in this lesson uses four hand-designed features (noun-like, action-like, grammar-like and reference-like) instead of learned embeddings of dimension thousands. That lets us calculate every number by hand. A production language model learns its embedding dimensions from data, and no single dimension has a simple human-readable label.</p>
        </div>

        <h3>Contextual embeddings and position</h3>
        <p>The first embedding for “bank” is the same whether the sentence is about a river or money. After self-attention, however, each token’s vector is mixed with information from the other tokens, so the final representation is <strong>contextual</strong>: “bank” in the river sentence ends up different from “bank” in a financial sentence.</p>
        <p>Attention by itself treats a sequence as a bag of tokens; it does not know word order. Transformers therefore add <strong>positional information</strong> — either learned position vectors or mathematical encodings — so that “dog bites man” and “man bites dog” are not identical.</p>
      `,
    },
    {
      id: 'attention-intuition',
      title: 'Attention: Looking at Relationships',
      teach: [
        'Self-attention lets each token gather information from every other token in the sequence.',
        'Each token forms a query (what it is looking for), a key (what it offers for matching) and a value (the information it passes on).',
        'The match between a query and a key produces an attention score. Softmax turns the scores into weights that sum to 1.',
        'A token’s new representation is the weighted sum of the values of all tokens, with larger weights for more relevant tokens.',
      ],
      body: raw`
        <p class="lead">Self-attention is the central mechanism of the Transformer. Rather than reading a sentence in order, it lets every token decide how much attention to pay to every other token.</p>

        <p>It helps to think of a token asking a question of the whole sentence. In <em>“The cat sat on the mat because it was warm”</em>, the token “it” needs to figure out what it refers to. Its <strong>query</strong> represents what it is looking for — roughly, “which earlier thing is this pronoun about?”. Every other token offers a <strong>key</strong> that says what kind of information it carries. Matching the query against each key produces a relevance score.</p>

        <div class="info-grid">
          <div class="info-card">
            <div class="info-card__meta">Query (Q)</div>
            <h4>What am I looking for?</h4>
            <p>A vector computed from the current token. It is compared with every token’s key.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">Key (K)</div>
            <h4>What do I offer for matching?</h4>
            <p>A vector computed from each token. A high query–key dot product means the pair is relevant.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">Value (V)</div>
            <h4>What information do I pass on?</h4>
            <p>A third vector for each token. Once attention weights are computed, values are combined into the output.</p>
          </div>
        </div>

        <div class="callout callout--warning">
          <div class="callout__label">The analogy has limits</div>
          <p>“Query”, “key” and “value” are names for learned linear projections, not a database lookup or human intention. A token does not consciously ask anything. The mechanism is simply a set of matrix multiplications followed by a softmax and a weighted sum.</p>
        </div>

        <h3>Weights that sum to one</h3>
        <p>For a chosen token, the attention scores with all tokens in the sequence are converted into <strong>attention weights</strong> using softmax. Each weight is positive and together they sum to 1, so the output can be read as a weighted average of all value vectors. A token that receives a large weight contributes much of its value; a token with a tiny weight contributes almost nothing.</p>

        <p>In a real Transformer, attention is computed for every token at once as a matrix, and multiple <strong>attention heads</strong> run in parallel. Different heads can learn different patterns — one may focus on nearby words, another on grammatical subjects, another on repeated entities. The original Transformer used 8 heads; large models can use dozens.</p>
      `,
    },
    {
      id: 'scaled-dot-product',
      title: 'Scaled Dot-Product Attention',
      teach: [
        'Attention(Q, K, V) = softmax(QKᵀ / √dₖ) V.',
        'QKᵀ contains every query–key dot product: entry (i, j) is how much token i’s query matches token j’s key.',
        'Dividing by √dₖ keeps scores from growing too large as the key dimension increases, so softmax does not saturate.',
        'Softmax is applied to each row so each token’s attention weights sum to 1; multiplying by V produces the output vectors.',
      ],
      formula: {
        tex: raw`\operatorname{Attention}(Q,K,V) = \operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V`,
        caption: 'Queries Q, keys K and values V are matrices with one row per token.',
      },
      body: raw`
        <p class="lead">Now we can write the complete operation. It is compact, but every symbol carries a precise meaning.</p>

        <div class="formula-box">
          <div class="formula-box__label">Scaled dot-product attention</div>
          \[ \operatorname{Attention}(Q,K,V) = \operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V \]
          <p class="formula-box__caption">Compute query–key scores, scale them, turn each row into weights with softmax, then mix the value vectors.</p>
        </div>

        <div class="table-wrap">
          <table class="symbol-table">
            <thead><tr><th>Symbol</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>\(Q\)</td><td>Query matrix, one row per token. Each row is a query vector.</td></tr>
              <tr><td>\(K\)</td><td>Key matrix, one row per token. Each row is a key vector.</td></tr>
              <tr><td>\(V\)</td><td>Value matrix, one row per token. Each row is a value vector.</td></tr>
              <tr><td>\(K^\top\)</td><td>The transpose of \(K\): rows become columns. It lets us compute all query–key dot products in one matrix multiplication.</td></tr>
              <tr><td>\(QK^\top\)</td><td>An \(n \times n\) score matrix for \(n\) tokens. Entry \((i,j)\) is \(\mathbf{q}_i\cdot\mathbf{k}_j\).</td></tr>
              <tr><td>\(d_k\)</td><td>The dimension of each query and key vector. \(\sqrt{d_k}\) is the scaling factor.</td></tr>
              <tr><td>\(\operatorname{softmax}\)</td><td>Applied to each row separately: turns scores into positive weights summing to 1.</td></tr>
              <tr><td>\(V\)</td><td>Multiplying the weight matrix by \(V\) computes a weighted sum of value vectors for each token.</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Why scale by √dₖ?</h3>
        <p>If each component of a query and key is roughly independent with mean 0 and variance 1, their dot product over \(d_k\) dimensions has variance about \(d_k\). Larger vectors therefore tend to produce larger scores. Softmax is very sensitive to the size of its inputs: large scores push it toward a one-hot vector where one weight is almost 1 and the gradients become tiny. Dividing by \(\sqrt{d_k}\) brings the variance back to roughly 1, keeping the weights in a healthier range during training.</p>

        <h3>Softmax</h3>
        <p>For a row of scores \(z_1, \ldots, z_n\), softmax computes \(w_i = \frac{e^{z_i}}{\sum_j e^{z_j}}\). Because \(e^{z}\) is always positive, every weight is positive, and because we divide by the sum, the weights add to 1. If one score is much larger than the others, its weight approaches 1.</p>

        <div class="worked-example">
          <div class="worked-example__label">Worked example</div>
          <h4>Attention for two tokens</h4>
          <p>Let \(Q=\begin{bmatrix}1&0\\0&1\end{bmatrix}\), \(K=\begin{bmatrix}1.5&0\\0.5&0.5\end{bmatrix}\), \(V=\begin{bmatrix}2&0\\0&1\end{bmatrix}\), and \(d_k=2\), so \(\sqrt{d_k}\approx 1.414\).</p>
          <ol class="steps">
            <li><span>Raw scores \(QK^\top\):</span> row 1 (query \([1,0]\)): \((1)(1.5)+0(0.5)=1.5\) and \((1)(0)+0(0.5)=0.5\). Row 2 (query \([0,1]\)): \(0(1.5)+1(0)=0\) and \(0(0.5)+1(0.5)=0.5\). So \(QK^\top=\begin{bmatrix}1.5&0.5\\0&0.5\end{bmatrix}\).</li>
            <li><span>Scale by \(\sqrt{2}\):</span> \(\begin{bmatrix}1.061&0.354\\0&0.354\end{bmatrix}\).</li>
            <li><span>Softmax row 1:</span> \(e^{1.061}\approx 2.889\), \(e^{0.354}\approx 1.424\). Sum \(=4.313\). Weights: \([0.670,\ 0.330]\).</li>
            <li><span>Softmax row 2:</span> \(e^{0}\approx 1.000\) and \(e^{0.354}\approx 1.424\). Sum \(=2.424\). Weights: \([0.412,\ 0.588]\).</li>
            <li><span>Multiply by \(V\):</span> row 1 output \(=0.670[2,0]+0.330[0,1]=[1.340,\ 0.330]\). Row 2 output \(=0.412[2,0]+0.588[0,1]=[0.824,\ 0.588]\) (rounded).</li>
          </ol>
          <p class="answer"><strong>Result:</strong> the first token attends mostly to token 1 (weight 0.670), while the second attends slightly more to token 2 (weight 0.588). The output matrix is approximately \(\begin{bmatrix}1.340&0.330\\0.824&0.588\end{bmatrix}\).</p>
        </div>

        <div class="callout callout--ai">
          <div class="callout__label">Causal masking</div>
          <p>In a language model that generates text left to right, a token must not look at future tokens. Before softmax, the scores for future positions are set to \(-\infty\), so their weights become 0. This is called a <strong>causal mask</strong>. The original Transformer’s encoder was not masked, but decoder-only models such as the GPT family use masked self-attention.</p>
        </div>
      `,
    },
    {
      id: 'transformer-architecture',
      title: 'Inside the Transformer',
      image: {
        src: 'assets/images/transformer-architecture.png',
        alt: 'Diagram of the Transformer architecture showing stacked encoder and decoder blocks with attention and feed-forward layers.',
        caption: 'The original Transformer architecture, with an encoder stack on the left and a decoder stack on the right.',
        credit: 'dvgodoy · CC BY 4.0',
        creditUrl: 'https://commons.wikimedia.org/wiki/File:Transformer,_full_architecture.png',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      },
      teach: [
        'A Transformer block combines multi-head self-attention, a position-wise feed-forward network, residual connections and layer normalisation.',
        'The original 2017 Transformer had an encoder and a decoder for translation; most modern LLMs use a decoder-only stack.',
        'Attention mixes information between tokens; the feed-forward network processes each token individually.',
        'Blocks are stacked many times, and a final linear layer maps the last hidden vector to scores over the vocabulary.',
      ],
      body: raw`
        <p class="lead">Self-attention is the heart of the Transformer, but a complete model surrounds it with several other components. The original architecture was designed for machine translation and had an encoder and a decoder. Most modern large language models use a <strong>decoder-only</strong> stack of similar blocks.</p>

        <h3>What is inside one Transformer block?</h3>
        <ol class="steps">
          <li><span>Token and position embeddings.</span> Each token ID becomes a vector, and positional information is added so the model can distinguish word order.</li>
          <li><span>Multi-head self-attention.</span> Several attention heads run in parallel. Each head has its own learned query, key and value projections. Their outputs are concatenated and projected.</li>
          <li><span>Residual connection and layer normalisation.</span> The attention output is added back to its input, helping information and gradients flow through deep stacks. Layer normalisation stabilises the scale of activations.</li>
          <li><span>Feed-forward network.</span> A small neural network — usually two linear layers with a non-linear activation — is applied to each token position separately. It expands the representation, applies a non-linearity and projects back.</li>
          <li><span>Another residual connection and normalisation.</span> The result becomes the input to the next block.</li>
          <li><span>Repeat.</span> Real models stack dozens of these blocks. GPT-3, for example, used 96 Transformer layers.</li>
        </ol>

        <p>After the last block, each token has a contextual vector. A final linear layer projects that vector to one score — called a <strong>logit</strong> — for every token in the vocabulary. Softmax over those logits gives the model’s probability distribution for the next token.</p>

        <div class="callout callout--note">
          <div class="callout__label">Attention is not the whole story</div>
          <p>The feed-forward networks inside Transformer blocks hold a large share of the model’s parameters. Attention decides how information is mixed between positions; the feed-forward layers transform each position’s representation. A Transformer is a stack of both, not attention alone.</p>
        </div>
      `,
    },
    {
      id: 'llm-training',
      title: 'How Large Language Models Are Trained',
      teach: [
        'The core pre-training objective is next-token prediction: given previous tokens, predict a probability distribution for the next token.',
        'Training compares that distribution with the actual next token using cross-entropy loss, then backpropagation updates every parameter.',
        'Pre-training is self-supervised: the text itself supplies the labels.',
        'Modern assistants add instruction tuning and human-feedback alignment after pre-training.',
      ],
      formula: {
        tex: raw`\mathcal{L} = -\frac{1}{T}\sum_{k=1}^{T}\log P_\theta(t_k \mid t_1, \ldots, t_{k-1})`,
        caption: 'Average negative log-probability of the correct next token at each position. Lower is better.',
      },
      body: raw`
        <p class="lead">A large language model is, at its core, a very large Transformer trained to do one thing extremely well: predict the next token. Everything else emerges from that objective at scale, plus later fine-tuning.</p>

        <div class="formula-box">
          <div class="formula-box__label">Next-token prediction loss</div>
          \[ \mathcal{L} = -\frac{1}{T}\sum_{k=1}^{T}\log P_\theta(t_k \mid t_1, \ldots, t_{k-1}) \]
          <p class="formula-box__caption">At each position \(k\), the model outputs a probability for every vocabulary token. We take the probability it assigned to the actual next token \(t_k\), take the log and average over the sequence. Minimising this cross-entropy loss is equivalent to making the correct token more likely.</p>
        </div>

        <h3>Why the labels are free</h3>
        <p>To train an image classifier, humans must label thousands or millions of images. To train a language model, no human needs to label each next word: any piece of text supplies its own targets. Given “The cat sat on the”, the target for the next position is simply “mat” (or whatever token follows in the text). This makes it possible to train on enormous collections of text.</p>

        <h3>The three stages of a modern assistant</h3>
        <ul>
          <li><strong>Pre-training.</strong> The model learns statistical patterns of language, facts, styles and some reasoning-like procedures by predicting tokens across a large corpus. This is where most of the computation happens.</li>
          <li><strong>Instruction tuning (supervised fine-tuning).</strong> The pre-trained model is trained on examples of instructions and helpful responses so it learns to follow requests rather than merely continue text.</li>
          <li><strong>Alignment with human feedback.</strong> Techniques such as reinforcement learning from human feedback (RLHF) or direct preference optimisation (DPO) adjust the model to produce responses that human raters prefer, including being more helpful and refusing harmful requests.</li>
        </ul>

        <h3>Generation is sampling</h3>
        <p>Once trained, the model generates text one token at a time: predict a distribution for the next token, choose a token from it, append that token to the context, and repeat. Greedy decoding always picks the most likely token. Sampling methods such as temperature scaling and top-p sampling introduce controlled randomness so that outputs are not always identical. The model has no separate database of verified facts and no built-in plan; it produces text by repeatedly applying the next-token distribution conditioned on everything in its context window.</p>

        <div class="callout callout--warning">
          <div class="callout__label">Fluency is not truth</div>
          <p>The training objective rewards text that is statistically plausible given the context, not text that is true, fair or up to date. This is the root of hallucination and bias, which we examine in Lesson 09.</p>
        </div>
      `,
    },
    {
      id: 'interactive-attention',
      title: 'Interactive: Self-Attention Explorer',
      teach: [
        'Choose a sentence and click any token to see the attention weights it assigns to every token, including itself.',
        'The token chips and the heatmap show the same weights: darker cells and larger percentages mean more attention.',
        'The detail panel shows the query vector, key vectors, scaled scores, softmax weights and weighted output for the top tokens.',
        'This is a simplified one-head model with four hand-designed embedding dimensions and fixed projections. A real LLM learns these matrices and stacks many heads and layers.',
      ],
      body: raw`
        <p class="lead">The explorer below implements scaled dot-product attention exactly, on a deliberately tiny model. Each token is represented by a four-dimensional vector built from simple features: noun-like, action-like, grammar-like and reference-like.</p>

        <p>Because there is only one head and four hand-designed dimensions, the patterns are easy to interpret. But the mathematics is the same as in a production Transformer: project each token into a query, key and value; compute scaled dot products; apply softmax; mix the values.</p>

        <ul>
          <li>In “The cat sat on the mat because it was warm.”, select <strong>it</strong>. Which tokens receive the largest weights? Does that make sense for a pronoun?</li>
          <li>Select a function word such as <strong>the</strong> or <strong>on</strong>. What kind of tokens does it attend to? Try a verb such as <strong>was</strong>.</li>
          <li>In “The bank by the river was steep.”, select <strong>bank</strong> and then <strong>river</strong>. What relationship does the attention reveal?</li>
          <li>Look at the heatmap row for the selected token. Do the weights add up to 100%? What does the “self” weight tell you?</li>
        </ul>
      `,
    },
    {
      id: 'context-limits',
      title: 'What Transformers Still Struggle With',
      teach: [
        'Full self-attention compares every token with every other token, so computation and memory grow roughly with the square of the sequence length.',
        'Models have a finite context window and do not automatically remember earlier conversations.',
        'Next-token training does not guarantee factual accuracy, common-sense reasoning or robust planning.',
        'Techniques such as retrieval, tool use, longer-context architectures and careful evaluation aim to address these limits.',
      ],
      body: raw`
        <p class="lead">Transformers are extraordinarily capable pattern learners, but their design and training objective create real limitations that students should be able to explain.</p>

        <h3>Quadratic cost</h3>
        <p>For a sequence of \(n\) tokens, the score matrix \(QK^\top\) has \(n \times n\) entries. Doubling the sequence length roughly quadruples the work and memory needed for full self-attention. This is why context windows are finite and why long documents are expensive to process. Researchers have developed sparse, sliding-window and linear-attention variants, but the trade-off between context length, cost and quality remains.</p>

        <h3>No memory beyond the context</h3>
        <p>A language model’s parameters are fixed after training. It does not learn from your conversation permanently. Anything it “knows” about the current conversation must be present in the text passed to it — the context window. Once earlier text falls outside that window, it is unavailable to the model unless an external system stores and retrieves it.</p>

        <h3>Statistical plausibility versus truth</h3>
        <p>Next-token prediction is not a truth-checking procedure. Models can produce fluent false statements, cite nonexistent papers and fail at simple counting or spatial reasoning. They may also be sensitive to wording and confidently follow a false premise in a prompt. These are not rare glitches; they follow from what the training objective does and does not guarantee.</p>

        <h3>Promising directions</h3>
        <ul>
          <li><strong>Retrieval-augmented generation:</strong> search external documents and include relevant passages in the context so the model can ground answers in sources.</li>
          <li><strong>Tool use:</strong> let the model call a calculator, code interpreter, database or search engine rather than relying on memorised arithmetic or facts.</li>
          <li><strong>Better evaluation:</strong> test reliability, robustness, calibration and bias rather than only average benchmark scores.</li>
          <li><strong>Efficiency:</strong> smaller models, distillation and quantisation reduce cost and energy use.</li>
        </ul>

        <div class="callout callout--ai">
          <div class="callout__label">Looking ahead</div>
          <p>Understanding the mechanics of attention helps you see why language models are impressive and where they fail. In the next lesson we examine those failure modes — overfitting, bias, hallucination, compute limits and the challenge of explainability — in more detail.</p>
        </div>
      `,
    },
  ],
  demo: {
    section: 'interactive-attention',
    lab: 'attention',
  },
  knowledgeCheck: [
    {
      id: 'k1',
      question: 'Why do modern language models use subword tokenisation instead of one token per word?',
      options: [
        'It makes every word exactly one token.',
        'It keeps the vocabulary manageable while still representing rare, new or misspelled words as combinations of familiar pieces.',
        'It removes the need for embeddings.',
        'It allows the model to read characters directly without training.',
      ],
      answer: 1,
      explanation:
        'A word-level vocabulary would be enormous and still miss new words. Subword tokenisation splits rare words into smaller known pieces, balancing vocabulary size with coverage.',
    },
    {
      id: 'k2',
      question: 'In self-attention, what role does a token’s query vector play?',
      options: [
        'It is the information passed on after the weights are computed.',
        'It is compared with every token’s key to produce relevance scores.',
        'It stores the token’s position in the sentence.',
        'It converts the final output into probabilities.',
      ],
      answer: 1,
      explanation:
        'The query of token i is dotted with the key of each token j to produce the score for how much attention token i should pay to token j. Values carry the information that is mixed.',
    },
    {
      id: 'k3',
      question: 'Why is the dot-product score matrix divided by √dₖ before applying softmax?',
      options: [
        'To make all attention weights equal.',
        'To keep the scores from growing too large as the key dimension increases, which would push softmax into saturation and weaken gradients.',
        'To turn the values into integers.',
        'Because the matrix QKᵀ has the wrong shape otherwise.',
      ],
      answer: 1,
      explanation:
        'Dot products over dₖ dimensions tend to have variance proportional to dₖ. Scaling by √dₖ normalises that variance so softmax produces well-behaved weights and gradients during training.',
    },
    {
      id: 'k4',
      question: 'A row of scaled attention scores is [0, 0] for two tokens. What are the softmax attention weights?',
      options: ['[1, 0]', '[0, 1]', '[0.5, 0.5]', '[0, 0]'],
      answer: 2,
      explanation:
        'e⁰ = 1 for both entries, so the softmax outputs [1/(1+1), 1/(1+1)] = [0.5, 0.5].',
    },
    {
      id: 'k5',
      question: 'What is the core pre-training objective of a decoder-only large language model?',
      options: [
        'To label images with human-written captions',
        'To predict the next token given the preceding tokens, using the text itself as supervision',
        'To search a database of verified facts for every question',
        'To play games against itself using rewards only',
      ],
      answer: 1,
      explanation:
        'Pre-training minimises next-token prediction loss over large text corpora. The text supplies its own targets, so no separate human labels are needed for this stage. Later stages may add instruction tuning and human feedback.',
    },
  ],
  summary: [
    'Tokenisation splits text into tokens; each token is mapped to an ID and then to an embedding vector.',
    'Embeddings place related tokens near one another. Transformers turn them into contextual representations by mixing information across the sequence, with positional information added.',
    'Self-attention uses queries, keys and values. Scores are dot products of queries and keys, scaled by √dₖ and normalised with softmax.',
    'Attention(Q,K,V) = softmax(QKᵀ/√dₖ)V. Each token’s output is a weighted sum of value vectors.',
    'A Transformer stacks attention, feed-forward networks, residual connections and normalisation. Modern LLMs use decoder-only stacks with causal masking.',
    'Large language models are trained mainly by next-token prediction on large text corpora, then fine-tuned and aligned. They remain limited by quadratic attention cost, finite context and the gap between plausibility and truth.',
  ],
  furtherReading: [
    {
      title: 'Attention Is All You Need',
      authors: 'Ashish Vaswani et al.',
      source: 'NeurIPS (2017)',
      url: 'https://arxiv.org/abs/1706.03762',
      note: 'The original Transformer paper. Focus on Section 3 for scaled dot-product attention and multi-head attention.',
    },
    {
      title: 'The Illustrated Transformer',
      authors: 'Jay Alammar',
      source: 'Visual explainer (2018)',
      url: 'https://jalammar.github.io/illustrated-transformer/',
      note: 'A step-by-step visual walkthrough of the architecture, ideal for projecting in class.',
    },
    {
      title: 'Language Models are Few-Shot Learners',
      authors: 'Tom Brown et al. (OpenAI)',
      source: 'NeurIPS (2020)',
      url: 'https://arxiv.org/abs/2005.14165',
      note: 'The GPT-3 paper, especially the introduction and discussion of in-context learning.',
    },
    {
      title: 'Speech and Language Processing (3rd ed. draft)',
      authors: 'Daniel Jurafsky and James H. Martin',
      source: 'Online textbook',
      url: 'https://web.stanford.edu/~jurafsky/slp3/',
      note: 'Chapters on Transformers, attention and large language models provide a thorough textbook treatment.',
    },
    {
      title: 'But What Is a GPT?',
      authors: 'Grant Sanderson (3Blue1Brown)',
      source: 'Video series',
      url: 'https://www.3blue1brown.com/topics/neural-networks',
      note: 'Visual explanations of Transformers, attention and how language models generate text.',
    },
  ],
  worksheet: {
    title: 'Worksheet 08 · Transformers and Large Language Models',
    instructions:
      'For calculation questions, show intermediate matrices and round probabilities to three decimal places. Use √2 ≈ 1.414.',
    tasks: [
      {
        prompt: '<strong>1. Tokens and embeddings.</strong> (a) Explain the difference between a token, a token ID and an embedding. (b) Why do Transformers need positional information?</p>',
        lines: 4,
        answer: '(a) A token is a piece of text; a token ID is an integer index for that token in the vocabulary; an embedding is a dense vector of learned numbers representing the token. (b) Self-attention treats tokens as a set and contains no inherent notion of order, so positional information must be added to distinguish “dog bites man” from “man bites dog”.',
      },
      {
        prompt: '<strong>2. Attention scores.</strong> Let Q = [[1, 0], [0, 1]], K = [[1.5, 0], [0.5, 0.5]], dₖ = 2. Compute QKᵀ and divide by √2 to get the scaled scores.',
        lines: 4,
        answer: 'QKᵀ = [[1.5, 0.5], [0, 0.5]]. Dividing by 1.414 gives scaled scores ≈ [[1.061, 0.354], [0, 0.354]].',
      },
      {
        prompt: '<strong>3. Softmax and values.</strong> Using the scaled scores from Question 2, compute the softmax weights for each row. With V = [[2, 0], [0, 1]], compute the output matrix softmax(QKᵀ/√2)V.',
        lines: 6,
        answer: 'Row 1: exp(1.061)=2.889, exp(0.354)=1.424, sum 4.313 → weights [0.670, 0.330]. Row 2: exp(0)=1.000, exp(0.354)=1.424, sum 2.424 → weights [0.412, 0.588]. Output row 1 = 0.670[2,0]+0.330[0,1] = [1.340, 0.330]. Output row 2 = 0.412[2,0]+0.588[0,1] = [0.824, 0.588]. Output ≈ [[1.340, 0.330], [0.824, 0.588]].',
      },
      {
        prompt: '<strong>4. Interpret.</strong> In the worked example, which token receives more attention from token 1? Explain in one sentence what that means in terms of the value vectors.',
        lines: 3,
        answer: 'Token 1 receives weight 0.670, more than token 2’s 0.330. Token 1’s output is therefore a weighted mixture containing 67% of value vector 1 and 33% of value vector 2, so it is pulled toward the information carried by token 1.',
      },
      {
        prompt: '<strong>5. Training.</strong> Explain why language-model pre-training is called “self-supervised” and what the model is trained to predict. Why does this objective not guarantee factual accuracy?',
        lines: 5,
        answer: 'It is self-supervised because the text itself provides the targets: at each position the target is the actual next token, so no separate human labels are needed. The model learns to produce statistically plausible continuations, not to verify truth, so it can generate fluent false statements.',
      },
      {
        prompt: '<strong>6. Limits.</strong> Explain why doubling the length of a sequence roughly quadruples the cost of full self-attention, and describe one way real systems work around a finite context window.',
        lines: 4,
        answer: 'Full self-attention builds an n × n score matrix; doubling n gives 2n × 2n = 4n² entries, about four times as many scores and softmax operations. Systems can use retrieval-augmented generation to fetch relevant external text and place it in the context, or use external memory to store earlier conversation.',
      },
    ],
  },
};
