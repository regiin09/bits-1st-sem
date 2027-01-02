# DNN Topic 4: Linear Networks for Classification

These notes start from the exam question. You need Topic 2 (net input) and Topic 3 (the update rule).

**In one line:** the network gives scores. Sigmoid or softmax turns scores into probabilities. Cross-entropy says how wrong they are. The gradient is always **guess − truth**.

## What the exam asks from this topic

| Priority | Question | Where | Seen in |
|---|---|---|---|
| 🔴 High | Softmax, cross-entropy, gradient $P-y$ | Sections 3, 4 | 19 Sep Q4 (6 marks), June S1 Q6, June S2 Q5 |
| 🔴 High | Sigmoid or softmax? Which loss? Why? | Section 5 | June S1 Q3, June S2 Q1 to Q3 |
| 🟡 Medium | Derive $\partial L/\partial z=\hat y-y$ | Section 6 | 26 Sep Q1b, both 2023 papers |
| 🟡 Medium | Confusion matrix, precision, recall, F1 at a threshold | Section 7 | March 2026 Q1 (6 marks) |
| 🟢 Lower | One logistic regression step | Section 2 | slides, Module 4 |
| 🟢 Lower | Macro, weighted and top-K metrics | Section 8 | slides, Module 4 |

**Short of time?** Sections 3, 4 and 5. The softmax question has the same three steps every time.

## 1. Sigmoid: one score to one probability

> **The question will look like this:** Predict the probability and the class for $z=-3+1.2x$ when $x=4$. Where is the decision boundary?
>
> **What to do:** compute $z$, put it in the sigmoid, compare with 0.5. The boundary is where $z=0$.

$$\sigma(z)=\frac1{1+e^{-z}}$$

{{plots}}
{{curve: sigmoid | Sigmoid: 0 to 1}}
{{curve: dsig | Its slope: at most 0.25}}
{{/plots}}

**Example (slide): hours studied, pass or fail.**

| Hours $x$ | $z=-3+1.2x$ | $\hat y=\sigma(z)$ | Class |
|---|---|---|---|
| 1.5 | −1.2 | 0.231 | 0 (fail) |
| 2.5 | 0 | 0.500 | 1 (on the boundary) |
| 4 | 1.8 | 0.858 | 1 (pass) |

**Boundary:** $z=0$, so $x=3/1.2=2.5$ hours.

**Backwards (probability to $z$):** $z=\ln\dfrac p{1-p}$. For 90%: $z=\ln9=2.197$, so $x=(2.197+3)/1.2=4.33$ hours.

**Values worth knowing:** $\sigma(0)=0.5$, $\sigma(2)=0.881$, $\sigma(-2)=0.119$. And $\sigma(-z)=1-\sigma(z)$.

**Why not use a straight line?** It gives values below 0 and above 1, and one far-away point can move the boundary.

**On the calculator:** find $e^{-z}$ first, add 1, press $1/x$.

**Quick check 1.** $z=1$. Find $\sigma(1)$ and $\sigma(-1)$.

## 2. One logistic regression step

> **The question will look like this:** Do one SGD update for a sigmoid neuron with cross-entropy loss.
>
> **What to do:** $z$, then $\hat y$, then error $\hat y-y$, then error × input, then update.

$$\frac{\partial L}{\partial w_j}=(\hat y-y)\,x_j,\qquad\frac{\partial L}{\partial b}=\hat y-y$$

**Slide example.** $w=[0,0]$ (bias first), $\eta=0.5$, student: 1 hour, failed ($y=0$).

1. $z=0$, $\hat y=0.5$.
2. Error $=0.5-0=0.5$.
3. Gradient $=0.5\times[1,1]=[0.5,0.5]$. (The first 1 is for the bias.)
4. $w=[0,0]-0.5[0.5,0.5]=[-0.25,-0.25]$.

The weight went down, because a short study time should give a lower pass probability.

**This is the same formula as in linear regression.** Only $\hat y$ is different: now it has a sigmoid.

**Quick check 2.** Next student: 3 hours, passed. Use $w=[-0.25,-0.25]$, $\eta=0.5$. Find the new $w$.

## 3. Softmax: many scores to many probabilities

> **The question in short:** Logits $z=[2.0,1.0,0.0]$. Calculate $P_1,P_2,P_3$ to three decimals. [Read it exactly as printed: Q19](guide.html#q19)
>
> **What to do:** **exp, add, divide.** Check that the answers add to 1.

$$P_k=\frac{e^{z_k}}{\sum_je^{z_j}}$$

| Class | $z$ | $e^z$ | $P$ |
|---|---|---|---|
| 1 | 2.0 | 7.389 | $7.389/11.107=\mathbf{0.665}$ |
| 2 | 1.0 | 2.718 | $2.718/11.107=\mathbf{0.245}$ |
| 3 | 0.0 | 1.000 | $1.000/11.107=\mathbf{0.090}$ |
| | | **11.107** | **1.000** ✓ |

**Facts that get asked:**

- **Add the same number to every logit:** nothing changes. So $[7,6,5]$ gives the same answer as $[2,1,0]$.
- **Computers use this:** subtract the largest logit first, so $e^{1000}$ does not overflow.
- **Double every logit:** the model becomes more sure.
- **Two classes:** softmax of $[0,z]$ is exactly the sigmoid of $z$.
- A softmax output is never exactly 0 or 1.

**Common mistake:** a negative logit still gives a positive $e^z$. $e^{-1.2}=0.301$, not −0.301.

**Quick check 3.** Softmax of $[1,3,2]$ to three decimals.

## 4. Cross-entropy loss and the gradient

> **The question in short:** The true class is 1. Calculate the loss. Calculate the gradient for all logits. Will $z_1$ go up or down? [Read it exactly as printed: Q19](guide.html#q19)
>
> **What to do:** loss $=-\ln$(probability of the true class). Gradient $=P-y$ with $y$ one-hot. Negative gradient means up.

**Step 1: Loss.** $L=-\ln(0.665)=\mathbf{0.408}$. Only the true class counts, because every other $y$ is 0.

**Step 2: One-hot.** True class 1 → $y=[1,0,0]$.

**Step 3: Gradient.**

$$P-y=[0.665-1,\ 0.245,\ 0.090]=[\mathbf{-0.335},\ \mathbf{0.245},\ \mathbf{0.090}]$$

**Step 4: Direction.** New score = old score $-\ \eta\times$ gradient. Take $\eta=0.1$ (the learning rate, not a weight): $z_1=2-0.1(-0.335)=2.0335$: **up**. The other two go down.

**How big is the loss?**

| Probability of the true class | Loss $-\ln p$ |
|---|---|
| 0.9 | 0.105 |
| 0.5 | 0.693 |
| 0.1 | 2.303 |
| 0.01 | 4.605 |

Sure and wrong is punished hard.

**Binary version (BCE):** $L=-[y\ln\hat y+(1-y)\ln(1-\hat y)]$. If $y=1$, $L=-\ln\hat y$. If $y=0$, $L=-\ln(1-\hat y)$.

**Why $1-\hat y$ when $y=0$?** $y$ is the label, the correct answer: 1 = yes, 0 = no. $\hat y$ is a probability: the chance of **yes**. The two chances add to 1, so the chance of **no** is $1-\hat y$.

| Correct answer | Its probability | Loss if $\hat y=0.73$ |
|---|---|---|
| Yes, $y=1$ | $\hat y=0.73$ | $-\ln(0.73)=0.315$ |
| No, $y=0$ | $1-\hat y=0.27$ | $-\ln(0.27)=1.309$ |

The rule is the same as before: loss $=-\ln$(probability of the true class).

**Common mistake:** pressing $\log$ (base 10) on the calculator. Use $\ln$. $-\log_{10}(0.665)=0.177$ is wrong.

**Quick check 4.** For $P=[0.090,0.665,0.245]$ the true class is 3. Find the loss and the gradient.

## 5. Which activation and which loss?

> **The question in short:** Why is sigmoid used at the output and not ReLU or softmax? When would you replace it? [Read it exactly as printed: Q28](guide.html#q28)
>
> **What to do:** say what the task is, what the output must look like, and match it.

| Task | Output neurons | Activation | Loss | Reason |
|---|---|---|---|---|
| Number | 1 | none | MSE | any value is allowed |
| Yes / no | 1 | sigmoid | binary cross-entropy | one probability |
| One of $K$ | $K$ | softmax | categorical cross-entropy | probabilities add to 1 |
| Several of $K$ | $K$ | sigmoid each | BCE on each | independent yes / no |

**Why not ReLU at the output?** It has no upper limit, so it is not a probability.

**Why not MSE with sigmoid?** Look at a very wrong case, $y=1$, $\hat y=0.01$:

| | Gradient for $z$ | Learning |
|---|---|---|
| MSE | $2(\hat y-y)\hat y(1-\hat y)=-0.020$ | almost none, exactly when it is most wrong |
| Cross-entropy | $\hat y-y=-0.99$ | strong |

**Parameters of a linear classifier:** $(d+1)\times K$. For 4 inputs and 3 classes: $5\times3=15$.

**Quick check 5.** A news app gives each article one of 8 sections. Output neurons, activation, loss?

## 6. The proof that the gradient is guess − truth

> **The question in short:** Starting from the binary cross-entropy loss, use the chain rule to show that $\delta=\hat y-y$. [Read it exactly as printed: Q25](guide.html#q25)
>
> **What to do:** two pieces, multiply, cancel. Practise until you can write it in 3 minutes.

$$\frac{\partial L}{\partial z}=\underbrace{\frac{\partial L}{\partial\hat y}}_{\text{piece 1}}\times\underbrace{\frac{\partial\hat y}{\partial z}}_{\text{piece 2}}$$

**Piece 1.** The derivative of $\ln\hat y$ is $1/\hat y$. The derivative of $\ln(1-\hat y)$ is $-1/(1-\hat y)$.

$$\frac{\partial L}{\partial\hat y}=-\frac y{\hat y}+\frac{1-y}{1-\hat y}=\frac{-y(1-\hat y)+(1-y)\hat y}{\hat y(1-\hat y)}=\frac{\hat y-y}{\hat y(1-\hat y)}$$

**Piece 2.** Sigmoid's slope: $\hat y(1-\hat y)$.

**Multiply:** the bottom cancels. $\boxed{\delta=\hat y-y}$

**Softmax version.** The result is the same: $\partial L/\partial z_k=\hat y_k-y_k$. Here every output depends on every logit, so you add the paths. The full proof is in the [guide, Q23](guide.html).

**Quick check 6.** $\hat y=0.8$, $y=0$. Find piece 1, piece 2 and their product.

## 7. Threshold, confusion matrix, precision, recall

> **The question in short:** At threshold 0.50, compute the confusion matrix, precision, recall and F1. Repeat at 0.30. Which is better for disease detection? [Read it exactly as printed: Q22](guide.html#q22)
>
> **What to do:** mark each row positive if probability ≥ threshold. Count TP, FP, FN, TN. Then three formulas.

| | Predicted 1 | Predicted 0 |
|---|---|---|
| **Actual 1** | TP | FN (missed) |
| **Actual 0** | FP (false alarm) | TN |

$$\text{Precision}=\frac{TP}{TP+FP},\qquad\text{Recall}=\frac{TP}{TP+FN},\qquad F_1=\frac{2PR}{P+R}$$

**March 2026, Q1:** 0.90, 0.80, 0.70, 0.60, 0.55, 0.40, 0.30, 0.20, 0.10, 0.05 with labels 1, 1, 0, 0, 1, 0, 0, 0, 0, 0.

| Threshold | TP | FP | FN | TN | Precision | Recall | $F_1$ |
|---|---|---|---|---|---|---|---|
| 0.50 | 3 | 2 | 0 | 5 | 0.60 | 1.00 | **0.75** |
| 0.30 | 3 | 4 | 0 | 3 | 0.43 | 1.00 | **0.60** |

**Lower the threshold:** more positives, so recall goes up (or stays) and precision usually goes down.

| Situation | Which mistake hurts more? | Care about |
|---|---|---|
| Disease test | missing a sick person (FN) | **recall**, lower threshold |
| Spam filter | losing a real email (FP) | **precision**, higher threshold |
| Rare class | accuracy misleads | **F1** |

**The accuracy trap.** 1,000 people, 10 sick. "Always healthy" has accuracy 99% and recall 0. A real model with TP 8, FN 2, FP 40, TN 950 has accuracy 95.8% but recall 80%. The doctor wants the second.

**Common mistake:** using $>$ when a probability is equal to the threshold. The usual rule is $\ge$, so 0.30 at threshold 0.30 is positive.

**Quick check 7.** TP = 8, FP = 2, FN = 4, TN = 86. Precision, recall, F1 and accuracy?

## 8. Metrics for many classes

> **The question will look like this:** From this $3\times3$ confusion matrix, find precision and recall for each class.
>
> **What to do:** the diagonal is TP. Precision: divide by the **column** sum (predicted). Recall: divide by the **row** sum (actual).

| Actual ↓ / Predicted → | C1 | C2 | C3 | Row sum |
|---|---|---|---|---|
| C1 | **45** | 3 | 2 | 50 |
| C2 | 5 | **38** | 7 | 50 |
| C3 | 2 | 4 | **44** | 50 |
| Column sum | 52 | 45 | 53 | 150 |

- Accuracy $=(45+38+44)/150=0.847$.
- Class 2: precision $38/45=0.844$, recall $38/50=0.760$.

**Macro average:** plain average over classes. A weak rare class shows up. **Weighted average:** weighted by class size. It can hide a weak rare class. **Top-K accuracy:** correct if the true class is among the $K$ highest.

**Remember:** **p**recision = **p**redicted column. **R**ecall = **r**eal row.

**Quick check 8.** Find precision and recall for class 3.

## Practice problems

1. **(June 2026 Set 1, Q6, 5 marks)** A Medical Diagnostic System classifies patient reports into 4 disease categories: Diabetes, Hypertension, Asthma, and Healthy. For a given patient's test report, the network produces the following logit scores: Z= [1.6, 3.0, −0.5, −0.9] [5 Marks]

    Class Order: [Diabetes, Hypertension, Asthma, Healthy]

    a) Compute the Softmax probability for each disease category.

    b) The true diagnosis for this patient is "Hypertension" (2nd class). Compute the Cross-Entropy Loss

    c) The Fully Connected Neural Network(FCNN) for this diagnostic system has the following architecture (biases excluded): Compute the total trainable weights

    Input Features: 30<br>
    Hidden Layer 1: 20 neurons<br>
    Hidden Layer 2: 12 neurons<br>
    Output Layer: 4 neurons

2. **(June 2026 Set 2, Q5, 5 marks)** You are developing an Image Recognition Classifier capable of identifying 5 object categories: Cat, Dog, Car, Bird, and Horse. For a given input image, your neural network produces the following raw logit scores at the output layer: [5 Marks]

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

3. $z=[3,1,-1]$, true class 2, $\eta=0.1$. Find $P$, the loss, the gradient and the new $z$.

4. **(Question bank Q17)** A neural network predicts a probability of 0.25 for a sample whose actual class is 1. Calculate the Binary Cross-Entropy loss and interpret the result.

5. Softmax of $[102,101,100]$? (No big powers needed.)

6. **(26 September 2026, Q1b)** Starting from the Binary Cross-Entropy loss, use the chain rule to show that the output-layer error term simplifies to

    $$\delta^{(2)}=\frac{\partial L}{\partial z^{(2)}}=\hat y-y.$$

7. **(My extra practice, not from a paper)** Use the 10 probabilities in section 7 with threshold 0.75. Find precision, recall and F1.

8. A linear classifier has 20 inputs and 4 classes. How many parameters with bias?

9. A batch has true-class probabilities 0.7, 0.6, 0.3, 0.1. Find the average cross-entropy.

10. Spam neuron: $z=-2+0.8x_1+1.5x_2$. Email with $x_1=0$ links, $x_2=2$ "free", truth spam, $\eta=0.5$. Do one SGD step for all three weights.

11. **(Question bank Q18)** During backpropagation, the output neuron produces a negative error term. Explain what this indicates about the current prediction and the direction in which the output-layer weights are likely to move.

## Answers

**Quick checks**

1. $\sigma(1)=1/(1+0.3679)=0.731$. $\sigma(-1)=1-0.731=0.269$.
2. $z=-0.25-0.75=-1$, $\hat y=0.269$, error $-0.731$, gradient $[-0.731,-2.193]$. $w=[-0.25+0.366,\ -0.25+1.097]=[0.116,\ 0.847]$.
3. $e^z=2.718,20.086,7.389$, sum 30.193. $P=[0.090,0.665,0.245]$. The same numbers as $[2,1,0]$ in another order.
4. $L=-\ln0.245=1.407$. Gradient $[0.090,\ 0.665,\ -0.755]$.
5. 8 neurons, softmax, categorical cross-entropy.
6. Piece 1: $(0.8-0)/(0.8\times0.2)=5$. Piece 2: $0.16$. Product $0.8=\hat y-y$ ✓.
7. Precision $8/10=0.8$. Recall $8/12=0.667$. $F_1=16/(16+2+4)=0.727$. Accuracy $94/100=0.94$.
8. Precision $44/53=0.830$. Recall $44/50=0.880$.

**Practice problems**

1. $e^z=4.953,20.086,0.607,0.407$, sum 26.052. $P=[0.190,0.771,0.023,0.016]$. $L=0.260$. [All parts, step by step: Q20](guide.html#q20)
2. $P=[0.32,0.04,0.01,0.58,0.05]$. $L=-\ln0.5835=0.54$. [All parts, step by step: Q21](guide.html#q21)
3. $P=[0.867,0.117,0.016]$. $L=-\ln0.1173=2.143$. Gradient $[0.867,-0.883,0.016]$. New $z=[2.913,\ 1.088,\ -1.002]$. The true class goes up.
4. $-\ln0.25=1.386$. A large loss: the model gave the true class only 25%.
5. The same as $[2,1,0]$: $[0.665,0.245,0.090]$. Softmax does not change when you subtract 100 from each.
6. See section 6: $\frac{\hat y-y}{\hat y(1-\hat y)}\times\hat y(1-\hat y)=\hat y-y$.
7. Positive: 0.90 and 0.80. TP 2, FP 0, FN 1, TN 7. Precision 1.00, recall 0.667, $F_1=4/5=0.80$.
8. $(20+1)\times4=84$.
9. $(0.357+0.511+1.204+2.303)/4=4.375/4=1.094$.
10. $z=1$, $\hat y=0.731$, error $-0.269$. Gradient $[-0.269,0,-0.538]$. New weights $[-1.866,\ 0.8,\ 1.769]$. The links weight does not change because $x_1=0$.
11. $\hat y<y$: the prediction is too low. The gradient is negative, so the weights increase and $\hat y$ rises.
