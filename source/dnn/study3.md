# DNN Topic 3: Linear Regression and Gradient Descent

These notes start from the exam question. You need Topic 2's net input ($z=wx+b$) and a calculator.

**In one line:** one neuron with no activation predicts a number. Gradient descent improves its weights in small downhill steps.

## What the exam asks from this topic

| Priority | Question | Where | Seen in |
|---|---|---|---|
| 🔴 High | Batch, SGD and mini-batch update from given gradients | Section 1 | 19 Sep Q2 (6 marks), 26 Sep Q3 |
| 🔴 High | Update several weights; learning rate too big; when to stop | Sections 2, 3 | 27 Dec Q1c, June S1 Q4 |
| 🔴 High | Gradient from data, one batch update | Section 4 | 27 Dec Q1 (6 marks), March 2026 Q4 |
| 🟡 Medium | Normal equation | Section 5 | March 2026 Q4 |
| 🟢 Lower | Minimise a formula with a few steps; best learning rate | Section 6 | 2023 papers |
| 🟢 Lower | MSE, RMSE, MAE, $R^2$; feature scaling | Section 7 | slides, Module 3 |

**Short of time?** Section 1 alone was worth 6 marks on 19 September. It takes 15 minutes.

## 1. Batch, SGD and mini-batch

> **The question in short:** Given $w=0.80$, $\eta=0.10$ and $g_1=0.40,\ g_2=0.60,\ g_3=0.20,\ g_4=0.80$. Find the new weight with batch GD, SGD with $g_1$, and a mini-batch of samples 1 and 2. [Read it exactly as printed: Q12](guide.html#q12)
>
> **What to do:** average the gradients you are told to use. Then $w_{new}=w-\eta\times$ average.

$$\boxed{w_{new}=w-\eta\,\bar g}$$

**What the letters mean:** $w$ is the weight now. $\eta$ (eta, sometimes $\alpha$) is the learning rate, the step size. $g$ is the gradient, the slope of the loss for that sample.

| Method | Gradients used | Average | New $w$ |
|---|---|---|---|
| **Batch** | all four | $2.0/4=0.50$ | $0.80-0.10(0.50)=\mathbf{0.75}$ |
| **SGD** | $g_1$ only | $0.40$ | $0.80-0.10(0.40)=\mathbf{0.76}$ |
| **Mini-batch** | $g_1,g_2$ | $1.0/2=0.50$ | $0.80-0.10(0.50)=\mathbf{0.75}$ |

**Which one is better?**

| | Batch | SGD | Mini-batch |
|---|---|---|---|
| Samples per update | all $N$ | 1 | $B$ (32 to 256) |
| Updates per epoch | 1 | $N$ | $N/B$, rounded up |
| Path | smooth | noisy | fairly smooth |
| Speed | slow for big data | many small steps, poor GPU use | **fast on GPU** |
| Memory | high | low | medium |

**The sentence to write:** *"Mini-batch averages several samples, so it is less noisy than SGD, and it updates much more often than batch GD. It also uses the GPU well."*

**Counting updates.** $N=50{,}000$, $B=64$: $50000/64=781.25$, so 782 updates in one epoch.

**Common mistake:** adding the gradients and forgetting to divide. For a mini-batch of 2, divide by 2, not by 4.

**Quick check 1.** $w=2.0$, $\eta=0.1$, gradients $1.0,\ -0.4,\ 0.6$. Find the batch update and the SGD update with $g_2$.

## 2. Many weights at once

> **The question in short:** $\nabla J=[10,40,8,20]$, $W=[10,5,3,7]$. Perform one update with $\alpha=0.001$, then with $\alpha=0.9$. [Read it exactly as printed: Q14](guide.html#q14)
>
> **What to do:** the same rule for each weight, position by position.

$$\begin{bmatrix}10\\5\\3\\7\end{bmatrix}-0.001\begin{bmatrix}10\\40\\8\\20\end{bmatrix}=\begin{bmatrix}9.99\\4.96\\2.992\\6.98\end{bmatrix}\qquad\begin{bmatrix}10\\5\\3\\7\end{bmatrix}-0.9\begin{bmatrix}10\\40\\8\\20\end{bmatrix}=\begin{bmatrix}1\\-31\\-4.2\\-11\end{bmatrix}$$

$\nabla J$ ("grad J") is the list of slopes, one for each weight. Full question: [guide, Q14](guide.html).

**Direction:** positive gradient → weight goes **down**. Negative gradient → weight goes **up**. Example: $w=0.8$, $\eta=0.1$, $g=-0.6$ gives $0.8+0.06=0.86$.

**Common mistake:** that question also gives the input $X$. The gradient is already computed, so $X$ is not used.

**Quick check 2.** $W=[1,-2]$, $\nabla J=[-5,3]$, $\alpha=0.2$. New $W$?

## 3. Learning rate and when to stop

> **The question in short:** What problems arise with a very large learning rate? Discuss convergence criteria. [Read it exactly as printed: Q14](guide.html#q14)
>
> **What to do:** name overshoot, oscillation, divergence. Then list the five stopping rules.

| Learning rate | What the loss does |
|---|---|
| Too small | falls very slowly |
| Good | falls fast, then becomes flat |
| Too large | jumps up and down |
| Far too large | grows, becomes NaN |

**Stopping rules, "GLWEV":**

1. **G**radient is tiny: $\lVert\nabla J\rVert<\varepsilon$ (for example $10^{-4}$).
2. **L**oss stops changing.
3. **W**eights stop changing.
4. **E**pochs reach the maximum.
5. **V**alidation loss starts rising (early stopping).

**How to pick $\eta$:** try 0.001, 0.01, 0.1, 1 and plot the loss. Many people start larger and make it smaller during training (learning rate schedule).

**Quick check 3.** The loss goes 5, 9, 20, 61. What is wrong, and what do you do?

## 4. One full step from data

> **The question in short:** Given the data, compute the gradient at the start and perform one batch update. Show the residuals. [Read it exactly as printed: Q15](guide.html#q15)
>
> **What to do:** make a table: prediction, error, error × $x$. Add the columns. Divide by $N$. Update.

**The model:** a single neuron with **no activation** (identity): $\hat y=w_0+w_1x$.

**The loss:** $J=\dfrac1{2N}\sum(\hat y-y)^2$. The $\frac12$ only cancels the 2 when we differentiate.

**The gradient:**

$$\frac{\partial J}{\partial w_0}=\frac1N\sum(\hat y-y),\qquad\frac{\partial J}{\partial w_1}=\frac1N\sum(\hat y-y)\,x$$

In matrix form: $\nabla J=\frac1NX^T(Xw-y)$. $X$ has a first column of 1s.

**Slide example.** Size 1, 2, 3 and price 2, 4, 5. Start $w=[0,0]$, $\eta=0.1$.

| $x$ | $y$ | $\hat y$ | Error $e$ | $e\cdot x$ |
|---|---|---|---|---|
| 1 | 2 | 0 | −2 | −2 |
| 2 | 4 | 0 | −4 | −8 |
| 3 | 5 | 0 | −5 | −15 |
| | | **Sum** | **−11** | **−25** |

**Loss before:** $(4+16+25)/6=7.5$.

**Gradient:** $[-11/3,\ -25/3]=[-3.667,\ -8.333]$.

**Update:** $w_0=0+0.367=\mathbf{0.367}$, $w_1=0+0.833=\mathbf{0.833}$.

**Loss after:** predictions $1.20,2.03,2.87$, and $J=1.51$. It fell from 7.5 to 1.51 in one step.

**Why gradient descent is safe here:** squared error with a linear model is **convex** (one bowl). There is only one minimum.

**Common mistake:** error is **prediction − actual**. With actual − prediction, the sign flips and you must add, not subtract.

**Quick check 4.** Data $(1,3)$ and $(2,5)$, $w=[0,1]$. Find the two gradients.

## 5. The exact answer: normal equation

> **The question in short:** Find the optimal weights using normal equations and say whether the first update moves toward the optimum. [Read it exactly as printed: Q15](guide.html#q15)
>
> **What to do:** find five numbers: $N,\sum x,\sum x^2,\sum y,\sum xy$. Put them in the $2\times2$ system.

$$\begin{bmatrix}N&\sum x\\\sum x&\sum x^2\end{bmatrix}\begin{bmatrix}w_0\\w_1\end{bmatrix}=\begin{bmatrix}\sum y\\\sum xy\end{bmatrix}$$

$$D=N\sum x^2-\Big(\sum x\Big)^2,\qquad w_0=\frac{\sum x^2\sum y-\sum x\sum xy}{D},\qquad w_1=\frac{N\sum xy-\sum x\sum y}{D}$$

### Exam question (March 2026, Q4, 6 marks)

> **The actual question:** Data $(1,2),(2,5),(4,11),(5,14)$, $\eta=0.05$, $w_0=1$, $w_1=-1$. (a) Gradient at initialisation. (b) One batch update. (c) Optimal weights with normal equations; does the first update move toward the optimum?

- (a) Residuals $-2,-6,-14,-18$. Gradient $[-10,-40]$.
- (b) $w=[1.5,\ 1]$.
- (c) $D=4(46)-144=40$. Optimum $w=[-1,3]$. The loss falls from 70 to 11.125, so yes.

Every step is in the [guide, Q15](guide.html).

**How to check your line:** put the points in. $-1+3(1)=2$ ✓, $-1+3(5)=14$ ✓.

**Quick check 5.** Points $(0,1),(1,3),(2,5)$. Find the best line with the formulas.

## 6. Minimise a formula with a few steps

> **The question in short:** Find the minimum of $t=(2p+3)^2$ starting at $p=6$ with learning rate 0.1. Do 3 iterations. [Read it exactly as printed: Q16](guide.html#q16)
>
> **What to do:** differentiate once. Then repeat the update in a table.

$t'=2(2p+3)(2)=8p+12$.

$$6\to6-0.1(60)=0\to0-0.1(12)=-1.2\to-1.2-0.1(2.4)=-1.44$$

The true minimum is $p=-1.5$.

**Best learning rate for a bowl:** $\eta_{opt}=1/(\text{second derivative})$. Here the second derivative is 8, so $\eta_{opt}=0.125$: from $p=6$, one step gives $6-0.125(60)=-1.5$, exactly the minimum. It converges for $\eta<2\eta_{opt}=0.25$ and diverges above that.

**Quick check 6.** $E=(w-4)^2$, start $w=0$, $\eta=0.25$. Do 2 steps.

## 7. Measuring a regression model, and scaling

> **The question will look like this:** Compute MSE, RMSE, MAE and $R^2$. Or: why scale the features?
>
> **What to do:** one table of errors, then four formulas.

| $y$ | $\hat y$ | $y-\hat y$ | square | absolute |
|---|---|---|---|---|
| 2 | 3 | −1 | 1 | 1 |
| 5 | 5 | 0 | 0 | 0 |
| 9 | 8 | 1 | 1 | 1 |
| 14 | 12 | 2 | 4 | 2 |
| | | **Sum** | **6** | **4** |

- MSE $=6/4=1.5$. RMSE $=\sqrt{1.5}=1.22$. MAE $=4/4=1$.
- $\bar y=30/4=7.5$. $\sum(y-\bar y)^2=30.25+6.25+2.25+42.25=81$. $R^2=1-6/81=0.926$.

$R^2=1$ is perfect. 0 is no better than always saying the mean. Below 0 is worse than that.

**Scaling.** If one feature is in thousands and another is below 1, the bowl is long and thin and gradient descent zigzags. Scale first:

- Min-max: $\dfrac{x-\min}{\max-\min}$ (0 to 1).
- Standardise: $\dfrac{x-\mu}\sigma$ (mean 0, standard deviation 1).

**Quick check 7.** Which metric is least affected by one huge error: MSE, RMSE or MAE?

## Practice problems

1. **(26 September 2026, Q3a and b, 2 marks)** A research team is training a deep neural network for industrial anomaly detection. During experimentation, they evaluate different optimization strategies and activation functions. Consider a network parameter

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

    *(Parts (c) and (d) of this question are in the [guide, Q35](guide.html#q35).)*

2. **(Question bank Q22)** A neural-network parameter has w = 0.8, learning rate 0.1, and gradient -0.6. Calculate the updated parameter and explain why the parameter increases despite gradient descent.

3. **(June 2026 Set 1, Q4, 5 marks)** A Deep Neural Network is being trained to predict house prices based on three features: [5 Marks]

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

4. $N=60{,}000$, $B=128$. Updates in one epoch, and in 10 epochs?

5. Data 1, 2, 3 → 2, 4, 5. After one step $w=[0.3667,0.8333]$. Do the second step with $\eta=0.1$.

6. **(March 2026, Q4, 6 marks)** Given data: (1,2), (2,5), (4,11), (5,14). (02+02+02=06Marks)

    $$\text{Model: }\hat y=w_0+w_1x$$

    $$\text{Loss: }J=\frac1{2N}\sum(y-\hat y)^2$$

    $\eta$=0.05,w0=1,w1=−1

    (a) Compute gradient at initialization.

    (b) Perform one batch update. (Show intermediate residual computation clearly.)

    (c) Find optimal weights using normal equations and state whether the first update moves toward optimum.

7. **(Question bank Q24)** A company trains a DNN using SGD and notices that the loss fluctuates heavily between iterations. Another implementation using Batch GD is extremely slow. Recommend a training strategy and justify your decision.

8. **(Question bank Q25)** A model's loss decreases very slowly after several epochs. The developer proposes increasing the learning rate by 20 times. Analyze the possible benefits and risks of this decision.

9. Find the normal-equation line for $(1,2),(2,4),(3,5)$.

10. $t=(p-3)^2$, start $p=0$, learning rate 0.1. Do 3 iterations.

11. Training loss is low, test loss is high. Which problem is it, and name two fixes.

## Answers

**Quick checks**

1. Batch: average $1.2/3=0.4$, $w=2-0.04=1.96$. SGD with $g_2$: $2-0.1(-0.4)=2.04$.
2. $[1+1,\ -2-0.6]=[2,-2.6]$.
3. The loss grows (diverges). The learning rate is too large. Reduce it, for example 10 times, and scale the features.
4. Predictions 1 and 2, errors $-2,-3$. $\partial J/\partial w_0=-5/2=-2.5$. $\partial J/\partial w_1=(-2-6)/2=-4$.
5. $N=3$, $\sum x=3$, $\sum x^2=5$, $\sum y=9$, $\sum xy=13$. $D=15-9=6$. $w_0=(45-39)/6=1$, $w_1=(39-27)/6=2$. $\hat y=1+2x$.
6. $E'=2(w-4)$. Step 1: $0-0.25(-8)=2$. Step 2: $2-0.25(-4)=3$.
7. MAE, because it does not square the error.

**Practice problems**

1. SGD: $1.20-0.015=1.185$. Mini-batch: average 0.40, $1.20-0.02=1.18$. Batch: average 0.45, $1.20-0.0225=1.1775$. [All parts, step by step: Q13](guide.html#q13)
2. $0.8-0.1(-0.6)=0.86$. A negative gradient means the loss falls when $w$ grows, so moving downhill means increasing $w$.
3. $[9.99,\ 4.96,\ 2.992,\ 6.98]$ and $[1,\ -31,\ -4.2,\ -11]$. [All parts, step by step: Q14](guide.html#q14)
4. $60000/128=468.75$, so 469. In 10 epochs 4,690.
5. Errors $-0.8,\ -1.967,\ -2.133$. Gradient $[-1.633,\ -3.711]$. $w=[0.530,\ 1.204]$. The loss falls from 1.51 to 0.32.
6. Gradient $[-10,-40]$, update $[1.5,1]$, optimum $[-1,3]$, loss 70 → 11.125. [All parts, step by step: Q15](guide.html#q15)
7. Mini-batch gradient descent, for example $B=64$: averaging reduces the noise, and there are still many updates per epoch. Also lower the learning rate over time.
8. Benefit: larger steps, faster progress if the rate was too small. Risk: overshooting, oscillation, NaN. Better: raise it 2 to 3 times, watch the loss, use a schedule, and check feature scaling.
9. $N=3$, $\sum x=6$, $\sum x^2=14$, $\sum y=11$, $\sum xy=25$. $D=42-36=6$. $w_0=(154-150)/6=0.667$, $w_1=(75-66)/6=1.5$.
10. $t'=2(p-3)$. $0\to0.6\to1.08\to1.464$.
11. Overfitting. More data, regularisation, a simpler model, or early stopping.
