const raw = String.raw;

export default {
  id: 3,
  slug: 'linear-regression',
  title: 'Linear Regression',
  categoryId: 'ml',
  duration: 40,
  level: 'Foundations',
  description:
    'Fit a straight line to data, measure its prediction errors with mean squared error, and discover why least squares is the starting point of machine learning.',
  essentialQuestion: 'How can a machine find the line that best describes a set of data?',
  objectives: [
    'Explain what regression is and identify independent and dependent variables.',
    'Interpret a scatter plot and describe the relationship between two variables.',
    'Use the linear model ŷ = wx + b and explain the roles of w and b.',
    'Calculate residuals and mean squared error (MSE) for a set of predictions.',
    'Compare candidate lines and explain why the least-squares line is a good fit.',
  ],
  sections: [
    {
      id: 'what-is-regression',
      title: 'What Is Regression?',
      teach: [
        'Regression predicts a number from one or more inputs: a price, a temperature, a score.',
        'The input is the independent variable x; the output we predict is the dependent variable y.',
        'A regression model learns a relationship from examples, then uses it to predict new cases.',
        'Classification predicts categories; regression predicts quantities on a continuous scale.',
      ],
      body: raw`
        <p class="lead">Regression is the branch of machine learning concerned with predicting a <strong>number</strong>. Given the size of a house, estimate its price. Given the hours a student studied, estimate their test score. Given yesterday’s temperature and rainfall, estimate today’s electricity use.</p>

        <p>In each case we have an <strong>input</strong> (also called a feature or independent variable, usually \(x\)) and an <strong>output</strong> we want to predict (the dependent variable or target, \(y\)). Regression looks for a relationship that lets us estimate \(y\) from \(x\).</p>

        <div class="info-grid">
          <div class="info-card">
            <div class="info-card__meta">Output is a number</div>
            <h4>Regression</h4>
            <p>Predicting a house price, a temperature, a lifetime of a battery or next month’s sales. The output can take any value on a continuous scale.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">Output is a category</div>
            <h4>Classification</h4>
            <p>Predicting “spam” or “not spam”, a species of flower, or whether an email is urgent. The output is one of a fixed set of labels.</p>
          </div>
        </div>

        <div class="callout callout--history">
          <div class="callout__label">A note on the word</div>
          <p>The term “regression” was popularised by Francis Galton in the nineteenth century, who observed that extreme heights in parents tended to be followed by heights closer to the average in their children. Statisticians later developed the least-squares methods we use today. Galton’s work was entangled with eugenic ideas that are rejected by modern science; the statistical technique is useful, but its history should not be romanticised.</p>
        </div>

        <p>In this lesson we study <strong>linear regression with one input</strong>. It is the simplest regression model, and it contains all the central ideas: a prediction function, parameters, errors, a loss function and optimisation.</p>
      `,
    },
    {
      id: 'relationships-data',
      title: 'Relationships in Data',
      teach: [
        'Each training example gives a pair (x, y). Plotting all pairs gives a scatter plot.',
        'An upward trend is a positive relationship; a downward trend is a negative relationship.',
        'Not all relationships are linear. A straight line may be a poor summary of a curved pattern.',
        'A pattern in data is evidence of association, not automatically of cause and effect.',
      ],
      body: raw`
        <p class="lead">Before choosing a model, look at the data. A <strong>scatter plot</strong> places one dot at \((x_i, y_i)\) for each example, letting us see the overall shape of the relationship.</p>

        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Hours studied (x)</th><th>Score (y)</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>2</td></tr>
              <tr><td>2</td><td>3</td></tr>
              <tr><td>3</td><td>5</td></tr>
              <tr><td>4</td><td>6</td></tr>
            </tbody>
          </table>
        </div>

        <p>We will use these four points as a running example. As \(x\) increases from 1 to 4, \(y\) tends to increase as well. The points do not lie on a perfect line, but they come close. A positive association means that larger \(x\) values tend to go with larger \(y\) values. A negative association would slope the other way: for example, more hours of screen time might be associated with less sleep.</p>

        <h3>Patterns a line cannot capture</h3>
        <p>Some relationships are curved. A plant’s growth may rise quickly and then level off; a ball thrown upward follows a parabola. Fitting a straight line to an obviously curved pattern is a modelling choice that will produce systematic errors. In Lesson 09 you will see this as a form of <strong>underfitting</strong>.</p>

        <p>There can also be <strong>outliers</strong> — points far from the general trend. Because squared error punishes large misses heavily, a single outlier can pull the fitted line noticeably. Always inspect the scatter plot; never trust a summary number alone.</p>

        <div class="callout callout--warning">
          <div class="callout__label">Association is not causation</div>
          <p>If hours studied and test scores are positively correlated, that does not by itself prove that studying longer causes higher scores. Students who study more may also be more motivated, attend a different class or have more support at home. Regression describes patterns; causal claims need stronger evidence, such as well-designed experiments.</p>
        </div>
      `,
    },
    {
      id: 'best-fit-line',
      title: 'The Best-Fit Line',
      image: {
        src: 'assets/images/linear-regression.png',
        alt: 'Scatter plot of blue data points with a red straight line fitted through them.',
        caption: 'A cloud of data points and the straight line that best fits them.',
        credit: 'Sewaqu · Public domain',
        creditUrl: 'https://commons.wikimedia.org/wiki/File:Linear_regression.svg',
      },
      teach: [
        'A linear model predicts ŷ = wx + b, where w is the gradient and b is the intercept.',
        'w controls how much the prediction changes when x increases by 1; b is the prediction when x = 0.',
        'The “hat” in ŷ means it is a prediction, not the true value y.',
        'We want w and b that make predictions close to the actual data across all examples.',
      ],
      formula: {
        tex: raw`\hat{y} = wx + b`,
        caption: 'w = weight (gradient); b = bias (intercept); ŷ = predicted value.',
      },
      body: raw`
        <p class="lead">A linear regression model predicts the output with the equation of a straight line. To avoid confusion with the true output \(y\), the prediction is written with a hat: \(\hat{y}\), read “y-hat”.</p>

        <div class="formula-box">
          <div class="formula-box__label">Linear regression model</div>
          \[ \hat{y} = wx + b \]
          <p class="formula-box__caption">The same equation as \(y = mx + c\), with machine-learning names for the parameters.</p>
        </div>

        <div class="table-wrap">
          <table class="symbol-table">
            <thead><tr><th>Symbol</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>\(x\)</td><td>The input feature for one example.</td></tr>
              <tr><td>\(\hat{y}\)</td><td>The model’s predicted output for that input.</td></tr>
              <tr><td>\(w\)</td><td>The <strong>weight</strong> or gradient. It says how many units \(\hat{y}\) changes when \(x\) increases by 1.</td></tr>
              <tr><td>\(b\)</td><td>The <strong>bias</strong> or intercept. It is the prediction when \(x=0\).</td></tr>
            </tbody>
          </table>
        </div>

        <h3>What the parameters do</h3>
        <ul>
          <li><strong>Larger positive \(w\):</strong> the line rises more steeply, so predictions grow faster as \(x\) increases.</li>
          <li><strong>Negative \(w\):</strong> the line falls. Increasing \(x\) leads to a smaller prediction.</li>
          <li><strong>Larger \(b\):</strong> the entire line shifts upward by that amount. The slope does not change.</li>
        </ul>

        <p>For our four data points, try \(w=1.2\) and \(b=0.8\), giving \(\hat{y}=1.2x+0.8\). The predictions are \(2.0, 3.2, 4.4, 5.6\). Compare them with the true values \(2, 3, 5, 6\): the line is close, but not perfect. How should we measure “close”? That is the job of the loss function.</p>

        <div class="callout callout--ai">
          <div class="callout__label">Why “bias” here is not a social idea</div>
          <p>In a linear model, the <strong>bias</strong> \(b\) is simply the intercept — a parameter that shifts the line. It is not the same as “bias” in the sense of unfair treatment, which appears in Lesson 09. The same word has two unrelated meanings in AI.</p>
        </div>
      `,
    },
    {
      id: 'prediction-errors',
      title: 'Prediction Errors and Residuals',
      teach: [
        'A residual is the true value minus the predicted value: e = y − ŷ.',
        'A positive residual means the model predicted too low; a negative residual means it predicted too high.',
        'On the scatter plot, each residual is the vertical distance from a point to the line.',
        'We need to combine residuals into one number that measures overall fit.',
      ],
      formula: {
        tex: raw`e_i = y_i - \hat{y}_i`,
        caption: 'The residual for example i: actual value minus predicted value.',
      },
      body: raw`
        <p class="lead">A model is never perfect. For each training example, the difference between what actually happened and what the model predicted is called the <strong>residual</strong> or prediction error.</p>

        <div class="formula-box">
          <div class="formula-box__label">Residual</div>
          \[ e_i = y_i - \hat{y}_i \]
          <p class="formula-box__caption">\(y_i\) is the actual value; \(\hat{y}_i\) is the prediction; \(e_i\) is the error for example \(i\).</p>
        </div>

        <p>Using our line \(\hat{y}=1.2x+0.8\):</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>\(x_i\)</th><th>Actual \(y_i\)</th><th>Predicted \(\hat{y}_i\)</th><th>Residual \(e_i = y_i-\hat{y}_i\)</th><th>Squared \(e_i^2\)</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>2</td><td>2.0</td><td>0.0</td><td>0.00</td></tr>
              <tr><td>2</td><td>3</td><td>3.2</td><td>−0.2</td><td>0.04</td></tr>
              <tr><td>3</td><td>5</td><td>4.4</td><td>0.6</td><td>0.36</td></tr>
              <tr><td>4</td><td>6</td><td>5.6</td><td>0.4</td><td>0.16</td></tr>
            </tbody>
          </table>
        </div>

        <p>The third point has the largest miss: the model predicted 4.4 when the true value was 5, so it under-predicted by 0.6. That point is 0.6 units above the line. The second point lies 0.2 units below the line, so its residual is negative.</p>

        <h3>Why can’t we just add the residuals?</h3>
        <p>If we add the raw residuals, positive and negative errors cancel: \(0 - 0.2 + 0.6 + 0.4 = 0.8\). That is not always zero, but cancellation can make a line with big errors in both directions look falsely good. We need a way to make every error count positively.</p>
        <p>One option is absolute error \(|e_i|\). Another is to square each error, which has two useful properties: every squared error is non-negative, and larger errors are penalised disproportionately (an error of 2 contributes 4, while an error of 1 contributes 1). Squaring also makes the function smooth and differentiable, which is valuable for the optimisation methods in Lesson 04.</p>
      `,
    },
    {
      id: 'mse',
      title: 'Mean Squared Error',
      teach: [
        'MSE = (1/n) Σ (yᵢ − ŷᵢ)²: square each residual, add them, divide by the number of examples.',
        'MSE is always non-negative. A value of 0 means perfect predictions on the data.',
        'Because errors are squared, large mistakes matter much more than small ones.',
        'MSE is the loss function we want to minimise when fitting a regression line.',
      ],
      formula: {
        tex: raw`\mathrm{MSE} = \frac{1}{n}\sum_{i=1}^{n}(y_i-\hat{y}_i)^2`,
        caption: 'Mean (average) of the Squared Errors (residuals squared).',
      },
      body: raw`
        <p class="lead">The most common way to measure how well a regression line fits is the <strong>mean squared error</strong>, or MSE. It turns all the individual residuals into one number.</p>

        <div class="formula-box">
          <div class="formula-box__label">Mean squared error</div>
          \[ \mathrm{MSE} = \frac{1}{n}\sum_{i=1}^{n}(y_i-\hat{y}_i)^2 \]
          <p class="formula-box__caption">Square each error, add all the squared errors, then divide by the number of examples.</p>
        </div>

        <div class="table-wrap">
          <table class="symbol-table">
            <thead><tr><th>Symbol</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>\(\mathrm{MSE}\)</td><td>Mean squared error: the average squared prediction error.</td></tr>
              <tr><td>\(n\)</td><td>The number of examples in the dataset.</td></tr>
              <tr><td>\(\sum_{i=1}^{n}\)</td><td>Add up the expression for each example, from \(i=1\) to \(i=n\).</td></tr>
              <tr><td>\(y_i\)</td><td>The actual value for example \(i\).</td></tr>
              <tr><td>\(\hat{y}_i\)</td><td>The model’s predicted value for example \(i\).</td></tr>
              <tr><td>\((y_i-\hat{y}_i)^2\)</td><td>The squared residual: the error multiplied by itself.</td></tr>
            </tbody>
          </table>
        </div>

        <div class="worked-example">
          <div class="worked-example__label">Worked example</div>
          <h4>Computing MSE for ŷ = 1.2x + 0.8</h4>
          <p>From the previous table, the squared residuals are \(0, 0.04, 0.36, 0.16\). There are \(n=4\) examples.</p>
          <ol class="steps">
            <li><span>Add the squared errors:</span> \(0 + 0.04 + 0.36 + 0.16 = 0.56\).</li>
            <li><span>Divide by the number of examples:</span> \(\mathrm{MSE} = \dfrac{0.56}{4} = 0.14\).</li>
            <li><span>Interpret:</span> on average, a squared prediction error is \(0.14\) (in squared score units). The typical miss is roughly the square root, \(\sqrt{0.14}\approx 0.37\) score points.</li>
          </ol>
          <p class="answer"><strong>MSE = 0.14.</strong> A lower MSE means the line’s predictions are closer to the true values.</p>
        </div>

        <div class="callout callout--note">
          <div class="callout__label">Reading the units</div>
          <p>If \(y\) is measured in metres, MSE is in square metres. That is why people often also report the <strong>root mean squared error</strong> (RMSE), \(\sqrt{\mathrm{MSE}}\), which is back in the original units. On its own, an MSE of 0.14 is neither “good” nor “bad” until you compare it with the scale of the data and with other models.</p>
        </div>
      `,
    },
    {
      id: 'finding-best-line',
      title: 'Finding the Best Line',
      teach: [
        'The least-squares line is the one that makes MSE as small as possible.',
        'For one input, the best weight is w = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)².',
        'The best intercept follows from making the line pass through the mean point (x̄, ȳ): b = ȳ − w x̄.',
        'For our four points, the least-squares line is ŷ = 1.4x + 0.5 with MSE = 0.05 — better than 0.14.',
      ],
      formula: {
        tex: raw`w = \frac{\sum_{i=1}^{n}(x_i-\bar{x})(y_i-\bar{y})}{\sum_{i=1}^{n}(x_i-\bar{x})^2}, \qquad b = \bar{y} - w\bar{x}`,
        caption: 'Closed-form least-squares solution for one-input linear regression.',
      },
      body: raw`
        <p class="lead">Among all possible straight lines, which one is best? For linear regression the answer has an exact formula. The <strong>least-squares line</strong> is the line that minimises the sum of squared residuals — and therefore also minimises MSE.</p>

        <p>The formula looks intimidating, but it is built from quantities we already understand: how far each \(x\) is from its mean, and how far each \(y\) is from its mean.</p>

        <div class="formula-box">
          <div class="formula-box__label">Least-squares formulas</div>
          \[ w = \frac{\sum_{i=1}^{n}(x_i-\bar{x})(y_i-\bar{y})}{\sum_{i=1}^{n}(x_i-\bar{x})^2}, \qquad b = \bar{y} - w\bar{x} \]
          <p class="formula-box__caption">\(\bar{x}\) and \(\bar{y}\) are the means of the inputs and outputs. The line always passes through the point \((\bar{x},\bar{y})\).</p>
        </div>

        <div class="worked-example">
          <div class="worked-example__label">Worked example</div>
          <h4>The best line for our four points</h4>
          <p>Data: \((1,2),(2,3),(3,5),(4,6)\).</p>
          <ol class="steps">
            <li><span>Means:</span> \(\bar{x} = \frac{1+2+3+4}{4} = 2.5\), and \(\bar{y} = \frac{2+3+5+6}{4} = 4\).</li>
            <li><span>Deviations and products:</span> \((x_i-\bar{x})(y_i-\bar{y})\) gives \((-1.5)(-2)=3\), \((-0.5)(-1)=0.5\), \((0.5)(1)=0.5\), \((1.5)(2)=3\). Sum \(=7\).</li>
            <li><span>Squared x-deviations:</span> \((-1.5)^2+(-0.5)^2+0.5^2+1.5^2 = 2.25+0.25+0.25+2.25 = 5\).</li>
            <li><span>Weight:</span> \(w = \frac{7}{5} = 1.4\).</li>
            <li><span>Bias:</span> \(b = \bar{y} - w\bar{x} = 4 - 1.4(2.5) = 4 - 3.5 = 0.5\).</li>
            <li><span>Check MSE:</span> the line \(\hat{y}=1.4x+0.5\) predicts \(1.9, 3.3, 4.7, 6.1\). The residuals are \(0.1,-0.3,0.3,-0.1\), whose squares sum to \(0.20\). So \(\mathrm{MSE} = 0.20/4 = 0.05\).</li>
          </ol>
          <p class="answer"><strong>Best-fit line:</strong> \(\hat{y} = 1.4x + 0.5\), with MSE \(=0.05\). This is lower than our earlier line’s MSE of \(0.14\).</p>
        </div>

        <p>With more than one input, the same principle applies but the algebra uses matrices. Most machine-learning libraries solve or optimise this problem for you. Still, the one-input case shows that “learning” can mean finding the parameters that minimise a loss.</p>
      `,
    },
    {
      id: 'interactive-regression',
      title: 'Interactive: Fit a Line to Data',
      teach: [
        'Click an empty area of the chart to add a point; drag any point to move it; select a point and remove it if needed.',
        'Adjust w and b, or press “Best fit” to jump to the least-squares line.',
        'Watch the MSE change as the line moves. The dashed residuals show how far each point is from the line.',
      ],
      body: raw`
        <p class="lead">This is the same calculation as the worked example, but live. Your goal is to make MSE as small as you can by adjusting \(w\) and \(b\).</p>
        <ul>
          <li>First, set the sliders by eye to fit the default points. What MSE do you reach?</li>
          <li>Press <strong>Best fit</strong> to see the least-squares solution. Compare its parameters with yours.</li>
          <li>Add an outlier by clicking far above the trend. What happens to the best-fit line? Does that match what you expected?</li>
          <li>Move a point and watch the comparison panel. Which points seem to influence the line most?</li>
        </ul>
      `,
    },
    {
      id: 'checking-fit',
      title: 'Checking the Fit',
      teach: [
        'A low MSE on the data you trained on does not guarantee good predictions on new data.',
        'Plot the residuals: a random scatter around zero is reassuring; a pattern suggests the model is missing something.',
        'Extrapolation — predicting far outside the observed range of x — is risky.',
        'Always separate training data from test data before judging a model.',
      ],
      body: raw`
        <p class="lead">A single number rarely tells the whole story. After fitting a regression line, statisticians and machine-learning practitioners inspect the residuals and test the model on unseen data.</p>

        <h3>Residual plots</h3>
        <p>Plot each residual against the corresponding input or prediction. If the model captures the pattern well, the residuals should look like random scatter around zero, with no obvious curve or funnel. A curved pattern suggests the true relationship is not linear. A fan shape — small errors at one end, large at the other — suggests the variance of the data changes with \(x\).</p>

        <h3>Training data versus test data</h3>
        <p>The MSE we computed above was measured on the same four points used to choose the line. A model can fit its training data well and still fail on new examples. To estimate how well it <strong>generalises</strong>, we hold out some data as a test set and measure MSE there. In Lesson 09 you will see this principle in depth when we study overfitting.</p>

        <h3>Extrapolation</h3>
        <p>Suppose our four data points describe hours studied from 1 to 4 and scores from 2 to 6. What would the best-fit line predict for 20 hours of study? It gives \(1.4(20)+0.5=28.5\) — a score far beyond any sensible range. A line will happily extend forever, but the relationship it captured may only hold inside the observed range. Predictions far outside the training data are called <strong>extrapolations</strong> and should be treated with caution.</p>

        <div class="callout callout--ai">
          <div class="callout__label">Why linear regression still matters</div>
          <p>It is simple, fast and interpretable: the weight tells you how strongly the input is associated with the output, and the bias gives a baseline. It is a strong baseline for tabular data, a building block of more complex models and the final layer of many neural networks. More importantly, it introduces the pattern used in every lesson that follows — choose a model, measure a loss, adjust the parameters.</p>
        </div>
      `,
    },
  ],
  demo: {
    section: 'interactive-regression',
    lab: 'regression',
  },
  knowledgeCheck: [
    {
      id: 'k1',
      question: 'In the model ŷ = wx + b, what happens to the predicted line if w is increased while b stays the same?',
      options: [
        'The line shifts upward without changing its slope.',
        'The line becomes steeper (for positive w).',
        'The line becomes horizontal.',
        'The line shifts downward.',
      ],
      answer: 1,
      explanation:
        'w is the gradient. Increasing w makes the line steeper; changing b would shift the line up or down.',
    },
    {
      id: 'k2',
      question: 'A model predicts ŷ = 7.5 when the actual value is y = 6. What is the residual e = y − ŷ?',
      options: ['13.5', '1.5', '−1.5', '56.25'],
      answer: 2,
      explanation:
        'e = y − ŷ = 6 − 7.5 = −1.5. The negative sign means the model over-predicted by 1.5.',
    },
    {
      id: 'k3',
      question: 'Two models are evaluated on the same data. Model A has residuals 1, −1, 1, −1. Model B has residuals 2, −2, 0, 0. Which statement is true?',
      options: [
        'Model A has the lower MSE because its residuals are smaller in size.',
        'Model B has the lower MSE because its residuals add to zero.',
        'Both have MSE = 0 because their residuals cancel.',
        'MSE cannot be computed without more data.',
      ],
      answer: 0,
      explanation:
        'MSE squares the residuals, so cancellation cannot occur. Model A: (1 + 1 + 1 + 1)/4 = 1. Model B: (4 + 4 + 0 + 0)/4 = 2. Model A has the lower MSE.',
    },
    {
      id: 'k4',
      question: 'Which line is the least-squares best fit for a dataset?',
      options: [
        'The line that passes through the most data points.',
        'The line with the largest gradient.',
        'The line that minimises the sum of squared residuals (and therefore MSE).',
        'The line for which the residuals add to zero, whatever their size.',
      ],
      answer: 2,
      explanation:
        'Least squares chooses the parameters that minimise the sum of squared vertical distances from the data points to the line. Any line through the mean point has residuals summing to zero, so that condition alone is not enough.',
    },
    {
      id: 'k5',
      question: 'A regression model has a very low MSE on its training data. Why should we still test it on new data?',
      options: [
        'Because MSE is always wrong on training data.',
        'Because low training error does not guarantee the model has learned a pattern that generalises to unseen examples.',
        'Because test data always has lower error.',
        'Because regression models cannot be evaluated numerically.',
      ],
      answer: 1,
      explanation:
        'A model can fit the particular noise in its training data. Testing on unseen data estimates generalisation and helps reveal overfitting.',
    },
  ],
  summary: [
    'Regression predicts a numeric output from one or more inputs.',
    'A linear model is ŷ = wx + b, where w is the gradient and b is the intercept.',
    'Residuals measure individual prediction errors: e = y − ŷ.',
    'Mean squared error averages the squared residuals. It is always non-negative and punishes large errors strongly.',
    'The least-squares line minimises MSE. For one input, its parameters have exact formulas using means and deviations.',
    'Low training MSE is not enough: check residual plots, test on unseen data and be careful with extrapolation.',
  ],
  furtherReading: [
    {
      title: 'An Introduction to Statistical Learning',
      authors: 'Gareth James, Daniela Witten, Trevor Hastie and Robert Tibshirani',
      source: 'Springer (2nd ed., 2021); free PDF at statlearning.com',
      url: 'https://www.statlearning.com/',
      note: 'Chapter 3 covers linear regression with worked examples and real datasets.',
    },
    {
      title: 'The Elements of Statistical Learning',
      authors: 'Trevor Hastie, Robert Tibshirani and Jerome Friedman',
      source: 'Springer (2nd ed., 2009); free PDF online',
      url: 'https://hastie.su.domains/ElemStatLearn/',
      note: 'A more advanced reference on least squares and model assessment.',
    },
    {
      title: 'Ordinary Least Squares',
      authors: 'Wikipedia contributors',
      source: 'Encyclopedia article (use for overview and further references)',
      url: 'https://en.wikipedia.org/wiki/Ordinary_least_squares',
      note: 'Derivations and extensions, including the matrix form with multiple inputs.',
    },
    {
      title: 'Correlation does not imply causation',
      authors: 'Encyclopaedia Britannica',
      source: 'Reference article',
      url: 'https://www.britannica.com/topic/correlation-does-not-imply-causation',
      note: 'A short explanation of why statistical association is not proof of cause and effect.',
    },
  ],
  worksheet: {
    title: 'Worksheet 03 · Linear Regression',
    instructions:
      'Use the data set below for Questions 1–4: (1, 3), (2, 4), (3, 6), (4, 7). Show all working.',
    tasks: [
      {
        prompt: raw`<strong>1. Predictions.</strong> A candidate line is \(\hat{y} = 1.2x + 1.5\). Complete a table showing \(x\), \(y\), \(\hat{y}\), the residual \(e=y-\hat{y}\), and \(e^2\) for each of the four data points.`,
        lines: 6,
        answer: 'x=1: ŷ=2.7, e=0.3, e²=0.09. x=2: ŷ=3.9, e=0.1, e²=0.01. x=3: ŷ=5.1, e=0.9, e²=0.81. x=4: ŷ=6.3, e=0.7, e²=0.49.',
      },
      {
        prompt: raw`<strong>2. MSE.</strong> Using your table from Question 1, calculate the mean squared error of the line \(\hat{y}=1.2x+1.5\).`,
        lines: 4,
        answer: 'Sum of squared errors = 0.09 + 0.01 + 0.81 + 0.49 = 1.40. MSE = 1.40 / 4 = 0.35.',
      },
      {
        prompt: raw`<strong>3. Least squares.</strong> For the same data, the means are \(\bar{x}=2.5\) and \(\bar{y}=5\). Calculate the least-squares weight \(w\) and bias \(b\), then write the best-fit equation.`,
        lines: 5,
        answer: 'Deviations: products (x−x̄)(y−ȳ) = (−1.5)(−2)=3, (−0.5)(−1)=0.5, (0.5)(1)=0.5, (1.5)(2)=3; sum = 7. Squared x-deviations sum = 5. w = 7/5 = 1.4. b = ȳ − w x̄ = 5 − 1.4(2.5) = 1.5. Best-fit line: ŷ = 1.4x + 1.5.',
      },
      {
        prompt: raw`<strong>4. Best-fit MSE.</strong> Using \(\hat{y}=1.4x+1.5\), compute the predictions, residuals and MSE. Is this line better than the one in Question 1? Explain.`,
        lines: 5,
        answer: 'Predictions: 2.9, 4.3, 5.7, 7.1. Residuals: 0.1, −0.3, 0.3, −0.1. Squared: 0.01, 0.09, 0.09, 0.01; sum = 0.20; MSE = 0.05. Yes, 0.05 < 0.35, so it fits the data much better.',
      },
      {
        prompt: raw`<strong>5. Interpretation.</strong> In a regression predicting test score from hours of revision, the fitted model is \(\hat{y}=4.2x+38\). Explain what 4.2 and 38 mean in context. Would it be sensible to predict the score of a student who revises for 30 hours? Explain.`,
        lines: 4,
        answer: '4.2 means each additional hour of revision is associated with a predicted increase of 4.2 marks. 38 is the predicted score for 0 hours of revision. Predicting at x=30 gives 164, which is likely outside the valid score range and far beyond the observed data; this is extrapolation and is unreliable.',
      },
      {
        prompt: '<strong>6. Short answer.</strong> Explain why MSE squares the residuals instead of simply adding them. Give one advantage and one disadvantage of squaring.',
        lines: 4,
        answer: 'Positive and negative residuals would cancel if simply added, so squaring makes every error contribute positively. Advantage: larger errors are penalised more strongly, and the function is smooth for optimisation. Disadvantage: a single large outlier can dominate the MSE and pull the fitted line toward it.',
      },
    ],
  },
};
