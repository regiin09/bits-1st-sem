# DNN Topic 7: Deep CNNs and Transfer Learning

You need Topic 6: output size, parameters and receptive field.

**In one line:** each famous network has one new idea. Learn the idea, the reason, and one number. Then learn how to reuse a trained network.

## What the exam asks from this topic

| Priority | Question | Where | Seen in |
|---|---|---|---|
| 🔴 High | VGG: sizes after pooling, first FC parameters, why stacked $3\times3$ | Sections 2, 3 | 19 Sep Q5 (6 marks) |
| 🟡 Medium | Skip connections: what, why, gradient | Section 6 | part of 26 Sep Q4d |
| 🟡 Medium | $1\times1$ convolution and bottleneck parameters | Section 4 | EC-3 Sep 2026 Set 2 Q1a |
| 🟡 Medium | Transfer learning: freeze or fine-tune? | Section 7 | in the syllabus (session 8), not yet asked in EC-2 |
| 🟢 Lower | Inception, NiN, LeNet, AlexNet facts | Sections 1, 5 | slides, question bank |

**Short of time?** Sections 2, 3 and 6.

## 1. The family in one table

> **The question will look like this:** Compare LeNet-5 with VGG. Or: which network introduced skip connections?
>
> **What to do:** know one idea for each.

| Network | Year | One new idea | Layers | Parameters |
|---|---|---|---|---|
| **LeNet-5** | 1998 | first working CNN, for digits; sigmoid/tanh, average pooling | 5 | about 60K |
| **AlexNet** | 2012 | ReLU, dropout, data augmentation, GPU | 8 | 60M |
| **NiN** | 2013 | $1\times1$ conv, global average pooling | | small |
| **VGG-16** | 2014 | only $3\times3$ filters, repeated blocks | 16 | 138M |
| **GoogLeNet** | 2014 | Inception: several filter sizes side by side | 22 | 5M |
| **ResNet** | 2015 | skip connection | 50, 101, 152 | 25M (ResNet-50) |

**Common pattern:** height and width go down, depth goes up. $224^2\times3\to112^2\times64\to56^2\times128\to28^2\times256$.

**LeNet-5 shapes:** $32\times32\times1\to28\times28\times6\to14\times14\times6\to10\times10\times16\to5\times5\times16\to120\to84\to10$.

**Quick check 1.** Which network has more parameters, VGG-16 or ResNet-50? Which is deeper?

## 2. VGG: sizes and the first FC layer

> **The question in short:** Input $224\times224\times3$. Two conv 64, pool; two conv 128, pool; three conv 256, pool. Find the dimensions and the parameters of the first FC layer (4096). [Read it exactly as printed: Q43](guide.html#q43)
>
> **What to do:** conv keeps the size. Each pool halves it. Then flatten, and use (inputs + 1) × 4096.

| Block | Size after the pool |
|---|---|
| 1 (64 filters) | $112\times112\times64$ |
| 2 (128 filters) | $56\times56\times128$ |
| 3 (256 filters) | $28\times28\times256$ |

**Flatten:** $28\times28\times256=200{,}704$.

**First FC layer:** $(200{,}704+1)\times4096=\mathbf{822{,}087{,}680}$.

**Compare with the conv layers.** All seven conv layers together:

| Conv layer | Working | Parameters |
|---|---|---|
| 3 → 64 | $28\times64$ | 1,792 |
| 64 → 64 | $577\times64$ | 36,928 |
| 64 → 128 | $577\times128$ | 73,856 |
| 128 → 128 | $1153\times128$ | 147,584 |
| 128 → 256 | $1153\times256$ | 295,168 |
| 256 → 256 (two of them) | $2\times2305\times256$ | 1,180,160 |
| **Total** | | **1,735,488** |

One FC layer has over 470 times more. That is why newer networks use **global average pooling** in place of FC layers.

**Quick check 2.** The same network with input $112\times112\times3$. What is the size after three pools, and how many numbers after flatten?

## 3. Why stack small filters?

> **The question in short:** Explain why stacked $3\times3$ convolutions give a large receptive field with fewer parameters than one large kernel. [Read it exactly as printed: Q43](guide.html#q43)
>
> **What to do:** show the receptive field is equal, count the weights, mention the extra ReLUs.

| Option ($C=64$ in and out, no bias) | Receptive field | Weights | ReLUs |
|---|---|---|---|
| One $5\times5$ | 5 | $25\times64^2=102{,}400$ | 1 |
| Two $3\times3$ | 5 | $18\times64^2=73{,}728$ | 2 |
| One $7\times7$ | 7 | $49\times64^2=200{,}704$ | 1 |
| Three $3\times3$ | 7 | $27\times64^2=110{,}592$ | 3 |

**Three points to write:** same view ($3\to5\to7$), fewer weights (28% less for 5, 45% less for 7), more non-linearity.

**Quick check 3.** How many $3\times3$ layers give the same receptive field as one $9\times9$?

## 4. 1×1 convolution and the bottleneck

> **The question in short:** Compute the parameters of a $3\times3$ conv 256 → 256, and of the bottleneck $1\times1$, $3\times3$, $1\times1$. Find the reduction. [Read it exactly as printed: Q44](guide.html#q44)
>
> **What to do:** use the conv formula three times and add. Then divide.

**What a $1\times1$ conv does:** it looks at one pixel and mixes its channels. Height and width stay. The number of channels becomes the number of filters.

$$56\times56\times256\ \xrightarrow{\ 64\text{ filters of }1\times1\ }\ 56\times56\times64$$

| | Working | Parameters |
|---|---|---|
| **Direct** $3\times3$, 256 → 256 | $(2304+1)\times256$ | **590,080** |
| $1\times1$, 256 → 64 | $257\times64$ | 16,448 |
| $3\times3$, 64 → 64 | $577\times64$ | 36,928 |
| $1\times1$, 64 → 256 | $65\times256$ | 16,640 |
| **Bottleneck total** | | **70,016** |

**Reduction:** $590{,}080/70{,}016=\mathbf{8.4}$ times.

**Remember:** shrink, work, expand.

**Three uses of $1\times1$:** fewer channels, more non-linearity (with ReLU), cheaper $3\times3$ and $5\times5$ layers after it.

**Quick check 4.** Input $28\times28\times192$, 16 filters of $1\times1$ with bias. Output shape and parameters?

## 5. NiN and GoogLeNet (Inception)

> **The question will look like this:** Why does Inception use $1\times1$ convolutions? Count the multiplications.
>
> **What to do:** multiplications = output height × width × filters × (K × K × input channels).

**NiN block:** one normal conv, then two $1\times1$ conv layers with ReLU. At the end, **global average pooling**: one map per class, take the average. No FC layer, so less overfitting.

**Inception module:** four paths side by side: $1\times1$, $3\times3$, $5\times5$ and pooling. Join the outputs by depth. Objects have different sizes, so the network can use the filter size that fits.

**Depth after joining is a sum:** $64+128+32+32=256$.

**The saving.** Input $28\times28\times192$, 32 filters of $5\times5$, same padding:

| | Multiplications |
|---|---|
| Direct | $28\times28\times32\times(25\times192)=120.4$ million |
| First $1\times1$ to 16 channels | $28\times28\times16\times192=2.4$ million |
| Then $5\times5$ | $28\times28\times32\times(25\times16)=10.0$ million |
| **Total with $1\times1$** | **12.4 million**, about 10 times less |

**Quick check 5.** An Inception module has paths with 128, 192, 96 and 64 output channels. Output depth?

## 6. ResNet: skip connections

> **The question will look like this:** Explain how residual connections help with vanishing gradients.
>
> **What to do:** write $y=F(x)+x$, differentiate, point to the "+1".

**The problem.** A 56-layer plain network had **higher training error** than an 18-layer one. Training error is higher, so it is not overfitting. The deep network was hard to **optimise**.

**The idea.** Give the block an easier job. Let the layers learn only the change $F(x)$, and add the input back:

$$y=F(x)+x$$

<div class="figs"><figure><svg viewBox="0 0 320 120" role="img" aria-label="Residual block: x goes through two conv layers and also skips to the plus sign"><path class="l1" d="M20 80 H80 M150 80 H170 M240 80 H262 M284 80 H310"/><path class="l2" d="M45 80 V25 H273 V69"/><path class="ax" d="M80 62 H150 V98 H80 Z M170 62 H240 V98 H170 Z M262 80 A11 11 0 1 0 284 80 A11 11 0 1 0 262 80"/><text x="8" y="84">x</text><text x="98" y="84">Conv</text><text x="188" y="84">Conv</text><text x="268" y="85">+</text><text x="308" y="100">y</text><text x="130" y="19">skip (identity)</text></svg><figcaption>The orange path adds x back.</figcaption></figure></div>

**Why it helps the gradient:**

$$\frac{\partial y}{\partial x}=\frac{\partial F}{\partial x}+1$$

Even if $\partial F/\partial x$ is almost 0, the **+1** passes the gradient on. Without skips, 20 layers with slope 0.5 leave $0.5^{20}\approx10^{-6}$.

**Easy identity.** If the best thing is "do nothing", the block only needs $F(x)=0$: push the weights to 0.

**When the shapes differ** (size halves, channels double), the skip path uses a $1\times1$ conv with stride 2.

**Two block types:** ResNet-18 and 34 use two $3\times3$ layers. ResNet-50 and deeper use the bottleneck.

**Common mistake:** writing "ResNet fixes overfitting". It fixes the difficulty of training very deep networks.

**Quick check 6.** For one block $\partial F/\partial x=0.02$. What is $\partial y/\partial x$ with the skip, and without it?

## 7. Transfer learning

> **The question will look like this:** You have 500 photos of 5 dog breeds. How would you use a pre-trained network?
>
> **What to do:** ask two questions. Is my data **small or large**? Is it **similar** to the original data (ImageNet)?

**Transfer learning:** start from a network already trained on a big dataset. Its early layers know edges and textures, which are useful for almost any picture.

| | Small dataset | Large dataset |
|---|---|---|
| **Similar** | **Feature extraction:** freeze all conv layers, train only a new classifier | **Fine-tune** all layers with a small learning rate |
| **Different** | **Selective fine-tuning:** keep early layers, retrain later ones | **Train from scratch**, or use the pre-trained weights as a start |

**Freeze** = do not update these weights. **Fine-tune** = continue training them gently.

**Steps to write in an answer:**

1. Load a pre-trained ResNet without its last layer.
2. Add a new output layer: 5 neurons, softmax.
3. Freeze the conv layers and train the new layer.
4. If there is enough data, unfreeze the last block and train with a small learning rate (for example $10^{-4}$).
5. Use data augmentation (flip, rotate, crop).

**Why a small learning rate?** Large steps would destroy the useful weights.

**Only the new layer has trainable parameters when frozen.** ResNet-50 gives 2048 features, so 5 classes need $(2048+1)\times5=10{,}245$, not 25 million.

**Quick check 7.** 800 thermal-camera images of machine faults. Which strategy?

## 8. Choosing an architecture

> **The question will look like this:** Pick an architecture for this case and justify it.
>
> **What to do:** name the network, give one reason from the case.

| Case | Choice | Reason |
|---|---|---|
| 2,000 labelled X-rays | pre-trained ResNet, fine-tune, augmentation | little data |
| Phone app, real time | MobileNet or EfficientNet-B0 | small and fast |
| Label every pixel of a road | U-Net or dilated convolutions | keeps resolution |
| Training error rises with more layers | add skip connections and batch norm | optimisation problem |
| Digits $28\times28$ | LeNet-style | simple task |

**Three jobs in vision:** classification (one label for the image), detection (boxes and labels: YOLO, Faster R-CNN), segmentation (a label for every pixel: U-Net).

**Quick check 8.** Which of the three jobs gives a box around each car?

## Practice problems

1. **(19 September 2026, Q5, 6 marks)** A VGG-style network receives an RGB image of size $224\times224\times3$: [6 Marks]

    two Conv layers with 64 filters, $3\times3,P=1\to$ MaxPool $2\times2$,<br>
    two Conv layers with 128 filters, $3\times3,P=1\to$ MaxPool $2\times2$,<br>
    three Conv layers with 256 filters, $3\times3,P=1\to$ MaxPool $2\times2$.

    The fully connected part begins with 4096 neurons.

    (a) Determine the feature-map dimensions after the three pooling operations. [2]

    (b) Calculate the trainable parameters in the first fully connected layer after the final pooling output, assuming it is fully connected to 4096 neurons. [2]

    (c) Explain why stacked $3\times3$ convolutions can provide a large receptive field with fewer parameters than a single large kernel. [2]

2. **(Question bank Q44)** A CNN designer replaces one 7 × 7 convolution with three consecutive 3 × 3 convolutions. Analyze the effect on receptive field, parameters and number of nonlinear transformations.

3. **(September 2026 EC-3 Set 2, Q1a, 5 marks: same skill)** A standard 3×3 convolution maps 256 input channels to 256 output channels (include bias terms). [5 Marks]

    (i) Compute the number of parameters.

    A bottleneck alternative first applies a 1×1 convolution reducing 256→64 channels, then a 3×3 convolution (64→64), then a 1×1 convolution restoring 64→256 channels.

    (ii) Compute the total number of parameters for the bottleneck version.

    (iii) Compute the factor by which parameters are reduced

4. VGG-16's real first FC layer takes $7\times7\times512$ into 4096. Parameters?

5. LeNet-5 dense part: $400\to120\to84\to10$. Parameters with bias?

6. A plain 30-layer network trains worse than a 15-layer one, also on training data. Is it overfitting? What do you add?

7. Choose a strategy: (a) 1 million product photos, (b) 300 cat and dog photos, (c) 2 million satellite tiles with 8 spectral bands.

8. **(Question bank Q45)** A company chooses between LeNet-5 and VGG-style architecture for a complex image-classification problem. Explain why the deeper architecture may learn richer representations.

9. A frozen backbone gives 512 features. You have 3 classes. Trainable parameters?

10. The last feature map is $7\times7\times512$ and there are 10 classes. Compare the parameters of (a) Flatten + Dense 10 and (b) GAP + Dense 10.

11. Input $56\times56\times256$. Multiplications for a direct $3\times3$ conv with 256 filters (same padding)?

## Answers

**Quick checks**

1. VGG-16 has more parameters (138M against 25M). ResNet-50 is deeper (50 layers against 16).
2. $112\to56\to28\to14$: $14\times14\times256=50176$.
3. Four: $3,5,7,9$.
4. $28\times28\times16$. Parameters $(192+1)\times16=3088$.
5. $128+192+96+64=480$.
6. With the skip $1.02$, without it $0.02$.
7. Small and different: selective fine-tuning. Keep the early layers, retrain the later ones, use augmentation.
8. Detection.

**Practice problems**

1. $112\times112\times64$, $56\times56\times128$, $28\times28\times256$. FC: 822,087,680. Same receptive field ($7\times7$ from three), 45% fewer weights, more ReLUs. [All parts, step by step: Q43](guide.html#q43)
2. The same $7\times7$ field. $27C^2$ against $49C^2$ weights (45% fewer). Three non-linearities, not one.
3. 590,080 and 70,016. About 8.4 times fewer. [All parts, step by step: Q44](guide.html#q44)
4. $(25088+1)\times4096=102{,}764{,}544$.
5. $401\times120+121\times84+85\times10=48120+10164+850=59134$.
6. No: overfitting would show low training error. It is an optimisation problem (gradients). Add skip connections and batch normalisation.
7. (a) Fine-tune all layers with a small learning rate. (b) Freeze and train only the classifier. (c) Train from scratch, because the data is large and very different.
8. More layers build features step by step: edges, textures, parts, objects. The receptive field grows, there are more ReLUs and many more channels. It also needs more data and computing.
9. $(512+1)\times3=1539$.
10. (a) $(25088+1)\times10=250{,}890$. (b) $(512+1)\times10=5130$. GAP has about 49 times fewer.
11. $56\times56\times256\times(9\times256)=1{,}849{,}688{,}064$, about 1.85 billion.
