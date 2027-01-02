# DNN Priority Plan: what to study first

Made from the past mid-semester papers, most of all the six papers of 2026. It includes the newest one: **27 December 2026, the regular paper of your batch**. Every question number opens the real exam question with its full answer.

**How to use it:** finish all of 🔴 High. Then 🟡 Medium. Then revise both. Open 🟢 Lower only if time is left. Before every calculation, look at the [small traps](#s12).

## 1. The analysis

I put every mark of the six 2026 papers (180 marks) under one skill. A mixed question goes under its main skill, so a count may differ by a mark or two.

| Priority | Skill | 27 Dec regular | 26 Sep makeup | 19 Sep | June Set 1 | June Set 2 | March | Total |
|---|---|---|---|---|---|---|---|---|
| 🔴 1 | [One neuron, XOR, gates](#s2) | 0 | **6** | 2 | 5 | 5 | 5 | **23** |
| 🔴 2 | [Weight update, linear regression](#s3) | **6** | **2** | 6 | 5 | 0 | 6 | **25** |
| 🔴 3 | [Vanishing gradients, sigmoid, ReLU](#s4) | **1.5** | **10** | 4 | 0 | 0 | 0 | **15.5** |
| 🔴 4 | [CNN: sizes, parameters, receptive field, convolution by hand, VGG](#s5) | **12** | **6** | 12 | 0 | 0 | 0 | **30** |
| 🔴 5 | [Forward pass and backpropagation](#s6) | **6** | **6** | 0 | 0 | 5 | 8 | **25** |
| 🔴 6 | [Softmax and cross-entropy](#s7) | 0 | 0 | 6 | 5 | 5 | 0 | **16** |
| 🔴 7 | [Count a dense network, overfitting, check a design](#s8) | **4.5** | 0 | 0 | 12 | 10 | 5 | **31.5** |
| 🟡 8 | [Explain: ML or deep learning, class imbalance](#s9) | 0 | 0 | 0 | 3 | 5 | 0 | **8** |
| 🟢 9 | [Precision and recall](#s10) | 0 | 0 | 0 | 0 | 0 | 6 | **6** |
| | **Total** | 30 | 30 | 30 | 30 | 30 | 30 | **180** |

**How the priority is set**

- 🔴 **High:** asked in September or December 2026, the newest format.
- 🟡 **Medium:** not in those, but in two or more other 2026 papers.
- 🟢 **Lower:** in only one 2026 paper, or only in 2023-24.

**What this says**

- The seven 🔴 skills gave **all 30 marks** in each of the three newest papers, and **166 of 180 marks** (92%) in all six.
- **In all three newest papers:** weight update, vanishing gradients, CNN. Never skip these.
- **In two of the three:** forward pass and backpropagation (6 marks each time), and XOR.
- **What moved up:** counting a dense network and overfitting went from 🟡 to 🔴. Convolution by hand and linear regression from data were asked for the first time in the new format.

**If you have time for only six questions:** [Q25](guide.html#q25), [Q48](guide.html#q48), [Q40](guide.html#q40), [Q45](guide.html#q45), [Q34](guide.html#q34), [Q3](guide.html#q3).

This shows what came before. It does not promise what will come.

**Time needed**

| Part | Time |
|---|---|
| 🔴 1 to 7 | 30 + 25 + 20 + 50 + 40 + 20 + 45 = **3 h 50 min** |
| 🟡 8 | **15 min** |
| Revision of both | **45 min** |
| 🟢 if time is left | **30 min** |

## 2. 🔴 One neuron, XOR, gates (30 min)

**In every 2026 paper except 27 December.** Learn: [the learning rule](topic2.html#s5), [why XOR fails](topic2.html#s7), [solving XOR](topic2.html#s8).

**Steps to write**

1. $z=w_1x_1+w_2x_2+b$, then $\hat y=f(z)$, then error $=y-\hat y$.
2. New $w=w+\eta(y-\hat y)x$. New $b=b+\eta(y-\hat y)$.
3. Name the table: the output is 1 when the inputs differ, so it is **XOR**.
4. Draw a **2-2-1** network: OR and NAND in the hidden layer, AND at the output.

**The reason to write:** *"A single perceptron draws one straight line. XOR needs two lines, so it is not linearly separable. Hidden neurons draw the extra lines and move the points to a space where one line is enough."*

**Common mistake:** this rule has a **plus**, because it uses $y-\hat y$. Gradient descent has a **minus**.

| Do | Question |
|---|---|
| **First** | [Q3](guide.html#q3): neuron, one update, XOR (makeup, 6 marks) |
| **Then** | [Q4](guide.html#q4): XOR network and its 9 parameters |
| Read | [Q5](guide.html#q5): circles, why one line fails. [Q6](guide.html#q6): AND/OR network |

## 3. 🔴 Weight update, linear regression (25 min)

**In all three newest papers, and the fastest marks.** Learn: [learning rate and when to stop](topic3.html#s4), [gradient from data](topic3.html#s5).

**Steps to write**

1. Average the gradients you are told to use: 1 for SGD, some for mini-batch, all for batch.
2. $w_{new}=w-\eta\,\bar g$.

**If the question gives data and not gradients** (27 December): make a table with $\hat y$, error $\hat y-y$, squared error, and error $\times x$. Loss $=$ sum of squares $\div2N$. Gradient for $w_0$ $=$ sum of errors $\div N$. Gradient for $w_1$ $=$ sum of (error $\times x$) $\div N$. Then update.

**The reason to write:** *"Mini-batch is less noisy than SGD, makes more updates than batch, and uses the GPU well."*

**Common mistake:** adding the gradients and not dividing by how many there are.

| Do | Question |
|---|---|
| **First** | [Q13](guide.html#q13): SGD and mini-batch (makeup) |
| **Then** | [Q45](guide.html#q45): linear regression, one batch update, learning rates (27 December, 6 marks) |
| If time | [Q12](guide.html#q12): batch, SGD, mini-batch (6 marks) |
| Read | [Q14](guide.html#q14): small and large learning rate, when to stop |

## 4. 🔴 Vanishing gradients, sigmoid, ReLU (20 min)

**In all three newest papers, 10 of 30 marks in the last makeup.** Learn: [activation functions](topic5.html#s6), [vanishing and exploding](topic5.html#s7).

**Steps to write**

1. Gradient at the first layer $=g_{out}\times m^L$.
2. $m<1$: **vanishing**. $m>1$: **exploding**.
3. $\sigma'(z)=\sigma(z)(1-\sigma(z))$. The maximum is **0.25**, at $z=0$. ReLU has slope **1** for $z>0$.

**The fixes: R I B S C**

| Letter | Fix | What to write | Helps |
|---|---|---|---|
| **R** | ReLU | slope 1 for positive inputs, so no shrinking | vanishing |
| **I** | Initialisation | starting weights of a good size: He for ReLU, Xavier for sigmoid or tanh | both |
| **B** | Batch normalisation | keeps each layer's values in a steady range | both |
| **S** | Skip connections | $F(x)+x$ gives the gradient a direct path back (ResNet) | vanishing |
| **C** | Clipping | limits the size of the gradient | exploding |

**The reason to write:** *"Backpropagation multiplies one factor for each layer. Small factors make it almost zero, so the early layers do not learn. Big factors make huge updates, so training is unstable."*

| Do | Question |
|---|---|
| **First** | [Q34](guide.html#q34): $m=0.25$ and $m=1.8$ over 10 layers (makeup, 6 marks) |
| **Then** | [Q35](guide.html#q35): $\sigma(2)$, $\sigma'(2)$, sigmoid against ReLU (makeup, 4 marks) |
| Read | [Q36](guide.html#q36): why deep networks, theory (6 marks) |

## 5. 🔴 CNN: parameters, size, receptive field, by hand, VGG (50 min)

**12 marks on 27 December, 12 on 19 September, 6 in the makeup.** Learn: [convolution by hand](topic6.html#s2),  [output size](topic6.html#s3), [parameters](topic6.html#s4), [why a CNN](topic6.html#s5), [receptive field](topic6.html#s6), [VGG](topic7.html#s3).

| To find | Formula |
|---|---|
| Output size | $\left\lfloor\dfrac{n+2P-K}S\right\rfloor+1$ |
| Conv parameters | $(K\times K\times C_{in}+1)\times\text{filters}$ |
| First FC layer | $(\text{height}\times\text{width}\times\text{channels}+1)\times\text{neurons}$ |
| Receptive field | new RF $=$ old RF $+(K-1)\times$ old jump |
| Jump | new jump $=$ old jump $\times S$ |
| One cell of a feature map | multiply the window and the kernel cell by cell, then add |
| Global average pooling | one number for each channel, so $H\times W\times C$ becomes $C$ |

**The reasons to write**

- *"**Local connectivity:** each neuron sees a small patch. **Weight sharing:** the same filter is used everywhere. **Pooling:** a smaller map, so the FC layer needs fewer weights."*
- *"Three $3\times3$ layers see $7\times7$, like one $7\times7$ filter, but use $27C^2$ weights, not $49C^2$, and have more ReLUs."*

**Common mistake:** using 3 for $C_{in}$ in every layer. After the first layer, $C_{in}$ is the **number of filters in the layer before**.

| Do | Question |
|---|---|
| **First** | [Q40](guide.html#q40): dense design against CNN design (makeup, 6 marks) |
| **Then** | [Q48](guide.html#q48): sizes, parameters, receptive field, global average pooling (27 December, 6 marks) |
| **Then** | [Q49](guide.html#q49): convolution by hand, pooling, shifted image (27 December, 6 marks) |
| If time | [Q39](guide.html#q39): the same skills as Q48 (6 marks) |
| Read | [Q43](guide.html#q43): VGG sizes and first FC layer (6 marks) |

## 6. 🔴 Forward pass and backpropagation (40 min)

**6 marks in the last makeup, 6 on 27 December, 8 in March.** Learn: [forward pass](topic5.html#s2), [output layer](topic5.html#s3), [hidden layer](topic5.html#s4).

**Steps to write**

1. Hidden: $z=$ weights × inputs $+\,b$, then $a=\sigma(z)$ or ReLU.
2. Output: the same again, using $a$ as the input. This gives $\hat y$.
3. Loss for $y=1$: $-\ln\hat y$. For $y=0$: $-\ln(1-\hat y)$.
4. Output error: $\delta^{(2)}=\hat y-y$.
5. Output gradient: $\delta^{(2)}\times a^{(1)}$.
6. Hidden error: $\delta^{(1)}=$ output weight $\times\,\delta^{(2)}\times$ slope. Hidden gradient: $\delta^{(1)}\times x$.

**Learn this proof** (2 marks in the makeup):

$$\delta=\frac{\partial L}{\partial\hat y}\cdot\frac{\partial\hat y}{\partial z}=\frac{\hat y-y}{\hat y(1-\hat y)}\cdot\hat y(1-\hat y)=\hat y-y$$

**Common mistake:** missing the transpose. For $W^Tx$ each hidden neuron uses a **column** of $W$. For $Wx$ it uses a **row**.

| Do | Question |
|---|---|
| **First** | [Q25](guide.html#q25): forward, proof, gradients (makeup, 6 marks) |
| **Then** | [Q46](guide.html#q46): two hidden layers, ReLU, dead neuron (27 December, 6 marks) |
| If time | [Q26](guide.html#q26): full pass with the hidden layer (8 marks) |
| If time | [Q27](guide.html#q27): forward pass and MSE. [Q24](guide.html#q24): the proof in full |

## 7. 🔴 Softmax and cross-entropy (20 min)

**In three of the six 2026 papers, one of the three newest.** Learn: [softmax](topic4.html#s4), [cross-entropy and the gradient](topic4.html#s5).

**Steps to write**

1. Find $e^z$ for each class. Add them.
2. $P=e^z\div\text{sum}$. Check that they add to 1.
3. Loss $=-\ln(P\text{ of the true class})$.
4. Gradient $=P-y$. Check that it adds to 0.

**The reason to write:** *"The gradient of the true class is negative. We subtract it, so its score goes up."*

**Common mistake:** pressing $\log$ on the calculator. Use **ln**.

| Do | Question |
|---|---|
| **First** | [Q19](guide.html#q19): softmax, loss, gradient (6 marks) |
| **Then** | [Q20](guide.html#q20): 4 diseases, and count the weights |
| If time | [Q21](guide.html#q21): 5 classes |

## 8. 🔴 Count a dense network, overfitting, check a design (45 min)

**4.5 marks on 27 December, 27 in June and March.** Learn: [count, draw, read Keras](topic5.html#s5), [check a design](topic5.html#s8), [which activation and loss](topic4.html#s6).

**Steps to write**

1. Write the chain, for example $30\to64\to32\to1$.
2. Each layer: $(\text{inputs}+1)\times\text{neurons}$. If biases are excluded: inputs × neurons.
3. Last layer: 1 sigmoid is yes/no. Several with softmax is one of many. 1 with no activation is a number.

**Words for "check this design"**

| You see | Write |
|---|---|
| Training loss low, validation loss high | **Overfitting.** Fewer layers or neurons, dropout, early stopping, more data |
| Sigmoid or tanh in hidden layers | Gradients vanish. Use **ReLU** |
| A layer smaller than the number of classes | **Bottleneck:** information is lost. Make it wider |

| Do | Question |
|---|---|
| **First** | [Q47](guide.html#q47): count two designs, when to stop training (27 December, 6 marks) |
| **Then** | [Q28](guide.html#q28): read Keras code, 4,097 parameters |
| If time | [Q33](guide.html#q33): overfitting, compare two models |
| Read | [Q29](guide.html#q29): MNIST code. [Q32](guide.html#q32): find the flaws. [Q30](guide.html#q30) and [Q31](guide.html#q31) |

## 9. 🟡 Explain: ML or deep learning, class imbalance (15 min)

**Theory only.** Learn: [why deep learning](topic1.html#s3), [what kind of problem is it](topic1.html#s5).

Read [Q1](guide.html#q1) and [Q2](guide.html#q2) with their answers. Close them and say three points for each.

## 10. 🟢 Only if time is left

| Topic | Question |
|---|---|
| Threshold, precision, recall | [Q22](guide.html#q22) |
| Normal equation | [Q15](guide.html#q15) |
| Perceptron rule for a full epoch (2023-24 makeup) | [Q7](guide.html#q7) |
| $1\times1$ convolution, ResNet bottleneck | [Q44](guide.html#q44) |
| Network from a shape or a table (2023-24) | [Q8](guide.html#q8), [Q9](guide.html#q9), [Q10](guide.html#q10), [Q11](guide.html#q11) |
| Gradient descent on a formula, error surface (2023-24) | [Q16](guide.html#q16), [Q17](guide.html#q17), [Q18](guide.html#q18) |
| Softmax proof, computational graph (2023-24) | [Q23](guide.html#q23), [Q37](guide.html#q37), [Q38](guide.html#q38) |

## 11. Revision (45 min)

Say or write each answer first. Then open it.

1. Update rule with a perceptron, and with gradient descent. Which has the plus?
<details class="ans"><summary>Show answer</summary><div>

Perceptron: $w+\eta(y-\hat y)x$, **plus**. Gradient descent: $w-\eta g$, **minus**.

</div></details>

2. Why can one perceptron not solve XOR?
<details class="ans"><summary>Show answer</summary><div>

It draws one straight line. XOR is not linearly separable. Use a 2-2-1 network: OR and NAND, then AND.

</div></details>

3. $w=1.2$, $\eta=0.05$, gradients 0.3 and 0.5. New weight with the mini-batch?
<details class="ans"><summary>Show answer</summary><div>

Average $=0.4$. $1.2-0.05\times0.4=\mathbf{1.18}$.

</div></details>

4. What is the biggest slope of sigmoid, and where?
<details class="ans"><summary>Show answer</summary><div>

**0.25**, at $z=0$. ReLU has slope 1 for every positive input.

</div></details>

5. Say the five fixes. Which one is only for exploding?
<details class="ans"><summary>Show answer</summary><div>

**R I B S C:** ReLU, initialisation, batch normalisation, skip connections, clipping. Only **clipping** is just for exploding.

</div></details>

6. 32 filters of $3\times3$ on a colour image. How many parameters?
<details class="ans"><summary>Show answer</summary><div>

$(3\times3\times3+1)\times32=28\times32=\mathbf{896}$.

</div></details>

7. $64\times64$ input, $K=3$, $S=2$, $P=1$. Output size?
<details class="ans"><summary>Show answer</summary><div>

$\lfloor(64+2-3)/2\rfloor+1=31+1=\mathbf{32}$.

</div></details>

8. Three reasons why a CNN needs fewer parameters?
<details class="ans"><summary>Show answer</summary><div>

Local connectivity, weight sharing, pooling.

</div></details>

9. $\hat y=0.56$, $y=1$, $a=0.57$. Error and gradient of that output weight?
<details class="ans"><summary>Show answer</summary><div>

$\delta=0.56-1=-0.44$. Gradient $=-0.44\times0.57=\mathbf{-0.25}$.

</div></details>

10. $P$ of the true class is 0.665. Loss, and its gradient?
<details class="ans"><summary>Show answer</summary><div>

Loss $=-\ln0.665=\mathbf{0.408}$. Gradient $=0.665-1=\mathbf{-0.335}$.

</div></details>

11. Parameters of 10-20-5 with biases?
<details class="ans"><summary>Show answer</summary><div>

$11\times20+21\times5=220+105=\mathbf{325}$.

</div></details>

12. Write the cross-entropy loss for a sigmoid output, and for softmax.
<details class="ans"><summary>Show answer</summary><div>

**Sigmoid (binary):** $L=-\left[\,y\ln\hat y+(1-y)\ln(1-\hat y)\,\right]$

**Softmax (many classes):** $L=-\ln(P\text{ of the true class})$

**To remember:** the loss is always $-\ln$ of the probability given to the **right answer**. If $y=1$ use $\hat y$. If $y=0$ use $1-\hat y$.

**Only one class is true in softmax:** the target is $[1,0,0]$, $[0,1,0]$ or $[0,0,1]$. So the loss has only one term. If two answers can be true together, such as $[1,1,0]$, it is multi-label: use a sigmoid on each output, not softmax.

</div></details>

13. Scores $z=[2,1,0]$, true class 1, $\eta=0.1$. Probabilities, loss, gradient, and does $z_1$ go up or down? (Full question: [Q19](guide.html#q19))
<details class="ans"><summary>Show answer</summary><div>

1. $e^2,e^1,e^0=7.389,\ 2.718,\ 1$. Sum $=11.107$.
2. Divide each by the sum: $P=[0.665,\ 0.245,\ 0.090]$. They add to 1.
3. Loss $=-\ln(0.665)=\mathbf{0.408}$. Press **ln**, not log.
4. True class 1 means $y=[1,0,0]$. Gradient $=P-y=[-0.335,\ 0.245,\ 0.090]$. They add to 0.
5. $z_1=2-0.1\times(-0.335)=\mathbf{2.0335}$. It goes **up**, because minus a negative is plus.

</div></details>

14. What does $\dfrac{\partial L}{\partial z}$ mean, and what is it equal to?
<details class="ans"><summary>Show answer</summary><div>

It is the **gradient**: how much the loss changes when $z$ changes a little.

| Gradient | Formula | Used for |
|---|---|---|
| Softmax + cross-entropy | $\dfrac{\partial L}{\partial z_i}=P_i-y_i$ | the scores (Q19) |
| Sigmoid + cross-entropy | $\dfrac{\partial L}{\partial z}=\delta=\hat y-y$ | the output error (Q25) |
| A weight | $\dfrac{\partial L}{\partial w}=\delta\times\text{input of that weight}$ | the weight update |

**Then always:** new value $=$ old value $-\,\eta\times$ gradient.

**Negative gradient:** the value goes **up**. **Positive gradient:** it goes **down**.

</div></details>

**Last look:** the [formulas page](formulas.html).

**If time is short:** do only the questions marked **First** in the seven 🔴 parts, and Q35. That covers the whole last makeup paper, plus softmax, counting parameters and overfitting.

## 12. Small traps: where marks are lost

Most marks are lost in one small line inside, not in the formula. Write **every middle value** on its own line, with its sign and brackets.

| Question type | The trap | Correct line |
|---|---|---|
| Sigmoid | Sign of the power | For $z=-0.26$: $\dfrac1{1+e^{+0.26}}=0.435$ |
| Hidden layer | Row or column | $W^Tx$ uses a **column**. $Wx$ uses a **row** |
| Perceptron update | Plus or minus | $y-\hat y$ goes with **plus** |
| Gradient descent | Plus or minus | $\hat y-y$, or a given $g$, goes with **minus** |
| Negative gradient | Two minus signs | $0.7-0.1(-0.25)=0.7+0.025=0.725$ |
| Mini-batch | Forgetting to divide | Add the gradients, then **divide by how many** |
| Loss | Wrong button, wrong class | Use **ln**, and only the **true class** |
| Output size | Rounding and the $+1$ | $63/2=31.5$, round **down** to 31, then $+1=32$ |
| Conv parameters | Place of the $+1$ | $(3\times3\times C_{in}+1)\times\text{filters}$ |
| Conv parameters | Wrong channels | $C_{in}$ = number of filters in the **layer before** |
| Receptive field | Old or new jump | Use the **old** jump, then update the jump |
| Hidden error | Using the new weight | Use the **old** output weight |

**Quick checks:** sigmoid is between 0 and 1. Softmax adds to 1. $P-y$ adds to 0. A negative gradient makes the weight go **up**.
