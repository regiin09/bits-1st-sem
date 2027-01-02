# DNN Topic 2: Artificial Neuron and Perceptron

These notes start from the exam question. You need only adding, multiplying and comparing with 0.

**In one line:** a neuron multiplies each input by a weight, adds them with a bias, and decides. One neuron draws one straight line. For anything more complex you need a hidden layer.

## What the exam asks from this topic

This topic is in **7 of the 8** EC-2 papers, about 6 marks on average. It was not in the newest one (27 December 2026).

| Priority | Question | Where | Seen in |
|---|---|---|---|
| 🔴 High | XOR: why one perceptron fails, and a network that works | Sections 6, 7 | 26 Sep Q2, 19 Sep Q1a, June S1 Q2, June S2 Q4 |
| 🔴 High | One neuron: net input, output, one update | Sections 1, 4 | 26 Sep Q2a, b |
| 🟡 Medium | Find weights for AND, OR, NOR with inequalities | Section 3 | March 2026 Q2, 2023 regular Q1 |
| 🟡 Medium | Build a network from a boolean expression or a shape | Section 8 | March 2026 Q2, 2023 papers |
| 🟢 Lower | Train for one epoch in a table | Section 5 | 2023 makeup Q1 |

**Short of time?** Sections 1, 3, 6 and 7.

## 1. One neuron

> **The question will look like this:** A neuron has $x=[1,-2]$, $w=[0.6,-0.4]$, $b=0.2$. Calculate the net input and output.
>
> **What to do:** multiply pairs, add, add the bias. Then apply the activation.

$$z=w_1x_1+w_2x_2+b,\qquad\text{output}=f(z)$$

**Step 1.** $0.6\times1=0.6$

**Step 2.** $-0.4\times(-2)=0.8$

**Step 3.** $z=0.6+0.8+0.2=\mathbf{1.6}$

**Step 4: activation.** It depends on the question:

| Activation | Output for $z=1.6$ |
|---|---|
| Step (perceptron) | $1.6\ge0$, so **1** |
| Sigmoid | $1/(1+e^{-1.6})=\mathbf{0.832}$ |
| ReLU | $\max(0,1.6)=\mathbf{1.6}$ |

**What each part means**

| Part | Meaning | Like in the brain |
|---|---|---|
| $x$ | input value | signal at the dendrite |
| $w$ | importance of the input; negative means "against" | strength of the synapse |
| $b$ | makes the neuron easier or harder to fire | firing threshold |
| $z$ | total evidence | cell body |
| $f$ | decision | axon output |

**Bias and threshold are the same idea.** "Fire if $w_1x_1+w_2x_2\ge\theta$" is the same as "fire if $w_1x_1+w_2x_2-\theta\ge0$", so $b=-\theta$. The slides write the bias as $w_0$ with an input $x_0=1$.

**Quick check 1.** $x=[2,1]$, $w=[0.5,-1]$, $b=-0.5$. Find $z$ and the step output.

## 2. The perceptron draws a line

> **The question will look like this:** Write the decision boundary. Which side is class 1?
>
> **What to do:** set $z=0$. That is the line. Test one point to find the side.

$$w_1x_1+w_2x_2+b=0$$

**Example.** $w=[1,1]$, $b=-1.5$. The line is $x_1+x_2=1.5$. Test $(1,1)$: $z=0.5\ge0$, so $(1,1)$ is on the class 1 side. Test $(0,0)$: $z=-1.5$, class 0.

**Linearly separable** means one line can split the classes with no mistakes. In 3 inputs it is a plane. In more it is a hyperplane.

**Quick check 2.** For $w=[2,-1]$, $b=0$, which class is the point $(1,3)$?

## 3. Logic gates: find the weights

> **The question in short:** Derive the inequalities for AND and OR using the perceptron model and find suitable weights and bias. [Read it exactly as printed: Q6](guide.html#q6)
>
> **What to do:** make a table with the 4 rows. Put each row into $z$. Write "$\ge0$" for output 1 and "$<0$" for output 0. Then choose numbers.

Filled circle = output 1. Empty circle = output 0. The orange line is the decision boundary.

{{plots}}
{{pts: 0001 | AND | 1,1,-1.5}}
{{pts: 0111 | OR | 1,1,-0.5}}
{{pts: 0110 | XOR: no line }}
{{/plots}}

**AND, step by step.**

| $x_1$ | $x_2$ | $z$ | Target | Needs |
|---|---|---|---|---|
| 0 | 0 | $b$ | 0 | $b<0$ |
| 0 | 1 | $w_2+b$ | 0 | $w_2+b<0$ |
| 1 | 0 | $w_1+b$ | 0 | $w_1+b<0$ |
| 1 | 1 | $w_1+w_2+b$ | 1 | $w_1+w_2+b\ge0$ |

Choose $w_1=w_2=1$. Then $1+b<0$ and $2+b\ge0$, so $b$ is between −2 and −1. Take $\mathbf{b=-1.5}$, the middle.

**All gates with 0/1 inputs:**

| Gate | Outputs for 00, 01, 10, 11 | $w_1,w_2$ | $b$ |
|---|---|---|---|
| AND | 0, 0, 0, 1 | 1, 1 | −1.5 |
| OR | 0, 1, 1, 1 | 1, 1 | −0.5 |
| NAND | 1, 1, 1, 0 | −1, −1 | 1.5 |
| NOR | 1, 0, 0, 0 | −1, −1 | 0.5 |

**Many answers are correct.** The slides use AND: $w_0=-1,\ w_1=w_2=0.75$. Check: $0.75-1<0$ and $1.5-1\ge0$ ✓. Any values that satisfy the inequalities get the marks.

**Trick:** NAND is AND with all signs flipped. NOR is OR with all signs flipped.

**Common mistake:** using weights from a book that codes inputs as −1 and +1. With 0/1 inputs they can fail. Always check all 4 rows.

**Quick check 3.** Do $w_1=w_2=2$, $b=-1$ make AND or OR?

## 4. The learning rule: one update

> **The question in short:** Apply one iteration of the perceptron learning rule and compute the updated weights and bias. [Read it exactly as printed: Q3](guide.html#q3)
>
> **What to do:** error = truth − output. New weight = old + $\eta$ × error × input. Bias: the same with input 1.

$$w_i\leftarrow w_i+\eta(t-\hat y)x_i,\qquad b\leftarrow b+\eta(t-\hat y)$$

$t$ is the true answer (target). $\eta$ ("eta") is the learning rate.

### Exam question (26 September 2026, Q2a and b, 2 marks)

> **The actual question:** $x=[1,1]$, $w=[0.8,-0.5]$, $b=-0.2$, sigmoid activation, $y=1$, $\eta=0.1$. Calculate the net input, the output and the error. Apply one update.

**Step 1.** $z=0.8-0.5-0.2=0.1$

**Step 2.** $\hat y=\sigma(0.1)=0.525$

**Step 3.** error $=1-0.525=0.475$

**Step 4.** $\eta\times$ error $=0.0475$. Both inputs are 1:

$$w=[0.8475,\ -0.4525],\qquad b=-0.1525$$

**Read the sign:**

| Output | Target | Error | What happens |
|---|---|---|---|
| 0 | 1 | +1 | weights of active inputs go **up** |
| 1 | 0 | −1 | weights of active inputs go **down** |
| same | same | 0 | no change |

An input of 0 never changes its weight.

**Quick check 4.** $w=[1,1]$, $b=0$, $x=[1,0]$, target 0, $\eta=0.5$, step activation. New weights and bias?

## 5. Training for a full epoch

> **The question in short:** Train the perceptron for one epoch. Show the weights after each row. [Read it exactly as printed: Q7](guide.html#q7)
>
> **What to do:** make one table. Use the **new** weights for the next row. Stop when a full epoch has no error.

**Example: train a NOT gate** ($0\to1$, $1\to0$), $\eta=1$, start $w=0,b=0$.

| Epoch | $x$ | $z=wx+b$ | $\hat y$ | $t$ | Error | New $w$ | New $b$ |
|---|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 0 | −1 | −1 | −1 |
| 2 | 0 | −1 | 0 | 1 | +1 | −1 | 0 |
| 2 | 1 | −1 | 0 | 0 | 0 | −1 | 0 |
| 3 | 0 | 0 | 1 | 1 | 0 | −1 | 0 |
| 3 | 1 | −1 | 0 | 0 | 0 | −1 | 0 |

Epoch 3 has no error. Finished: $w=-1$, $b=0$.

**Convergence theorem:** if the data **is** linearly separable, this rule finds a correct line in a finite number of steps. If it is **not**, it never settles, however many epochs you run.

**Common mistake:** using the starting weights for every row. Each row uses the weights left by the row before.

**Quick check 5.** A team trains one perceptron on XOR for 10,000 epochs. Will it work?

## 6. XOR: why one perceptron fails

> **The question in short:** Identify the logical function and explain why a single-layer perceptron cannot learn it. [Read it exactly as printed: Q3](guide.html#q3)
>
> **What to do:** say "XOR", say "not linearly separable", show the contradiction with inequalities.

| $x_1$ | $x_2$ | XOR | Needs |
|---|---|---|---|
| 0 | 0 | 0 | $b<0$ |
| 0 | 1 | 1 | $w_2+b\ge0$ |
| 1 | 0 | 1 | $w_1+b\ge0$ |
| 1 | 1 | 0 | $w_1+w_2+b<0$ |

**Step 1.** Add the two middle rows: $w_1+w_2+2b\ge0$.

**Step 2.** Move one $b$: $w_1+w_2+b\ge-b$.

**Step 3.** $b<0$, so $-b>0$. So $w_1+w_2+b>0$.

**Step 4.** The last row says it is below 0. Impossible.

**The same reason** works for circles inside circles, and for any data where one line is not enough. More neurons in the **same** output layer, or more epochs, do not help. Only a **hidden layer with a non-linear activation** helps.

**Quick check 6.** Which of these is linearly separable: AND, OR, XOR, NOR?

## 7. Solving XOR with a hidden layer

> **The question in short:** Propose a network that solves it. Draw it, explain the hidden neurons and count the parameters. [Read it exactly as printed: Q4](guide.html#q4)
>
> **What to do:** 2-2-1. Hidden: OR and NAND. Output: AND. 9 parameters.

{{net: 2,2,1 | x1 and x2, OR and NAND, AND}}

**2-2-1 means:** 2 inputs, 2 hidden neurons, 1 output neuron.

$$h_1=\text{OR},\qquad h_2=\text{NAND},\qquad y=h_1\ \text{AND}\ h_2$$

**The weights (write these in the exam):**

| Neuron | Weights | Bias |
|---|---|---|
| $h_1$ (OR) | 1, 1 | −0.5 |
| $h_2$ (NAND) | −1, −1 | 1.5 |
| $y$ (AND) | 1, 1 | −1.5 |

**Check all four rows.** Each arrow is the step rule: $z\ge0$ gives 1, $z<0$ gives 0.

| $x_1,x_2$ | $h_1$: $x_1+x_2-0.5$ | $h_2$: $-x_1-x_2+1.5$ | $y$: $h_1+h_2-1.5$ |
|---|---|---|---|
| 0, 0 | −0.5 → 0 | 1.5 → 1 | −0.5 → **0** |
| 0, 1 | 0.5 → 1 | 0.5 → 1 | 0.5 → **1** |
| 1, 0 | 0.5 → 1 | 0.5 → 1 | 0.5 → **1** |
| 1, 1 | 1.5 → 1 | −0.5 → 0 | −0.5 → **0** |

**In words:** "at least one, but not both".

**Parameters:** hidden $(2+1)\times2=6$, output $(2+1)\times1=3$, total **9**.

**Role of hidden neurons (write this):** each hidden neuron draws one line. Together they move the points to a new space where one line can split them.

**See the points move.** The output neuron sees $(h_1,h_2)$, not $(x_1,x_2)$:

| $x_1,x_2$ | $h_1,h_2$ | XOR |
|---|---|---|
| 0, 0 | 0, 1 | 0 |
| 0, 1 | **1, 1** | 1 |
| 1, 0 | **1, 1** | 1 |
| 1, 1 | 1, 0 | 0 |

Both "1" rows land on the same point $(1,1)$. Now one line can separate it from the other two points.

**Quick check 7.** If the hidden layer has 4 neurons, how many parameters does the 2-4-1 network have?

## 8. Build a network from a boolean expression or a shape

> **The question in short:** Construct an MLP for this expression, or for this rectangle. Give the depth and width. [Read it exactly as printed: Q9](guide.html#q9)
>
> **What to do:** one hidden neuron for each AND term or each side of the shape. Then one output neuron: OR for terms, AND for sides.

**A. Boolean expression.** For an AND term: weight $+1$ for a plain letter, $-1$ for a NOT letter, 0 if it is absent. Bias $=0.5-(\text{number of plain letters})$.

Example: $Y=A\bar B+BC$.

| Neuron | Term | $A,B,C$ | Bias |
|---|---|---|---|
| $h_1$ | $A\bar B$ | $1,-1,0$ | $0.5-1=-0.5$ |
| $h_2$ | $BC$ | $0,1,1$ | $0.5-2=-1.5$ |
| $y$ | OR | $1,1$ | $-0.5$ |

Check $(1,0,0)$: $h_1=0.5\to1$, $y=0.5\to1$ ✓. Check $(1,1,0)$: $h_1=-0.5\to0$, $h_2=-0.5\to0$, $y=0$ ✓.

**B. A shape.** Each side is a line. Write "inside" as something $\ge0$. A shape with $n$ sides needs $n$ hidden neurons and an output bias of $0.5-n$.

Example: the triangle $x_1\ge0,\ x_2\ge0,\ x_1+x_2\le4$: $h_1=x_1$, $h_2=x_2$, $h_3=-x_1-x_2+4$, output $h_1+h_2+h_3-2.5$.

**Two shapes?** Build each one, then OR them: 3 layers.

**Depth and width.** Depth = number of layers with weights (hidden + output). Width = neurons in the largest hidden layer.

**XOR of $n$ inputs.** Deep: $3(n-1)$ perceptrons, $2\lceil\log_2n\rceil$ layers. One hidden layer: $2^{n-1}$ hidden perceptrons.

**Quick check 8.** How many perceptrons and layers for XOR of 4 inputs? How many hidden perceptrons with a single hidden layer?

## Practice problems

1. $x=[1,-2]$, $w=[0.6,-0.4]$, $b=0.2$. Find $z$, and the output for step, sigmoid and ReLU.

2. Find weights and bias for NAND with the inequality method. Check all 4 rows.

3. **(March 2026, Q2, 5 marks)** Design a 2-layer perceptron network using multiple AND/OR gates to implement the Boolean function F(x1,x2,x3,x4)=(x1∧x2)∨(x3∧x4) (01+03+01=05 Marks)

    where x1, x2, x3, x4 ∈ {0,1}and

    Activation function for each neuron is f(z) = 1 if z ≥ 0,<br>
    f(z) = 0 if z < 0

    a) Decompose the Boolean function into hidden layer and output layer operations.

    b) Derive the inequalities for an AND, OR gates using the perceptron model and determine suitable weights and bias.

    c) Show the final weights, biases, and draw the 2-layer perceptron network.

4. **(2023-24 Regular, Q1, 5 marks)** Given a truth table, design a perceptron and find the weights and threshold of the perceptron. [5]

    | $x_1$ | $x_2$ | $y$ |
    |---|---|---|
    | 0 | 0 | 1 |
    | 1 | 0 | 0 |
    | 0 | 1 | 0 |
    | 1 | 1 | 0 |

5. **(2023-24 Makeup, Q1, 5 marks)** Consider a single layer perceptron having 2 inputs and 1 output. Let threshold be 0.5, learning rate be 0.6, bias be -2 and weight values $w_1=0.3$ and $w_2=0.7$. Given the input patterns in the table, compute the value of the output and train using perceptron learning rule for one epoch. [5]

    | E.g. # | $x_1$ | $x_2$ | $y$ |
    |---|---|---|---|
    | 1 | 1 | 1 | +1 |
    | 2 | 1 | 0 | +1 |
    | 3 | 0 | 1 | -1 |
    | 4 | 0 | 0 | +1 |

6. Train OR with $\eta=0.5$ from $w=(0,0)$, $b=0$, rows in the order 00, 01, 10, 11. Step output 1 if $z\ge0$. Give the final weights and the epoch with no error.

7. **(Question bank Q1)** A bank uses a single-layer neural network to classify loan applications based on income and credit score. During testing, the classifier consistently misclassifies cases where the positive and negative examples cannot be separated by a straight line. Analyze the reason for this behavior and explain what architectural change would make the problem solvable.

8. **(Question bank Q7)** A team argues that a sufficiently large number of neurons in a single-layer Perceptron should be able to solve any binary classification problem. Evaluate this claim using a suitable decision-boundary example.

9. **(2023-24 Makeup, Q3, 6 marks)** Construct an MLP for the given complex decision boundary. [6]

    <div class="net plot"><svg viewBox="0 0 240 200" role="img" aria-label="Rectangle with corners P(4,6), Q(7,6), R(7,2), S(4,2)"><path d="M70 40H170V155H70Z"/><text x="70" y="28">P(4, 6)</text><text x="170" y="28">Q(7, 6)</text><text x="70" y="178">S(4, 2)</text><text x="170" y="178">R(7, 2)</text></svg></div>

10. **(2023-24 Regular, Q2, 5 marks)** Construct an MLP for the given boolean expression. What is the depth and width of the MLP? [5]

    | A | B | C | D | Y |
    |---|---|---|---|---|
    | 1 | 0 | 1 | 0 | 1 |
    | 1 | 1 | 1 | 0 | 1 |
    | 1 | 0 | 0 | 1 | 1 |
    | 1 | 0 | 1 | 1 | 1 |
    | 1 | 0 | 0 | 0 | 1 |

11. Show that $w_1=w_2=0.75$, $b=-1$ is an AND gate.

12. **(June 2026 Set 2, Q4, 5 marks)** A data scientist is building a fraud detection system to classify financial transactions as either Fraudulent or Legitimate. When the transaction features are plotted in 2D space, it is observed that:

    • The two classes form overlapping, concentric circular clusters<br>
    • No single linear boundary can separate them effectively

    Answer the following: [5 Marks]

    a) Why would a Single-Layer Perceptron completely fail in this fraud detection scenario? What is the mathematical reason behind this limitation?

    b) Propose an MLP architecture suitable for this problem. Justify your choice of:

    • Number of hidden layers and neurons<br>
    • Activation functions at hidden and output layers<br>
    • How the network learns non-linear boundaries through backpropagation

    c) If the fraud detection model needs to classify transactions into 4 categories (Legitimate, Minor Fraud, Major Fraud, Identity Theft), how would the output layer of the perceptron network change? Calculate the minimum number of perceptrons needed across the network.

## Answers

**Quick checks**

1. $z=0.5(2)-1(1)-0.5=1-1-0.5=-0.5$. Below 0, so the output is 0.
2. $z=2(1)-3=-1$. Class 0.
3. OR. $(0,1)$ gives $2-1=1\ge0$, so output 1. AND would need 0 there.
4. $z=1\ge0$, output 1, error $0-1=-1$. $w=[1-0.5,\ 1-0]=[0.5,1]$, $b=-0.5$.
5. No. XOR is not linearly separable, so the rule never settles. The network needs a hidden layer.
6. AND, OR and NOR. XOR is not.
7. $(2+1)4+(4+1)1=12+5=17$.
8. $3(4-1)=9$ perceptrons in $2\times2=4$ layers. Single hidden layer: $2^3=8$ hidden perceptrons.

**Practice problems**

1. $z=0.6+0.8+0.2=1.6$. Step: 1. Sigmoid: 0.832. ReLU: 1.6.
2. Needs $b\ge0$, $w_2+b\ge0$, $w_1+b\ge0$, $w_1+w_2+b<0$. Choose $w=(-1,-1)$, $b=1.5$. Rows: 1.5, 0.5, 0.5, −0.5 → 1, 1, 1, 0 ✓.
3. $h_1$: weights (1,1,0,0), bias −1.5. $h_2$: weights (0,0,1,1), bias −1.5. $y$: weights (1,1), bias −0.5. [All parts, step by step: Q6](guide.html#q6)
4. NOR: $w=(-1,-1)$, $b=0.5$. Rows: 0.5, −0.5, −0.5, −1.5 → 1, 0, 0, 0 ✓. [All parts, step by step: Q8](guide.html#q8)
5. $b=-0.8,\ w_1=1.5,\ w_2=0.7$. The official key has $b=0.8$ because it wrote $-2+1.2=0.8$. The full table is in the guide, Q7. [All parts, step by step: Q7](guide.html#q7)
6. $w=(0.5,0.5)$, $b=-0.5$. The first epoch with no error is epoch 4. (Updates: epoch 1 rows 00 and 01, epoch 2 rows 00 and 10, epoch 3 row 00.)
7. One layer gives only the straight line $w_1x_1+w_2x_2+b=0$. Add at least one hidden layer with a non-linear activation (ReLU), with a sigmoid output.
8. False. Without a hidden layer the output is still one straight line of the inputs. XOR is the example.
9. Hidden: $-x_2+6$, $x_2-2$, $x_1-4$, $-x_1+7$. Output: all weights 1, bias −3.5 (AND of four). [All parts, step by step: Q11](guide.html#q11)
10. 5 with one per row (depth 2, width 5). $Y=A\bar B+AC\bar D$, so 2 hidden neurons are enough. [All parts, step by step: Q9](guide.html#q9)
11. $z$ for 00, 01, 10, 11: $-1,\ -0.25,\ -0.25,\ 0.5$ → 0, 0, 0, 1 ✓.
12. Part (c): $3+4=7$, if input nodes are not counted. The output is 4 neurons with softmax. [All parts, step by step: Q5](guide.html#q5)
