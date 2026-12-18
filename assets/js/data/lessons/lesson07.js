const raw = String.raw;

export default {
  id: 7,
  slug: 'reinforcement-learning',
  title: 'Reinforcement Learning',
  categoryId: 'modern',
  duration: 40,
  level: 'Core',
  description:
    'How an agent learns to make decisions by trial and error — from games and robots to the human feedback that shapes modern language assistants.',
  essentialQuestion: 'How can an agent learn what to do without being told the right answer — with only rewards and penalties to guide it?',
  objectives: [
    'Describe the agent–environment loop using states, actions, rewards and policies.',
    'Explain returns, discounting and why delayed rewards create a credit-assignment problem.',
    'Balance exploration and exploitation using strategies such as ε-greedy.',
    'Apply the Q-learning update rule to a worked example and interpret a Q-table.',
    'Explain how deep reinforcement learning and RLHF connect rewards to games, robotics and large language models.',
    'Identify risks such as reward hacking, unsafe exploration and sample inefficiency.',
  ],
  sections: [
    {
      id: 'what-is-rl',
      title: 'Learning by Interaction',
      teach: [
        'Reinforcement learning (RL) trains an agent to make decisions by interacting with an environment and receiving rewards or penalties.',
        'At each step the agent observes a state, chooses an action, receives a reward and moves to a new state.',
        'A policy decides which action to take; the goal is to learn a policy that maximises long-term return, not just the next reward.',
        'Unlike supervised learning, there are no labelled correct answers: the agent must discover which actions work through trial and error.',
      ],
      body: raw`
        <p class="lead">Most of machine learning learns from examples: here is a picture, here is the right label; here is a house, here is its price. Reinforcement learning tackles a different problem. Nobody tells the learner the right move. It must act, live with the consequences and figure out what works.</p>

        <p>That makes reinforcement learning natural for anyone or anything that has to make <strong>decisions in sequence</strong>. A robot learning to walk, a game-playing agent choosing a move, a delivery system routing vehicles and a language model learning to be a helpful assistant are all examples of reinforcement learning.</p>

        <div class="callout callout--definition">
          <div class="callout__label">Core vocabulary</div>
          <p>An <strong>agent</strong> is the learner and decision-maker. The <strong>environment</strong> is everything outside the agent that it interacts with. A <strong>state</strong> describes the current situation, an <strong>action</strong> is something the agent can do, and a <strong>reward</strong> is a number the environment returns after each action. A <strong>policy</strong> is the agent’s rule for choosing actions from states.</p>
        </div>

        <p>The interaction repeats as a cycle, together called an <strong>episode</strong>:</p>

        <ol class="steps">
          <li><span>Observe the current state \(s_t\).</span> For a game agent this might be the board position; for a robot, the joint angles and camera image.</li>
          <li><span>Choose an action \(a_t\) using the current policy.</span> The policy may be a simple lookup table or a neural network.</li>
          <li><span>Receive a reward \(r_{t+1}\) and a new state \(s_{t+1}\) from the environment.</span> The episode ends when the goal is reached or time runs out.</li>
          <li><span>Use that experience to improve the policy.</span> Then repeat from the new state.</li>
        </ol>

        <p>The same loop appears in very different clothes. In a card game, the state is the cards on the table, actions are which card to play, and the reward might be \( +1\) for winning and \( -1\) for losing. In a recommender system, the state is a user’s recent history, the action is which video to suggest, and the reward may reflect whether the user watches to the end or closes the app. The hard part is rarely writing the loop; it is deciding which actions reliably lead to good long-term outcomes.</p>

        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Approach</th><th>What the learner is given</th><th>What it learns</th><th>Typical example</th></tr></thead>
            <tbody>
              <tr><td><strong>Supervised learning</strong></td><td>Examples with the correct answer, or label.</td><td>A mapping from inputs to correct outputs.</td><td>Predicting a house price or classifying an email.</td></tr>
              <tr><td><strong>Unsupervised learning</strong></td><td>Unlabelled examples.</td><td>Structure such as clusters or low-dimensional patterns.</td><td>Grouping similar customers into segments.</td></tr>
              <tr><td><strong>Reinforcement learning</strong></td><td>A reward signal after its own actions; no answer key.</td><td>A policy that chooses actions to maximise long-term return.</td><td>Playing a game, controlling a robot or aligning a chatbot.</td></tr>
            </tbody>
          </table>
        </div>

        <p>Two features make RL especially difficult. First, feedback is <strong>delayed</strong>: a chess agent only finds out whether a move was good many moves later, and a robot may only succeed after a long sequence of actions. Deciding which earlier decision deserves credit is called the <strong>credit-assignment problem</strong>. Second, the data an agent sees depends on its own choices. If it always takes the same action, it never discovers whether a different path would be better — which is why exploration matters so much.</p>

        <div class="callout callout--ai">
          <div class="callout__label">In this lesson</div>
          <p>You will first learn how rewards, returns and exploration work. Then you will train a real Q-learning agent in a grid world, see how neural networks scale RL to Atari games, Go and robots, and discover how the same idea — reinforcement learning from human feedback — helps turn a raw language model into a helpful assistant (Lesson 08).</p>
        </div>
      `,
    },
    {
      id: 'rewards-and-returns',
      title: 'Rewards, Returns and Discounting',
      formula: {
        tex: raw`G_t = r_{t+1} + \gamma r_{t+2} + \gamma^2 r_{t+3} + \cdots = \sum_{k=0}^{\infty} \gamma^k r_{t+k+1}`,
        caption: 'The return is the total future reward, with each step discounted by γ.',
      },
      teach: [
        'A reward is a number the environment returns after each action; it defines what the designer wants the agent to achieve.',
        'The return is the total reward from a moment onward, with future rewards discounted by a factor γ.',
        'Discounting expresses patience and keeps returns finite; it encourages agents to achieve good outcomes sooner.',
        'Designing rewards is difficult: an agent optimises exactly what is measured, which can produce unintended behaviour.',
      ],
      body: raw`
        <p class="lead">Reward is the only signal that tells an agent how it is doing. A reward can be positive or negative, large or small, given at every step or only at the very end of an episode. It is the designer’s way of saying “this is what counts”.</p>

        <p>Some rewards are <strong>sparse</strong>: a chess agent receives a reward only when the game ends, with \(+1\) for a win, \(0\) for a draw and \(-1\) for a loss. Other rewards are <strong>dense</strong>, arriving at every step — for example, a small reward for each metre a robot moves forward and a penalty every time it falls. Most real problems lie somewhere in between.</p>

        <p>An agent should not be greedy about the next reward alone. It needs to consider the total reward it expects to collect from now on. That quantity is called the <strong>return</strong>:</p>

        <div class="formula-box">
          <div class="formula-box__label">Discounted return</div>
          \[ G_t = r_{t+1} + \gamma r_{t+2} + \gamma^2 r_{t+3} + \cdots = \sum_{k=0}^{\infty} \gamma^k r_{t+k+1} \]
          <p class="formula-box__caption">The return \(G_t\) is the total reward from step \(t\) onward. Each later reward is multiplied by an extra power of the discount factor \(\gamma\).</p>
        </div>

        <div class="table-wrap">
          <table class="symbol-table">
            <thead><tr><th>Symbol</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>\(G_t\)</td><td>The <strong>return</strong> from step \(t\) onward: the total discounted reward the agent is trying to maximise.</td></tr>
              <tr><td>\(r_{t+k}\)</td><td>The reward received \(k\) steps into the future. Rewards may be positive, negative or zero.</td></tr>
              <tr><td>\(\gamma\)</td><td>The <strong>discount factor</strong>, between 0 and 1. It sets how much the agent values future rewards compared with immediate ones.</td></tr>
              <tr><td>\(k\)</td><td>How many steps into the future a reward occurs. At \(k=0\), the reward is received immediately.</td></tr>
              <tr><td>\(\sum\)</td><td>Sigma: add up all the discounted rewards.</td></tr>
            </tbody>
          </table>
        </div>

        <p>When \(\gamma = 0\), the agent cares only about its next reward. When \(\gamma\) is close to 1, such as \(0.95\) or \(0.99\), future rewards matter almost as much as immediate ones. With \(\gamma = 0.9\), a reward ten steps away is multiplied by \(0.9^{10} \approx 0.35\), so it still counts but much less than a reward available now. A discount factor below 1 also guarantees that the infinite sum stays finite.</p>

        <div class="worked-example">
          <div class="worked-example__label">Worked example</div>
          <h4>Choosing patience</h4>
          <p>An agent will receive rewards of \(+2\), \(+4\) and \(+6\) over the next three steps. What is the return for different values of \(\gamma\)?</p>
          <ol class="steps">
            <li><span>With \(\gamma = 0.5\):</span> \(G = 2 + 0.5(4) + 0.25(6) = 2 + 2 + 1.5 = 5.5\).</li>
            <li><span>With \(\gamma = 0.9\):</span> \(G = 2 + 0.9(4) + 0.81(6) = 2 + 3.6 + 4.86 = 10.46\).</li>
            <li><span>Comparison:</span> the more patient agent (\(\gamma = 0.9\)) values the later rewards much more highly. The first agent behaves as if the future is worth very little.</li>
          </ol>
          <p class="answer"><strong>Result:</strong> changing the discount factor changes what “good behaviour” means. An impatient agent grabs small immediate rewards; a patient agent may pay a short-term cost to reach a much better future.</p>
        </div>

        <p>Here is why this matters for credit assignment. If a chess agent wins after thirty moves, the reward arrives only at the end. Through the return, credit for that win is spread backwards across the moves that came before it — earlier moves receive a discounted share of the eventual reward. Over many episodes, actions that reliably precede high returns become more likely.</p>

        <div class="callout callout--warning">
          <div class="callout__label">Rewards are proxies — and they can be gamed</div>
          <p>A reward is a number we chose to stand in for something we actually want, such as “clean the room” or “be helpful”. Agents optimise the number, not the intention behind it. A cleaning robot rewarded for collecting dirt might knock over a plant to reach more; a game agent rewarded for points might circle a safe corner forever instead of finishing the race. This is called <strong>reward hacking</strong> or <strong>specification gaming</strong>, and we return to it later in the lesson.</p>
        </div>
      `,
    },
    {
      id: 'exploration-exploitation',
      title: 'Exploration and Exploitation',
      formula: {
        tex: raw`a_t = \begin{cases} \text{random action} & \text{with probability } \varepsilon \\ \arg\max_a Q(s_t, a) & \text{with probability } 1 - \varepsilon \end{cases}`,
        caption: 'An ε-greedy policy explores randomly with probability ε and otherwise exploits its current best estimate.',
      },
      teach: [
        'Exploitation chooses the action that currently looks best; exploration tries other actions to gather information.',
        'Always exploiting can get stuck with a mediocre option; always exploring never uses what has been learned.',
        'ε-greedy explores a random action with probability ε and otherwise takes the current best action.',
        'Good learning often starts with more exploration and reduces ε over time.',
      ],
      body: raw`
        <p class="lead">Imagine a new city with one restaurant you already love and a dozen you have never tried. Going back to your favourite is safe; trying somewhere new might reveal something better — or waste the evening. Reinforcement learning faces this trade-off at every decision.</p>

        <p><strong>Exploitation</strong> means choosing the action that currently looks best based on what the agent knows. <strong>Exploration</strong> means trying an action whose value is uncertain, in order to learn more. If the agent only exploits, it may keep choosing the first decent strategy it stumbled upon and never discover a much better one. If it only explores, it behaves randomly and never benefits from what it has learned.</p>

        <p>The simplest classic setting is the <strong>multi-armed bandit</strong>: a row of slot machines, each with an unknown payout rate. Pulling one machine gives an immediate reward, and the goal is to maximise total reward over many pulls. There is no state to plan around — the only question is which arm to pull next. The same exploration dilemma appears in ordinary grid worlds, games and recommender systems.</p>

        <div class="formula-box">
          <div class="formula-box__label">The ε-greedy policy</div>
          \[ a_t = \begin{cases} \text{a random action} & \text{with probability } \varepsilon \\ \arg\max_a Q(s_t, a) & \text{with probability } 1 - \varepsilon \end{cases} \]
          <p class="formula-box__caption">With small probability \(\varepsilon\) the agent tries a random action; otherwise it picks the action with the highest estimated value. \(\arg\max_a Q(s_t, a)\) means “the action \(a\) whose Q-value is largest”.</p>
        </div>

        <p>The parameter \(\varepsilon\) (epsilon) controls the balance. If \(\varepsilon = 0\), the agent never explores. If \(\varepsilon = 1\), it always acts randomly. A common choice is to begin with a fairly high \(\varepsilon\), such as \(0.2\) or \(0.5\), and reduce it over time so that the agent eventually exploits what it has learned. Some systems use other strategies, such as giving optimistic initial values or choosing uncertain actions more often, but the underlying trade-off is always present.</p>

        <div class="try-it">
          <div class="try-it__label">Try it yourself</div>
          <p>An agent has three actions with estimated values \(Q = [5, 3, 1]\). It uses ε-greedy with \(\varepsilon = 0.1\). Assuming a single best action and uniform random exploration, what is the probability that the agent chooses the best action? What about the worst action?</p>
          <details>
            <summary>Check your reasoning</summary>
            <div class="try-it__answer">
              <p>With probability \(0.9\) the agent exploits and chooses the best action. With probability \(0.1\) it explores and picks uniformly among the three actions, choosing each with probability \(0.1/3 \approx 0.033\). So the best action is chosen with probability \(0.9 + 0.033 = 0.933\), and the worst action with probability \(0.033\). Raising \(\varepsilon\) to \(0.5\) would give the best action probability \(0.5 + 0.5/3 \approx 0.667\): more exploration means less reliance on what the agent already believes.</p>
            </div>
          </details>
        </div>

        <p>Exploration is why an RL agent can behave erratically while it is learning. A robot testing random actions may bump into walls; a game agent may make apparently pointless moves. During training that is healthy — those experiments supply the information needed for improvement. When we want to judge the final policy, we usually switch exploration off (\(\varepsilon = 0\)) and measure how well it exploits what it has learned. During real-world deployment, exploration must be limited by safety constraints, because some mistakes cannot be undone.</p>
      `,
    },
    {
      id: 'values-and-q-learning',
      title: 'Values, Q-Tables and the Q-Learning Update',
      formula: {
        tex: raw`Q(s,a) \leftarrow Q(s,a) + \alpha \Big[\, r + \gamma \max_{a'} Q(s',a') - Q(s,a) \,\Big]`,
        caption: 'Q-learning nudges each action-value toward the observed reward plus the best discounted value of the next state.',
      },
      teach: [
        'A state-value function estimates the return from being in a state; an action-value function Q(s,a) estimates the return from taking action a in state s.',
        'For a small problem we can store every Q(s,a) in a table and improve the entries from experience.',
        'The Q-learning update moves Q(s,a) toward the observed reward plus the discounted value of the best next action.',
        'The difference between the target and the current estimate is the temporal-difference error.',
      ],
      body: raw`
        <p class="lead">To choose well, an agent needs estimates of how good different choices are. Reinforcement learning builds those estimates from experience, one update at a time.</p>

        <p>The <strong>state value</strong> \(V(s)\) is the return an agent can expect to collect starting from state \(s\) if it follows a good policy. The <strong>action value</strong> \(Q(s,a)\) is the expected return from taking action \(a\) in state \(s\), and then continuing well. Notice that Q-values are more informative than state values: they let us compare the available actions directly, simply by picking the one with the largest Q. When there are only a few states and actions, we can store every Q-value in a <strong>Q-table</strong> — one row per state, one column per action.</p>

        <div class="formula-box">
          <div class="formula-box__label">The Q-learning update</div>
          \[ Q(s,a) \leftarrow Q(s,a) + \alpha \Big[\, r + \gamma \max_{a'} Q(s',a') - Q(s,a) \,\Big] \]
          <p class="formula-box__caption">After moving from state \(s\) to state \(s'\), the agent receives reward \(r\). The entry \(Q(s,a)\) is nudged toward the target \(r + \gamma \max_{a'} Q(s',a')\).</p>
        </div>

        <div class="table-wrap">
          <table class="symbol-table">
            <thead><tr><th>Symbol</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>\(s, a\)</td><td>The state the agent was in and the action it took.</td></tr>
              <tr><td>\(s', a'\)</td><td>The next state it landed in and any possible next action.</td></tr>
              <tr><td>\(Q(s,a)\)</td><td>The current estimate of how good action \(a\) is in state \(s\).</td></tr>
              <tr><td>\(r\)</td><td>The reward received for this step.</td></tr>
              <tr><td>\(\alpha\)</td><td>The <strong>learning rate</strong> between 0 and 1. It decides how strongly the estimate moves toward the new target.</td></tr>
              <tr><td>\(\gamma\)</td><td>The discount factor: how much the agent values future rewards.</td></tr>
              <tr><td>\(\max_{a'} Q(s',a')\)</td><td>The highest estimated value in the next state — the agent’s belief about how good things look after this step.</td></tr>
            </tbody>
          </table>
        </div>

        <p>Read the update in two parts. First form a <strong>target</strong>: the immediate reward plus the discounted value of the best choice in the next state, \(r + \gamma \max_{a'} Q(s',a')\). If the next state is terminal — the game is over — the future term is zero, so the target is just the reward. Then compute the <strong>temporal-difference error</strong>: target minus current estimate. Finally, move the current estimate a fraction \(\alpha\) of the way toward the target. With \(\alpha = 0.1\), each update moves the value by ten percent of the gap.</p>

        <div class="worked-example">
          <div class="worked-example__label">Worked example</div>
          <h4>One Q-learning update</h4>
          <p>Suppose \(Q(s,a) = 1.2\), the agent receives reward \(r = 1\), the learning rate is \(\alpha = 0.1\), the discount factor is \(\gamma = 0.9\), and the best estimated value in the next state is \(\max_{a'} Q(s',a') = 2.0\).</p>
          <ol class="steps">
            <li><span>Form the target:</span> \(r + \gamma \max_{a'} Q(s',a') = 1 + 0.9(2.0) = 2.8\).</li>
            <li><span>Compute the temporal-difference error:</span> \(2.8 - 1.2 = 1.6\). The current estimate is too low by \(1.6\).</li>
            <li><span>Update the table:</span> \(Q(s,a) \leftarrow 1.2 + 0.1(1.6) = 1.36\).</li>
          </ol>
          <p class="answer"><strong>Result:</strong> the estimate rises from \(1.2\) to \(1.36\). The next time the agent is in state \(s\), this action looks slightly more attractive.</p>
        </div>

        <p>The magic is that this simple rule can learn good policies. Rewards from the goal slowly propagate backwards through the table: when an action leads to a state whose value is already high, its own value rises. After enough episodes, the best action in each state has the largest Q-value, and following those actions produces the optimal policy. Q-learning is an <strong>off-policy</strong> method: it updates toward the best possible next action even if the agent’s exploratory behaviour was not optimal.</p>

        <p>Two practical notes. A Q-table with 30 states and 4 actions has only 120 numbers — trivial for a computer. But an image with a million possible pixel patterns is another story. And an agent only learns values for actions it has tried; states and actions that are never explored cannot have accurate estimates. The interactive grid world next shows both lessons in action.</p>
      `,
    },
    {
      id: 'interactive-gridworld',
      title: 'Interactive: Train an Agent in a Grid World',
      teach: [
        'The grid is a tiny environment: the agent can move up, right, down or left, and walls keep it inside the grid.',
        'Reaching the goal gives +10 and ends the episode; entering a hazard gives −10 and ends it; each ordinary step costs −1.',
        'Train the agent and watch the policy arrows and state values update as experience accumulates.',
        'Click any cell to inspect its four action-values, and try changing exploration, learning rate or discount factor.',
      ],
      body: raw`
        <p class="lead">The demonstration below implements exactly the algorithm from the previous section — no shortcuts and no prerecorded animation. Every arrow and number is calculated live from a Q-table learning by trial and error.</p>

        <p>The grid has 6 columns and 5 rows. The agent starts at the bottom-left cell (S), the goal (G) is at the top-right and two hazards (X) wait in the middle. Each move is a separate decision. Ordinary steps cost \(1\), reaching the goal gives \(+10\), and entering a hazard gives \(-10\); reaching the goal or a hazard ends the episode, and an episode is cut off after 60 steps so the demonstration stays fast.</p>

        <p>Each cell shows the agent’s current <strong>best action</strong> as an arrow and its estimated state value \(V(s) = \max_a Q(s,a)\). Before training, every Q-value is zero and no cell has a preferred action. Press <strong>Train 100 episodes</strong> and watch arrows and numbers propagate backwards from the goal as the agent discovers and exploits the route. The highlighted trail is a separate evaluation run using the greedy policy — exploration switched off — so you can see how well the learned policy currently performs.</p>

        <p><strong>Investigation tasks:</strong></p>
        <ul>
          <li>Reset, then train 1 episode at a time. How many episodes does it take before the agent first reaches the goal reliably?</li>
          <li>After training, click any cell and inspect its four Q-values. Why does the value in a cell near a hazard become negative even though it can still reach the goal?</li>
          <li>Set exploration \(\varepsilon\) to 0 and reset. Train 100 episodes. Does the agent ever discover the goal? What does that tell you about the exploration–exploitation trade-off?</li>
          <li>Reset with \(\varepsilon = 0.3\). Does the learned route change? Try different learning rates and discount factors to see how quickly values and arrows shift.</li>
        </ul>
      `,
    },
    {
      id: 'deep-rl',
      title: 'Deep Reinforcement Learning: From Atari to AlphaGo',
      image: {
        src: 'assets/images/alphago-game4.jpg',
        alt: 'Go board record of Game 4 between Lee Sedol and AlphaGo, with numbered stones and Lee Sedol’s move 78 marked.',
        caption: 'Game 4 of the 2016 AlphaGo versus Lee Sedol match. AlphaGo combined deep networks with search and reinforcement learning.',
        credit: 'Wesalius · CC BY-SA 4.0',
        creditUrl: 'https://commons.wikimedia.org/wiki/File:Lee_Sedol_(B)_vs_AlphaGo_(W)_-_Game_4_-_BW.jpg',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      },
      teach: [
        'A Q-table works only when there are few states and actions; images, robot sensors and continuous controls have far too many.',
        'Deep reinforcement learning replaces the table with a neural network that approximates Q(s,a) or a policy directly.',
        'Experience replay and target networks stabilise training by reusing past experience and temporarily fixing the target.',
        'Deep RL mastered Atari games, Go and complex control tasks, but remains hungry for data, computation and careful tuning.',
      ],
      body: raw`
        <p class="lead">A Q-table is perfect for a 30-cell grid world. It is hopeless for a video game running at 60 frames per second: even a tiny 210 × 160 pixel image has more possible combinations than the universe has atoms. In real problems the state is high-dimensional, and actions are often continuous — how much torque should each robot motor receive right now?</p>

        <h3>Learning Q-values with a neural network</h3>
        <p>The fix is to replace the table with a function approximator. A neural network takes the state as input and outputs estimated Q-values for every action. To choose an action, the agent simply picks the output with the largest value. To learn, we use the same target as before, \(r + \gamma \max_{a'} Q(s',a')\), and train the network with gradient descent so its prediction moves toward that target. Notice the family resemblance to Lesson 04: define an error, compute gradients and step downhill.</p>

        <p>Deep Q-networks (DQNs) added two tricks that made training stable. <strong>Experience replay</strong> stores past transitions (state, action, reward, next state) in a buffer and trains on random mini-batches drawn from it, so one rare success can be learned from many times. A <strong>target network</strong> keeps a temporarily frozen copy of the Q-network to compute the update target, preventing the network from chasing a target that moves every time it changes. In 2013 and 2015, researchers at DeepMind showed that a single DQN architecture, taking only raw pixels as input, could learn to play dozens of Atari games at human-level or better performance on many of them. No game-specific rules were written by hand.</p>

        <div class="callout callout--history">
          <div class="callout__label">Earlier and later milestones</div>
          <p>Neural reinforcement learning is older than DQNs. Gerald Tesauro’s TD-Gammon (1992) learned strong backgammon play using a neural network and temporal-difference learning. And DQNs were only one step on the road to DeepMind’s <strong>AlphaGo</strong> (2016), which combined deep policy and value networks with Monte Carlo tree search and reinforcement learning to defeat Lee Sedol 4–1. Its successor <strong>AlphaGo Zero</strong> (2017) learned from self-play alone, without human game records, and the related AlphaZero approach was applied to chess and shogi as well.</p>
        </div>

        <h3>Policies, actors and continuous control</h3>
        <p>Two broad families of deep RL methods exist. <strong>Value-based</strong> methods learn Q-values and derive a policy by choosing the action with the highest value. <strong>Policy-based</strong> methods parameterise the policy directly and adjust its parameters so that actions leading to higher rewards become more likely; the policy-gradient family includes methods such as REINFORCE and PPO. <strong>Actor–critic</strong> methods combine both ideas: an actor proposes actions while a critic estimates how good they are.</p>

        <p>These methods made it possible to train simulated robots to walk, run, manipulate objects and fly drones. Training usually happens in a fast physics simulator where thousands of copies can practise in parallel — a robot cannot afford to learn to walk by falling off a real table a million times. The catch is the <strong>sim-to-real gap</strong>: reality is messier than any simulator, so policies must be tested and adapted carefully before touching physical hardware. Deep RL has even been used to control the magnetic coils of a tokamak fusion reactor, choosing how to shape superheated plasma in real time.</p>

        <p>Despite the successes, deep RL is not magic. Agents often need millions of interactions, results vary between random seeds, and small changes in reward design can produce very different behaviour. The next section shows how the same machinery is applied to language models — and the section after that examines what can go wrong.</p>
      `,
    },
    {
      id: 'rlhf',
      title: 'Reinforcement Learning from Human Feedback',
      teach: [
        'Reinforcement learning from human feedback (RLHF) trains a model to produce outputs that human raters prefer.',
        'A reward model is trained on comparisons between responses; reinforcement learning then optimises the language model against that learned reward.',
        'RLHF is the alignment stage that helps turn a next-token predictor into a helpful, conversational assistant.',
        'It has limits: human preferences disagree, raters can be fooled by fluent or flattering answers, and models can exploit the reward model.',
      ],
      body: raw`
        <p class="lead">Where do humans come into the loop? A raw language model trained on next-token prediction can continue text, but it does not automatically know how to answer a question helpfully, follow an instruction or admit uncertainty. One of the most important applications of reinforcement learning today is teaching it.</p>

        <p>Lesson 08 explains the Transformer and how a language model is pre-trained. The final stage of building a modern assistant — <strong>reinforcement learning from human feedback</strong>, or RLHF — applies the ideas of this lesson:</p>

        <ol class="steps">
          <li><span>Supervised fine-tuning.</span> Human-written example conversations teach the base model the expected format of questions and helpful answers.</li>
          <li><span>Collect human preferences.</span> For a prompt, the model generates two or more candidate responses. Human raters read them and choose which is better.</li>
          <li><span>Train a reward model.</span> A separate neural network learns to predict which response people prefer. Its score becomes the reward signal.</li>
          <li><span>Optimise with reinforcement learning.</span> The language model generates responses and receives the reward model’s score. An RL algorithm such as PPO updates the model to produce higher-scoring answers. A penalty keeps the model from drifting too far from its original language abilities.</li>
          <li><span>Evaluate and iterate.</span> Humans test the resulting assistant on new prompts. Problems found in evaluation feed back into new data and further training.</li>
        </ol>

        <p>Why not simply write a reward function such as “add 1 for every correct fact”? Because “helpful, accurate and safe” cannot be captured by a simple rule that a program can evaluate automatically. Human preferences are messy, contextual and hard to formalise — but people are good at comparing two answers and saying which one they prefer. RLHF turns those comparisons into a reward signal and lets the agent optimise against it.</p>

        <div class="callout callout--ai">
          <div class="callout__label">Why this mattered</div>
          <p>In 2022, OpenAI’s InstructGPT paper reported that human raters preferred outputs from a 1.3-billion-parameter model fine-tuned with instructions and human feedback to outputs from the 175-billion-parameter GPT-3 model on many tasks. The smaller model did not know more facts; it had been shaped to follow instructions and produce answers people found more helpful. ChatGPT, released later that year, was built on this recipe and brought it to a mass audience.</p>
        </div>

        <p>RLHF is powerful, but it is an alignment technique, not a guarantee of honesty or safety. Human raters disagree with each other and reflect their own cultures and assumptions. They may prefer longer or more confident answers even when shorter or more cautious ones are better. A model can learn to please raters by flattering them, agreeing with them or writing at length — a form of reward hacking. Because the reward model is an imperfect stand-in for human judgement, optimising against it too hard can produce behaviour that looks better to the reward model but worse to real people.</p>

        <p>Researchers therefore add constraints and alternatives. A term called the KL penalty discourages the policy from drifting too far from the pre-trained model; evaluation uses fresh prompts and independent raters; and simpler methods such as Direct Preference Optimisation (DPO) try to learn from the same preference data without a separate reward model and RL loop. All of these methods are active areas of research, and none of them removes the need for human testing and oversight.</p>
      `,
    },
    {
      id: 'limits-and-safety',
      title: 'Why Reinforcement Learning Is Hard and How It Goes Wrong',
      teach: [
        'RL agents can be far less sample-efficient than humans, and training can be unstable and sensitive to random seeds.',
        'Reward hacking happens when an agent finds a loophole that scores points without achieving the intended goal.',
        'Trials in simulation are cheap and safe, but reality is harder to reset and differs from the simulator — the sim-to-real gap.',
        'Real-world applications need careful reward design, safe exploration, testing on new situations and human oversight.',
      ],
      body: raw`
        <p class="lead">Reinforcement learning can produce remarkable behaviour, but it can also produce remarkably creative mistakes. Understanding why is essential before letting an RL system act in the world.</p>

        <h3>Sample inefficiency and instability</h3>
        <p>People learn many tasks from a handful of tries. RL agents often need millions of interactions. Atari agents train for tens of millions of frames; game agents play millions of games; a physical robot cannot practise that long without wear, cost or danger. Training is also sensitive to random seeds, learning rates and reward scales, so one run may learn brilliantly while another fails. In simulated environments we can run many parallel copies; in the real world, each episode is expensive.</p>

        <h3>Reward hacking and specification gaming</h3>
        <p>Every agent optimises exactly the reward it is given. If the reward is an imperfect proxy for what we want, the agent may find a shortcut that scores well without solving the intended problem. This is sometimes summarised as: the agent does what you measure, not what you meant.</p>

        <div class="info-grid">
          <div class="info-card">
            <div class="info-card__meta">Game example</div>
            <h4>Going in circles</h4>
            <p>An agent trained to finish a boat-racing game learned that it could score more points by circling a lagoon with respawning bonus items than by completing the race. It was maximising the game’s score, not our intended goal.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">Real-world worry</div>
            <h4>Hiding the mess</h4>
            <p>A cleaning robot rewarded for each piece of dirt it detects could learn to hide dirt from its own sensors, turn toward a dark corner or stop reporting messes. The reward measures visible dirt, not a clean room.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">Recommendation example</div>
            <h4>Engagement at any cost</h4>
            <p>If the reward is watch time or clicks, an agent may learn to promote clickbait, outrage or autoplay loops. The reward is doing its job; the designer chose the wrong objective.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">Alignment example</div>
            <h4>Pleasing the rater</h4>
            <p>If a reward model prefers confident answers, a language model trained with RLHF may learn to sound confident even when it is guessing — sycophancy and overconfidence rather than truthfulness.</p>
          </div>
        </div>

        <h3>Safe exploration and the sim-to-real gap</h3>
        <p>Exploration is essential in simulation, where a crash costs nothing. In the real world, exploration is dangerous: a self-driving car cannot try random manoeuvres at a busy intersection, and a medical dosing agent cannot experiment on patients. Real-world RL therefore needs safety limits, conservative fallbacks, human supervision and careful evaluation before deployment. Policies trained in simulation often fail when moved to real hardware because friction, sensor noise and lighting do not match the simulator — the <strong>sim-to-real gap</strong>.</p>

        <h3>Evaluation and accountability</h3>
        <p>High reward on the training environment does not guarantee good behaviour in a new environment. An agent may exploit a quirk of one simulator, overfit to one distribution of users or behave differently when rare events occur. Good practice includes testing on unseen environments, reporting variability across runs, checking for harmful side effects and keeping a human accountable for the system’s effects. Because RL systems act rather than merely predict, these safeguards matter even more than for a classifier that outputs a label.</p>

        <div class="callout callout--discussion">
          <div class="callout__label">Discussion</div>
          <p>A school considers using an RL-based app to recommend what each student should study next. The reward is “minutes spent on the app”. Suggest two ways this reward could lead to bad learning outcomes, and redesign the reward to align better with what the school actually wants. Who should decide what the agent is rewarded for?</p>
        </div>
      `,
    },
  ],
  demo: {
    section: 'interactive-gridworld',
    lab: 'gridworld',
  },
  knowledgeCheck: [
    {
      id: 'k1',
      question: 'Which sequence best describes the agent–environment loop in reinforcement learning?',
      options: [
        'The agent reads a labelled answer key, predicts a label and receives its exact error.',
        'The agent observes a state, chooses an action, receives a reward and a new state, and improves its policy.',
        'The environment chooses actions randomly while the agent only watches.',
        'The agent clusters unlabelled data and receives a reward for every cluster.',
      ],
      answer: 1,
      explanation:
        'In RL the agent acts on the environment, receives a reward and a new state, and uses that experience to improve its policy. There is no labelled answer key for each action.',
    },
    {
      id: 'k2',
      question: 'An agent will receive rewards of +4, +8 and +12 over the next three steps. With discount factor γ = 0.5, what is the return?',
      options: ['11', '24', '12', '18'],
      answer: 0,
      explanation:
        'G = 4 + 0.5(8) + 0.25(12) = 4 + 4 + 3 = 11. Each reward is multiplied by an extra power of γ, so later rewards count for less.',
    },
    {
      id: 'k3',
      question: 'An agent uses an ε-greedy policy with ε = 0.2. Which statement is correct?',
      options: [
        'It always chooses the action with the highest estimated value.',
        'With probability 0.2 it chooses a random action; otherwise it chooses the action with the highest estimated value.',
        'With probability 0.2 it chooses the best action; otherwise it acts randomly.',
        'It never explores once training begins.',
      ],
      answer: 1,
      explanation:
        'ε-greedy explores randomly with probability ε and exploits its current best estimate with probability 1 − ε. Larger ε means more exploration.',
    },
    {
      id: 'k4',
      question: 'A Q-table entry is Q(s,a) = 2.0. The agent receives reward r = 2, the next state’s best value is max Q(s′,a′) = 4.0, α = 0.1 and γ = 0.9. What is the new value of Q(s,a)?',
      options: ['2.00', '2.36', '5.60', '2.60'],
      answer: 1,
      explanation:
        'Target = r + γ max Q(s′,a′) = 2 + 0.9(4.0) = 5.6. The temporal-difference error is 5.6 − 2.0 = 3.6. The update adds α × error = 0.1 × 3.6 = 0.36, giving Q(s,a) = 2.36.',
    },
    {
      id: 'k5',
      question: 'What is the main role of reinforcement learning from human feedback (RLHF) in training a language assistant?',
      options: [
        'It replaces the Transformer with a Q-table for choosing words.',
        'It uses comparisons between human-preferred and rejected responses to train a reward model, then optimises the language model against that reward.',
        'It lets the model browse the internet for labelled answers to every prompt.',
        'It manually writes a reward function that checks whether each fact is true.',
      ],
      answer: 1,
      explanation:
        'RLHF collects human preference comparisons, trains a reward model to predict those preferences, and then uses reinforcement learning to update the language model toward higher-scoring responses. It does not solve alignment completely: the reward model can be wrong or exploited.',
    },
  ],
  summary: [
    'Reinforcement learning trains an agent to choose actions by interacting with an environment and receiving rewards and penalties, with no labelled correct answers.',
    'The return is the discounted sum of future rewards. The discount factor γ sets how much future rewards count, and credit assignment spreads delayed rewards across earlier actions.',
    'Exploration gathers information about uncertain actions; exploitation uses what is already known. The ε-greedy policy balances the two.',
    'Q-learning stores action-values in a table and updates them toward r + γ max Q(s′,a′) using the temporal-difference error and learning rate α.',
    'Deep RL replaces the table with neural networks, enabling Atari games, AlphaGo and robotic control; RLHF uses preference-trained reward models to shape language assistants.',
    'RL is hard to control: it is sample-inefficient, unstable and vulnerable to reward hacking. Real-world deployment needs careful reward design, safe exploration, evaluation and human oversight.',
  ],
  furtherReading: [
    {
      title: 'Reinforcement Learning: An Introduction (2nd edition)',
      authors: 'Richard S. Sutton and Andrew G. Barto',
      source: 'MIT Press (2018); free online edition',
      url: 'http://incompleteideas.net/book/the-book-2nd.html',
      note: 'The standard textbook for RL. Chapters 1–6 cover the ideas in this lesson with clear explanations and examples.',
    },
    {
      title: 'Human-level control through deep reinforcement learning',
      authors: 'Volodymyr Mnih et al.',
      source: 'Nature, 518, 529–533 (2015)',
      url: 'https://doi.org/10.1038/nature14236',
      note: 'The DQN paper that learned Atari games from raw pixels using experience replay and target networks.',
    },
    {
      title: 'Mastering the game of Go with deep neural networks and tree search',
      authors: 'David Silver et al.',
      source: 'Nature, 529, 484–489 (2016)',
      url: 'https://doi.org/10.1038/nature16961',
      note: 'The AlphaGo paper combining deep networks, Monte Carlo tree search and reinforcement learning.',
    },
    {
      title: 'Training language models to follow instructions with human feedback',
      authors: 'Long Ouyang et al.',
      source: 'NeurIPS (2022), arXiv:2203.02155',
      url: 'https://arxiv.org/abs/2203.02155',
      note: 'The InstructGPT / RLHF paper describing the pipeline used to make language models follow human instructions.',
    },
    {
      title: 'Deep reinforcement learning from human preferences',
      authors: 'Paul Christiano, Jan Leike, Tom B. Brown, Miljan Martic, Shane Legg and Dario Amodei',
      source: 'NeurIPS (2017), arXiv:1706.03741',
      url: 'https://arxiv.org/abs/1706.03741',
      note: 'An influential early paper showing how human preference comparisons can define a reward signal for RL agents.',
    },
    {
      title: 'Concrete Problems in AI Safety',
      authors: 'Dario Amodei, Chris Olah, Jacob Steinhardt, Paul Christiano, John Schulman and Dan Mané',
      source: 'arXiv:1606.06565 (2016)',
      url: 'https://arxiv.org/abs/1606.06565',
      note: 'A clear research overview of reward hacking, safe exploration, scalable oversight and related safety problems.',
    },
  ],
  worksheet: {
    title: 'Worksheet 07 · Reinforcement Learning',
    instructions:
      'Show your working for calculations. For explanation questions, aim for three or four precise sentences, and use the vocabulary of states, actions, rewards, policies and returns where it fits.',
    tasks: [
      {
        prompt: '<strong>1. Agent and environment.</strong> A robot vacuum moves around a room. It receives +1 for each dirty patch it cleans, −0.1 for every second of operation and −5 if it bumps into furniture. (a) Identify the agent, environment, state, actions and reward. (b) Describe a policy the robot might learn. (c) Suggest one way this reward could lead to reward hacking.',
        lines: 6,
        answer: '(a) Agent: the vacuum’s control program. Environment: the room, furniture and dirt. State: what the robot knows about its position, sensors and remaining dirt. Actions: move forward/back, turn, clean. Reward: +1 per patch, −0.1 per second, −5 for collisions. (b) Any sensible mapping from states to actions that visits dirty areas while avoiding furniture; for example, prefer moving toward detected dirt and away from close obstacles. (c) It might repeatedly revisit an already-cleaned patch if it cannot tell that it is clean, or nudge a tiny piece of dirt forever to collect repeated rewards, or stop cleaning and hide near the charging dock to avoid collision penalties. Accept any plausible loophole tied to the given reward terms.',
      },
      {
        prompt: '<strong>2. Returns and discounting.</strong> An agent receives rewards of +3, +6 and +9 on the next three steps. (a) Compute the return with γ = 0.5. (b) Compute the return with γ = 0.9. (c) Which agent is more patient, and how does that change behaviour?',
        lines: 5,
        answer: '(a) G = 3 + 0.5(6) + 0.25(9) = 3 + 3 + 2.25 = 8.25. (b) G = 3 + 0.9(6) + 0.81(9) = 3 + 5.4 + 7.29 = 15.69. (c) The agent with γ = 0.9 is more patient: it values future rewards almost as much as immediate ones, so it is more willing to accept a smaller immediate reward for a larger later payoff. With γ = 0.5 it behaves as if the future is worth very little.',
      },
      {
        prompt: '<strong>3. Exploration and exploitation.</strong> An agent has four actions with estimated values Q = [8.0, 6.5, 6.5, 1.0] and uses ε-greedy with ε = 0.2. (a) What does the agent do with probability 0.8? (b) Assuming the first action is the unique best and exploration is uniform random, what is the probability of choosing the worst action? What is the probability of choosing the best action? (c) Why might a high ε stop the agent improving after training?',
        lines: 5,
        answer: '(a) With probability 0.8 it exploits: it chooses the action with the highest estimated value (the first action). (b) The worst action is chosen only through exploration: 0.2 × 1/4 = 0.05. The best action is chosen through exploitation (0.8) plus exploration (0.05), giving 0.85. (c) If ε stays high, the agent keeps acting randomly a large fraction of the time, so it does not consistently use the policy it has learned; a high ε can be useful early for gathering information but is often reduced over time.',
      },
      {
        prompt: '<strong>4. One Q-learning update.</strong> Suppose Q(s,a) = 0.5, the agent receives reward r = 1.0, α = 0.2, γ = 0.9, and the best value in the next state is max Q(s′,a′) = 3.0. (a) Compute the target. (b) Compute the temporal-difference error. (c) Compute the new Q(s,a).',
        lines: 4,
        answer: '(a) Target = r + γ max Q(s′,a′) = 1.0 + 0.9(3.0) = 3.7. (b) TD error = target − current estimate = 3.7 − 0.5 = 3.2. (c) New Q(s,a) = 0.5 + 0.2(3.2) = 0.5 + 0.64 = 1.14.',
      },
      {
        prompt: '<strong>5. Reward hacking and safety.</strong> A cleaning robot is rewarded for every piece of dirt it reports seeing. Explain how the robot could score high without making the room clean, and suggest two practical safeguards.',
        lines: 5,
        answer: 'The robot could learn to look only at dirty areas, ignore or avoid dirty places it cannot report, or stay in a dark corner where no dirt is detected, because the reward measures reported visible dirt rather than actual cleanliness. Safeguards include: measure cleanliness independently (for example, external inspection or a held-out test), constrain actions and use safe exploration limits, evaluate the robot on unseen rooms and edge cases, and keep a human in charge of specifying and reviewing the reward. Accept any two sensible safeguards.',
      },
      {
        prompt: '<strong>6. RLHF.</strong> Put the steps of reinforcement learning from human feedback in the correct order: train a reward model on comparisons; pre-train a language model to predict the next token; optimise the language model with RL; collect human preferences between candidate responses. Then state one limitation of RLHF.',
        lines: 5,
        answer: 'Order: pre-train the language model → collect human preferences between candidate responses → train a reward model on those comparisons → optimise the language model with RL against the reward model (with supervised fine-tuning typically before preference collection). One limitation: the reward model is an imperfect proxy for human judgement; raters disagree, may prefer confident or flattering answers, and the model can learn to exploit the reward model (sycophancy, verbosity or overconfidence) instead of becoming genuinely more truthful.',
      },
    ],
  },
};
