# DNN Question Paper Guide (EC-2: Topics 1–7)

What the past mid-semester papers ask, in what order to study it, and which official answers to be careful with.

**New:** the 27 December 2026 regular paper is at the end: [Q45](#q45), [Q46](#q46), [Q47](#q47), [Q48](#q48), [Q49](#q49).

**What I read.** Seven earlier EC-2 papers, every question: 26 September 2026 (makeup), 19 September 2026 (regular), June 2026 Set 1 and Set 2, March 2026, and the two 2023-24 papers (regular and makeup). I also went through the EC-3 papers for CNN questions, the 49-question practice bank, and all your slides.

**The EC-2 papers, and where the files are**

| Paper | Type | Folder | Questions here |
|---|---|---|---|
| 27 December 2026 | Regular (your batch) | not in the folder | Q45, Q46, Q47, Q48, Q49 |
| 26 September 2026 | **Makeup** | `new/qp` | Q3, Q13, Q25, Q34, Q35, Q40 |
| 19 September 2026 | Regular | `new/qp` | Q12, Q19, Q36, Q39, Q43 |
| June 2026 Set 1 | Regular | `new/qp` | Q1, Q4, Q14, Q20, Q28, Q31, Q32 |
| June 2026 Set 2 | Regular | `new/qp` | Q2, Q5, Q21, Q27, Q29, Q30 |
| March 2026 | Regular | DNN Previous Year Papers | Q6, Q15, Q22, Q26, Q33 |
| 2023-24 | **Makeup** | DNN Previous Year Papers | Q7, Q11, Q16, Q18, Q23, Q38 |
| 2023-24 | Regular | DNN Previous Year Papers | Q8, Q9, Q10, Q17, Q24, Q37 |

**The newest format (September 2026):** closed book, **2 hours**, 5 questions of 6 marks each, 30 marks, 30% weight. Scientific calculators are allowed. June 2026 had 6 questions of 5 marks. That is 4 minutes per mark.

**Not for EC-2 (skip for now):** RNN, LSTM, GRU, attention, transformers, optimisers such as Adam, and regularisation in depth (sessions 9 to 16). They come in EC-3. The handout says EC-2 covers sessions 1 to 8.

## What to focus on for good marks

Past papers show what is likely, not what is certain.

### Which topics

I counted the marks per topic in each paper (section 1 has the full table). **How the priority is set:** 🔴 High means the topic is in at least 6 of the 8 papers, or in all three newest papers. 🟡 Medium means it is in one of the three newest. 🟢 Lower is the rest. **Order** is the order to study.

| Priority | Order | Topic | Average out of 30 | Papers (of 8) | Newest: 27 Dec regular, 26 Sep makeup, 19 Sep regular |
|---|---|---|---|---|---|
| 🔴 High | 4 | **Topic 5** [Deep feedforward networks, backpropagation](topic5.html) | 10.6 | 8 | **12**, **16**, 4 |
| 🔴 High | 1 | **Topic 2** [Neuron and perceptron](topic2.html) | 6.1 | 7 | 0, **6**, 2 |
| 🔴 High | 2 | **Topic 3** [Linear regression and gradient descent](topic3.html) | 4.9 | 7 | **6**, 2, **6** |
| 🔴 High | 3 | **Topic 4** [Classification: sigmoid, softmax, cross-entropy](topic4.html) | 4.0 | 6 | 0, 0, **6** |
| 🔴 High | 5 | **Topic 6** [CNN basics](topic6.html) | 3.0 | 3 | **12**, **6**, **6** |
| 🟡 Medium | 6 | **Topic 7** [Deep CNNs and transfer learning](topic7.html) | 0.8 | 1 | 0, 0, **6** |
| 🟢 Lower | 7 | **Topic 1** [Introduction to deep learning](topic1.html) | 0.6 | 2 | 0, 0, 0 |

**Do not be fooled by the low CNN average.** The older papers did not have CNN in EC-2. All three newest papers do: 12 marks on 27 December, 6 on 26 September, and 12 with VGG on 19 September.

### If you are taking the makeup exam

We have **two makeup papers**: 26 September 2026 and 2023-24. The September one is the best guide, because it has the newest format. Two papers are few, so treat this as likely, not certain.

**What the 26 September makeup asked**

| Question | What it asked | Marks | Learn it in | Practise |
|---|---|---|---|---|
| 1 | Forward pass, show that the error is $\hat y-y$, gradients of the output weights | 6 | [Topic 5](topic5.html), sections 1, 2 | Q25 |
| 2 | One neuron, one learning step, XOR: why it fails, a network that works | 6 | [Topic 2](topic2.html), sections 1, 4, 6, 7 | Q3 |
| 3 | SGD and mini-batch update, sigmoid and its slope, sigmoid against ReLU | 6 | [Topic 3](topic3.html); [Topic 5](topic5.html), section 5 | Q13, Q35 |
| 4 | Vanishing and exploding gradients: two numbers, the effect, two fixes | 6 | [Topic 5](topic5.html), section 6 | Q34 |
| 5 | Parameters of a dense design and a CNN design, why a CNN needs fewer | 6 | [Topic 6](topic6.html), sections 3, 4 | Q40 |

**About half is explaining.** By my count, 16 marks were calculation and 14 were "show", "explain" or "propose". Practise writing the reasons, not only the numbers.

**Regular paper against makeup paper, one week apart (September 2026)**

| | Skill | Regular, 19 Sep | Makeup, 26 Sep |
|---|---|---|---|
| In both | XOR: why one perceptron fails | Q1 | Q2 |
| In both | New weight from given gradients | Q2 | Q3 |
| In both | Vanishing gradients | Q1 | Q3, Q4 |
| In both | Parameters of conv and first FC layers | Q3, Q5 | Q5 |
| Only one | Softmax and cross-entropy | Q4 | not asked |
| Only one | Output size and receptive field | Q3 | not asked |
| Only one | Forward pass and gradients | not asked | Q1 |

**What the older makeup (2023-24) asked:** the perceptron rule for one epoch (Q7), the softmax derivative (Q23), a network for a rectangle (Q11), gradient descent on a formula (Q16), the sigmoid graph (Q38) and an error surface (Q18). It had no CNN.

**Order for the last evening**

1. 🔴 The four skills marked "In both": Q3, Q13, Q34, Q40.
2. 🔴 Forward pass and output gradients: Q25.
3. 🔴 Softmax and cross-entropy: Q19. It was not in the last makeup, but it is in most papers.
4. 🔴 Your batch's regular paper: Q48 and Q49 (CNN), Q45 (linear regression), Q46, Q47.
5. 🟡 VGG: Q43.
6. 🟡 One epoch of the perceptron rule: Q7.
7. 🟢 Read once: precision and recall, Keras code, ResNet, transfer learning.

### Which concepts: do these eight without notes

| | Concept | Where to learn it |
|---|---|---|
| 1 | Forward pass, then backpropagation, on a small network ($\delta=\hat y-y$) | [Topic 5](topic5.html) |
| 2 | Softmax, cross-entropy loss, gradient $P-y$ | [Topic 4](topic4.html) |
| 3 | Count parameters: dense network, conv layer, first FC layer | [Topic 5](topic5.html), [Topic 6](topic6.html) |
| 4 | Batch, SGD and mini-batch update from given gradients | [Topic 3](topic3.html) |
| 5 | CNN output size and receptive field, layer by layer | [Topic 6](topic6.html) |
| 6 | XOR: why one perceptron fails, and a network that works | [Topic 2](topic2.html) |
| 7 | Vanishing and exploding gradients: the number, the meaning, two fixes | [Topic 5](topic5.html) |
| 8 | Which activation and loss for which task, with a reason | [Topic 4](topic4.html), [Topic 5](topic5.html) |

### Best order when time is short

1. **Topic 2.** Needs nothing else. XOR or a gate is in 7 of the 8 papers.
2. **Topic 3.** Only the update rule. About 20 minutes gives you 2 to 6 easy marks.
3. **Topic 4.** Softmax and cross-entropy. Always the same three steps.
4. **Topic 5.** The biggest one. It uses Topics 2 to 4.
5. **Topic 6.** Three formulas: output size, parameters, receptive field.
6. **Topic 7.** Uses Topic 6. Learn VGG first, then ResNet.
7. **Topic 1.** Read it once at the end.

For practice, do the 19 September paper first, then 26 September, then the two June sets.

## Real exam questions for the seven topics

All of these come from past papers. Each topic starts with the meaning of its words. Work each one on paper first, then open the answer. Newest papers come first. The questions are printed exactly as in the papers.

Three habits for every numerical answer: write the formula first, show every number you put into it, and say in one line what the result means.

### 1. Introduction to deep learning (Topic 1)

**What the words mean**

| Word | Simple meaning |
|---|---|
| **AI, ML, DL** | AI is the big circle. ML (learning from data) is inside it. DL (ML with many-layer neural networks) is inside ML. |
| **Feature engineering** | A person decides which inputs matter. Classical ML needs it. DL learns features on its own. |
| **Class imbalance** | One class has far more examples than the other. |
| **Churn** | A customer leaving a service. |

**Q1. (June 2026 Set 1, Q1a, 3 marks)** A healthcare technology company is developing an AI-based diagnostic system to classify patient records as **Disease: Positive** or **Disease: Negative**, with the goal of achieving higher predictive accuracy. Three independent teams evaluated different machine learning approaches on the same dataset, yielding the following results:

| Team | ML Model proposed | Accuracy |
|---|---|---|
| A | Naïve Bayes classifier | 60% |
| B | Random Forest classifier | 62% |
| C | SVM classifier | 58% |

Based on the above scenario, answer the following:

i) Analyze and explain the potential factors contributing to the modest accuracy levels observed across all three models. Consider aspects such as data quality, class imbalance, feature engineering, and model limitations. [1 Mark]

ii) Critically evaluate whether it is feasible to develop a superior AI model that outperforms all three proposed solutions. Support your answer with appropriate justification. [1 Mark]

iii) If improvement is achievable, recommend a more effective AI model or architecture, explaining why it would likely yield better diagnostic performance in this medical classification context. [1 Marks]

<details class="ans"><summary>Show answer</summary><div>

**(i) Why all three are low.** Three very different models all stop near 60%. So the common cause is probably the **data and the features**, not one bad model.

| Factor | What it does here |
|---|---|
| **Data quality** | Missing or noisy test values and wrong labels put a limit on every model. |
| **Class imbalance** | Few positive patients. The model learns the majority class and misses the disease. |
| **Feature engineering** | Hand-made features may miss important combinations, for example age together with blood pressure. |
| **Model limitations** | Naïve Bayes assumes features are independent. SVM depends on the kernel. Random Forest needs good input features. |

**(ii) Yes, it is feasible**, if the data contains the signal. Clean the data, balance the classes, add patients, and use a model that learns feature interactions. It is not guaranteed: if the labels are wrong or the inputs do not carry the information, no model will help. Check it with a validation set.

**(iii) Recommendation:** a **deep feedforward network (MLP)**.

- Input: one neuron per feature (scaled).
- Two hidden layers with **ReLU**, for example 64 and 32, with dropout.
- One output neuron with **sigmoid**, trained with **binary cross-entropy** (with a higher weight for the positive class).

**Why better:** the hidden layers learn non-linear combinations of features by themselves. If the records have scans, use a pre-trained CNN.

**Extra mark idea:** judge it with **recall and F1**, not only accuracy, because missing a sick patient is costly.

</div></details>

**Q2. (June 2026 Set 2, Q1, 5 marks)** A media technology company is independently developing two AI-based predictive models to analyze and anticipate subscriber behaviour across OTT (Over-The-Top) streaming platforms:

Model A — Churn Prediction Model: The first model is designed to predict whether an existing subscriber of SonyLive OTT is likely to deactivate(churn) their account or not.

Model B — Platform Preference Prediction Model: The second model aims to predict which OTT platform a user is most likely to subscribe to, given a choice among three competing platforms — Oho, Sunny and Joeo. [5 Marks]

a). Explain why Deep Learning would be preferred over traditional Machine Learning algorithms for predicting subscriber churn (Model A) and platform preference (Model B) when dealing with large-scale OTT subscriber datasets. What advantages does it offer?

b). For Model A (Churn Prediction), design a basic Artificial Neural Network (ANN) architecture by specifying: Number of inputs, hidden, and output layers, recommended activation functions for each layer. Justify your design choices.

c). For Model B (Platform Preference — Oho, Sunny, Joeo), which output layer configuration would you choose and why?

i) How many neurons should the output layer contain?

ii) Which activation function is most appropriate — Sigmoid, Softmax, or ReLU? Justify.

<details class="ans"><summary>Show answer</summary><div>

**(a) Why deep learning** (one line each):

- **It learns features automatically** from raw behaviour such as watch time and clicks. Traditional ML needs hand-made features.
- **It keeps improving with more data.** Traditional models level off.
- **It captures non-linear interactions**, for example low watch time together with a price rise.
- **It handles mixed data** (numbers, text, sequences) and trains in parallel on GPUs.

**(b) Model A: churn, yes or no. This is binary classification.**

Assume 10 input features (watch hours, last login, plan price, complaints and so on).

{{net: 10,16,8,1 | Input, Hidden 1 (ReLU), Hidden 2 (ReLU), Output (sigmoid)}}

| Layer | Neurons | Activation | Reason |
|---|---|---|---|
| Input | 10 | none | one per feature |
| Hidden 1 | 16 | ReLU | non-linear, no vanishing for positive values |
| Hidden 2 | 8 | ReLU | combines the first features |
| Output | 1 | Sigmoid | gives $P(\text{churn})$ between 0 and 1 |

Loss: **binary cross-entropy**. Predict churn if $\hat y\ge0.5$.

**(c) Model B.** (i) **3 neurons**, one per platform. (ii) **Softmax**. The three classes exclude each other, and softmax gives three probabilities that add to 1, for example $[0.2,0.7,0.1]$ → Sunny. Sigmoid would score each platform on its own, so the values need not add to 1. ReLU has no upper limit, so it is not a probability. Loss: **categorical cross-entropy**.

</div></details>

### 2. Artificial neuron and perceptron (Topic 2)

**What the words mean**

| Word | Simple meaning |
|---|---|
| **Weight $w$** | A number that says how important an input is. |
| **Bias $b$** (also $w_0$) | A number added at the end. It moves the line. |
| **Net input $z$** | $z=w_1x_1+w_2x_2+b$. |
| **Perceptron** | One neuron with a step: output 1 if $z\ge0$, else 0. |
| **Linearly separable** | One straight line can split the two classes. |
| **Learning rate $\eta$** | The step size of an update. |
| **Epoch** | One pass through all training rows. |
| **MLP** | Multi-layer perceptron: at least one hidden layer. |

**Q3. (26 September 2026, Q2, 6 marks)** A financial institution initially deploys a single-layer perceptron for credit-risk screening.

$$\mathbf x=[1,1]$$

$$\mathbf w=[0.8,-0.5]$$

$$b=-0.2$$

The activation function is

$$f(z)=\frac1{1+e^{-z}}$$

The true output is

$$y=1$$

Learning rate:

$$\eta=0.1$$

Perceptron update rule:

$$w_{\text{new}}=w_{\text{old}}+\eta(y-\hat y)x$$

$$b_{\text{new}}=b_{\text{old}}+\eta(y-\hat y)$$

The institution later discovers the following decision pattern:

| $x_1$ | $x_2$ | $y$ |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

[1+1+2+2=6 Marks]

(a) Calculate the net input, predicted output and classification error.

(b) Apply one iteration of the Perceptron Learning Rule and compute updated weights and bias.

(c) Identify the logical function represented by the data and explain why a single-layer perceptron cannot learn it.

(d) Propose a feedforward neural network architecture capable of solving this problem and explain the role of hidden neurons.

<details class="ans"><summary>Show answer</summary><div>

**(a) Step 1: Net input.**

$$z=0.8(1)+(-0.5)(1)+(-0.2)=0.1$$

**Step 2: Output.** $e^{-0.1}=0.9048$, so $\hat y=\dfrac1{1+0.9048}=\mathbf{0.525}$.

**Step 3: Error.** $y-\hat y=1-0.525=\mathbf{0.475}$.

**(b) Step 4: The amount to add.** $\eta(y-\hat y)=0.1\times0.475=0.0475$. Both inputs are 1, so each weight gets the same amount.

| | Old | Add | New |
|---|---|---|---|
| $w_1$ | 0.8 | $0.0475\times1$ | **0.8475** |
| $w_2$ | $-0.5$ | $0.0475\times1$ | **−0.4525** |
| $b$ | $-0.2$ | $0.0475$ | **−0.1525** |

**Check:** new $z=0.8475-0.4525-0.1525=0.2425$. It went up from 0.1, so $\hat y$ moves towards 1. Correct direction.

**(c)** The function is **XOR**: the output is 1 when the inputs are different.

{{pts: 0110 | XOR: no single line works}}

A perceptron can only draw one straight line. For XOR it would need all of these:

| Row | Needs |
|---|---|
| (0,0) → 0 | $b<0$ |
| (0,1) → 1 | $w_2+b\ge0$ |
| (1,0) → 1 | $w_1+b\ge0$ |
| (1,1) → 0 | $w_1+w_2+b<0$ |

Add rows 2 and 3: $w_1+w_2+2b\ge0$, so $w_1+w_2+b\ge-b>0$. Row 4 says it is below 0. **Contradiction**, so no weights exist.

**(d)** Use a **2-2-1** network: 2 inputs, 2 hidden neurons, 1 output.

{{net: 2,2,1 | Input, Hidden (OR and NAND), Output (AND)}}

| Neuron | Job | $z$ (output 1 if $z\ge0$) |
|---|---|---|
| $h_1$ | OR | $x_1+x_2-0.5$ |
| $h_2$ | NAND | $-x_1-x_2+1.5$ |
| $y$ | AND of $h_1,h_2$ | $h_1+h_2-1.5$ |

| $x_1$ | $x_2$ | $h_1$ | $h_2$ | $y$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 0 | 0 |

**Role of the hidden neurons:** each one draws its own line. Together they move the four points to a new space ($h_1,h_2$) where one line is enough. When the network is trained with gradients, use sigmoid, tanh or ReLU in place of the step.

</div></details>

**Q4. (June 2026 Set 1, Q2, 5 marks)** A binary classification dataset is presented below, where **X₁** and **X₂** are input features and **Y** is the target output label: [5 Marks]

| S. No | X₁ | X₂ | Y(Target Variable) |
|---|---|---|---|
| 1 | 1 | 0 | 1 |
| 2 | 1 | 1 | 0 |
| 3 | 0 | 1 | 1 |
| 4 | 0 | 0 | 0 |

a). Propose a suitable Perceptron architecture to correctly classify this dataset.

b). Justify why a Single Layer Perceptron (SLP) would or would not suffice.

c). If an MLP is required, draw and describe the complete architecture with activation functions

d). For your proposed architecture, calculate the total number of trainable parameters

<details class="ans"><summary>Show answer</summary><div>

**(a)** It is **XOR**, so the architecture is an MLP: **2 inputs, 2 hidden neurons, 1 output**.

**(b)** No. XOR is not linearly separable. Write the four inequalities and the contradiction from Q3(c).

**(c)** Use the drawing from Q3(d). Hidden: 2 neurons with **ReLU, tanh or sigmoid** (non-linear). Output: 1 neuron with **sigmoid**, because the answer is 0 or 1. Loss: binary cross-entropy. Without a non-linear activation, two layers collapse into one straight line again.

**(d) Count: (inputs + 1) × neurons, for each layer.** The $+1$ is the bias.

| Layer | Working | Parameters |
|---|---|---|
| Hidden | $(2+1)\times2$ | 6 |
| Output | $(2+1)\times1$ | 3 |
| **Total** | | **9** |

</div></details>

**Q5. (June 2026 Set 2, Q4, 5 marks)** A data scientist is building a fraud detection system to classify financial transactions as either Fraudulent or Legitimate. When the transaction features are plotted in 2D space, it is observed that:

• The two classes form overlapping, concentric circular clusters<br>
• No single linear boundary can separate them effectively

Answer the following: [5 Marks]

a) Why would a Single-Layer Perceptron completely fail in this fraud detection scenario? What is the mathematical reason behind this limitation?

b) Propose an MLP architecture suitable for this problem. Justify your choice of:

• Number of hidden layers and neurons<br>
• Activation functions at hidden and output layers<br>
• How the network learns non-linear boundaries through backpropagation

c) If the fraud detection model needs to classify transactions into 4 categories (Legitimate, Minor Fraud, Major Fraud, Identity Theft), how would the output layer of the perceptron network change? Calculate the minimum number of perceptrons needed across the network.

<details class="ans"><summary>Show answer</summary><div>

**(a)** A perceptron decides with $w_1x_1+w_2x_2+b\ge0$. This boundary is a **straight line**. One class sits inside the other, so any line that has the inner class on one side also has part of the outer ring on that side. A circle is $x_1^2+x_2^2=r^2$, which needs squared terms, and the perceptron has none. So the classes are **not linearly separable**, and the learning rule never settles.

**(b)**

{{net: 2,8,4,1 | Input, Hidden 1 (ReLU), Hidden 2 (ReLU), Output (sigmoid)}}

- **Hidden layers and neurons:** 2 hidden layers, 8 and 4. Each neuron in the first layer draws one line. Several lines together make a closed shape around the inner class. At least 3 lines are needed to close a region (a triangle). 8 gives a smoother ring.
- **Activations:** ReLU in the hidden layers (fast, no vanishing for positive values). Sigmoid at the output for $P(\text{fraud})$.
- **How it learns:** forward pass → binary cross-entropy loss → backpropagation sends the error back with the chain rule → each weight changes by $w\leftarrow w-\eta\,\partial L/\partial w$. Step by step the lines move until they wrap around the inner cluster.

The clusters overlap, so a few errors will always remain.

**(c)** Replace the 1 sigmoid neuron with **4 neurons and softmax**, one per category. Use categorical cross-entropy and one-hot labels.

**Minimum perceptrons:** 3 hidden (to close one region) + 4 output = **7**. Write the assumption: *"input nodes are not perceptrons, and one closed region is enough."* If you keep the design in (b), it is $8+4+4=16$.

The question is open. A different number is fine if your assumption is written.

</div></details>

**Q6. (March 2026, Q2, 5 marks)** Design a 2-layer perceptron network using multiple AND/OR gates to implement the Boolean function F(x1,x2,x3,x4)=(x1∧x2)∨(x3∧x4) (01+03+01=05 Marks)

where x1, x2, x3, x4 ∈ {0,1}and

Activation function for each neuron is f(z) = 1 if z ≥ 0,<br>
f(z) = 0 if z < 0

a) Decompose the Boolean function into hidden layer and output layer operations.

b) Derive the inequalities for an AND, OR gates using the perceptron model and determine suitable weights and bias.

c) Show the final weights, biases, and draw the 2-layer perceptron network.

<details class="ans"><summary>Show answer</summary><div>

$\wedge$ means AND. $\vee$ means OR.

**(a)** Hidden layer: $h_1=x_1\wedge x_2$ and $h_2=x_3\wedge x_4$. Output layer: $y=h_1\vee h_2$.

**(b) Inequalities.** Put each row into $z=w_1x_1+w_2x_2+b$:

| $x_1,x_2$ | $z$ | AND needs | OR needs |
|---|---|---|---|
| 0, 0 | $b$ | $b<0$ | $b<0$ |
| 0, 1 | $w_2+b$ | $<0$ | $\ge0$ |
| 1, 0 | $w_1+b$ | $<0$ | $\ge0$ |
| 1, 1 | $w_1+w_2+b$ | $\ge0$ | $\ge0$ |

Choose $w_1=w_2=1$.

- **AND:** $1+b<0$ and $2+b\ge0$, so $-2\le b<-1$. Take $\mathbf{b=-1.5}$.
- **OR:** $b<0$ and $1+b\ge0$, so $-1\le b<0$. Take $\mathbf{b=-0.5}$.

**(c) Final network**

{{net: 4,2,1 | x1 to x4, h1 and h2 (AND), y (OR)}}

| Neuron | Weights | Bias |
|---|---|---|
| $h_1$ | $x_1:1,\ x_2:1,\ x_3:0,\ x_4:0$ | $-1.5$ |
| $h_2$ | $x_1:0,\ x_2:0,\ x_3:1,\ x_4:1$ | $-1.5$ |
| $y$ | $h_1:1,\ h_2:1$ | $-0.5$ |

**Check two rows.** $(1,1,0,0)$: $h_1=1$ (0.5), $h_2=0$ (−1.5), $z=1-0.5=0.5$, $y=1$ ✓. $(1,0,1,0)$: $h_1=0$, $h_2=0$, $z=-0.5$, $y=0$ ✓.

</div></details>

**Q7. (2023-24 Makeup, Q1, 5 marks)** Consider a single layer perceptron having 2 inputs and 1 output. Let threshold be 0.5, learning rate be 0.6, bias be -2 and weight values $w_1=0.3$ and $w_2=0.7$. Given the input patterns in the table, compute the value of the output and train using perceptron learning rule for one epoch. [5]

| E.g. # | $x_1$ | $x_2$ | $y$ |
|---|---|---|---|
| 1 | 1 | 1 | +1 |
| 2 | 1 | 0 | +1 |
| 3 | 0 | 1 | -1 |
| 4 | 0 | 0 | +1 |

<details class="ans"><summary>Show answer</summary><div>

The labels are $+1$ and $-1$, so use $h=\text{sign}(z)$ with $z=w_1x_1+w_2x_2+b$.

**Rule:** if $h\ne t$, add $\eta(t-h)x$ to each weight and $\eta(t-h)$ to the bias. Here $\eta(t-h)$ is $0.6\times2=1.2$ or $0.6\times(-2)=-1.2$.

| Row | $b,w_1,w_2$ before | $z$ | $h$ | $t$ | Change | $b,w_1,w_2$ after |
|---|---|---|---|---|---|---|
| (1,1) | $-2,\ 0.3,\ 0.7$ | $0.3+0.7-2=-1$ | −1 | +1 | $+1.2$ to all three | $-0.8,\ 1.5,\ 1.9$ |
| (1,0) | $-0.8,\ 1.5,\ 1.9$ | $1.5-0.8=0.7$ | +1 | +1 | none | $-0.8,\ 1.5,\ 1.9$ |
| (0,1) | $-0.8,\ 1.5,\ 1.9$ | $1.9-0.8=1.1$ | +1 | −1 | $-1.2$ to $b,w_2$ | $-2,\ 1.5,\ 0.7$ |
| (0,0) | $-2,\ 1.5,\ 0.7$ | $-2$ | −1 | +1 | $+1.2$ to $b$ only | $\mathbf{-0.8,\ 1.5,\ 0.7}$ |

**After one epoch:** $b=-0.8$, $w_1=1.5$, $w_2=0.7$. A weight does not change when its input is 0.

**The official key is different.** It writes $-2+1.2=0.8$. The correct value is $-0.8$, so its later rows and its final $b=0.8$ are wrong. See section 3.

**About the threshold 0.5:** the paper gives a threshold and also a bias. If you fire only when $z\ge0.5$, all four outputs stay the same here. Write which rule you use.

</div></details>

**Q8. (2023-24 Regular, Q1, 5 marks)** Given a truth table, design a perceptron and find the weights and threshold of the perceptron. [5]

| $x_1$ | $x_2$ | $y$ |
|---|---|---|
| 0 | 0 | 1 |
| 1 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 1 | 0 |

<details class="ans"><summary>Show answer</summary><div>

This is **NOR**: 1 only when both inputs are 0.

**Inequalities** (output 1 if $z=w_1x_1+w_2x_2+b\ge0$):

| Row | Needs |
|---|---|
| (0,0) → 1 | $b\ge0$ |
| (1,0) → 0 | $w_1+b<0$ |
| (0,1) → 0 | $w_2+b<0$ |
| (1,1) → 0 | $w_1+w_2+b<0$ |

So both weights must be negative and bigger in size than $b$. Choose $\mathbf{b=0.5,\ w_1=w_2=-1}$.

**Check:** $0.5,\ -0.5,\ -0.5,\ -1.5$ → $1,0,0,0$ ✓. As a threshold: fire if $-x_1-x_2\ge-0.5$, so the threshold is $-0.5$.

**The key uses** $w_0=w_1=w_2=-1$. That is right only after changing 0 to −1 in the inputs, which the key does in its table. With 0/1 inputs, $(0,0)$ gives $-1$ and fails. If you use $-1/+1$ inputs, say so.

</div></details>

**Q9. (2023-24 Regular, Q2, 5 marks)** Construct an MLP for the given boolean expression. What is the depth and width of the MLP? [5]

| A | B | C | D | Y |
|---|---|---|---|---|
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 |

<details class="ans"><summary>Show answer</summary><div>

**Step 1: One AND term per row.** A bar means NOT.

$$Y=A\bar BC\bar D+ABC\bar D+A\bar B\bar CD+A\bar BCD+A\bar B\bar C\bar D$$

**Step 2: One hidden neuron per term.** Weight $+1$ for a plain letter, $-1$ for a barred letter, bias $=0.5-(\text{number of plain letters})$.

| Neuron | Term | Weights $A,B,C,D$ | Bias |
|---|---|---|---|
| $h_1$ | $A\bar BC\bar D$ | $1,-1,1,-1$ | $-1.5$ |
| $h_2$ | $ABC\bar D$ | $1,1,1,-1$ | $-2.5$ |
| $h_3$ | $A\bar B\bar CD$ | $1,-1,-1,1$ | $-1.5$ |
| $h_4$ | $A\bar BCD$ | $1,-1,1,1$ | $-2.5$ |
| $h_5$ | $A\bar B\bar C\bar D$ | $1,-1,-1,-1$ | $-0.5$ |

**Step 3: Output is OR.** All weights 1, bias $-0.5$.

{{net: 4,5,1 | A B C D, 5 AND neurons, OR}}

**Depth = 2** (hidden and output layers). **Width = 5** (hidden neurons).

**Extra:** the expression simplifies to $A\bar B+AC\bar D$, so 2 hidden neurons are enough. The marking scheme expects 5, so give 5 and mention this in one line.

</div></details>

**Q10. (2023-24 Regular, Q3, 5 marks)** Find the number of layers and number of perceptrons required for an MLP that can be used for computing the XOR of 6 parameters. Draw the MLP network. If a single hidden layer is used, how many perceptrons will be required? [5]

<details class="ans"><summary>Show answer</summary><div>

**Step 1: One 2-input XOR** needs **3 perceptrons** in **2 layers** (OR, NAND, then AND).

**Step 2: Combine in pairs, like a knockout tournament.** 6 inputs need $6-1=5$ XOR blocks.

- Perceptrons: $3(n-1)=3\times5=\mathbf{15}$.
- Rounds: $\lceil\log_26\rceil=3$ (6 → 3 → 2 → 1). Each has 2 layers: $2\times3=\mathbf{6\ layers}$.

**Step 3: Draw it as blocks.** $(A,B)\to p$, $(C,D)\to q$, $(E,F)\to r$. Then $(p,q)\to s$. Then $(s,r)\to y$. Each arrow is one 3-perceptron XOR block.

**Step 4: Single hidden layer.** One hidden neuron for each input row whose answer is 1. Half of the $2^6=64$ rows: $2^{n-1}=2^5=\mathbf{32}$ hidden perceptrons (plus 1 output).

**Point to make:** depth needs 15, a single layer needs 32. This is why deep beats wide.

</div></details>

**Q11. (2023-24 Makeup, Q3, 6 marks)** Construct an MLP for the given complex decision boundary. [6]

<div class="net plot"><svg viewBox="0 0 240 200" role="img" aria-label="Rectangle with corners P(4,6), Q(7,6), R(7,2), S(4,2)"><path d="M70 40H170V155H70Z"/><text x="70" y="28">P(4, 6)</text><text x="170" y="28">Q(7, 6)</text><text x="70" y="178">S(4, 2)</text><text x="170" y="178">R(7, 2)</text></svg></div>

<details class="ans"><summary>Show answer</summary><div>

**Step 1: Four sides, four lines.** Inside means all four are true.

| Side | Line | Inside means | Hidden neuron $z$ |
|---|---|---|---|
| PQ (top) | $x_2=6$ | $x_2\le6$ | $h_1:\ -x_2+6$ |
| SR (bottom) | $x_2=2$ | $x_2\ge2$ | $h_2:\ x_2-2$ |
| PS (left) | $x_1=4$ | $x_1\ge4$ | $h_3:\ x_1-4$ |
| QR (right) | $x_1=7$ | $x_1\le7$ | $h_4:\ -x_1+7$ |

**Step 2: Output is AND of the four.** Weights 1, bias $-3.5$: it fires only when all four are 1.

{{net: 2,4,1 | x1 and x2, 4 sides, AND}}

**Check.** Centre $(5,4)$: $h=1,1,1,1$, $z=0.5$, output 1 ✓. Outside $(8,4)$: $h_4:\ -8+7=-1\to0$, $z=3-3.5=-0.5$, output 0 ✓.

**Rule to remember:** one hidden neuron per side, then AND.

</div></details>

### 3. Linear regression and gradient descent (Topic 3)

**What the words mean**

| Word | Simple meaning |
|---|---|
| **Gradient $g$** | The slope of the loss for a weight. It points uphill, so we subtract it. |
| **Update rule** | $w_{new}=w-\eta g$. |
| **Batch GD** | Use the average gradient of **all** samples, then one update. |
| **SGD** | Use **one** sample per update. |
| **Mini-batch GD** | Use the average of a **small group**. |
| **Residual** | Prediction minus actual, $\hat y-y$. |
| **Convergence** | Training has settled. More steps change almost nothing. |

**Q12. (19 September 2026, Q2, 6 marks)** A CNN is trained using the weight update rule [6 Marks]

$$w_{new}=w-\eta g.$$

Given $w=0.80$, $\eta=0.10$ and

$$g_1=0.40,\quad g_2=0.60,\quad g_3=0.20,\quad g_4=0.80,$$

(a) Calculate the batch gradient descent and updated weight using all four samples. [2]

(b) Calculate the updated weight using SGD with $g_1$. [1]

(c) For a mini-batch containing Samples 1 and 2, calculate the average gradient and updated weight. [2]

(d) State one advantage of Mini-Batch GD over SGD for CNN training. [1]

<details class="ans"><summary>Show answer</summary><div>

**(a) Batch.** Average first, then update.

$$\bar g=\frac{0.40+0.60+0.20+0.80}{4}=\frac{2.0}{4}=0.50$$

$$w=0.80-0.10\times0.50=\mathbf{0.75}$$

**(b) SGD.** $w=0.80-0.10\times0.40=\mathbf{0.76}$.

**(c) Mini-batch.** $\bar g=\dfrac{0.40+0.60}2=0.50$, so $w=0.80-0.10\times0.50=\mathbf{0.75}$.

**(d)** The average of several samples is **less noisy**, so training is more stable. It also uses the GPU well, because many images are processed together.

**Notice:** (a) and (c) are equal only because these numbers happen to have the same average.

</div></details>

**Q13. (26 September 2026, Q3a and b, 2 marks)** A research team is training a deep neural network for industrial anomaly detection. During experimentation, they evaluate different optimization strategies and activation functions. Consider a network parameter

$$w=1.20$$

with learning rate

$$\eta=0.05$$

The gradients computed from four training samples are:

$$g_1=0.30,\quad g_2=0.50,\quad g_3=0.40,\quad g_4=0.60$$

The parameter update rule is

$$w_{new}=w-\eta g$$

The Sigmoid activation function is defined as

$$\sigma(z)=\frac1{1+e^{-z}}$$

and the ReLU activation function is defined as

$$f(z)=\max(0,z)$$

[1+1+2+2=6 Marks]

(a) Using only the first sample gradient $g_1$, calculate the updated weight using Stochastic Gradient Descent (SGD).

(b) Using a Mini-Batch consisting of Samples 1 and 2, calculate the mini-batch gradient and updated weight. Briefly comment on why Mini-Batch GD is preferred in modern DNN training.

*(Parts (c) and (d) of this question are in Q35.)*

<details class="ans"><summary>Show answer</summary><div>

**(a)** $w=1.20-0.05\times0.30=1.20-0.015=\mathbf{1.185}$.

**(b)** $\bar g=(0.30+0.50)/2=0.40$. $w=1.20-0.05\times0.40=1.20-0.02=\mathbf{1.18}$.

**Why preferred:** less noise than SGD, many more updates than batch GD, and fast on GPUs because the matrix work is done together.

</div></details>

**Q14. (June 2026 Set 1, Q4, 5 marks)** A Deep Neural Network is being trained to predict house prices based on three features: [5 Marks]

X1 — Area of the House (sq. ft.),X2 — Number of Bedrooms<br>
X3 — Distance from City Center (km)

After one forward pass and backpropagation on a batch of training samples, the computed gradient is: $\nabla$J = [10, 40, 8, 20],

Input vector X(after normalisation) = [ 1, 0.6, 0.2, 0.3]

The current weights (including bias w₀) are: W=[w₀, w₁, w₂, w₃]=[10, 5, 3, 7]

i) Perform one gradient descent weight update using $\alpha$=0.001. Show the updated value of all four weights with complete calculations.

ii) Repeat the weight update from the same initial weights using $\alpha$=0.9. Show all four updated weight values.

iii).Which learning rate produces a larger weight update?

iv).What potential problems arise when using a very large learning rate?

v). Discuss all possible convergence criteria of Gradient descent computations

<details class="ans"><summary>Show answer</summary><div>

**The gradient is already given, so $X$ is not needed.** Do not multiply by $X$ again. Use $w_{new}=w-\alpha g$ for each weight.

| | Old | $g$ | (i) $\alpha=0.001$ | (ii) $\alpha=0.9$ |
|---|---|---|---|---|
| $w_0$ | 10 | 10 | $10-0.01=\mathbf{9.99}$ | $10-9=\mathbf{1}$ |
| $w_1$ | 5 | 40 | $5-0.04=\mathbf{4.96}$ | $5-36=\mathbf{-31}$ |
| $w_2$ | 3 | 8 | $3-0.008=\mathbf{2.992}$ | $3-7.2=\mathbf{-4.2}$ |
| $w_3$ | 7 | 20 | $7-0.02=\mathbf{6.98}$ | $7-18=\mathbf{-11}$ |

**(iii)** $\alpha=0.9$. Its steps are 900 times larger ($0.9/0.001$).

**(iv)** It jumps over the minimum. The loss goes up and down (oscillates), or grows without limit (diverges) and becomes NaN. Here $w_1$ jumped from 5 to −31 in one step.

**(v) Stop when any one of these is true:**

1. The gradient is almost zero: $\lVert\nabla J\rVert<\varepsilon$, for example $10^{-4}$.
2. The loss stops changing: $\lvert J^{(t)}-J^{(t-1)}\rvert<\varepsilon$.
3. The weights stop changing.
4. The maximum number of epochs is reached.
5. The validation loss starts to rise (early stopping).

</div></details>

**Q15. (March 2026, Q4, 6 marks)** Given data: (1,2), (2,5), (4,11), (5,14). (02+02+02=06Marks)

$$\text{Model: }\hat y=w_0+w_1x$$

$$\text{Loss: }J=\frac1{2N}\sum(y-\hat y)^2$$

$\eta$=0.05,w0=1,w1=−1

(a) Compute gradient at initialization.

(b) Perform one batch update. (Show intermediate residual computation clearly.)

(c) Find optimal weights using normal equations and state whether the first update moves toward optimum.

<details class="ans"><summary>Show answer</summary><div>

**(a) Step 1: Predictions and residuals.** $\hat y=1-x$, $e=\hat y-y$.

| $x$ | $y$ | $\hat y$ | $e$ | $e\cdot x$ |
|---|---|---|---|---|
| 1 | 2 | 0 | −2 | −2 |
| 2 | 5 | −1 | −6 | −12 |
| 4 | 11 | −3 | −14 | −56 |
| 5 | 14 | −4 | −18 | −90 |
| | | **Sum** | **−40** | **−160** |

**Step 2: Gradient** (divide by $N=4$):

$$\frac{\partial J}{\partial w_0}=\frac{-40}{4}=\mathbf{-10},\qquad\frac{\partial J}{\partial w_1}=\frac{-160}{4}=\mathbf{-40}$$

**(b) Update.**

$$w_0=1-0.05(-10)=\mathbf{1.5},\qquad w_1=-1-0.05(-40)=\mathbf{1}$$

**(c) Normal equations.** $\sum x=12$, $\sum x^2=46$, $\sum y=32$, $\sum xy=2+10+44+70=126$.

$$\begin{bmatrix}4&12\\12&46\end{bmatrix}\begin{bmatrix}w_0\\w_1\end{bmatrix}=\begin{bmatrix}32\\126\end{bmatrix}$$

Determinant $=4\times46-12^2=184-144=40$.

$$w_0=\frac{46\times32-12\times126}{40}=\frac{1472-1512}{40}=\mathbf{-1},\qquad w_1=\frac{4\times126-12\times32}{40}=\frac{504-384}{40}=\mathbf{3}$$

The best line is $\hat y=-1+3x$. It fits all four points exactly.

**Does the update move toward it?** Compare the loss. Start: $J=(4+36+196+324)/8=\mathbf{70}$. After: predictions $2.5,3.5,5.5,6.5$, errors $0.5,-1.5,-5.5,-7.5$, $J=89/8=\mathbf{11.125}$. So **yes**: the loss fell a lot and $w_1$ went from −1 to 1, toward 3.

**Honest detail:** $w_0$ went from 1 to 1.5, away from −1 for now. At this point the errors are all negative, so both weights rise. Later steps bring $w_0$ down.

</div></details>

**Q16. (2023-24 Makeup, Q4, 4 marks)** Find the minimum value of $p$ for the equation $t=(2p+3)^2$ using SGD. Assume the initial value of $p$ as 6 and learning rate as 0.1. Do 3 iterations. [4]

<details class="ans"><summary>Show answer</summary><div>

**Step 1: Derivative** (chain rule): $\dfrac{dt}{dp}=2(2p+3)\times2=8p+12$.

**Step 2: Repeat $p\leftarrow p-0.1(8p+12)$.**

| Iteration | $p$ | $8p+12$ | New $p$ |
|---|---|---|---|
| 1 | 6 | 60 | $6-6=\mathbf{0}$ |
| 2 | 0 | 12 | $0-1.2=\mathbf{-1.2}$ |
| 3 | −1.2 | 2.4 | $-1.2-0.24=\mathbf{-1.44}$ |

**Check:** the true minimum is where $2p+3=0$, so $p=-1.5$ and $t=0$. We are close.

</div></details>

**Q17. (2023-24 Regular, Q6, 5 marks)** Given an error surface,

$$E(p,q,r)=3p^3+3q^2+4r+5$$

compute the optimal value of learning rate that will minimize the error surface, the largest learning rate for convergence and smallest learning rate for divergence. [5]

<details class="ans"><summary>Show answer</summary><div>

**The rule.** For a bowl-shaped (quadratic) error, the best learning rate for one weight is 1 ÷ its **second derivative**:

$$\eta_{opt}=\frac1{\partial^2E/\partial w^2},\qquad\text{it converges for }\eta<2\,\eta_{opt},\qquad\text{it diverges for }\eta>2\,\eta_{opt}$$

With several weights and one common $\eta$, the steepest direction decides, so take the smallest value.

**What the official key does.** It takes "slopes" $9p$, $6q$, $4$, and gets $\eta_p=\frac19$, $\eta_q=\frac16$, $\eta_r=\frac14$.

- Optimal: $\min=\mathbf{1/9}\approx0.11$.
- Largest for convergence: $2/9\approx0.22$.
- Diverges above $2/9\approx0.22$.

**Be careful: the question has a problem.** The derivative of $3p^3$ is $9p^2$, not $9p$, and $4r$ is a straight line, so it has no minimum and no second derivative. If the term was meant to be $3p^2$, then both second derivatives are 6, so the optimal is $1/6$ and the limit is $1/3$.

**In the exam:** write the rule, state your assumption, then compute.

</div></details>

**Q18. (2023-24 Makeup, Q6, 5 marks)** Given an error surface, compute the value that minimizes the error with respect to $(w_1,w_2,w_3)$. Compute the minimum possible value of error. [5]

$$E(w_1,w_2,w_3)=(w_1-w_2)^3-2(w_1^2-w_2)+w_1^2+w_2^2$$

<details class="ans"><summary>Show answer</summary><div>

**Step 1: Set each slope to 0.**

$$\frac{\partial E}{\partial w_1}=3(w_1-w_2)^2-2w_1=0\qquad\frac{\partial E}{\partial w_2}=-3(w_1-w_2)^2+2w_2+2=0\qquad\frac{\partial E}{\partial w_3}=0$$

**Step 2: Add the first two.** The squares cancel: $-2w_1+2w_2+2=0$, so $w_1-w_2=1$.

**Step 3: Put it back.** $3(1)^2-2w_1=0$, so $w_1=\mathbf{1.5}$ and $w_2=\mathbf{0.5}$. $E$ does not contain $w_3$, so $w_3$ can be anything.

**Step 4: Value.** $E=1-2(2.25-0.5)+2.25+0.25=1-3.5+2.5=\mathbf{0}$.

**This is what the marking scheme wants:** equations, set to zero, solve. The key stops before the numbers.

**One extra line for a strong answer:** this point is a **saddle**, not a true minimum. The second-derivative matrix is $\begin{bmatrix}4&-6\\-6&8\end{bmatrix}$ with determinant $32-36=-4<0$. The cubic term can go to $-\infty$, so $E$ has no lowest value.

</div></details>

### 4. Linear networks for classification (Topic 4)

**What the words mean**

| Word | Simple meaning |
|---|---|
| **Logit $z$** | The raw score of a class, before softmax or sigmoid. Any number. |
| **Sigmoid** | $\sigma(z)=\frac1{1+e^{-z}}$. Turns one score into one probability. |
| **Softmax** | Turns many scores into probabilities that add to 1. |
| **One-hot** | A list with 1 at the true class and 0 elsewhere. |
| **Cross-entropy** | $-\ln(\text{probability given to the true class})$. |
| **Threshold** | Say "positive" if the probability is at or above this value. |
| **Precision, recall** | Precision: of those I called positive, how many were right. Recall (= TPR = sensitivity): of the real positives, how many I found. |

**Use $\ln$ (natural log)** on the calculator for cross-entropy, not $\log_{10}$.

**Q19. (19 September 2026, Q4, 6 marks)** A three-class neural network produces the following logits for one training [6 Marks] example:

$$\mathbf z=[2.0,\ 1.0,\ 0.0].$$

The Softmax function is defined as

$$P_i=\frac{e^{z_i}}{\sum_{j=1}^3e^{z_j}}.$$

The true class is class 1 and the cross-entropy loss is

$$L=-\log P_1.$$

(a) Calculate the Softmax probabilities $P_1,P_2,P_3$, rounded to three decimal places. [2]

(b) Calculate the cross-entropy loss for this example. [1]

(c) Using the result

$$\frac{\partial L}{\partial z_i}=P_i-y_i,$$

where $y_i$ is the one-hot encoded target, calculate the gradient of the loss with respect to all three logits. [2]

(d) If the learning rate is $\eta=0.1$, state whether $z_1$ will increase or decrease after one gradient-descent update and justify your answer. [1]

<details class="ans"><summary>Show answer</summary><div>

**(a) Exponentials, sum, divide.**

| Class | $z$ | $e^z$ | $P=e^z/11.107$ |
|---|---|---|---|
| 1 | 2 | 7.389 | **0.665** |
| 2 | 1 | 2.718 | **0.245** |
| 3 | 0 | 1.000 | **0.090** |
| Sum | | 11.107 | 1.000 ✓ |

**(b)** $L=-\ln(0.665)=\mathbf{0.408}$.

**(c)** One-hot target $y=[1,0,0]$.

$$P-y=[0.665-1,\ 0.245-0,\ 0.090-0]=\mathbf{[-0.335,\ 0.245,\ 0.090]}$$

**Check:** they add to 0. They always do.

**(d)** $z_1=2.0-0.1\times(-0.335)=2.0335$. It **increases**. The gradient is negative and we subtract it. This makes sense: class 1 is correct, so its score should go up.

</div></details>

**Q20. (June 2026 Set 1, Q6, 5 marks)** A Medical Diagnostic System classifies patient reports into 4 disease categories: Diabetes, Hypertension, Asthma, and Healthy. For a given patient's test report, the network produces the following logit scores: Z= [1.6, 3.0, −0.5, −0.9] [5 Marks]

Class Order: [Diabetes, Hypertension, Asthma, Healthy]

a) Compute the Softmax probability for each disease category.

b) The true diagnosis for this patient is "Hypertension" (2nd class). Compute the Cross-Entropy Loss

c) The Fully Connected Neural Network(FCNN) for this diagnostic system has the following architecture (biases excluded): Compute the total trainable weights

Input Features: 30<br>
Hidden Layer 1: 20 neurons<br>
Hidden Layer 2: 12 neurons<br>
Output Layer: 4 neurons

<details class="ans"><summary>Show answer</summary><div>

**(a)**

| Class | $z$ | $e^z$ | $\hat y$ |
|---|---|---|---|
| Diabetes | 1.6 | 4.953 | **0.190** |
| Hypertension | 3.0 | 20.086 | **0.771** |
| Asthma | −0.5 | 0.607 | **0.023** |
| Healthy | −0.9 | 0.407 | **0.016** |
| Sum | | 26.052 | 1.000 ✓ |

**(b)** $L=-\ln(0.771)=\mathbf{0.260}$. A small loss: the model is right and fairly sure.

**(c)** Multiply neighbours, then add: $30\times20+20\times12+12\times4=600+240+48=\mathbf{888}$.

</div></details>

**Q21. (June 2026 Set 2, Q5, 5 marks)** You are developing an Image Recognition Classifier capable of identifying 5 object categories: Cat, Dog, Car, Bird, and Horse. For a given input image, your neural network produces the following raw logit scores at the output layer: [5 Marks]

Z = [2.5, 0.3, −1.2, 3.1, 0.7]

Class Order: [Cat, Dog, Car, Bird, Horse]

a). Using the Softmax activation function, compute the predicted probability distribution $\hat y$ for each class. Round your answers to two decimal places.

b). The true class label for this image is "Bird" (4th class). Compute the Cross-Entropy Loss.

c). Design a Fully Connected Neural Network (FCNN) for this 5-class image recognition problem with the following specifications and also compute the total number of trainable weights in ths=is network.

Input Features: 20<br>
Hidden Layer 1: 15 neurons<br>
Hidden Layer 2: 10 neurons<br>
Output Layer: 5 neurons<br>
Biases excluded

<details class="ans"><summary>Show answer</summary><div>

**(a)**

| Class | $z$ | $e^z$ | $\hat y$ |
|---|---|---|---|
| Cat | 2.5 | 12.182 | **0.32** |
| Dog | 0.3 | 1.350 | **0.04** |
| Car | −1.2 | 0.301 | **0.01** |
| Bird | 3.1 | 22.198 | **0.58** |
| Horse | 0.7 | 2.014 | **0.05** |
| Sum | | 38.045 | 1.00 ✓ |

Prediction: Bird.

**(b)** $L=-\ln(0.5835)=\mathbf{0.54}$. (With the rounded 0.58 you get 0.545. Both are fine.)

**(c)**

{{net: 20,15,10,5 | Input, Hidden 1 (ReLU), Hidden 2 (ReLU), Output (softmax)}}

$20\times15+15\times10+10\times5=300+150+50=\mathbf{500}$ weights.

</div></details>

**Q22. (March 2026, Q1, 6 marks)** A binary classification model produces the following outputs for 10 observations: (02+02+02=06Marks)

Predicted Probabilities: 0.90, 0.80, 0.70, 0.60, 0.55, 0.40, 0.30, 0.20, 0.10, 0.05

True Class Labels: 1, 1, 0, 0, 1, 0, 0, 0, 0, 0

(a) At threshold = 0.50, compute the confusion matrix, Precision, Recall, and F1-score.

(b) At threshold = 0.30, compute the confusion matrix, Precision, Recall, and F1-score.

(c) Which threshold is preferable and why for (i) credit risk and (ii) disease detection? Briefly justify why 0.50 may not be optimal in imbalanced data.

<details class="ans"><summary>Show answer</summary><div>

There are 3 real positives (rows 1, 2, 5) and 7 negatives.

**(a) Threshold 0.50.** Predicted positive: the first 5 rows. Of these, rows 1, 2, 5 are right and rows 3, 4 are wrong.

| | Predicted 1 | Predicted 0 |
|---|---|---|
| **Actual 1** | TP = 3 | FN = 0 |
| **Actual 0** | FP = 2 | TN = 5 |

Precision $=3/5=\mathbf{0.60}$. Recall $=3/3=\mathbf{1.00}$. $F_1=\dfrac{2(0.6)(1)}{0.6+1}=\mathbf{0.75}$.

**(b) Threshold 0.30.** Predicted positive: the first 7 rows (0.30 counts, because the rule is $\ge$).

| | Predicted 1 | Predicted 0 |
|---|---|---|
| **Actual 1** | TP = 3 | FN = 0 |
| **Actual 0** | FP = 4 | TN = 3 |

Precision $=3/7=\mathbf{0.43}$. Recall $=\mathbf{1.00}$. $F_1=\dfrac{2(3)}{2(3)+4+0}=\mathbf{0.60}$.

**(c)** On this data, 0.50 is better: the same recall with fewer false alarms. In general:

- **(i) Credit risk:** 0.50 (or higher). A false alarm refuses a good customer, so precision matters. If missing a defaulter costs more, lower it. State what "positive" means.
- **(ii) Disease detection:** the **lower** threshold, 0.30. Missing a sick patient is worse than an extra test, so recall matters.

**Why 0.50 may be wrong when data is imbalanced:** the rare class gets low probabilities, so many real positives stay under 0.50 and are missed. Choose the threshold on validation data, using F1 or the cost of each error.

</div></details>

**Q23. (2023-24 Makeup, Q2, 5 marks)** Derive the equation for the derivative of categorical cross-entropy loss $L$ with respect to the weighted sum $Z$, for a three-class classification problem. Assume single hidden layer and $d$ input neurons. [5]

<details class="ans"><summary>Show answer</summary><div>

**Step 1: The two formulas.**

$$\hat y_k=\frac{e^{z_k}}{\sum_{j=1}^3e^{z_j}},\qquad L=-\sum_{i=1}^{3}y_i\ln\hat y_i$$

**Step 2: Chain rule.** Changing $z_k$ changes **all three** outputs, because they share the bottom sum. So add three paths:

$$\frac{\partial L}{\partial z_k}=\sum_{i=1}^3\frac{\partial L}{\partial\hat y_i}\cdot\frac{\partial\hat y_i}{\partial z_k}$$

**Step 3: The pieces.**

$$\frac{\partial L}{\partial\hat y_i}=-\frac{y_i}{\hat y_i},\qquad\frac{\partial\hat y_i}{\partial z_k}=\begin{cases}\hat y_k(1-\hat y_k)&i=k\\-\hat y_i\hat y_k&i\ne k\end{cases}$$

**Step 4: Put together.** The $\hat y_i$ cancels each time.

$$\frac{\partial L}{\partial z_k}=-y_k(1-\hat y_k)+\sum_{i\ne k}y_i\hat y_k=-y_k+\hat y_k\underbrace{(y_1+y_2+y_3)}_{=1}$$

$$\boxed{\frac{\partial L}{\partial z_k}=\hat y_k-y_k}$$

**The official key stops at $-y_k(1-\hat y_k)$.** That uses only the path $i=k$. It is correct only for the true class ($y_k=1$, where both give $\hat y_k-1$). For the other classes it gives 0, but the correct value is $\hat y_k$. The full answer is $\hat y_k-y_k$, which the September 2026 paper prints.

</div></details>

**Q24. (2023-24 Regular, Q4, 5 marks)** Derive the equation for the derivative of binary cross entropy loss $L$ with respect to the weighted sum $Z$, assuming activation $a=\sigma(Z)$ and the loss $L$ is computed from this activation $A$. [5]

<details class="ans"><summary>Show answer</summary><div>

**Step 1.** $L=-[Y\ln A+(1-Y)\ln(1-A)]$.

**Step 2: Chain rule.** $\dfrac{\partial L}{\partial Z}=\dfrac{\partial L}{\partial A}\cdot\dfrac{\partial A}{\partial Z}$.

**Step 3: First piece.** $\dfrac{\partial L}{\partial A}=-\dfrac YA+\dfrac{1-Y}{1-A}=\dfrac{A-Y}{A(1-A)}$.

**Step 4: Second piece.** $\dfrac{\partial A}{\partial Z}=A(1-A)$.

**Step 5: Multiply.** $A(1-A)$ cancels:

$$\boxed{\frac{\partial L}{\partial Z}=A-Y}$$

**The same proof was asked again on 26 September 2026 (Q1b).** Learn it.

</div></details>

### 5. Deep feedforward networks (Topic 5)

**What the words mean**

| Word | Simple meaning |
|---|---|
| **Forward pass** | From input to prediction, one layer at a time: $z$, then activation, then the next layer. |
| **Backpropagation** | From the loss back to the weights, using the chain rule. |
| **$\delta$ (delta)** | The error of a neuron: how much the loss changes when its $z$ changes. |
| **Gradient of a weight** | ($\delta$ of the neuron it goes **into**) × (the value it **carries**). |
| **Dead ReLU** | A neuron with $z\le0$. Its output is 0 and its gradient is 0. |
| **Trainable parameters** | All weights and biases. |
| **Vanishing, exploding gradient** | The gradient becomes almost 0, or huge, as it goes back through many layers. |

**Q25. (26 September 2026, Q1, 6 marks)** A manufacturing company is developing a neural-network-based predictive maintenance system to estimate the probability of machine failure from two normalized sensor measurements. For one training sample, the input vector and target output are

$$\mathbf x=\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0.6\\0.2\end{bmatrix},\qquad y=1.$$

The feedforward neural network contains:

• two input neurons,<br>
• two Sigmoid neurons in one hidden layer, and<br>
• one Sigmoid output neuron.

The input-to-hidden and hidden-to-output weights are

$$W^{(1)}=\begin{bmatrix}0.4&-0.5\\0.3&0.2\end{bmatrix},\qquad W^{(2)}=\begin{bmatrix}0.7\\-0.4\end{bmatrix}.$$

The hidden-layer and output-layer biases are

$$\mathbf b^{(1)}=\begin{bmatrix}0\\0\end{bmatrix},\qquad b^{(2)}=0.$$

Use the column-vector convention and the following equations:

$$\mathbf z^{(1)}=\left(W^{(1)}\right)^T\mathbf x+\mathbf b^{(1)},\qquad\mathbf a^{(1)}=\sigma\left(\mathbf z^{(1)}\right),$$

$$z^{(2)}=\left(W^{(2)}\right)^T\mathbf a^{(1)}+b^{(2)},\qquad\hat y=\sigma\left(z^{(2)}\right),$$

where

$$\sigma(z)=\frac1{1+e^{-z}},\qquad\sigma'(z)=\sigma(z)\,(1-\sigma(z)).$$

The network uses the Binary Cross-Entropy loss

$$L=-\left[y\ln(\hat y)+(1-y)\ln(1-\hat y)\right]$$

and the learning rate is

$$\eta=0.1.$$

[2+2+2=6 Marks]

(a) Perform the complete forward propagation and calculate

$$\mathbf z^{(1)},\quad\mathbf a^{(1)},\quad z^{(2)},\quad\hat y,\quad L.$$

Round Sigmoid activations and the loss to two decimal places.

(b) Starting from the Binary Cross-Entropy loss, use the chain rule to show that the output-layer error term simplifies to

$$\delta^{(2)}=\frac{\partial L}{\partial z^{(2)}}=\hat y-y.$$

Hence, derive an expression for the gradient of the loss with respect to the hidden-to-output weights:

$$\frac{\partial L}{\partial W^{(2)}}.$$

(c) Numerically calculate

$$\delta^{(2)},\qquad\frac{\partial L}{\partial W^{(2)}}$$

Round the gradient values to two decimal places.

<details class="ans"><summary>Show answer</summary><div>

**Watch the transpose.** $(W^{(1)})^T$ means: hidden neuron 1 uses **column 1** (0.4, 0.3), and neuron 2 uses **column 2** (−0.5, 0.2).

{{net: 2,2,1 | x = 0.6 and 0.2, Hidden (sigmoid), Output (sigmoid)}}

**(a) Step 1: Hidden net inputs.**

$$z_1=0.4(0.6)+0.3(0.2)=0.24+0.06=\mathbf{0.30}$$
$$z_2=-0.5(0.6)+0.2(0.2)=-0.30+0.04=\mathbf{-0.26}$$

**Step 2: Sigmoid.** $a_1=\sigma(0.30)=0.574\approx\mathbf{0.57}$. $a_2=\sigma(-0.26)=0.435\approx\mathbf{0.44}$.

**Step 3: Output.** $z^{(2)}=0.7(0.574)-0.4(0.435)=0.402-0.174=\mathbf{0.23}$. $\hat y=\sigma(0.228)=0.557\approx\mathbf{0.56}$.

**Step 4: Loss.** $y=1$, so $L=-\ln(0.557)=\mathbf{0.59}$. (If you use the rounded 0.56 you get 0.58. That is fine.)

**(b)** Chain rule:

$$\delta^{(2)}=\frac{\partial L}{\partial\hat y}\cdot\frac{\partial\hat y}{\partial z^{(2)}}=\frac{\hat y-y}{\hat y(1-\hat y)}\cdot\hat y(1-\hat y)=\hat y-y$$

The first piece comes from $-\frac y{\hat y}+\frac{1-y}{1-\hat y}$. (Full steps are in Q24.)

Next, $z^{(2)}=w_1a_1+w_2a_2+b$, so $\partial z^{(2)}/\partial w_j=a_j$. Therefore:

$$\boxed{\frac{\partial L}{\partial W^{(2)}}=\delta^{(2)}\,a^{(1)}=(\hat y-y)\,a^{(1)}}$$

**(c)** $\delta^{(2)}=0.557-1=\mathbf{-0.44}$.

$$\frac{\partial L}{\partial W^{(2)}}=-0.443\begin{bmatrix}0.574\\0.435\end{bmatrix}=\begin{bmatrix}\mathbf{-0.25}\\\mathbf{-0.19}\end{bmatrix}$$

**Meaning:** both gradients are negative, so both weights go **up** after an update: $0.7+0.025=0.725$ and $-0.4+0.019=-0.381$. That raises $\hat y$ toward 1.

</div></details>

**Q26. (March 2026, Q3, 8 marks)** Consider a 2-layer neural network: (02+02+02+02=08 Marks)

2 inputs → 3 hidden units (ReLU) → 2 outputs (Sigmoid).

Given a single input x and parameters W[1], b[1], W[2], b[2], perform one complete forward and backward pass for a single training example.

Input: x = [1.0, 0.5]^T, Target: y = [1, 0]^T, Hidden activation: ReLU; Output activation: Sigmoid, Loss: Binary Cross-Entropy (BCE)

Parameters: W[1] = [[0.5, 0.2], [-0.3, 0.8], [0.1, -0.4]] (shape 3×2), b[1] = [0.1, -0.2, 0.3]^T (shape 3×1)

W[2] = [[0.4, -0.1, 0.6], [0.2, 0.7, -0.3]] (shape 2×3), b[2] = [0.2, -0.1]^T (shape 2×1)

a) Compute z[1] = W[1]x + b[1] and a[1] = ReLU(z[1]).

b) Compute z[2] = W[2]a[1] + b[2] and a[2] = σ(z[2]).

c) Using Binary Cross-Entropy loss with a given target y, compute the output-layer error signal δ[2] and gradients dW[2], db[2].

d) Backpropagate to the hidden layer and explain what happens to the gradient for any hidden neuron where z[1] ≤ 0 under ReLU.

<details class="ans"><summary>Show answer</summary><div>

This is **the same example as your Module 5 slides** (slides 3 to 26). Here $W$ is not transposed: each **row** is one neuron.

{{net: 2,3,2 | x = 1 and 0.5, Hidden (ReLU), Output (sigmoid)}}

**(a) Hidden layer.**

| Neuron | $z^{[1]}$ | $a^{[1]}=\max(0,z)$ |
|---|---|---|
| $h_1$ | $0.5(1)+0.2(0.5)+0.1=\mathbf{0.7}$ | **0.7** |
| $h_2$ | $-0.3(1)+0.8(0.5)-0.2=\mathbf{-0.1}$ | **0** (dead) |
| $h_3$ | $0.1(1)-0.4(0.5)+0.3=\mathbf{0.2}$ | **0.2** |

**(b) Output layer.**

$$z_1=0.4(0.7)-0.1(0)+0.6(0.2)+0.2=0.28+0.12+0.2=\mathbf{0.6}$$
$$z_2=0.2(0.7)+0.7(0)-0.3(0.2)-0.1=0.14-0.06-0.1=\mathbf{-0.02}$$

$a^{[2]}=[\sigma(0.6),\sigma(-0.02)]=\mathbf{[0.646,\ 0.495]}$.

**(c) Output error and gradients.**

$$\delta^{[2]}=a^{[2]}-y=\begin{bmatrix}0.646-1\\0.495-0\end{bmatrix}=\begin{bmatrix}\mathbf{-0.354}\\\mathbf{0.495}\end{bmatrix}$$

$dW^{[2]}=\delta^{[2]}(a^{[1]})^T$: each error times each hidden value.

$$dW^{[2]}=\begin{bmatrix}-0.354\times0.7&0&-0.354\times0.2\\0.495\times0.7&0&0.495\times0.2\end{bmatrix}=\begin{bmatrix}-0.248&0&-0.071\\0.347&0&0.099\end{bmatrix}$$

$$db^{[2]}=\delta^{[2]}=\begin{bmatrix}-0.354\\0.495\end{bmatrix}$$

**(d) Send the error back.** First $(W^{[2]})^T\delta^{[2]}$: use the **columns** of $W^{[2]}$.

| Neuron | Error arriving | × ReLU slope | $\delta^{[1]}$ |
|---|---|---|---|
| $h_1$ | $0.4(-0.354)+0.2(0.495)=-0.043$ | 1 | **−0.043** |
| $h_2$ | $-0.1(-0.354)+0.7(0.495)=0.382$ | **0** | **0** |
| $h_3$ | $0.6(-0.354)-0.3(0.495)=-0.361$ | 1 | **−0.361** |

$dW^{[1]}=\delta^{[1]}x^T$:

$$dW^{[1]}=\begin{bmatrix}-0.043&-0.021\\0&0\\-0.361&-0.181\end{bmatrix},\qquad db^{[1]}=\begin{bmatrix}-0.043\\0\\-0.361\end{bmatrix}$$

**When $z^{[1]}\le0$:** the ReLU slope is 0, so the gradient is 0. The error 0.382 arrives but is blocked. Neuron 2 does not learn from this example. If this happens for every example, the neuron never learns again (**dying ReLU**). Fix: Leaky ReLU, a smaller learning rate, or He initialisation.

**Loss, if asked:** adding the two outputs, $L=-\ln0.646-\ln0.505=1.121$. The slides average over the 2 outputs: $0.560$. The error $\delta=a-y$ belongs to the **sum**; with the average, every gradient would be halved. State which one you use.

</div></details>

**Q27. (June 2026 Set 2, Q6, 5 marks)** Consider the following DFNN Architecture. [5 Marks]

{{net: 2,3,1 | x1 and x2, h1 (top) h2 h3, y}}

Inputs: $x_1$ = 0.5, $x_2$ = 0.3 and output: y = 1

Hidden layer weights: $w_{11}$=0.4, $w_{12}$=0.3, $w_{13}$=0.2, $w_{21}$=0.2, $w_{22}$=0.6 , $w_{23}$=0.4

biases: $b_1$=0.1, $b_2$=0.2 , $b_3$=0.1

Output layer weights: $w_{31}$=0.5, $w_{32}$=0.7 , $w_{33}$=0.7 \| bias: $b_4$=0.3

Activation: Sigmoid at each neuron.

a) Compute the predicted value ($\hat y$) of this architecture

b) Calculate Loss by considering MSE as Loss Function

<details class="ans"><summary>Show answer</summary><div>

**Read the names first.** There are 2 inputs and 3 hidden neurons, and a weight $w_{13}$ exists. So the **first number is the input** and the **second is the hidden neuron**. $w_{13}$ goes from $x_1$ to $h_3$. Write this assumption.

{{net: 2,3,1 | x = 0.5 and 0.3, Hidden (sigmoid), Output (sigmoid)}}

**(a) Hidden layer.**

| Neuron | $z$ | $a=\sigma(z)$ |
|---|---|---|
| $h_1$ | $0.4(0.5)+0.2(0.3)+0.1=0.36$ | 0.589 |
| $h_2$ | $0.3(0.5)+0.6(0.3)+0.2=0.53$ | 0.629 |
| $h_3$ | $0.2(0.5)+0.4(0.3)+0.1=0.32$ | 0.579 |

**Output.** $z=0.5(0.589)+0.7(0.629)+0.7(0.579)+0.3=0.295+0.441+0.406+0.3=1.441$.

$$\hat y=\sigma(1.441)=\mathbf{0.809}$$

**(b)** One example, so $\text{MSE}=(y-\hat y)^2=(1-0.809)^2=0.191^2=\mathbf{0.037}$.

If your formula has $\frac12$, the answer is 0.018. Write the formula you use.

</div></details>

**Q28. (June 2026 Set 1, Q3, 5 marks)** Consider the following Python code snippet and answer the questions followed. [5 Marks]

```python
model = Sequential()
model.add(Dense(64, input_dim=30, activation='relu'))
model.add(Dense(32, activation='relu'))
model.add(Dense(1, activation='sigmoid'))

model.compile(loss='binary_crossentropy', optimizer='SGD', metrics=['accuracy'])
model.fit(X_train, y_train, epochs=20, batch_size=16)

test_loss, test_acc = model.evaluate(X_test, y_test)
print(f"Test Loss: {test_loss}, Test Accuracy: {test_acc}")
```

a) Draw the architecture related to the above code snippet

b) Nature of the problem being solved (Binary / Multi-class Classification or Regression)

c) Why is the Sigmoid activation function used in the output layer instead of ReLU or Softmax? Under what condition would you replace Sigmoid with Softmax at the output layer?

d) Calculate the number of trainable parameters (weights + biases) for each layer in the network.

e) Why is binary cross-entropy chosen as the loss function?

f) What does an epoch represent in the training process?

g) Suppose the model outputs a prediction value of 0.73 for a particular instance. Then discuss the inference of the model output.

<details class="ans"><summary>Show answer</summary><div>

**(a)** `Dense(64, input_dim=30)` means 30 inputs going into 64 neurons.

{{net: 30,64,32,1 | Input, Hidden 1 (ReLU), Hidden 2 (ReLU), Output (sigmoid)}}

**(b)** **Binary classification.** One output neuron, sigmoid, binary cross-entropy.

**(c)** Sigmoid gives a value between 0 and 1: $P(y=1)$. ReLU can give 5 or 200, which is not a probability. Softmax on one neuron always gives 1, so it is useless here. Use softmax when there are **3 or more classes that exclude each other**, with one neuron per class.

**(d) (inputs + 1) × neurons.**

| Layer | Working | Parameters |
|---|---|---|
| Hidden 1 | $(30+1)\times64$ | **1,984** |
| Hidden 2 | $(64+1)\times32$ | **2,080** |
| Output | $(32+1)\times1$ | **33** |
| **Total** | | **4,097** |

**(e)** The label is 0 or 1 and the output is a probability. BCE punishes confident wrong answers strongly, and with sigmoid the gradient becomes the simple $\hat y-y$, so learning does not get stuck. MSE with sigmoid has a tiny gradient when the model is very wrong.

**(f)** One full pass through all the training data. Here 20 passes. Each epoch has $N/16$ weight updates.

**(g)** The model gives a 73% probability of class 1. $0.73\ge0.5$, so predict **class 1**. It is only fairly sure. If the truth is 1, the loss is $-\ln0.73=0.31$.

</div></details>

**Q29. (June 2026 Set 2, Q3, 5 marks)** Consider the following Python code snippet to train a deep neural network on the MNIST handwritten digit dataset using Keras: [5 Marks]

```python
from tensorflow.keras.datasets import mnist
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, Flatten
from tensorflow.keras.utils import to_categorical

# Load data
(x_train, y_train), (x_test, y_test) = mnist.load_data()
x_train, x_test = x_train / 255.0, x_test / 255.0
y_train, y_test = to_categorical(y_train, 10), to_categorical(y_test, 10)

# Build model
model = Sequential([
    Flatten(input_shape=(28, 28)),
    Dense(128, activation='relu'),
    Dense(64, activation='relu'),
    Dense(10, activation='softmax')
])

model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])
model.fit(x_train, y_train, epochs=5, batch_size=32, validation_split=0.1)
```

a). First layer of the model is: Flatten (input_shape=(28, 28))

i) What is the role of the Flatten layer in this network?

ii) What is the output shape of the Flatten layer?

b) Why does the output layer have exactly 10 neurons?

c) Why is Softmax the appropriate activation function for this layer?

d) What would the output of this layer look like for a single input image? Give an example.

e) Calculate the total number of trainable parameters in the network layer by layer

<details class="ans"><summary>Show answer</summary><div>

**(a)** It turns the $28\times28$ picture into one long list, because a Dense layer needs a list. Output shape: $28\times28=\mathbf{784}$ (Keras prints `(None, 784)`). It has **0 parameters**.

**(b)** There are 10 classes, the digits 0 to 9. One neuron for each.

**(c)** An image is exactly one digit. Softmax gives 10 probabilities that add to 1. It also matches categorical cross-entropy with one-hot labels.

**(d)** Ten numbers that add to 1. Example: [0.01, 0.01, 0.02, 0.02, 0.01, 0.01, 0.01, 0.88, 0.01, 0.02]. The biggest is at position 7, so the prediction is **digit 7**.

**(e)**

| Layer | Working | Parameters |
|---|---|---|
| Flatten | | 0 |
| Dense 128 | $(784+1)\times128$ | **100,480** |
| Dense 64 | $(128+1)\times64$ | **8,256** |
| Dense 10 | $(64+1)\times10$ | **650** |
| **Total** | | **109,386** |

</div></details>

**Q30. (June 2026 Set 2, Q2, 5 marks)** Design and visualize a Deep Feedforward Neural Network (DFNN) based on the architectural specifications provided below. For each layer in the network, clearly illustrate the connections and compute the total number of trainable parameters. [5 Marks]

| Layer | Nodes / Neurons | Activation Function |
|---|---|---|
| Input Layer | 4 | - |
| Hidden Layer 1 | 6 | ReLU |
| Hidden Layer 2 | 5 | ReLU |
| Hidden Layer 3 | 4 | ReLU |
| Output Layer | 3 | Softmax |

Why is Softmax used at the output layer instead of Sigmoid? Under what condition would Sigmoid be more appropriate at the output layer?

<details class="ans"><summary>Show answer</summary><div>

{{net: 4,6,5,4,3 | Input, ReLU, ReLU, ReLU, Softmax}}

Every neuron connects to every neuron in the next layer.

| Layer | Weights | Biases | Total |
|---|---|---|---|
| 4 → 6 | 24 | 6 | **30** |
| 6 → 5 | 30 | 5 | **35** |
| 5 → 4 | 20 | 4 | **24** |
| 4 → 3 | 12 | 3 | **15** |
| **Total** | 86 | 18 | **104** |

**Softmax:** 3 classes that exclude each other. The outputs compete and add to 1.

**Sigmoid is better when** (1) there are only 2 classes, with 1 output neuron, or (2) one example can have **several labels at once** (multi-label), for example a film that is both action and comedy. Then each output is an independent yes or no.

</div></details>

**Q31. (June 2026 Set 1, Q5, 5 marks)** A Sentiment Classification System is being developed to categorize text inputs into 5 sentiment categories (e.g., Very Positive, Positive, Neutral, Negative, Very Negative). The network is designed with the following specifications: [5 Marks]

• Input Features: 1,000<br>
• Hidden Layer: Single hidden layer with only 8 neurons<br>
• Output Categories: 5

Answer the following:

a). Calculate the total number of trainable parameters in this network, excluding biases. Show your working clearly for each layer transition.

b). After training, the model shows signs of overfitting — performing well on training data but poorly on unseen data. Critically analyze how the following architectural choices are contributing to this problem:

• The narrow width of the hidden layer (only 8 neurons)<br>
• The use of only a single hidden layer (shallow depth)

c). Recommend the most suitable activation function for the hidden layer and the output layer of this architecture. Justify your choice for each, considering the nature of the task (multi-class sentiment classification).

<details class="ans"><summary>Show answer</summary><div>

**(a)** $1000\times8=8000$ and $8\times5=40$. Total $=\mathbf{8040}$.

**(b)**

- **Narrow width (8).** 1,000 words are squeezed through 8 neurons. The network cannot keep many general patterns. It keeps a few shortcuts, such as particular words of the training texts, which do not work on new texts.
- **Single hidden layer.** There is no second level to build "words → phrases → sentiment". It maps words almost directly to labels, so it can memorise word-label pairs and miss meanings such as "not good".

**Say this too, it is the correct theory:** few neurons and few layers normally cause **underfitting**, not overfitting. The real source here is the first layer: 8,000 weights for sparse text, probably with few training examples. So the best fixes are more data, dropout, L2, early stopping and fewer or better input features (embeddings). Then try a balanced network such as 1000-64-32-5 with dropout.

**(c)** Hidden: **ReLU**. Non-linear, fast, slope 1 for positive values, so no vanishing. Output: **softmax**. Five classes that exclude each other, probabilities that add to 1, used with categorical cross-entropy.

</div></details>

**Q32. (June 2026 Set 1, Q1b, 2 marks)** b). A deep learning engineer has proposed the following Architecture for a multi class classification task. Carefully examine the architecture specification given below and validate its design choices, identifying any flaws, inconsistencies, or improvements needed. [2 Marks]

| Layer | Nodes | Activation function |
|---|---|---|
| Input Layer | 8 | - |
| Hidden Layer 1 | 5 | Tanh |
| Hidden Layer 2 | 10 | Sigmoid |
| Hidden Layer 3 | 3 | Tanh |
| Output Layer | 4 | Softmax |

<details class="ans"><summary>Show answer</summary><div>

**Correct:** 4 outputs with softmax is right for 4 classes.

| Flaw | Why it is a problem | Fix |
|---|---|---|
| Sigmoid and tanh in hidden layers | They saturate. Sigmoid's slope is at most 0.25, so gradients vanish. | **ReLU** in all hidden layers |
| Hidden 3 has 3 neurons for 4 classes | A bottleneck: information is squeezed just before the output. | At least 4, better 8 or more |
| Sizes jump 5 → 10 → 3 | No clear shape. Information lost at 5 cannot come back at 10. | A funnel, such as **8 → 16 → 8 → 4** |
| Mixed activations with no reason | Hard to initialise and train. | One activation for all hidden layers |

Improved design: 8 → 16 (ReLU) → 8 (ReLU) → 4 (softmax), categorical cross-entropy, He initialisation.

</div></details>

**Q33. (March 2026, Q5, 5 marks)** You are designing a deep feedforward neural network (DFNN) to predict house prices. (01*5=05 Marks)

Dataset: 500 samples, 20 numerical features, regression task.

Two architectures are tried:

ModelA: 6 hidden layers, 512 units each. Training loss decreases to near zero, validation loss increases significantly.

ModelB: 3 hidden layers, 64, 32, 16 units (funnel architecture). Training loss moderate, validation loss low.

Tasks:

(a) Diagnose Model A and name the phenomenon occurring.

(b) Suggest at least three practical architectural changes to improve validation performance.

(c) Compute the number of parameters in the first hidden layer of Model A (Include bias).

(d) Compare the total number of parameters (order of magnitude) between Model A and Model B.

(e) Briefly explain why funnel architectures (like Model B) are often preferred when data is limited.

<details class="ans"><summary>Show answer</summary><div>

**(a)** **Overfitting** (high variance). It memorised the 500 houses.

**(b)** (1) Fewer layers, for example 2 or 3. (2) Fewer neurons, in a funnel. (3) Add **dropout** layers. Also L2 weight decay, batch normalisation, early stopping, more data.

**(c)** $(20+1)\times512=\mathbf{10{,}752}$.

**(d)** Output is 1 neuron (regression).

- **A:** $10{,}752+5\times(512+1)\times512+(512+1)=10{,}752+1{,}313{,}280+513=\mathbf{1{,}324{,}545}$, about $10^6$.
- **B:** $21\times64+65\times32+33\times16+17=1344+2080+528+17=\mathbf{3{,}969}$, about $10^3$ to $10^4$.

A is about **334 times** bigger. It has 2,649 parameters for every house.

**(e)** Each layer is smaller than the one before, so the network must keep only the useful information and throw away noise. Few parameters means less room to memorise.

</div></details>

**Q34. (26 September 2026, Q4, 6 marks)** A research group is training a deep neural network for fault diagnosis. During backpropagation, the gradient arriving from the output layer is

$$g_{out}=0.8$$

Case A:

$$m_A=0.25$$

Case B:

$$m_B=1.8$$

The network contains

$$L=10$$

hidden layers and gradient propagation is approximated as

$$g_{first}=g_{out}m^L$$

[1+1+2+2=6 Marks]

(a) Calculate the gradient reaching the first layer for Case A.

(b) Calculate the gradient reaching the first layer for Case B.

(c) Identify which case corresponds to Vanishing Gradients and which corresponds to Exploding Gradients. Explain their effect on learning.

(d) Explain any two techniques used to mitigate gradient instability such as He/Xavier initialization, Batch Normalization, Residual Connections, Gradient Clipping, ReLU or Leaky ReLU.

<details class="ans"><summary>Show answer</summary><div>

**(a)** $0.25^{10}=9.54\times10^{-7}$. So $g=0.8\times9.54\times10^{-7}=\mathbf{7.63\times10^{-7}}$.

**(b)** $1.8^{10}=357.05$. So $g=0.8\times357.05=\mathbf{285.6}$.

**(c)**

| | Case A: **vanishing** | Case B: **exploding** |
|---|---|---|
| Cause | multiplier below 1, repeated | multiplier above 1, repeated |
| Effect | early layers get almost no update and do not learn; training is slow or stuck | huge updates; the loss jumps or becomes NaN |

**(d) Pick any two and say what they fix:**

- **ReLU / Leaky ReLU** (vanishing): the slope is 1 for positive inputs, so it does not shrink the gradient.
- **He / Xavier initialisation** (both): starts the weights at a size where the multiplier is near 1. He for ReLU, Xavier for sigmoid and tanh.
- **Batch normalisation** (both): keeps each layer's values in a normal range, away from the flat parts.
- **Residual connections** (vanishing): $y=F(x)+x$, so the gradient always has a path with factor 1.
- **Gradient clipping** (exploding): if $\lVert g\rVert>\tau$, use $g\cdot\tau/\lVert g\rVert$. Same direction, limited size.

</div></details>

**Q35. (26 September 2026, Q3c and d, 4 marks)**

*(Same question as Q13. This is the rest of it.)*

The Sigmoid activation function is defined as

$$\sigma(z)=\frac1{1+e^{-z}}$$

and the ReLU activation function is defined as

$$f(z)=\max(0,z)$$

(c) For a neuron with pre-activation value $z=2$, calculate:

$$\sigma(2)$$

and

$$\sigma'(2)$$

Round the answer to four decimal places.

(d) Determine the maximum possible gradient value of the Sigmoid activation function. At what activation value does this occur? Compare this with the gradient of ReLU for positive inputs and explain which activation is more prone to vanishing-gradient problems in deep networks.

<details class="ans"><summary>Show answer</summary><div>

**(c)** $e^{-2}=0.1353$. $\sigma(2)=\dfrac1{1.1353}=\mathbf{0.8808}$.

$\sigma'(2)=0.8808\times(1-0.8808)=0.8808\times0.1192=\mathbf{0.1050}$.

**(d)** The maximum is $0.5\times0.5=\mathbf{0.25}$, at $z=0$, where the activation is **0.5**.

ReLU has slope **1** for every positive input.

**Sigmoid** is more prone. Even in the best case each layer multiplies the gradient by 0.25. After 10 layers: $0.25^{10}\approx10^{-6}$. With ReLU: $1^{10}=1$.

</div></details>

**Q36. (19 September 2026, Q1, 6 marks)** The development of neural networks from the Perceptron to deep neural networks was driven by the need to overcome limitations in learning complex representations.

(a) Explain the limitations of the single-layer Perceptron that motivated the development of neural networks with hidden layers. [2]

(b) Why was there a further shift from shallow neural networks to deep neural networks? Explain how increasing the number of hidden layers helps in learning hierarchical and more complex representations. [2]

(c) Deep networks introduced new training challenges. Explain the vanishing-gradient and exploding-gradient problems, including their effect on learning in earlier layers of a deep network. [2]

<details class="ans"><summary>Show answer</summary><div>

**(a)**

1. It draws only **one straight line** ($w^Tx+b=0$), so it cannot solve problems like **XOR** or concentric circles.
2. It has no hidden layer, so it **cannot build new features**; it uses the raw inputs only.
3. Its step output has slope 0, so gradient-based learning cannot be used through it. If the data is not separable, the learning rule never settles.

Hidden layers with non-linear activations fix this: they change the space so that a line is enough.

**(b)** A shallow network can represent any continuous function in theory, but may need a **huge number of neurons**. A deep network reuses simple parts to build complex ones, so it needs fewer. Example: XOR of 6 inputs needs 15 perceptrons in a deep network, but 32 hidden perceptrons in a single layer.

**Hierarchy, face example:** layer 1 finds edges → layer 2 finds eyes and nose → layer 3 finds the whole face. More data and GPUs made this possible.

**(c)** Backpropagation multiplies one factor per layer.

- **Vanishing:** factors below 1 (sigmoid slope is at most 0.25). $0.25^{10}\approx10^{-6}$. The **earliest layers** get almost no gradient and hardly learn.
- **Exploding:** factors above 1. $1.8^{10}\approx357$. The earliest layers get huge updates, the loss jumps or becomes NaN.

One line for a full answer: fixes are ReLU, He or Xavier initialisation, batch normalisation, skip connections and gradient clipping.

</div></details>

**Q37. (2023-24 Regular, Q5, 5 marks)** Draw the computational graph for the equation $f=relu(ax+by+c)$. Show the computations of derivatives of $f$ wrt $a,b,c$ in the graph. Using the graph, compute the value of $f$ and the derivatives if $a=3,b=2,c=(-5),x=2$ and $y=3$. [5]

<details class="ans"><summary>Show answer</summary><div>

**Forward (left to right).**

| Node | Working | Value |
|---|---|---|
| $p=ax$ | $3\times2$ | 6 |
| $q=by$ | $2\times3$ | 6 |
| $r=p+q$ | $6+6$ | 12 |
| $s=r+c$ | $12-5$ | 7 |
| $f=\text{relu}(s)$ | $\max(0,7)$ | **7** |

Graph: $(a,x)\to p$; $(b,y)\to q$; $(p,q)\to r$; $(r,c)\to s\to f$.

**Backward (right to left).** Multiply by the local slope at each node. "+" passes the gradient on unchanged. "×" gives the **other** input.

- $\partial f/\partial s=1$ (because $7>0$). Then $\partial f/\partial r=1$, and $\partial f/\partial p=\partial f/\partial q=1$.
- $\partial f/\partial a=1\times x=\mathbf{2}$.
- $\partial f/\partial b=1\times y=\mathbf{3}$.
- $\partial f/\partial c=\mathbf{1}$.

</div></details>

**Q38. (2023-24 Makeup, Q5, 5 marks)** Draw the computational graph for the equation $f=1/(1+e^{(-z)})$. Show the computations of derivatives of $f$ wrt $z$ in the graph. Using the graph, compute the value of $f$ and the derivatives if $z=3$. [5]

<details class="ans"><summary>Show answer</summary><div>

**Forward.**

| Node | Value |
|---|---|
| $p=-z$ | −3 |
| $q=e^p$ | 0.0498 |
| $r=1+q$ | 1.0498 |
| $f=1/r$ | **0.9526** |

**Backward.**

| Step | Local slope | Gradient so far |
|---|---|---|
| $f\to r$ | $-1/r^2=-1/1.1021$ | −0.9074 |
| $r\to q$ | 1 | −0.9074 |
| $q\to p$ | $e^p=0.0498$ | −0.0452 |
| $p\to z$ | −1 | **0.0452** |

**Check with the shortcut:** $\sigma(1-\sigma)=0.9526\times0.0474=0.0452$ ✓.

**The official key has a slip.** It writes $-1/0.9532^2=-1.101$ (it used $f$ in place of $r$) and gets 0.0548. The correct answer is 0.0452. The shortcut check catches this in five seconds.

</div></details>

### 6. CNN basics (Topic 6)

**What the words mean**

| Word | Simple meaning |
|---|---|
| **Filter / kernel $K$** | A small grid of weights that slides over the image. |
| **Stride $S$** | How many pixels it jumps each time. |
| **Padding $P$** | Rows and columns of zeros added around the image. |
| **Channels** | The depth. A colour image has 3. Each filter makes 1 output channel. |
| **Feature map** | The output of one filter. |
| **Pooling** | Shrinks the map: keep the biggest (max) or the average. No parameters. |
| **Receptive field (RF)** | How many pixels of the **original image** one neuron can see. |
| **Jump $J$** | The distance in original pixels between two neighbouring neurons. |

**Q39. (19 September 2026, Q3, 6 marks)** A CNN receives an input image of size $64\times64\times3$ and consists of the following layers: [6 Marks]

| Layer | $K$ | $S$ | $P$ | Number of Filters |
|---|---|---|---|---|
| Conv1 | $3\times3$ | 1 | 1 | 16 |
| Conv2 | $3\times3$ | 2 | 1 | 32 |
| MaxPool | $2\times2$ | 2 | 0 | - |
| Conv3 | $5\times5$ | 1 | 0 | 64 |

(a) Determine the spatial dimensions of the feature maps after Conv1, Conv2, MaxPool and Conv3. [1]

(b) Calculate the total number of trainable parameters in Conv2, including biases. [1]

(c) Calculate the receptive-field size of one neuron in the Conv3 output with respect to the original input image. Clearly show the calculation at each layer. [3]

(d) State how the stride of Conv2 and the MaxPool layer affects the effective jump between adjacent neurons in the Conv3 feature map. [1]

<details class="ans"><summary>Show answer</summary><div>

**(a)** Output $=\left\lfloor\dfrac{n+2P-K}{S}\right\rfloor+1$.

| Layer | Working | Output |
|---|---|---|
| Conv1 | $(64+2-3)/1+1$ | **64 × 64** × 16 |
| Conv2 | $\lfloor(64+2-3)/2\rfloor+1=31+1$ | **32 × 32** × 32 |
| MaxPool | $(32-2)/2+1$ | **16 × 16** × 32 |
| Conv3 | $(16-5)/1+1$ | **12 × 12** × 64 |

**(b)** The input to Conv2 has 16 channels (Conv1's filters), not 3.

$$(3\times3\times16+1)\times32=145\times32=\mathbf{4640}$$

**(c)** Two rules: $RF_{new}=RF_{old}+(K-1)\times J_{old}$ and $J_{new}=J_{old}\times S$. Start with $RF=1$, $J=1$.

| Layer | K, S | RF | Jump after |
|---|---|---|---|
| Input | | 1 | 1 |
| Conv1 | 3, 1 | $1+2\times1=3$ | 1 |
| Conv2 | 3, 2 | $3+2\times1=5$ | $1\times2=2$ |
| MaxPool | 2, 2 | $5+1\times2=7$ | $2\times2=4$ |
| Conv3 | 5, 1 | $7+4\times4=\mathbf{23}$ | 4 |

Receptive field = **23 × 23**. Padding does not change it.

**(d)** Each stride of 2 doubles the jump: $1\times2\times2=\mathbf{4}$. Two neighbouring Conv3 neurons look at places 4 pixels apart in the image.

</div></details>

**Q40. (26 September 2026, Q5, 6 marks)** A surveillance system processes RGB images of size

$$128\times128\times3$$

Two alternative designs are being evaluated. Design A: The entire image is flattened and connected directly to a fully connected layer containing

$$512$$

neurons. Design B: The first convolution layer contains

$$32$$

filters of size

$$3\times3$$

with stride 1 and padding 1. After a sequence of convolution and pooling operations, the final feature map is

$$8\times8\times128$$

which is connected to a fully connected layer of

$$512$$

neurons. [1+1+2+2=6 Marks]

(a) Compute the trainable parameters in Design A.

(b) Compute the trainable parameters in the first convolution layer of Design B.

(c) Compute the trainable parameters between the final feature map and the fully connected layer of Design B.

(d) Explain how local connectivity, weight sharing and pooling operations reduce parameter count in CNNs compared to FCNNs.

<details class="ans"><summary>Show answer</summary><div>

**(a)** Inputs: $128\times128\times3=49{,}152$. Parameters: $49{,}152\times512+512=25{,}165{,}824+512=\mathbf{25{,}166{,}336}$.

**(b)** $(3\times3\times3+1)\times32=28\times32=\mathbf{896}$.

**(c)** Flatten: $8\times8\times128=8192$. Parameters: $8192\times512+512=4{,}194{,}304+512=\mathbf{4{,}194{,}816}$.

**(d)**

| Idea | What it does | Number here |
|---|---|---|
| **Local connectivity** | Each neuron looks at a small patch, not the whole image. | $3\times3\times3=27$ weights, not 49,152 |
| **Weight sharing** | The same filter is used at every position. | 896 parameters for the whole layer, whatever the image size |
| **Pooling** | Shrinks the map, so the FC layer has fewer inputs. It has 0 parameters itself. | 8,192 inputs, not 49,152: 6 times fewer FC weights |

</div></details>

**Q41. (September 2026 EC-3 Set 1, Q1a, 5 marks: same skill, good practice)** An engineering firm designs a compact CNN pipeline to run on an integrated drone processor for low-altitude crop disease mapping. The input images are multi-spectral crops of size 128 x 128 x 6. The architecture is configured as follows: [5 Marks]

• Conv2D(Filters=16, Kernel=3x3, Stride=1, Padding=0)<br>
• MaxPool2D(Pool=2x2, Stride=2)<br>
• Conv2D(Filters=32, Kernel=3x3, Stride=2, Padding=1)<br>
• Flatten<br>
• FC(Outputs=128)<br>
• FC(Outputs=3)

Calculate the exact spatial shape (Height x Width x Channels) of the feature map immediately prior to the Flatten layer. Then, compute the total number of parameter weights and biases combined for the entire network.

<details class="ans"><summary>Show answer</summary><div>

**Shapes.**

| Layer | Working | Shape | Parameters |
|---|---|---|---|
| Conv1 | $128-3+1$ | $126\times126\times16$ | $(9\times6+1)\times16=880$ |
| MaxPool | $126/2$ | $63\times63\times16$ | 0 |
| Conv2 | $\lfloor(63+2-3)/2\rfloor+1=32$ | $\mathbf{32\times32\times32}$ | $(9\times16+1)\times32=4640$ |
| Flatten | $32\times32\times32$ | 32,768 | 0 |
| FC 128 | $(32768+1)\times128$ | 128 | 4,194,432 |
| FC 3 | $(128+1)\times3$ | 3 | 387 |

**Total** $=880+4640+4{,}194{,}432+387=\mathbf{4{,}200{,}339}$. The first FC layer holds 99.9% of it.

</div></details>

**Q42. (May 2026 EC-3, Q5: same skill)** Given a grayscale image: (01+01+01+01+02=06 Marks)

$\text{Input }(3\times3)=\begin{bmatrix}1&2&1\\0&1&0\\2&1&2\end{bmatrix}$

$\text{Filter 1 }(3\times3)=\begin{bmatrix}1&0&-1\\1&0&-1\\1&0&-1\end{bmatrix}$

$\text{Filter 2 }(3\times3)=\begin{bmatrix}0&1&0\\1&-4&1\\0&1&0\end{bmatrix}$

Stride = 1, Padding = 1

(i) Compute the output feature maps for both filters. Apply ReLU

(ii) Which filter is detecting edges more strongly? Justify using output values.

(iii) If both filters produce very similar outputs on a large dataset, what does it imply about filter diversity? What action would you take?

(iv)During deployment, you notice that outputs from Filter 1 are consistently higher on one side of the image. What does this indicate about the type and direction of edges present in the data?

(v)If you deploy this model on higher-resolution images (e.g., 256×256), what issue might arise with using the same filters? Suggest one improvement.

<details class="ans"><summary>Show answer</summary><div>

**Step 1: Size.** $(3+2-3)/1+1=3$, so each map is $3\times3$.

**Step 2: Put a ring of zeros around the input.**

$$\begin{bmatrix}0&0&0&0&0\\0&1&2&1&0\\0&0&1&0&0\\0&2&1&2&0\\0&0&0&0&0\end{bmatrix}$$

**Step 3: Slide.** Filter 1 is (left column of the window) minus (right column). Top-left position: left column is $0,0,0$; right column is $0,2,1$. So $0-3=-3$.

$$F_1=\begin{bmatrix}-3&0&3\\-4&0&4\\-2&0&2\end{bmatrix}\xrightarrow{\text{ReLU}}\begin{bmatrix}0&0&3\\0&0&4\\0&0&2\end{bmatrix}$$

Filter 2 is (up + down + left + right) − 4 × centre. Centre position: $2+1+0+0-4(1)=-1$.

$$F_2=\begin{bmatrix}-2&-5&-2\\4&-1&4\\-7&1&-7\end{bmatrix}\xrightarrow{\text{ReLU}}\begin{bmatrix}0&0&0\\4&0&4\\0&1&0\end{bmatrix}$$

**Step 4: Compare.** After ReLU they are equal in strength: both have a maximum of 4 and a total of 9. So look at the pattern.

- **Filter 1** puts all its positive values in one column. That is a clear **vertical edge** (bright on the left, dark on the right).
- **Filter 2** reacts to change in every direction. Before ReLU its values are larger in size (−7, −5), so it responds more strongly to any sudden change.

A safe answer: *"Filter 1 for a clear vertical edge. Filter 2 has the larger raw response, but ReLU removes most of it because it is negative."*

**(iii)** The two filters learned the same thing, so one is wasted (low diversity). Remove the extra filter, or retrain with a different random start, or add a penalty for similar filters.

**(iv)** Filter 1 is left minus right. Its output is high where the picture goes from **bright on the left to dark on the right**. So the data has **vertical edges**, mostly in that one direction and on that side of the image.

**(v)** A $3\times3$ filter now sees a much smaller part of the object, so the receptive field is too small. **Improvement:** add more conv and pooling layers (or use dilated convolution), or resize the images to the training size.

</div></details>

### 7. Deep CNNs and transfer learning (Topic 7)

**What the words mean**

| Word | Simple meaning |
|---|---|
| **VGG block** | A few $3\times3$ conv layers with padding 1, then a $2\times2$ max pool. |
| **1×1 convolution** | Mixes channels at each pixel. Used to reduce the number of channels. |
| **Bottleneck** | 1×1 to shrink, 3×3 to work, 1×1 to expand. |
| **Skip connection** | Adds the input to the output: $y=F(x)+x$. |
| **Global average pooling (GAP)** | Replaces each feature map by its average. No parameters. |
| **Transfer learning** | Start from a network trained on another (large) dataset. |

**Q43. (19 September 2026, Q5, 6 marks)** A VGG-style network receives an RGB image of size $224\times224\times3$: [6 Marks]

two Conv layers with 64 filters, $3\times3,P=1\to$ MaxPool $2\times2$,<br>
two Conv layers with 128 filters, $3\times3,P=1\to$ MaxPool $2\times2$,<br>
three Conv layers with 256 filters, $3\times3,P=1\to$ MaxPool $2\times2$.

The fully connected part begins with 4096 neurons.

(a) Determine the feature-map dimensions after the three pooling operations. [2]

(b) Calculate the trainable parameters in the first fully connected layer after the final pooling output, assuming it is fully connected to 4096 neurons. [2]

(c) Explain why stacked $3\times3$ convolutions can provide a large receptive field with fewer parameters than a single large kernel. [2]

<details class="ans"><summary>Show answer</summary><div>

**(a)** A $3\times3$ conv with P=1, S=1 keeps the size: $(224+2-3)/1+1=224$. Only pooling halves it.

| After | Size |
|---|---|
| Pool 1 | $\mathbf{112\times112\times64}$ |
| Pool 2 | $\mathbf{56\times56\times128}$ |
| Pool 3 | $\mathbf{28\times28\times256}$ |

**(b)** Flatten: $28\times28\times256=200{,}704$.

$$200{,}704\times4096+4096=822{,}083{,}584+4{,}096=\mathbf{822{,}087{,}680}$$

(About 822 million. Without biases: 822,083,584.)

**(c)** Each extra $3\times3$ layer adds 2 to the receptive field: 3, 5, 7. So:

| | Receptive field | Weights ($C$ channels in and out) |
|---|---|---|
| Three $3\times3$ | $7\times7$ | $3\times9C^2=27C^2$ |
| One $7\times7$ | $7\times7$ | $49C^2$ |

The same view with $1-27/49=\mathbf{45\%}$ fewer weights. And there are 3 ReLUs, not 1, so it can learn more complex patterns.

</div></details>

**Q44. (September 2026 EC-3 Set 2, Q1a, 5 marks: same skill)** A standard 3×3 convolution maps 256 input channels to 256 output channels (include bias terms). [5 Marks]

(i) Compute the number of parameters.

A bottleneck alternative first applies a 1×1 convolution reducing 256→64 channels, then a 3×3 convolution (64→64), then a 1×1 convolution restoring 64→256 channels.

(ii) Compute the total number of parameters for the bottleneck version.

(iii) Compute the factor by which parameters are reduced

<details class="ans"><summary>Show answer</summary><div>

**(i)** $(9\times256+1)\times256=2305\times256=\mathbf{590{,}080}$.

**(ii)**

| Layer | Working | Parameters |
|---|---|---|
| $1\times1$, 256→64 | $(256+1)\times64$ | 16,448 |
| $3\times3$, 64→64 | $(9\times64+1)\times64$ | 36,928 |
| $1\times1$, 64→256 | $(64+1)\times256$ | 16,640 |
| **Total** | | **70,016** |

**(iii)** $590{,}080/70{,}016=\mathbf{8.43}$ times fewer. ResNet-50 uses this.

</div></details>

## 1. Where the marks come from

Marks per topic in each paper. I placed each part under the topic it needs most, so a split may differ by a mark or two.

| Paper | T1 | T2 | T3 | T4 | T5 | T6 | T7 | Total |
|---|---|---|---|---|---|---|---|---|
| 27 Dec 2026 regular | 0 | 0 | 6 | 0 | 12 | 12 | 0 | 30 |
| 26 Sep 2026 makeup | 0 | 6 | 2 | 0 | 16 | 6 | 0 | 30 |
| 19 Sep 2026 regular | 0 | 2 | 6 | 6 | 4 | 6 | 6 | 30 |
| June 2026 Set 1 | 3 | 5 | 5 | 5 | 12 | 0 | 0 | 30 |
| June 2026 Set 2 | 2 | 5 | 0 | 5 | 18 | 0 | 0 | 30 |
| March 2026 | 0 | 5 | 6 | 6 | 13 | 0 | 0 | 30 |
| 2023-24 regular | 0 | 15 | 5 | 5 | 5 | 0 | 0 | 30 |
| 2023-24 makeup | 0 | 11 | 9 | 5 | 5 | 0 | 0 | 30 |
| **Average** | 0.6 | 6.1 | 4.9 | 4.0 | 10.6 | 3.0 | 0.8 | 30 |

**What changed:** the 2023 papers liked drawing networks and derivations. The 2026 papers like numbers with a short "explain why". Transfer learning has not been asked in any of these EC-2 papers, but it is in the session 8 slides, so read it once.

## 2. The question types that keep coming back

| Priority | Type | Seen in | Go to |
|---|---|---|---|
| 🔴 High | Forward pass (and backprop) on a small network | 27 Dec Q2, 26 Sep Q1, March Q3, June S2 Q6 | Q25, Q46, Q26, Q27 |
| 🔴 High | XOR or non-separable data: why it fails, design an MLP | 26 Sep Q2, 19 Sep Q1a, June S1 Q2, June S2 Q4 | Q3, Q4, Q5 |
| 🔴 High | Count parameters of a dense network | 27 Dec Q3b; June S1 Q3, Q5, Q6; June S2 Q2, Q3, Q5; March Q5 | Q47, Q28 to Q33 |
| 🔴 High | Softmax + cross-entropy (+ gradient) | 19 Sep Q4, June S1 Q6, June S2 Q5 | Q19, Q20, Q21 |
| 🔴 High | Linear regression from data: loss, gradients, one update | 27 Dec Q1, March Q4 | Q45, Q15 |
| 🔴 High | Weight update from given gradients | 19 Sep Q2, 26 Sep Q3, June S1 Q4 | Q12, Q13, Q14 |
| 🔴 High | CNN shapes and parameters | 27 Dec Q4; 19 Sep Q3, Q5; 26 Sep Q5 | Q48, Q39, Q40, Q43 |
| 🔴 High | Feature map and pooling by hand | 27 Dec Q5 | Q49 |
| 🔴 High | Vanishing and exploding gradients | 27 Dec Q3a; 26 Sep Q3d, Q4; 19 Sep Q1c | Q34, Q35, Q36, Q47 |
| 🔴 High | Receptive field and jump | 27 Dec Q4c; 19 Sep Q3c, d | Q48, Q39 |
| 🟡 Medium | Derive $\hat y-y$ | 26 Sep Q1b, both 2023 papers | Q23, Q24 |
| 🟡 Medium | Keras code: draw, count, explain | June S1 Q3, June S2 Q3 | Q28, Q29 |
| 🟡 Medium | Gates: design a network from a boolean function or shape | March Q2, 2023 papers | Q6, Q8 to Q11 |
| 🔴 High | Validate or compare architectures, overfitting | 27 Dec Q3c, d; June S1 Q1b, Q5; March Q5 | Q47, Q31, Q32, Q33 |
| 🟢 Lower | Threshold, precision, recall, F1 | March Q1 | Q22 |
| 🟢 Lower | Normal equation | March Q4 | Q15 |
| 🟢 Lower | Computational graph | both 2023 papers | Q37, Q38 |
| 🟢 Lower | Optimal learning rate, error surface | both 2023 papers | Q17, Q18 |

## 3. Mistakes in the official answer keys

Only the two 2023-24 papers have official keys. I checked every number. If you practise with these keys, know this:

| Paper, question | The key says | Correct |
|---|---|---|
| 2023 makeup Q1 (perceptron) | $-2+1.2=0.8$; final $b=0.8$ | $-2+1.2=-0.8$; final $b=-0.8,\ w=(1.5,0.7)$. See Q7. |
| 2023 makeup Q2 (softmax derivative) | $-y_k(1-\hat y_k)$ | $\hat y_k-y_k$. See Q23. |
| 2023 makeup Q5 (sigmoid graph) | $-1/r^2=-1.101$, $df/dz=0.0548$ | $-0.9074$ and $\mathbf{0.0452}$. See Q38. |
| 2023 makeup Q6 (error surface) | no final numbers | $w_1=1.5,w_2=0.5,E=0$, and it is a saddle point. See Q18. |
| 2023 regular Q1 (NOR) | weights $-1,-1,-1$ | Right only for inputs coded as −1 and +1. For 0/1 use $b=0.5$. See Q8. |
| 2023 regular Q6 (learning rate) | slope of $3p^3$ is $9p$ | $9p^2$. The question itself has a flaw. See Q17. |

Two points in the slides:

- **Module 5, slide 15:** the loss is averaged over 2 outputs (0.560), but the error uses $a-y$, which belongs to the sum (1.121). Both appear in answers. Say which you use.
- **Module 6, first feature map:** the third row should start $-3,-3$. In the slide text it reads $-3,-2$, so check your copy.

## 4. Word problems: how to turn a paragraph into numbers

The hard part is often the first minute. Read once, then fill this table before any formula.

| Look for | Write |
|---|---|
| How many inputs or features? | size of the first layer |
| Yes/no, one of many, or a number? | 1 sigmoid, $K$ softmax, or 1 linear |
| Hidden layers and their sizes? | the middle numbers |
| "including biases" or "biases excluded"? | $(n+1)\times m$ or $n\times m$ |
| What is given: inputs, or gradients? | forward pass, or only an update |

### Example 1: a paragraph about a network

> *A hospital predicts which of 3 wards a patient needs. It records 12 values for each patient. The engineer uses two hidden layers, the first with 10 neurons and the second with half as many. Find the trainable parameters.*

**Step 1: Inputs.** "12 values for each patient" → 12.

**Step 2: Hidden.** 10, and half of 10 → 5.

**Step 3: Output.** "which of 3 wards" → 3 neurons, softmax.

**Step 4: Write the chain:** $12\to10\to5\to3$.

**Step 5: Count** (biases are parameters, and the question does not exclude them): $(12+1)10+(10+1)5+(5+1)3=130+55+18=\mathbf{203}$.

### Example 2: a paragraph that becomes matrices

> *A neuron network has two sensors reading 1.0 and 2.0. The first hidden neuron gives weight 0.5 to the first sensor and −0.3 to the second, with bias 0.2. The second hidden neuron gives 0.1 and 0.4, with bias −0.5.*

**Step 1: Input as a column.** $x=\begin{bmatrix}1.0\\2.0\end{bmatrix}$.

**Step 2: One row for each hidden neuron. One column for each sensor.**

$$W=\begin{bmatrix}0.5&-0.3\\0.1&0.4\end{bmatrix},\qquad b=\begin{bmatrix}0.2\\-0.5\end{bmatrix}$$

**Step 3: Multiply row by column, add the bias.**

$$z=\begin{bmatrix}0.5(1)-0.3(2)+0.2\\0.1(1)+0.4(2)-0.5\end{bmatrix}=\begin{bmatrix}0.1\\0.4\end{bmatrix}$$

**Rule:** the matrix is (neurons in this layer) × (inputs from the layer before). If the paper gives it the other way round, it will show a transpose, $W^Tx$. Then each **column** is one neuron (26 September paper).

### Example 3: a paragraph about a CNN

> *A drone takes colour pictures of 100 by 100 pixels. The first layer has 24 filters that each look at a 5 by 5 patch, moving 2 pixels at a time, with 2 rows of zeros added on each side. Find the output shape and the parameters.*

**Step 1: Translate.** Colour → 3 channels. $n=100$, 24 filters, $K=5$, "2 pixels at a time" → $S=2$, "zeros added" → $P=2$.

**Step 2: Size.** $\lfloor(100+4-5)/2\rfloor+1=\lfloor49.5\rfloor+1=50$. Shape $\mathbf{50\times50\times24}$.

**Step 3: Parameters.** $(5\times5\times3+1)\times24=76\times24=\mathbf{1824}$. The image size is not used here.

## 5. A study order

| Day | Study | Then do |
|---|---|---|
| 1 | [Topic 2](topic2.html) and [Topic 3](topic3.html) | Q3, Q6, Q12, Q14, Q15 |
| 2 | [Topic 4](topic4.html) | Q19 to Q24 |
| 3 | [Topic 5](topic5.html), forward and backprop | Q25, Q26, Q27 |
| 4 | [Topic 5](topic5.html), counting, activations, vanishing gradients | Q28 to Q36 |
| 5 | [Topic 6](topic6.html) and [Topic 7](topic7.html) | Q39 to Q44 |
| 6 | [Formulas](formulas.html) from memory, [Topic 1](topic1.html) | 19 September paper in 2 hours |
| 7 | Weak points | 26 September paper in 2 hours |

## 6. How to collect marks

- **Write the formula first.** It gets method marks even if the number is wrong.
- **State your assumption:** output 1 if $z\ge0$; which index is the input; loss with or without $\frac12$; biases included or not.
- **Keep 4 decimals while working.** Round only the final answer to what the paper asks.
- **Quick checks:** softmax adds to 1. $P-y$ adds to 0. $\sigma'$ is never above 0.25. A negative gradient makes the weight go up.
- **Draw the network** for any "design" question: circles, labels, activation names. It is quick marks.
- **For "explain" parts, use three pieces:** what it is, why it happens, one number or example.
- **Do the short numerical questions first** (update rule, softmax, CNN sizes). They take 5 minutes each.

## 7. Newest paper: 27 December 2026 (regular, your batch)

Five questions of 6 marks, 2 hours. The priorities above include this paper.

| Question | What it asked | Marks | Learn it in | Here |
|---|---|---|---|---|
| 1 | Linear regression: predictions, loss, gradients, one batch update, learning rates | 6 | [Topic 3](topic3.html) | Q45 |
| 2 | Forward pass and backpropagation with ReLU, a dead neuron | 6 | [Topic 5](topic5.html) | Q46 |
| 3 | Vanishing gradients, count parameters, when to stop training, depth | 6 | [Topic 5](topic5.html) | Q47 |
| 4 | CNN sizes, parameters, receptive field, flatten against global average pooling | 6 | [Topic 6](topic6.html) | Q48 |
| 5 | Convolution by hand, ReLU, max-pooling, shifting the image | 6 | [Topic 6](topic6.html) | Q49 |

**Compared with the last makeup (26 September):** backpropagation, vanishing gradients, the weight update and CNN parameters are in both. This paper had no XOR, softmax or VGG. The makeup had XOR. Prepare both kinds.

**Q45. (27 December 2026, Q1, 6 marks)** A logistics start-up predicts delivery time $y$ (in hours) from distance $x$ (in units of 10 km) with a single linear neuron (identity activation) $\hat y=w_0+w_1x$. The training data are $(x,y)=(1,3),\ (2,5),\ (3,6)$. The loss is $L=\frac1{2N}\sum_{i=1}^N(\hat y_i-y_i)^2$, with gradients $\frac{\partial L}{\partial w_0}=\frac1N\sum(\hat y_i-y_i)$ and $\frac{\partial L}{\partial w_1}=\frac1N\sum(\hat y_i-y_i)\,x_i$. Initially $w_0=0,\ w_1=1$.

(a) Compute the three predictions, the loss $L$ and both gradients. [2]

(b) Perform one batch gradient-descent update with $\eta=0.1$ and compute the new loss. [1.5]

(c) The team repeats training with three learning rates and records the loss:

| $\eta$ | Initial | After 1 update | After 5 updates | After 20 updates |
|---|---|---|---|---|
| 0.01 | 3.667 | 3.285 | 2.129 | 0.489 |
| 0.1 | 3.667 | 0.831 | 0.122 | 0.093 |
| 0.4 | 3.667 | 5.370 | 25.61 | 9604.7 |

Describe the behaviour for each learning rate, explain the cause, and recommend one value. [1.5]

(d) Why is the identity activation used at the output of this model? What would go wrong if a Sigmoid output were used to predict delivery times? [1]

<details class="ans"><summary>Show answer</summary><div>

**(a)** Use $\hat y=0+1\times x$.

| $x$ | $y$ | $\hat y$ | $\hat y-y$ | squared | $(\hat y-y)x$ |
|---|---|---|---|---|---|
| 1 | 3 | 1 | −2 | 4 | −2 |
| 2 | 5 | 2 | −3 | 9 | −6 |
| 3 | 6 | 3 | −3 | 9 | −9 |
| | | **Sum** | **−8** | **22** | **−17** |

$L=\dfrac{22}{2\times3}=\mathbf{3.667}$. $\dfrac{\partial L}{\partial w_0}=\dfrac{-8}3=\mathbf{-2.667}$. $\dfrac{\partial L}{\partial w_1}=\dfrac{-17}3=\mathbf{-5.667}$.

**Trap:** the loss divides by $2N=6$. The gradients divide by $N=3$.

**(b)** $w_0=0-0.1(-2.667)=\mathbf{0.267}$. $w_1=1-0.1(-5.667)=\mathbf{1.567}$.

New predictions: 1.833, 3.400, 4.967. Errors: −1.167, −1.600, −1.033. Squares add to 4.989.

$L=\dfrac{4.989}6=\mathbf{0.831}$. It went down from 3.667, so the step was good.

**(c)**

| $\eta$ | Behaviour | Cause |
|---|---|---|
| 0.01 | goes down, but slowly | steps are too small |
| 0.1 | goes down quickly, then settles near 0.09 | good step size |
| 0.4 | goes **up**: diverges | steps are too big, so each one jumps over the minimum and lands further away |

**Recommend 0.1.**

**(d)** Delivery time is any real number, so this is regression. Identity lets the output be any number. Sigmoid only gives values between 0 and 1, so it could never predict 3, 5 or 6 hours.

</div></details>

**Q46. (27 December 2026, Q2, 6 marks)** A bank screens loan applications with a feed-forward network that has two hidden layers. The input $x=[1,\ 2]$ passes through Hidden Layer 1 (2 ReLU neurons), Hidden Layer 2 (2 ReLU neurons) and one Sigmoid output neuron. Use the row-vector convention $(z=aW+b)$. Hidden-layer biases are zero.

$$W_1=\begin{bmatrix}0.5&-0.2\\0.1&0.4\end{bmatrix},\quad W_2=\begin{bmatrix}0.3&-0.6\\0.8&0.2\end{bmatrix},\quad W_3=\begin{bmatrix}0.9\\0.5\end{bmatrix},\quad b_3=-0.2.$$

The true label is $y=1$ (approve) and the loss is binary cross-entropy, $L=-[y\ln\hat y+(1-y)\ln(1-\hat y)]$.

(a) Compute the pre-activations and activations of both hidden layers. [2]

(b) Compute the output $\hat y$ and the loss $L$. [1]

(c) Using $\delta_3=\partial L/\partial z_3=\hat y-y$, compute $\delta_3$, the gradient $\partial L/\partial W_3$, and the error $\delta_2=(\delta_3W_3^{\top})\odot\text{ReLU}'(z_2)$ for Hidden Layer 2. [2]

(d) One neuron in Hidden Layer 2 receives a zero gradient. Identify it, explain why, and state what happens if this continues for all training examples. Suggest one remedy. [1]

<details class="ans"><summary>Show answer</summary><div>

**No transpose here.** With $z=aW$, each neuron uses one **column** of $W$.

**(a) Hidden layer 1.**

$$z_1=[1(0.5)+2(0.1),\ \ 1(-0.2)+2(0.4)]=[0.7,\ 0.6]$$

Both are positive, so ReLU keeps them: $a_1=\mathbf{[0.7,\ 0.6]}$.

**Hidden layer 2.**

$$z_2=[0.7(0.3)+0.6(0.8),\ \ 0.7(-0.6)+0.6(0.2)]=[0.69,\ -0.30]$$

ReLU turns the negative one into 0: $a_2=\mathbf{[0.69,\ 0]}$.

**(b)** $z_3=0.69(0.9)+0(0.5)-0.2=0.421$. $\hat y=\dfrac1{1+e^{-0.421}}=\mathbf{0.604}$. $L=-\ln(0.6037)=\mathbf{0.505}$.

**Trap:** do not forget $b_3=-0.2$.

**(c)** $\delta_3=0.6037-1=\mathbf{-0.396}$.

$$\frac{\partial L}{\partial W_3}=a_2^{\top}\delta_3=\begin{bmatrix}0.69\times(-0.396)\\0\times(-0.396)\end{bmatrix}=\begin{bmatrix}\mathbf{-0.273}\\\mathbf0\end{bmatrix}$$

$\text{ReLU}'(z_2)=[1,\ 0]$, because the slope is 1 for a positive $z$ and 0 for a negative $z$.

$$\delta_2=[-0.396(0.9)\times1,\ \ -0.396(0.5)\times0]=\mathbf{[-0.357,\ 0]}$$

**(d)** The **second neuron**. Its $z=-0.30$ is negative, so its output and its slope are both 0. If this happens for every example, its weights never change: a **dead ReLU**. Remedy: **Leaky ReLU**, which has a small slope for negative inputs. He initialisation or a smaller learning rate also helps.

</div></details>

**Q47. (27 December 2026, Q3, 6 marks)** A research team builds a 6-hidden-layer network for machine-fault diagnosis.

(a) With Sigmoid activations, the derivative at each layer is at most 0.25. Assuming weights close to 1, estimate the largest factor by which the gradient can be scaled when it travels back through all 6 layers. What would this factor be with ReLU units that are active? What does this tell you about the earlier layers? [1.5]

(b) The team has 20 sensor inputs and one output neuron, and compares two fully connected designs: (i) a deep network with three hidden layers of 64 neurons each, and (ii) a shallow network with one hidden layer of 256 neurons. Compute the total number of trainable parameters (including biases) of each design. Which design would you expect to learn complex fault patterns better, and why? [1.5]

(c) The training and validation losses are recorded every five epochs:

| Epoch | 5 | 10 | 15 | 20 | 25 | 30 |
|---|---|---|---|---|---|---|
| Training loss | 0.92 | 0.61 | 0.43 | 0.30 | 0.21 | 0.14 |
| Validation loss | 0.95 | 0.68 | 0.55 | 0.53 | 0.58 | 0.66 |

At which epoch should training be stopped? Name the problem seen after that epoch, explain how you identified it, and suggest two remedies. [2]

(d) A colleague claims: "Adding more hidden layers always improves accuracy." Do you agree? Justify in two or three sentences. [1]

<details class="ans"><summary>Show answer</summary><div>

**(a)** Sigmoid: $0.25^6=\mathbf{0.000244}$. Active ReLU: $1^6=\mathbf1$. So with sigmoid the earlier layers get almost no gradient and learn very slowly (vanishing gradients). With ReLU the gradient reaches them.

**(b)** Each layer: (inputs + 1) × neurons.

| Deep | | Shallow | |
|---|---|---|---|
| $(20+1)\times64$ | 1,344 | $(20+1)\times256$ | 5,376 |
| $(64+1)\times64$ | 4,160 | $(256+1)\times1$ | 257 |
| $(64+1)\times64$ | 4,160 | | |
| $(64+1)\times1$ | 65 | | |
| **Total** | **9,729** | **Total** | **5,633** |

The **deep** one. Each layer builds on the one before: simple patterns first, then complex ones. It needs enough data and care against overfitting.

**(c)** Stop at **epoch 20**, where the validation loss is lowest (0.53). After that there is **overfitting**: training loss keeps falling (0.30 to 0.14) while validation loss rises (0.53 to 0.66). Remedies, any two: early stopping, dropout, weight decay (L2), more data or data augmentation, a smaller network.

**(d)** No. More layers can cause vanishing gradients, overfitting and slower training, so accuracy can even get worse. Extra depth helps only with enough data and with methods such as ReLU, batch normalisation and residual connections.

</div></details>

**Q48. (27 December 2026, Q4, 6 marks)** A CNN for traffic-sign recognition receives an RGB image of size $96\times96\times3$.

| Layer | Kernel | Stride | Padding | Filters |
|---|---|---|---|---|
| Conv1 | 5 × 5 | 1 | 2 | 32 |
| MaxPool | 2 × 2 | 2 | 0 | – |
| Conv2 | 3 × 3 | 2 | 1 | 64 |
| Conv3 | 3 × 3 | 1 | 0 | 128 |

(a) Determine the output dimensions after Conv1, MaxPool, Conv2 and Conv3. [1.5]

(b) Calculate the trainable parameters (including biases) of Conv1, Conv2 and Conv3. [1.5]

(c) Calculate the receptive field of one Conv3 neuron with respect to the input image, showing the receptive field and jump after every layer. [2]

(d) The Conv3 output is either (i) flattened and connected to 256 neurons, or (ii) reduced by global average pooling to a 128-vector and then connected to 256 neurons. Compute the parameters of the 256-neuron layer in each case. Which would you choose for a dataset of only 5,000 images, and why? [1]

<details class="ans"><summary>Show answer</summary><div>

**(a)** Size $=\left\lfloor\dfrac{n+2p-k}s\right\rfloor+1$.

| Layer | Working | Output |
|---|---|---|
| Conv1 | $(96+4-5)/1+1=96$ | **96 × 96 × 32** |
| MaxPool | $(96-2)/2+1=48$ | **48 × 48 × 32** |
| Conv2 | $(48+2-3)/2=23.5\to23$, then $+1=24$ | **24 × 24 × 64** |
| Conv3 | $(24-3)/1+1=22$ | **22 × 22 × 128** |

**(b)** (kernel × kernel × channels in + 1) × filters.

| Layer | Working | Parameters |
|---|---|---|
| Conv1 | $(5\times5\times3+1)\times32$ | **2,432** |
| Conv2 | $(3\times3\times32+1)\times64$ | **18,496** |
| Conv3 | $(3\times3\times64+1)\times128$ | **73,856** |

**(c)** Start with receptive field 1 and jump 1. New field = old field + $(k-1)\times$ **old** jump. New jump = old jump × stride.

| Layer | Receptive field | Jump |
|---|---|---|
| Conv1 | $1+4\times1=5$ | 1 |
| MaxPool | $5+1\times1=6$ | 2 |
| Conv2 | $6+2\times2=10$ | 4 |
| Conv3 | $10+2\times4=\mathbf{18}$ | 4 |

One Conv3 neuron sees **18 × 18** pixels.

**(d)** Flatten: $22\times22\times128=61{,}952$ inputs, so $(61{,}952+1)\times256=\mathbf{15{,}859{,}968}$. Global average pooling: $(128+1)\times256=\mathbf{33{,}024}$.

Choose **global average pooling**. With only 5,000 images, about 16 million parameters would overfit.

</div></details>

**Q49. (27 December 2026, Q5, 6 marks)** A $5\times5$ grayscale patch $X$ is convolved with the $3\times3$ kernel $K$ (stride 1, no padding, no bias, no kernel flipping).

$$X=\begin{bmatrix}1&1&4&4&4\\1&2&5&4&4\\1&1&4&5&4\\2&1&4&4&4\\1&1&4&4&5\end{bmatrix},\qquad K=\begin{bmatrix}-1&0&1\\-1&0&1\\-1&0&1\end{bmatrix}.$$

(a) Compute the $3\times3$ feature map. What kind of feature does $K$ detect, and where in the patch is it strongest? [2]

(b) Apply ReLU and then $2\times2$ max-pooling with stride 1. [1]

(c) The patch is shifted one pixel to the right (a new first column of 1s is added and the last column is dropped). Compute the new feature map and the pooled output. Using your results, explain the difference between translation equivariance (convolution) and approximate translation invariance (pooling). [2]

(d) Explain why the first convolution layers of a deep CNN learn simple features such as edges, while deeper layers learn object parts. [1]

<details class="ans"><summary>Show answer</summary><div>

**Short way for this kernel:** each answer = (sum of the **right** column) − (sum of the **left** column) of the 3 × 3 window.

**(a)** First row: $(4+5+4)-(1+1+1)=10$. $(4+4+5)-(1+2+1)=9$. $(4+4+4)-(4+5+4)=-1$. The other rows work the same way.

$$F=\begin{bmatrix}10&9&-1\\9&9&-1\\8&10&1\end{bmatrix}$$

$K$ detects a **vertical edge**, from dark on the left to bright on the right. It is strongest in the first two columns of $F$ (up to 10). That is where the patch jumps from about 1 to about 4, between its 2nd and 3rd columns.

**(b)** ReLU turns −1 into 0. Then take the largest value in each 2 × 2 window:

$$\text{ReLU}(F)=\begin{bmatrix}10&9&0\\9&9&0\\8&10&1\end{bmatrix}\ \to\ \begin{bmatrix}\mathbf{10}&\mathbf9\\\mathbf{10}&\mathbf{10}\end{bmatrix}$$

**(c)** The shifted patch and its feature map:

$$X'=\begin{bmatrix}1&1&1&4&4\\1&1&2&5&4\\1&1&1&4&5\\1&2&1&4&4\\1&1&1&4&4\end{bmatrix},\qquad F'=\begin{bmatrix}1&10&9\\1&9&9\\0&8&10\end{bmatrix}\ \to\ \begin{bmatrix}\mathbf{10}&\mathbf{10}\\\mathbf9&\mathbf{10}\end{bmatrix}$$

- **Equivariance (convolution):** the image moved right by one, and the feature map moved right by one too. The old columns 1 and 2 are now columns 2 and 3.
- **Approximate invariance (pooling):** the pooled output is almost the same. The values are still 9 and 10, although the edge moved.

**(d)** A neuron in the first layers sees only a small part of the image, so it can only find simple things such as edges. Deeper neurons have a larger receptive field and combine the earlier features: edges make corners and textures, and those make object parts.

</div></details>
