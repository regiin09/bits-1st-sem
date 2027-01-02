# DNN Topic 6: CNN Basics

These notes start from the exam question. You need only multiplying, adding and dividing.

**In one line:** a small filter slides over the image and gives one number at each place. Few weights, used everywhere.

## What the exam asks from this topic

CNN was 12 marks on 27 December 2026 and 6 in each September 2026 paper. Three formulas cover most of it.

| Priority | Question | Where | Seen in |
|---|---|---|---|
| 🔴 High | Output size after each layer | Section 2 | 27 Dec Q4a; 19 Sep Q3a, Q5a |
| 🔴 High | Parameters: conv layer, first FC layer, dense design | Section 3 | 27 Dec Q4b, d; 26 Sep Q5; 19 Sep Q3b, Q5b |
| 🔴 High | Receptive field and jump | Section 5 | 27 Dec Q4c; 19 Sep Q3c, d (4 marks) |
| 🔴 High | Why CNN needs fewer parameters | Section 4 | 26 Sep Q5d |
| 🔴 High | Compute a feature map by hand | Section 1 | 27 Dec Q5 (6 marks), EC-3 May 2026 Q5, slides |
| 🔴 High | Max and average pooling | Section 6 | 27 Dec Q5b, c; slides, question bank |
| 🟢 Lower | Dilated convolution, multi-channel | Section 7 | slides |

**Short of time?** Sections 2, 3 and 5.

## 1. Convolution by hand

> **The question will look like this:** Given a $4\times4$ input and a $2\times2$ filter, stride 1, compute the feature map.
>
> **What to do:** put the filter on the top-left corner. Multiply matching cells and add. Move by the stride. Repeat.

$$I=\begin{bmatrix}\mathbf1&\mathbf2&0&1\\\mathbf0&\mathbf1&3&1\\2&1&0&2\\1&0&1&1\end{bmatrix},\qquad K=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$$

**Position 1 (bold cells):** $1(1)+2(0)+0(0)+1(-1)=\mathbf0$.

**Position 2 (move right by 1):** the window is $\begin{bmatrix}2&0\\1&3\end{bmatrix}$: $2-3=\mathbf{-1}$.

This filter always gives (top-left) − (bottom-right). All positions:

$$\text{output}=\begin{bmatrix}0&-1&-1\\-1&1&1\\2&0&-1\end{bmatrix}$$

**Size:** $(4-2)/1+1=3$, so $3\times3$ ✓.

**What filters find**

| Filter | Finds |
|---|---|
| $\begin{bmatrix}1&0&-1\\1&0&-1\\1&0&-1\end{bmatrix}$ | vertical edges (left bright, right dark) |
| $\begin{bmatrix}1&1&1\\0&0&0\\-1&-1&-1\end{bmatrix}$ | horizontal edges |

The network **learns** these numbers with gradient descent. Nobody writes them.

**Common mistake:** letting the filter hang over the border. Without padding it must be fully inside.

**Quick check 1.** Use the same $K$ with stride 2 on the same input. Output?

## 2. Output size

> **The question in short:** Determine the spatial dimensions after Conv1, Conv2, MaxPool and Conv3. [Read it exactly as printed: Q39](guide.html#q39)
>
> **What to do:** one formula for conv **and** pooling. Round down. The depth is the number of filters.

$$\boxed{\text{out}=\left\lfloor\frac{n+2P-K}{S}\right\rfloor+1}$$

$n$ = input size, $P$ = padding, $K$ = kernel size, $S$ = stride. $\lfloor\ \rfloor$ means round down.

**19 September paper:** input $64\times64\times3$.

| Layer | K, S, P | Working | Output |
|---|---|---|---|
| Conv1 (16) | 3, 1, 1 | $(64+2-3)/1+1$ | $64\times64\times16$ |
| Conv2 (32) | 3, 2, 1 | $\lfloor63/2\rfloor+1=31+1$ | $32\times32\times32$ |
| MaxPool | 2, 2, 0 | $30/2+1$ | $16\times16\times32$ |
| Conv3 (64) | 5, 1, 0 | $11/1+1$ | $12\times12\times64$ |

**Shortcuts:**

- $3\times3$, S = 1, P = 1: size does not change ("same" padding). In general $P=(K-1)/2$.
- $2\times2$ pooling with S = 2: size halves.
- Pooling never changes the depth.
- "Valid" means no padding.

**Common mistake:** rounding up. $\lfloor63/2\rfloor=31$, not 32. Then add 1.

**Quick check 2.** $n=227$, $K=11$, $S=4$, $P=0$ (AlexNet). Output size?

## 3. Parameters

> **The question in short:** Calculate the trainable parameters in the conv layer and in the first fully connected layer. [Read it exactly as printed: Q40](guide.html#q40)
>
> **What to do:** conv: (K × K × input channels + 1) × filters. FC: (height × width × channels + 1) × neurons.

$$\boxed{\text{conv}=(K\cdot K\cdot C_{in}+1)\times C_{out}}$$

$$\boxed{\text{FC}=(H\cdot W\cdot C+1)\times\text{units}}$$

**26 September paper:**

| Layer | Working | Parameters |
|---|---|---|
| Design A: $128\times128\times3$ → FC 512 | $(49152+1)\times512$ | **25,166,336** |
| Design B: conv, 32 filters $3\times3$, RGB | $(27+1)\times32$ | **896** |
| Design B: $8\times8\times128$ → FC 512 | $(8192+1)\times512$ | **4,194,816** |

**19 September paper, Conv2:** the input has **16** channels: $(9\times16+1)\times32=\mathbf{4640}$.

**Zero parameters:** pooling, flatten, ReLU, dropout.

**A full small CNN (slide):** input $32\times32\times3$.

| Layer | Shape | Parameters |
|---|---|---|
| Conv $5\times5$, 16 filters, P = 0 | $28\times28\times16$ | $76\times16=1216$ |
| MaxPool 2 | $14\times14\times16$ | 0 |
| Conv $3\times3$, 32 filters, P = 1 | $14\times14\times32$ | $145\times32=4640$ |
| MaxPool 2 | $7\times7\times32$ | 0 |
| Flatten | 1568 | 0 |
| FC 10 | 10 | $1569\times10=15690$ |
| **Total** | | **21,546** |

The FC layer has 73% of them. This is normal: **most parameters sit in the first FC layer.**

**Common mistake:** using 3 as the input channels for every conv layer. Only the first layer sees RGB. Later layers see the number of filters before them.

**Quick check 3.** 64 filters of $5\times5$, input depth 32, with bias. Parameters?

## 4. Why a CNN and not a dense network?

> **The question in short:** Explain how local connectivity, weight sharing and pooling reduce the parameter count. [Read it exactly as printed: Q40](guide.html#q40)
>
> **What to do:** one line of meaning and one number for each.

| Idea | Meaning | Number (128×128×3 image) |
|---|---|---|
| **Local connectivity** | a neuron sees only a small patch | 27 weights, not 49,152 |
| **Weight sharing** | the same filter at every position | 896 for the whole layer |
| **Pooling** | smaller maps, so a smaller FC layer | 0 parameters, and fewer FC inputs |

**Two more reasons:** flattening destroys the picture's neighbour information, and a shifted object is still found, because the same filter looks everywhere.

- **Equivariance:** the object moves, the feature map moves the same way (convolution).
- **Invariance:** the object moves a little, the answer stays the same (pooling helps).

**Hierarchy:** early layers find edges, middle layers find textures and parts, deep layers find objects.

**Quick check 4.** The image grows from $128\times128$ to $256\times256$. What happens to the parameters of the first conv layer? Of the dense design?

## 5. Receptive field and jump

> **The question in short:** Calculate the receptive field of one Conv3 neuron with respect to the input. Show each layer. How does stride affect the jump? [Read it exactly as printed: Q39](guide.html#q39)
>
> **What to do:** keep two numbers, RF and J. Start both at 1. For each layer: first RF, then J.

$$RF\leftarrow RF+(K-1)\times J,\qquad J\leftarrow J\times S$$

**RF** = how many original pixels one neuron sees. **J** (jump) = how many original pixels apart two neighbours are.

**19 September paper:**

| Layer | K, S | RF = old RF + (K − 1) × old J | J = old J × S |
|---|---|---|---|
| start | | 1 | 1 |
| Conv1 | 3, 1 | $1+2(1)=3$ | 1 |
| Conv2 | 3, 2 | $3+2(1)=5$ | 2 |
| MaxPool | 2, 2 | $5+1(2)=7$ | 4 |
| Conv3 | 5, 1 | $7+4(4)=\mathbf{23}$ | 4 |

**Answer: 23 × 23.** The two strides of 2 make the jump $2\times2=4$, so every later layer grows the field 4 times faster.

**Padding does not change the RF.** Pooling layers count, with their own K and S.

**Common mistake:** multiplying by the stride of the **same** layer first. Use the jump from **before** the layer.

**Quick check 5.** Three $3\times3$ conv layers, all stride 1. Receptive field?

## 6. Pooling

> **The question will look like this:** Apply $2\times2$ max pooling and average pooling with stride 2.
>
> **What to do:** cut the map into $2\times2$ blocks. Take the biggest, or the average.

$$\begin{bmatrix}1&3&2&1\\4&6&5&0\\7&2&1&8\\\cdot&\cdot&\cdot&\cdot\end{bmatrix}$$

Take the top two rows only: blocks $\{1,3,4,6\}$ and $\{2,1,5,0\}$.

| | Block 1 | Block 2 |
|---|---|---|
| **Max** | 6 | 5 |
| **Average** | $14/4=3.5$ | $8/4=2$ |

| | Max | Average |
|---|---|---|
| Keeps | the strongest signal ("is the edge here?") | the general level |
| In backpropagation | only the biggest cell gets the gradient | all cells share it |

**Global average pooling (GAP):** one average for each whole map. $7\times7\times512$ → 512 numbers. It replaces the big FC layer.

**Quick check 6.** Does pooling have trainable parameters? A $56\times56\times128$ map with $2\times2$ pooling, stride 2: output shape?

## 7. Channels, and dilated convolution

> **The question will look like this:** Convolve a 2-channel input with one filter. Or: effective kernel size for dilation 2?
>
> **What to do:** one slice of the filter for each channel. Add the results and one bias. One filter gives **one** output map.

**Slide example (one position, $2\times2$ filter, bias 2):**

- Channel 1: $\begin{bmatrix}1&2\\4&5\end{bmatrix}$ with $\begin{bmatrix}1&0\\0&-1\end{bmatrix}$: $1-5=-4$.
- Channel 2: $\begin{bmatrix}0&1\\1&0\end{bmatrix}$ with $\begin{bmatrix}1&1\\1&1\end{bmatrix}$: $2$.
- Output: $-4+2+2=\mathbf0$.

**Dilated (atrous) convolution:** leaves gaps between the filter cells. It sees more with the same number of weights.

$$K_{eff}=K+(K-1)(r-1)$$

| Rate $r$ | $3\times3$ kernel sees | Weights |
|---|---|---|
| 1 | 3 × 3 | 9 |
| 2 | 5 × 5 | 9 |
| 3 | 7 × 7 | 9 |

| | Strided | Dilated |
|---|---|---|
| Output size | smaller | same (with padding) |
| Use | classification | labelling every pixel (segmentation) |

For the output size of a dilated layer, put $K_{eff}$ in place of $K$.

**Quick check 7.** Effective kernel size for $K=3$, $r=4$?

## Practice problems

1. **(19 September 2026, Q3, 6 marks)** A CNN receives an input image of size $64\times64\times3$ and consists of the following layers: [6 Marks]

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

2. **(26 September 2026, Q5, 6 marks)** A surveillance system processes RGB images of size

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

3. **(Question bank Q36)** A CNN receives a 28 × 28 × 1 image. It contains a 3 × 3 convolution with 8 filters, stride 1 and no padding, followed by 2 × 2 max pooling with stride 2. Calculate the output dimensions after both layers.

4. **(Question bank Q38)** A CNN has a convolution layer with 32 filters of size 5 × 5, receiving 16 input channels. Calculate the number of trainable parameters including biases.

5. **(Question bank Q41)** A CNN receives a 32 × 32 × 3 image and applies a 3 × 3 convolution with stride 2 and padding 1. Determine the output dimensions and explain how changing the stride affects spatial resolution.

6. **(Question bank Q43)** A CNN contains a sequence of 3 × 3 convolutions and 2 × 2 pooling layers. Determine the receptive field of a neuron in a later feature map with respect to the original image. Clearly show the calculation layer by layer.

    *(The bank does not give the layers. Use: Conv 3/1/1 → Pool 2/2 → Conv 3/1/1 → Pool 2/2.)*

7. **(September 2026 EC-3 Set 1, Q1a, 5 marks: same skill, good practice)** An engineering firm designs a compact CNN pipeline to run on an integrated drone processor for low-altitude crop disease mapping. The input images are multi-spectral crops of size 128 x 128 x 6. The architecture is configured as follows: [5 Marks]

    • Conv2D(Filters=16, Kernel=3x3, Stride=1, Padding=0)<br>
    • MaxPool2D(Pool=2x2, Stride=2)<br>
    • Conv2D(Filters=32, Kernel=3x3, Stride=2, Padding=1)<br>
    • Flatten<br>
    • FC(Outputs=128)<br>
    • FC(Outputs=3)

    Calculate the exact spatial shape (Height x Width x Channels) of the feature map immediately prior to the Flatten layer. Then, compute the total number of parameter weights and biases combined for the entire network.

8. Compute the feature map of the $4\times4$ input in section 1 with the vertical edge filter $\begin{bmatrix}1&0&-1\\1&0&-1\\1&0&-1\end{bmatrix}$, stride 1, no padding.

9. **(Question bank Q39)** A student claims that pooling layers increase the number of trainable parameters because they introduce additional operations. Evaluate the claim.

10. **(Question bank Q42)** A model designer doubles the number of filters in a convolutional layer while keeping the kernel size unchanged. Explain which dimensions of the parameter count and feature representation are affected.

11. $224\times224\times3$ image, FC layer of 1000 neurons, against a conv layer with 64 filters $3\times3$. Parameters of each?

12. **(Question bank Q49)** An image-classification model performs well on large objects but poorly on small defects. Analyze how pooling, stride and receptive-field growth could contribute to this behavior and suggest an architectural adjustment.

## Answers

**Quick checks**

1. $\lfloor(4-2)/2\rfloor+1=2$. Output $\begin{bmatrix}0&-1\\2&-1\end{bmatrix}$ (every second position).
2. $(227-11)/4+1=54+1=55$.
3. $(25\times32+1)\times64=801\times64=51264$.
4. The conv layer stays the same (896): it does not depend on the image size. The dense design grows about 4 times.
5. $1+2+2+2=7$, so $7\times7$.
6. No, 0 parameters. $28\times28\times128$.
7. $3+2\times3=9$, so $9\times9$.

**Practice problems**

1. $64,32,16,12$ (depths 16, 32, 32, 64). Conv2: 4640. RF $23\times23$. Jump 4. [All parts, step by step: Q39](guide.html#q39)
2. A: 25,166,336. B conv: 896. B final FC: 4,194,816. [All parts, step by step: Q40](guide.html#q40)
3. $26\times26\times8$, then $13\times13\times8$. Conv parameters $(9+1)\times8=80$. Pooling 0.
4. $(25\times16+1)\times32=401\times32=12832$.
5. $\lfloor31/2\rfloor+1=16$, so $16\times16$. Stride 2 halves the size: less computation and a faster-growing receptive field, but fine detail is lost.
6. RF: 3, 4, 8, 10. Jump: 1, 2, 2, 4. Answer $10\times10$.
7. $126\to63\to32$: $32\times32\times32$. Total $880+4640+4194432+387=4200339$. [All parts, step by step: Q41](guide.html#q41)
8. Size $2\times2$. (left column sum) − (right column sum): row 1: $3-3=0$ and $4-4=0$. Row 2: $3-4=-1$ and $2-4=-2$. Output $\begin{bmatrix}0&0\\-1&-2\end{bmatrix}$.
9. False. Max and average are fixed rules. Only the size and stride are chosen, by you. It reduces the parameters of the later FC layer.
10. Its parameters double. Its output depth doubles. The next conv layer's weights also double, because its $C_{in}$ is doubled.
11. FC: $(150528+1)\times1000=150{,}529{,}000$. Conv: $(27+1)\times64=1792$.
12. Each stride of 2 throws away detail, so a defect of a few pixels can disappear. Use fewer or later downsampling layers, higher-resolution input, dilated convolution (large view, no size loss), or combine early and late feature maps.
