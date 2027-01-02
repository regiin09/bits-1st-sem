# Formulas to memorise (Topics 1–7)

The exam is closed book. This page has only what you must know by heart, each with a short way to remember it. For the full explanation, open the topic.

**How to use this page.** Read one section, close it, and write its formulas on paper. Check, then write again only the ones you missed. Do it again at night and the next morning.

## Learn these ten first

| | Formula | Remember it as | Where it comes in the exam |
|---|---|---|---|
| 1 | $z=\sum w_ix_i+b$ | multiply, add, plus bias | every network question |
| 2 | $\sigma(z)=\dfrac1{1+e^{-z}}$, $\ \sigma'=\sigma(1-\sigma)$ | squash into 0 to 1; slope = me × (1 − me) | forward pass, 26 Sep Q3 |
| 3 | $\hat y_k=\dfrac{e^{z_k}}{\sum_je^{z_j}}$ | exp, add, divide | 19 Sep Q4, both June sets |
| 4 | $L=-\ln(\hat y_{\text{true}})$ | minus ln of the true class | after every softmax |
| 5 | $\dfrac{\partial L}{\partial z}=\delta=\hat y-y$ | guess minus truth | backprop, 26 Sep Q1 |
| 6 | $\dfrac{\partial L}{\partial w}=\delta\times(\text{input of that weight})$ | error × what the wire carries | backprop |
| 7 | $w\leftarrow w-\eta\,g$ | walk downhill | 19 Sep Q2, 26 Sep Q3 |
| 8 | dense layer: $(n_{in}+1)\times n_{out}$ | +1 is the bias | June papers |
| 9 | conv layer: $(K\cdot K\cdot C_{in}+1)\times C_{out}$ | one filter +1, times filters | both Sep papers |
| 10 | size: $\left\lfloor\dfrac{n+2P-K}{S}\right\rfloor+1$ | plus pads, minus kernel, over stride, plus one | 19 Sep Q3, Q5 |

**The letters**

| Symbol | Meaning |
|---|---|
| $x$, $w$, $b$ | input, weight, bias |
| $z$ | net input (logit), before the activation |
| $a$ | output of a neuron, after the activation |
| $\hat y$, $y$ | prediction, true answer |
| $\eta$ or $\alpha$ | learning rate |
| $g$ | gradient |
| $n,K,S,P$ | image size, kernel size, stride, padding |
| $C_{in},C_{out}$ | input channels, number of filters |

## 1. Introduction (Topic 1)

**AI ⊃ ML ⊃ DL.** The biggest circle is AI.

**Four components, "Do My Own Learning":** **D**ata, **M**odel, **O**bjective function (loss), **L**earning algorithm.

**Why DL works now, "DCM":** more **D**ata, faster **C**omputers (GPUs), better **M**ethods.

See [Topic 1](topic1.html).

## 2. Perceptron (Topic 2)

$$\hat y=\begin{cases}1&z\ge0\\0&z<0\end{cases}\qquad w_i\leftarrow w_i+\eta(t-\hat y)x_i\qquad b\leftarrow b+\eta(t-\hat y)$$

**Trick:** error $=$ truth − guess, so here we **add**. In gradient descent the error is guess − truth, so there we **subtract**. Both move the same way.

| Gate (inputs 0/1) | $w_1,w_2$ | $b$ | Remember |
|---|---|---|---|
| AND | 1, 1 | −1.5 | needs both |
| OR | 1, 1 | −0.5 | needs one |
| NAND | −1, −1 | 1.5 | flip all signs of AND |
| NOR | −1, −1 | 0.5 | flip all signs of OR |
| NOT | −1 | 0.5 | |
| $n$-input AND | all 1 | $0.5-n$ | needs all $n$ |

**XOR = (OR) AND (NAND).** Needs a hidden layer. Smallest network 2-2-1 has **9 parameters**.

**XOR of $n$ inputs:** $3(n-1)$ perceptrons in $2\lceil\log_2n\rceil$ layers, or $2^{n-1}$ hidden perceptrons in one layer.

See [Topic 2](topic2.html).

## 3. Linear regression and gradient descent (Topic 3)

$$\hat y=Xw,\qquad J=\frac1{2N}\sum(\hat y-y)^2,\qquad\nabla J=\frac1NX^T(\hat y-y),\qquad w=(X^TX)^{-1}X^Ty$$

| Method | Gradient uses | Updates per epoch |
|---|---|---|
| Batch GD | all $N$ | 1 |
| SGD | 1 | $N$ |
| Mini-batch | $B$ | $\lceil N/B\rceil$ |

**Trick:** **average first, then update once.**

| Metric | Formula |
|---|---|
| MSE | $\frac1N\sum(y-\hat y)^2$ |
| RMSE | $\sqrt{\text{MSE}}$ |
| MAE | $\frac1N\sum\lvert y-\hat y\rvert$ |
| $R^2$ | $1-\dfrac{\sum(y-\hat y)^2}{\sum(y-\bar y)^2}$ |

**Stop when, "GLWEV":** **G**radient tiny, **L**oss flat, **W**eights stop, **E**pochs finished, **V**alidation loss rises.

See [Topic 3](topic3.html).

## 4. Classification (Topic 4)

| Task | Output neurons | Activation | Loss |
|---|---|---|---|
| Regression | 1 | identity (none) | MSE |
| Binary | 1 | sigmoid | binary cross-entropy |
| Multi-class (one answer) | $K$ | softmax | categorical cross-entropy |
| Multi-label (several answers) | $K$ | sigmoid on each | binary cross-entropy on each |

$$\text{BCE}=-[y\ln\hat y+(1-y)\ln(1-\hat y)]$$

**Trick for BCE:** $y=1$ keeps $-\ln\hat y$. $y=0$ keeps $-\ln(1-\hat y)$. Only one half is alive.

$$\text{Softmax loss}=-\ln(P\text{ of the true class})$$

**Gradient for every row:** $\dfrac{\partial L}{\partial z}=\hat y-y$ (using $\frac12(\hat y-y)^2$ for regression). For softmax it is written $\dfrac{\partial L}{\partial z_i}=P_i-y_i$.

**Then the update:** $z_{new}=z-\eta\dfrac{\partial L}{\partial z}$. A negative gradient makes $z$ go **up**. Example (Q19): $2-0.1\times(-0.335)=2.0335$.

**One-hot target:** softmax has exactly **one** true class, such as $[1,0,0]$. If two answers can be true together, such as $[1,1,0]$, it is multi-label: use a sigmoid on each output.

Going backwards from a probability: $z=\ln\dfrac{p}{1-p}$.

| Metric | Formula | Remember |
|---|---|---|
| Accuracy | $\dfrac{TP+TN}{\text{all}}$ | all correct ÷ all |
| Precision | $\dfrac{TP}{TP+FP}$ | of my **p**ositive calls |
| Recall (= TPR = sensitivity) | $\dfrac{TP}{TP+FN}$ | of the **r**eal positives |
| $F_1$ | $\dfrac{2PR}{P+R}=\dfrac{2TP}{2TP+FP+FN}$ | balance of both |

See [Topic 4](topic4.html).

## 5. Deep feedforward networks (Topic 5)

**Backpropagation in four lines:**

$$\delta^{[2]}=\hat y-y\qquad dW^{[2]}=\delta^{[2]}(a^{[1]})^T\qquad\delta^{[1]}=(W^{[2]})^T\delta^{[2]}\odot g'(z^{[1]})\qquad dW^{[1]}=\delta^{[1]}x^T$$

$\odot$ means multiply matching entries. Bias gradient $=\delta$ of that layer.

**Trick, "Error, Input, Back, Slope":** find the **error**, times the **input**; send it **back** through the weights, times the **slope**.

| Activation | Formula | Slope | Range | Max slope |
|---|---|---|---|---|
| Sigmoid | $\frac1{1+e^{-z}}$ | $a(1-a)$ | 0 to 1 | **0.25** at $z=0$ |
| Tanh | $\frac{e^z-e^{-z}}{e^z+e^{-z}}$ | $1-a^2$ | −1 to 1 | **1** at $z=0$ |
| ReLU | $\max(0,z)$ | 1 if $z>0$, else 0 | 0 to ∞ | 1 |
| Leaky ReLU | $z$ if $z>0$, else $0.01z$ | 1 or 0.01 | all | 1 |

**Vanishing / exploding:** $g_{first}=g_{out}\times m^L$. $m<1$ vanishes, $m>1$ explodes.

**Fixes, "RIBS + Clip":** **R**eLU, **I**nitialisation (He, Xavier), **B**atch norm, **S**kip connections, and **clip**ping for exploding: $g\cdot\dfrac{\tau}{\lVert g\rVert}$.

**Diagnosis:** train bad, validation bad = underfit. Train good, validation bad = overfit.

See [Topic 5](topic5.html).

## 6. CNN basics (Topic 6)

| What | Formula |
|---|---|
| Output size | $\left\lfloor\dfrac{n+2P-K}{S}\right\rfloor+1$ |
| "Same" padding (S = 1) | $P=\dfrac{K-1}2$ |
| Conv parameters | $(K^2C_{in}+1)C_{out}$ |
| Pooling, Flatten, activation | **0** parameters |
| First FC layer | $(H\cdot W\cdot C+1)\times\text{units}$ |
| Receptive field | $RF\leftarrow RF+(K-1)\times J$ |
| Jump | $J\leftarrow J\times S$ |
| Dilated kernel | $K_{eff}=K+(K-1)(r-1)$ |
| Conv multiplications | $H_{out}W_{out}C_{out}\times K^2C_{in}$ |

**Trick for RF:** use the **old jump** first, **then** multiply the jump by the stride. Start from $RF=1,J=1$.

**Trick for channels:** output channels = number of filters. Filter depth = input channels.

See [Topic 6](topic6.html).

## 7. Deep CNNs (Topic 7)

| Network | Year | The one idea | Parameters |
|---|---|---|---|
| LeNet-5 | 1998 | first working CNN, digits | 60K |
| AlexNet | 2012 | ReLU, dropout, GPU | 60M |
| NiN | 2013 | 1×1 conv, global average pooling | small |
| VGG-16 | 2014 | only 3×3, stacked | 138M |
| GoogLeNet | 2014 | Inception: several filter sizes in parallel | 5M |
| ResNet | 2015 | skip connection $y=F(x)+x$ | 25M (ResNet-50) |

**Order trick:** "**L**azy **A**nts **N**ever **V**isit **G**reen **R**ooms": LeNet, AlexNet, NiN, VGG, GoogLeNet, ResNet.

$$\text{two }3\times3=\text{one }5\times5\ (18C^2<25C^2)\qquad\text{three }3\times3=\text{one }7\times7\ (27C^2<49C^2)$$

$$y=F(x)+x\ \Rightarrow\ \frac{\partial y}{\partial x}=\frac{\partial F}{\partial x}+1$$

**Transfer learning:**

| | Small data | Large data |
|---|---|---|
| **Similar to ImageNet** | freeze, train only the classifier | fine-tune all, small learning rate |
| **Different** | freeze early layers, fine-tune later ones | train from scratch (or use pre-trained start) |

See [Topic 7](topic7.html).

## Test yourself

Cover the right side. Say the answer, then check.

| Question | Answer |
|---|---|
| Slope of the sigmoid at $z=0$? | 0.25 |
| Softmax of $[0,0,0]$? | $\frac13$ each |
| $\hat y=0.557$, $y=1$. $\delta$? | −0.443 |
| Gradient is −2, $\eta=0.1$, $w=1$. New $w$? | 1.2 |
| Parameters of 4 → 6 with biases? | 30 |
| Parameters of 32 filters, $3\times3$, 16 input channels? | 4,640 |
| Output of $n=64,K=3,S=2,P=1$? | 32 |
| RF of three $3\times3$ layers with stride 1? | 7 |
| Parameters in max pooling? | 0 |
| Activation and loss for 5 classes, one answer? | softmax, categorical cross-entropy |
| $0.8\times0.25^{10}$: which problem? | vanishing |
| Bias for a 4-input AND? | −3.5 |
