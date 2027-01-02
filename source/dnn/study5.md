# DNN Topic 5: Deep Feedforward Networks and Backpropagation

This is the biggest topic: about 10 marks on average, 16 of 30 on 26 September 2026 and 12 of 30 on 27 December 2026. You need Topic 2 (net input), Topic 3 (update rule) and Topic 4 ($\hat y-y$).

**In one line:** go forward layer by layer to get the prediction. Go backward layer by layer to find how much each weight is to blame. Then update.

## What the exam asks from this topic

| Priority | Question | Where | Seen in |
|---|---|---|---|
| 🔴 High | Forward pass on a small network | Section 1 | 27 Dec Q2, 26 Sep Q1, March Q3, June S2 Q6 |
| 🔴 High | Backpropagation: $\delta$, gradients, update | Sections 2, 3 | 27 Dec Q2, 26 Sep Q1, March Q3 (8 marks) |
| 🔴 High | Count parameters; draw the network; read Keras code | Section 4 | 27 Dec Q3b, all June papers, March Q5 |
| 🔴 High | Vanishing and exploding gradients | Section 6 | 27 Dec Q3a; 26 Sep Q3d, Q4; 19 Sep Q1c |
| 🟡 Medium | Activations: values, slopes, which one | Section 5 | 26 Sep Q3c, June papers |
| 🔴 High | Overfitting, depth against width, check a design | Section 7 | 27 Dec Q3c, d; June S1 Q1b, Q5; March Q5 |
| 🟢 Lower | Computational graph | Section 8 | 2023 papers |

**Short of time?** Sections 1, 2, 4 and 6.

## 1. Forward pass

> **The question in short:** Given $x$, the weights and the biases, compute $z^{(1)},a^{(1)},z^{(2)},\hat y$ and the loss. [Read it exactly as printed: Q25](guide.html#q25)
>
> **What to do:** for each neuron: multiply, add, bias, activation. Finish one layer before the next.

**What the symbols mean**

| Symbol | Meaning |
|---|---|
| $z^{[1]}$ | net inputs of layer 1 (before the activation). $[1]$ is the layer number, not a power. |
| $a^{[1]}$ | outputs of layer 1 (after the activation) |
| $W^{[1]}$ | weights going **into** layer 1 |
| $\hat y=a^{[2]}$ | the prediction |

$$z^{[1]}=W^{[1]}x+b^{[1]},\quad a^{[1]}=g(z^{[1]}),\quad z^{[2]}=W^{[2]}a^{[1]}+b^{[2]},\quad\hat y=\sigma(z^{[2]})$$

**Our example for sections 1 to 3** (small, so you can follow every number):

{{net: 2,2,1 | x = 1 and 0.5, Hidden (sigmoid), Output (sigmoid)}}

$$x=\begin{bmatrix}1\\0.5\end{bmatrix},\ W^{[1]}=\begin{bmatrix}0.2&0.4\\0.6&-0.2\end{bmatrix},\ b^{[1]}=\begin{bmatrix}0.1\\-0.1\end{bmatrix}$$

$$W^{[2]}=\begin{bmatrix}0.5&0.3\end{bmatrix},\ b^{[2]}=0.1,\ y=0,\ \eta=0.5$$

**Step 1: Hidden layer.** One **row** of $W^{[1]}$ for each neuron.

- $z_1=0.2(1)+0.4(0.5)+0.1=\mathbf{0.5}$, $\ a_1=\sigma(0.5)=\mathbf{0.6225}$
- $z_2=0.6(1)-0.2(0.5)-0.1=\mathbf{0.4}$, $\ a_2=\sigma(0.4)=\mathbf{0.5987}$

**Step 2: Output.**

- $z=0.5(0.6225)+0.3(0.5987)+0.1=\mathbf{0.5908}$, $\ \hat y=\sigma(0.5908)=\mathbf{0.6436}$

**Step 3: Loss** ($y=0$): $L=-\ln(1-0.6436)=\mathbf{1.032}$.

**Row or column? Look at the formula in the question.**

| The paper writes | Each neuron uses |
|---|---|
| $z=Wx+b$ | one **row** of $W$ (March 2026, slides) |
| $z=W^Tx+b$ | one **column** of $W$ (26 September 2026) |

**Common mistake:** ignoring the transpose. On 26 September this gives $z=[0.14,0.22]$, not the correct $[0.30,-0.26]$, and every later number is wrong.

**Quick check 1.** $x=[1,2]$, $W=\begin{bmatrix}1&0\\-1&1\end{bmatrix}$, $b=[0,0]$. Find $z$ for $z=Wx$ and for $z=W^Tx$.

## 2. Backpropagation: the output layer

> **The question in short:** Compute $\delta^{[2]}$ and $\partial L/\partial W^{[2]}$. [Read it exactly as printed: Q25](guide.html#q25)
>
> **What to do:** error = guess − truth. Gradient = error × the value coming along that weight.

**Step 1: Output error.** For sigmoid + BCE or softmax + cross-entropy:

$$\delta^{[2]}=\hat y-y=0.6436-0=\mathbf{0.6436}$$

**Step 2: Gradients.**

$$\frac{\partial L}{\partial W^{[2]}}=\delta^{[2]}\,(a^{[1]})^T=0.6436\times[0.6225,\ 0.5987]=[\mathbf{0.4006},\ \mathbf{0.3853}],\qquad\frac{\partial L}{\partial b^{[2]}}=\delta^{[2]}=\mathbf{0.6436}$$

**Why?** $z=w_1a_1+w_2a_2+b$. If $w_1$ grows by 1, $z$ grows by $a_1$. If $b$ grows by 1, $z$ grows by 1.

**The one rule to remember:**

> **Gradient of a weight = ($\delta$ where it arrives) × (value where it starts)**

**Step 3: Update.** $W^{[2]}=[0.5-0.5(0.4006),\ 0.3-0.5(0.3853)]=[0.300,\ 0.107]$, $b^{[2]}=0.1-0.322=-0.222$.

**If the loss is MSE with sigmoid,** the slope does not cancel: with $L=\frac12(\hat y-y)^2$, $\delta=(\hat y-y)\,\hat y(1-\hat y)$. Without the $\frac12$, multiply by 2.

**Quick check 2.** $\hat y=0.7$, $y=1$, $a^{[1]}=[0.5,0.2]$. Find $\delta$ and the weight gradients. Do the weights go up or down?

## 3. Backpropagation: the hidden layer

> **The question in short:** Backpropagate to the hidden layer. What happens to a neuron with $z\le0$ under ReLU? [Read it exactly as printed: Q26](guide.html#q26)
>
> **What to do:** send the error back through the weights, multiply by the slope of the activation, then multiply by the input.

$$\delta^{[1]}=\underbrace{(W^{[2]})^T\delta^{[2]}}_{\text{send back}}\ \odot\ \underbrace{g'(z^{[1]})}_{\text{slope}},\qquad\frac{\partial L}{\partial W^{[1]}}=\delta^{[1]}x^T$$

$\odot$ means multiply matching entries.

**Step 1: Send back** (use the **old** output weights): $[0.5,0.3]\times0.6436=[0.3218,\ 0.1931]$.

**Step 2: Slopes.** Sigmoid's slope is $a(1-a)$: $0.6225(0.3775)=0.2350$ and $0.5987(0.4013)=0.2403$.

**Step 3: Multiply.** $\delta^{[1]}=[0.3218(0.2350),\ 0.1931(0.2403)]=[\mathbf{0.0756},\ \mathbf{0.0464}]$.

**Step 4: Gradients** (× $x=[1,0.5]$):

$$\frac{\partial L}{\partial W^{[1]}}=\begin{bmatrix}0.0756&0.0378\\0.0464&0.0232\end{bmatrix},\qquad\frac{\partial L}{\partial b^{[1]}}=\begin{bmatrix}0.0756\\0.0464\end{bmatrix}$$

**Step 5: Update.** $W^{[1]}=\begin{bmatrix}0.162&0.381\\0.577&-0.212\end{bmatrix}$.

**Notice:** the hidden gradients are about 8 times smaller than the output ones. That is the vanishing gradient starting (section 6).

**With ReLU:** the slope is 1 if $z>0$ and 0 if $z\le0$. So a neuron with $z\le0$ gets $\delta=0$: no gradient, no learning for this example.

**With two outputs,** each hidden neuron collects from both: use the column of $W^{[2]}$. See the full 8-mark question in the [guide, Q26](guide.html).

**Shapes save you.** $dW$ always has the same shape as $W$.

**Common mistake:** using the already updated $W^{[2]}$ in step 1. Compute all gradients first. Update everything at the end.

**Quick check 3.** A ReLU hidden neuron has $z=-0.4$ and the error arriving is 0.9. What is its $\delta$?

## 4. Count parameters, draw, read Keras code

> **The question in short:** Calculate the number of trainable parameters (weights + biases) for each layer. [Read it exactly as printed: Q28](guide.html#q28)
>
> **What to do:** (inputs + 1) × neurons for each layer. Add. If biases are excluded, inputs × neurons.

**Example, 30-64-32-1 (June 2026 Set 1):**

{{net: 30,64,32,1 | Input, ReLU, ReLU, Sigmoid}}

| Layer | Working | Parameters |
|---|---|---|
| 30 → 64 | $31\times64$ | 1,984 |
| 64 → 32 | $65\times32$ | 2,080 |
| 32 → 1 | $33\times1$ | 33 |
| **Total** | | **4,097** |

**Reading Keras:**

| Code | Meaning |
|---|---|
| `Dense(64, input_dim=30, activation='relu')` | 30 inputs into 64 ReLU neurons |
| `Flatten(input_shape=(28,28))` | picture to a list of 784; 0 parameters |
| `Dense(10, activation='softmax')` | 10 classes |
| `loss='binary_crossentropy'` | yes / no problem |
| `epochs=20, batch_size=16` | 20 passes; update after every 16 samples |
| `validation_split=0.1` | keep 10% aside to check |

**How to draw it:** one column of circles for each layer. For big layers draw 3 circles, dots, and write the number. Join every circle to every circle in the next column. Write the activation under each layer.

**Common mistake:** adding a "+1" for the input layer itself. The input layer has no parameters.

**Quick check 4.** Count the parameters of 10-20-5 with biases, and without.

## 5. Activation functions

> **The question in short:** For $z=2$, compute $\sigma(2)$ and $\sigma'(2)$. Which activation would you use in the hidden layer? [Read it exactly as printed: Q35](guide.html#q35)
>
> **What to do:** know the four formulas and slopes. Default: ReLU in hidden layers. Output depends on the task.

{{plots}}
{{curve: sigmoid | Sigmoid}}
{{curve: tanh | Tanh}}
{{curve: relu | ReLU}}
{{/plots}}

| | Output for $z=2$ | Slope for $z=2$ | Good | Bad |
|---|---|---|---|---|
| **Sigmoid** | 0.8808 | $0.8808(0.1192)=0.1050$ | gives a probability | vanishing; not centred at 0 |
| **Tanh** | 0.9640 | $1-0.9640^2=0.0707$ | centred at 0; max slope 1 | still saturates |
| **ReLU** | 2 | 1 | fast, no vanishing for $z>0$ | neurons can die |
| **Leaky ReLU** | 2 | 1 | never fully dead | one more number to choose |

For $z=-2$: sigmoid 0.1192, tanh −0.9640, ReLU 0, Leaky ReLU (0.01) −0.02.

**Why do we need an activation at all?** Without one, $W_2(W_1x)=(W_2W_1)x$: two layers become one linear layer. It could never solve XOR.

**Dying ReLU:** if a neuron has $z\le0$ for all examples, its gradient is always 0 and it never comes back. Fix: Leaky ReLU, smaller learning rate, He initialisation.

**Quick check 5.** For $z=-0.5$ find the ReLU output and slope, and the sigmoid output.

## 6. Vanishing and exploding gradients

> **The question in short:** $g_{out}=0.8$, 10 layers, multiplier 0.25 or 1.8 per layer. Find the gradient at the first layer, name the problem and give two fixes. [Read it exactly as printed: Q34](guide.html#q34)
>
> **What to do:** $g_{first}=g_{out}\times m^{L}$. Below 1: vanishing. Above 1: exploding.

| | $m=0.25$ | $m=1.8$ |
|---|---|---|
| $m^{10}$ | $9.54\times10^{-7}$ | 357.05 |
| $g_{first}=0.8\,m^{10}$ | $\mathbf{7.63\times10^{-7}}$ | $\mathbf{285.6}$ |
| Name | **vanishing** | **exploding** |
| What you see | early layers do not change, loss gets stuck | loss jumps, NaN |

**Calculator:** use the power key ($y^x$ or $\wedge$).

**Why it happens.** The chain rule multiplies one factor (weight × slope) for each layer. Sigmoid's slope is at most **0.25**, so even the best case divides the gradient by 4 in each layer.

| Fix | Solves | How |
|---|---|---|
| **R**eLU | vanishing | slope 1 for positive $z$ |
| **I**nitialisation (He for ReLU, Xavier for tanh and sigmoid) | both | starts each factor near 1 |
| **B**atch normalisation | both | keeps $z$ in the steep part |
| **S**kip connections | vanishing | adds a path with factor 1 |
| **Clip**ping | exploding | $g\leftarrow g\cdot\tau/\lVert g\rVert$ if $\lVert g\rVert>\tau$ |

**Clipping example.** $g=[30,40]$, so $\lVert g\rVert=\sqrt{900+1600}=50$. With $\tau=5$: multiply by $5/50$ → $[3,4]$. Same direction, length 5.

**Common mistake:** saying clipping fixes vanishing gradients. It only makes large gradients smaller.

**Quick check 6.** Each layer multiplies by 0.5. The output gradient is 1. What reaches the first layer after 20 layers?

## 7. Overfitting, depth, width, and checking a design

> **The question in short:** Training loss is near zero, validation loss rises. Diagnose, fix, and compare the parameter counts. Or: find the flaws in this architecture. [Read it exactly as printed: Q33](guide.html#q33)
>
> **What to do:** name it (overfitting), show the numbers (parameters against samples), give three fixes.

| Training | Validation | Name | Fix |
|---|---|---|---|
| bad | bad | underfitting | bigger network, train longer |
| good | bad | **overfitting** | smaller network, dropout, L2, early stopping, more data |
| good | good | good fit | keep it |

**March 2026 numbers:** Model A (6 layers of 512) has 1,324,545 parameters for 500 houses. Model B (64-32-16) has 3,969.

**Slide rule of thumb for small data:** parameters $\le M/5$, where $M$ is the number of samples. For 800 samples that is 160: the network 20-6-3 has $21\times6+7\times3=147$ ✓.

**Depth and width**

- **Deeper** (more layers): builds features step by step, needs fewer neurons in total. Harder to train (vanishing).
- **Wider** (more neurons per layer): easier to train, but parameters grow fast and it can memorise.
- **Funnel** (each layer smaller): forces the network to keep only what matters. Good for small data.

**Checklist for "validate this architecture":**

1. Does the output layer match the task (neurons and activation)?
2. ReLU in hidden layers? Sigmoid and tanh saturate.
3. Any bottleneck, such as 3 neurons just before 4 outputs?
4. Sizes in a sensible order (funnel)?
5. Are there far too many parameters for the data?

Worked answer: [guide, Q32](guide.html).

**Quick check 7.** Train accuracy 99%, validation 71%. Name it and give two fixes.

## 8. Computational graph

> **The question in short:** Draw the computational graph for $f=\text{relu}(ax+by+c)$ and find $f$ and the derivatives. [Read it exactly as printed: Q37](guide.html#q37)
>
> **What to do:** one small operation per node. Forward: write values. Backward: start with 1 and multiply by the local slope.

| Node | What it does to the gradient coming back |
|---|---|
| $+$ | passes it unchanged to both sides |
| $\times$ | multiplies it by the **other** input |
| relu | keeps it if the input was positive, else 0 |
| $e^u$ | multiplies by $e^u$ |
| $1/r$ | multiplies by $-1/r^2$ |

With $a=3,b=2,c=-5,x=2,y=3$: $6+6-5=7$, so $f=7$, and $\partial f/\partial a=x=2$, $\partial f/\partial b=y=3$, $\partial f/\partial c=1$.

**Quick check 8.** $f=(p+q)\times r$ with $p=2,q=1,r=4$. Find $f$ and the three derivatives.

## Practice problems

1. **(26 September 2026, Q1, 6 marks)** A manufacturing company is developing a neural-network-based predictive maintenance system to estimate the probability of machine failure from two normalized sensor measurements. For one training sample, the input vector and target output are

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

2. **(My extra practice)** For problem 1, continue to the hidden layer: find $\delta^{(1)}$.

3. **(June 2026 Set 2, Q6, 5 marks)** Consider the following DFNN Architecture. [5 Marks]

    {{net: 2,3,1 | x1 and x2, h1 (top) h2 h3, y}}

    Inputs: $x_1$ = 0.5, $x_2$ = 0.3 and output: y = 1

    Hidden layer weights: $w_{11}$=0.4, $w_{12}$=0.3, $w_{13}$=0.2, $w_{21}$=0.2, $w_{22}$=0.6 , $w_{23}$=0.4

    biases: $b_1$=0.1, $b_2$=0.2 , $b_3$=0.1

    Output layer weights: $w_{31}$=0.5, $w_{32}$=0.7 , $w_{33}$=0.7 \| bias: $b_4$=0.3

    Activation: Sigmoid at each neuron.

    a) Compute the predicted value ($\hat y$) of this architecture

    b) Calculate Loss by considering MSE as Loss Function

4. **(June 2026 Set 2, Q2, 5 marks)** Design and visualize a Deep Feedforward Neural Network (DFNN) based on the architectural specifications provided below. For each layer in the network, clearly illustrate the connections and compute the total number of trainable parameters. [5 Marks]

    | Layer | Nodes / Neurons | Activation Function |
    |---|---|---|
    | Input Layer | 4 | - |
    | Hidden Layer 1 | 6 | ReLU |
    | Hidden Layer 2 | 5 | ReLU |
    | Hidden Layer 3 | 4 | ReLU |
    | Output Layer | 3 | Softmax |

    Why is Softmax used at the output layer instead of Sigmoid? Under what condition would Sigmoid be more appropriate at the output layer?

5. **(June 2026 Set 2, Q3, 5 marks)** Consider the following Python code snippet to train a deep neural network on the MNIST handwritten digit dataset using Keras: [5 Marks]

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

6. (Backpropagation handout) 2-3-2 with sigmoid hidden and **softmax** output, the same weights as March 2026 Q3, $y=[1,0]$. The hidden outputs are $[0.6682,0.4750,0.5498]$ and $z^{[2]}=[0.7497,0.2012]$. Find $\hat y$, the loss, $\delta^{[2]}$ and $dW^{[2]}$.

7. **(Question bank Q9)** For a neuron with z = -2, calculate the output of Sigmoid, ReLU, and Leaky ReLU with α = 0.01. Compare their behavior.

8. **(Question bank Q8)** A neural network uses Sigmoid activations in every hidden layer. As the network becomes deeper, the gradients reaching the first hidden layer become extremely small. Explain the phenomenon and recommend a more suitable activation strategy.

9. Gradient $[6,8]$, clipping limit 5. Find the clipped gradient.

10. **(March 2026, Q5, 5 marks)** You are designing a deep feedforward neural network (DFNN) to predict house prices. (01*5=05 Marks)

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

11. **(Question bank Q13)** A regression model requires outputs that can take both positive and negative values. Compare the suitability of ReLU, Sigmoid and Tanh for the output layer and justify a choice.

12. **(June 2026 Set 1, Q5, 5 marks)** A Sentiment Classification System is being developed to categorize text inputs into 5 sentiment categories (e.g., Very Positive, Positive, Neutral, Negative, Very Negative). The network is designed with the following specifications: [5 Marks]

    • Input Features: 1,000<br>
    • Hidden Layer: Single hidden layer with only 8 neurons<br>
    • Output Categories: 5

    Answer the following:

    a). Calculate the total number of trainable parameters in this network, excluding biases. Show your working clearly for each layer transition.

    b). After training, the model shows signs of overfitting — performing well on training data but poorly on unseen data. Critically analyze how the following architectural choices are contributing to this problem:

    • The narrow width of the hidden layer (only 8 neurons)<br>
    • The use of only a single hidden layer (shallow depth)

    c). Recommend the most suitable activation function for the hidden layer and the output layer of this architecture. Justify your choice for each, considering the nature of the task (multi-class sentiment classification).

13. **(Question bank Q20)** A two-layer classifier gives a confident but incorrect prediction. Explain how the loss and output error signal would respond and why this can produce a comparatively large corrective update.

## Answers

**Quick checks**

1. $Wx=[1,\ -1+2]=[1,1]$. $W^Tx=[1-2,\ 0+2]=[-1,2]$. Very different, so check the transpose.
2. $\delta=-0.3$. Gradients $[-0.15,-0.06]$. Negative, so both weights go up.
3. $\delta=0$. The ReLU slope is 0 for $z\le0$, so the error is blocked.
4. With biases $11\times20+21\times5=220+105=325$. Without: $200+100=300$.
5. ReLU 0, slope 0. Sigmoid $1/(1+e^{0.5})=0.378$.
6. $0.5^{20}=9.5\times10^{-7}$. Almost nothing: vanishing.
7. Overfitting. For example dropout and a smaller network (or L2, early stopping, more data).
8. $f=3\times4=12$. $\partial f/\partial p=\partial f/\partial q=r=4$. $\partial f/\partial r=p+q=3$.

**Practice problems**

1. $z^{(1)}=[0.30,-0.26]$, $a^{(1)}=[0.574,0.435]$, $z^{(2)}=0.228$, $\hat y=0.557$, $L=0.586$, $\delta^{(2)}=-0.443$, gradient $[-0.25,-0.19]$. [All parts, step by step: Q25](guide.html#q25)
2. Sent back: $-0.4433\times[0.7,-0.4]=[-0.3103,0.1773]$. Slopes: $[0.2445,0.2458]$. $\delta^{(1)}=[-0.0759,\ 0.0436]$.
3. $z=0.36,0.53,0.32$; $a=0.589,0.629,0.579$; output $z=1.441$, $\hat y=0.809$. MSE $=0.0366$ (or $0.0183$ with $\frac12$). [All parts, step by step: Q27](guide.html#q27)
4. $30+35+24+15=104$. [All parts, step by step: Q30](guide.html#q30)
5. $100480+8256+650=109386$. [All parts, step by step: Q29](guide.html#q29)
6. $e^z=2.1163,1.2229$, $\hat y=[0.634,0.366]$, $L=0.456$, $\delta=[-0.366,0.366]$. $dW^{[2]}$ row 1: $[-0.2447,-0.1740,-0.2014]$. Row 2: the same with plus signs.
7. Sigmoid 0.1192, ReLU 0, Leaky ReLU $-0.02$. Sigmoid is small but not zero, and its slope is small (0.105). ReLU is exactly 0 with slope 0, so the neuron does not learn. Leaky ReLU keeps a small slope (0.01), so it can still learn.
8. Vanishing gradient: each sigmoid slope is at most 0.25, and the chain rule multiplies them. Use ReLU with He initialisation, and batch norm or skip connections.
9. Length $10$, so multiply by $5/10$: $[3,4]$.
10. $21\times512=10752$. Overfitting: far too many parameters for 500 samples. [All parts, step by step: Q33](guide.html#q33)
11. None of them. Use the identity (no activation). ReLU cannot be negative, sigmoid stays in 0 to 1, tanh in −1 to 1.
12. $8000+40=8040$ without. With biases $1001\times8+9\times5=8008+45=8053$. [All parts, step by step: Q31](guide.html#q31)
13. The loss is large and so is $\delta=\hat y-y$, so the weights get a big correction. Example with $y=0$: if $\hat y=0.95$, $L=-\ln0.05=3.00$ and $\delta=0.95$. If $\hat y=0.55$, $L=-\ln0.45=0.80$ and $\delta=0.55$. The confident mistake gives the bigger loss and the bigger correction.
