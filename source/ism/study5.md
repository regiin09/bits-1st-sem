# ISM Topic 5: Random Variables and Joint Distributions

These notes start from the exam question. You need simple integration: $\int x^n\,dx=\dfrac{x^{n+1}}{n+1}$.

**In one line:** give a number to every outcome. Then all probabilities add to 1, and everything else is "multiply and add".

## What the exam asks from this topic

| Priority | Question | Where | Seen in |
|---|---|---|---|
| 🔴 High | A pdf: is it valid, a probability, $E(X)$, $Var(X)$ | Section 3 | June 2026 Set 1 and Set 2 (5 marks each), March 2026, June 2025 |
| 🔴 High | A joint table: marginals, conditional, independent or not | Section 5 | June 2026 Set 2, March 2026, 2024-25 makeup, Jan 2024 |
| 🟡 Medium | A pmf: find $k$, mean, variance | Section 2 | Dec 2025, June 2025, July 2024 makeup |
| 🟡 Medium | A joint formula: find $c$ or $k$, marginals | Sections 5, 6 | Jan 2026, Dec 2025, Jan 2025, July 2024 makeup |
| 🟡 Medium | A CDF: find $k$, a probability, the pdf | Section 4 | Jan 2026 |

**Short of time?** Section 3, then Section 5. A pdf question for 5 marks was in **both** June 2026 papers, and the steps never change.

## 1. Discrete or continuous

> **The question will look like this:** Classify the variable: number of defective chips; lifetime of a battery.
>
> **What to do:** can you count it? Discrete. Do you measure it? Continuous.

| | Discrete | Continuous |
|---|---|---|
| Values | counted: 0, 1, 2 | any value in a range |
| Function | **pmf** $p(x)=P(X=x)$ | **pdf** $f(x)$ |
| Rule 1 | $p(x)\ge0$ | $f(x)\ge0$ |
| Rule 2 | $\sum p(x)=1$ | $\int f(x)\,dx=1$ |
| Probability | add the values | **area** under the curve |
| One exact value | can be positive | always **0** |

**Trick:** same formulas, but $\sum$ becomes $\int$.

For a continuous variable, $P(X=5)=0$, so $P(X<5)=P(X\le5)$. For a discrete one, they are different.

**Quick check 1.** Battery life is continuous with $P(X<8)=0.64$. What are $P(X\le8)$ and $P(X=8)$?

## 2. Discrete: find $k$, mean, variance

> **The question, as printed:** Let X be a discrete random variable whose probability distribution function is given as p(x) = k(x + 1)/4 where x = -1,0,1,2, then find a) k value b) Expectation of x c) Expectation of $x^2$ d) Variance e) P( -1 < x < 2) (July 2024 makeup, Q4, 4 marks)
>
> **What to do:** make one table with four rows. Everything comes from it.

$$\boxed{E(X)=\sum x\,p(x)\qquad Var(X)=E(X^2)-[E(X)]^2}$$

$E(X)$ is the **expected value**, the long-run average, also written $\mu$.

**Step 1: Find $k$.** The values are $0,\frac k4,\frac{2k}4,\frac{3k}4$. They add to $\frac{6k}4=1$, so $k=\frac23$.

**Step 2: The table.**

| $x$ | −1 | 0 | 1 | 2 | **Sum** |
|---|---|---|---|---|---|
| $p(x)$ | 0 | $\frac16$ | $\frac13$ | $\frac12$ | **1** ✓ |
| $x\,p(x)$ | 0 | 0 | $\frac13$ | 1 | $E(X)=\mathbf{\frac43}$ |
| $x^2p(x)$ | 0 | 0 | $\frac13$ | 2 | $E(X^2)=\mathbf{\frac73}$ |

**Step 3: Variance.** $\frac73-\left(\frac43\right)^2=\frac{21-16}9=\mathbf{\frac59}$. Standard deviation $\sqrt{0.556}=0.745$.

**Step 4: Part (e).** $P(-1<X<2)$ leaves out both ends: $p(0)+p(1)=\frac16+\frac13=\mathbf{\frac12}$.

**Changing the variable:**

| Rule | Example with $E(X)=3,\ Var(X)=4$ |
|---|---|
| $E(aX+b)=aE(X)+b$ | $E(2X+5)=11$ |
| $Var(aX+b)=a^2Var(X)$ | $Var(2X+5)=16$ |
| $E(X+Y)=E(X)+E(Y)$ | always true |
| $Var(X\pm Y)=Var(X)+Var(Y)$ | only if **independent**. Always **plus** |

**Trick:** adding a number moves everybody together, so the spread does not change. That is why $b$ disappears from the variance.

**Common mistake:** $E(X^2)$ is not $[E(X)]^2$. Here $\frac73\ne\frac{16}9$.

**Quick check 2.** $x=0,1,2$ with probabilities $0.2,0.5,0.3$. Find $E(X)$ and $Var(X)$.

## 3. Continuous: the four-step pdf question

> **The question in short:** $f(x)=\dfrac x{50}$ for $0\le x\le10$ is the battery lifetime in years. Is it valid? Find $P(X>8)$, $E(X)$, $Var(X)$ and interpret. (June 2026 Set 1, 5 marks) [Read it exactly as printed: Q25](guide.html#q25)
>
> **What to do:** four integrals in a row, with $f$, then $x f$, then $x^2f$.

$$\boxed{\int f\,dx=1\qquad E(X)=\int x\,f\,dx\qquad E(X^2)=\int x^2f\,dx}$$

**Step 1: Valid?** $\dfrac x{50}\ge0$ on 0 to 10 ✓ and

$$\int_0^{10}\frac x{50}dx=\left[\frac{x^2}{100}\right]_0^{10}=\frac{100}{100}=1\ ✓$$

**Step 2: Probability.**

$$P(X>8)=\int_8^{10}\frac x{50}dx=\left[\frac{x^2}{100}\right]_8^{10}=\frac{100-64}{100}=\mathbf{0.36}$$

**Step 3: Mean.**

$$E(X)=\int_0^{10}x\cdot\frac x{50}dx=\left[\frac{x^3}{150}\right]_0^{10}=\frac{1000}{150}=\mathbf{6.67}\text{ years}$$

**Step 4: Variance.**

$$E(X^2)=\int_0^{10}\frac{x^3}{50}dx=\left[\frac{x^4}{200}\right]_0^{10}=50\qquad Var(X)=50-(6.667)^2=\mathbf{5.56}$$

**Step 5: Interpret.** *"On average a battery lasts 6.7 years. 36% last more than 8 years. The standard deviation is $\sqrt{5.56}=2.36$ years, so lifetimes differ a lot. A warranty of 4 to 5 years is safer than 7."*

**If the function has a $k$:** do Step 1 with $k$ inside, and solve for $k$.

**If the function has two pieces:** split every integral at the join. June 2025: $f=kx^2$ on 0 to 1 and $k(2-x)$ on 1 to 2.

$$k\left(\frac13+\frac12\right)=1\ \Rightarrow\ k=\frac65$$

**Common mistake:** integrating outside the range. $P(\frac12<X<\frac32)$ with $f$ defined only on 0 to 1 is $\int_{1/2}^{1}$, because $f=0$ after 1.

**Quick check 3.** $f(x)=\dfrac x8$ on 0 to 4. Find $P(1\le X\le3)$ and $E(X)$.

## 4. The CDF

> **The question in short:** $F(x)=kx^2$ for $0<x\le1$, $k(2x-1)$ for $1<x\le3$, and 1 for $x>3$. Find $k$, $P(1\le X\le2)$ and $f(x)$. (January 2026, 5 marks) [Read it exactly as printed: Q31](guide.html#q31)
>
> **What to do:** $F$ reaches 1 at the end: that gives $k$. Subtract for a probability. Differentiate for the pdf.

$$F(x)=P(X\le x)\qquad P(a<X\le b)=F(b)-F(a)\qquad f(x)=F'(x)$$

$F$ is a running total. It starts at 0, never goes down, and ends at 1.

**Step 1:** at $x=3$: $k(2\cdot3-1)=5k=1$, so $k=\mathbf{\frac15}$.

**Step 2:** $F(2)-F(1)=\frac15(3)-\frac15(1)=\mathbf{\frac25}$.

**Step 3:** differentiate each piece: $f(x)=\frac25x$ on 0 to 1, $f(x)=\frac25$ on 1 to 3, and 0 elsewhere.

**Check:** $\frac25\cdot\frac12+\frac25\cdot2=\frac15+\frac45=1$ ✓

| From | To | Do |
|---|---|---|
| pdf $f$ | CDF $F$ | integrate |
| CDF $F$ | pdf $f$ | differentiate |

**Quick check 4.** $F(x)=1-e^{-2x}$ for $x>0$. Find $f(x)$ and $P(1<X<3)$.

## 5. Two variables in a table

> **The question in short:** A joint table of $X$ (study hours) and $Y$ (score). Find $P(X>2,Y<80)$ and $P(Y\ge70\mid X=2)$. (June 2026 Set 2, 3 marks) [Read it exactly as printed: Q27](guide.html#q27)
>
> **What to do:** write the row totals and the column totals first. They answer most parts.

| $X\backslash Y$ | 60 | 70 | 80 | 90 | **Row total** $p(x)$ |
|---|---|---|---|---|---|
| **1** | 0.05 | 0.10 | 0.00 | 0.00 | **0.15** |
| **2** | 0.10 | 0.20 | 0.15 | 0.00 | **0.45** |
| **3** | 0.00 | 0.10 | 0.20 | 0.10 | **0.40** |
| **Column total** $p(y)$ | **0.15** | **0.40** | **0.35** | **0.10** | **1.00** ✓ |

The totals on the edge are called **marginal** distributions (they sit in the margin).

**(i) Joint.** $X>2$ means row 3. $Y<80$ means columns 60 and 70: $0.00+0.10=\mathbf{0.10}$.

**(ii) Conditional.** Given $X=2$: only row 2, total 0.45.

$$P(Y\ge70\mid X=2)=\frac{0.20+0.15+0.00}{0.45}=\frac{0.35}{0.45}=\mathbf{0.778}$$

**Independent?** Every cell must equal its row total × column total. **One** cell that fails is enough to say no.

Cell (1, 60): $0.15\times0.15=0.0225$, but the cell is $0.05$. **Not independent.**

| Need | Formula |
|---|---|
| Marginal | $p(x)=\sum_yp(x,y)$ |
| Conditional | $p(x\mid y)=\dfrac{p(x,y)}{p(y)}$ |
| Independent | $p(x,y)=p(x)\,p(y)$ in **every** cell |
| $E(XY)$ | $\sum\sum x\,y\,p(x,y)$ |

**If a formula is given instead of a table,** fill the table yourself. $f(x,y)=cxy$ for $x=1,2,3$ and $y=1,2$ (January 2025): the cells are $c,2c,2c,4c,3c,6c$. They add to $18c=1$, so $c=\frac1{18}$.

**Common mistake:** checking one cell, finding it equal, and writing "independent". To say **yes** you need all cells. To say **no**, one is enough.

**Quick check 5.** $P(X=0)=0.2$, $P(Y=-1)=0.25$, and they are independent. Find $P(X=0,Y=-1)$ and $P(X=0\mid Y=-1)$.

## 6. Two continuous variables

> **The question in short:** $f(x,y)=6x^2y$ for $0\le x\le1$, $0\le y\le1$. Verify it, find the marginals, $P(X<0.5,Y>0.5)$, independence and the expectations. (December 2025, 5 marks) [Read it exactly as printed: Q33](guide.html#q33)
>
> **What to do:** same as the table, with integrals. To get the marginal of $x$, integrate $y$ away.

| Part | Working | Answer |
|---|---|---|
| Valid? | $\int_0^1\int_0^16x^2y\,dy\,dx=6\cdot\frac13\cdot\frac12$ | $1$ ✓ |
| $f_X(x)$ | $\int_0^16x^2y\,dy=6x^2\cdot\frac12$ | $3x^2$ |
| $f_Y(y)$ | $\int_0^16x^2y\,dx=6y\cdot\frac13$ | $2y$ |
| Independent? | $3x^2\times2y=6x^2y$ = the joint | **Yes** |
| $P(X<\frac12,Y>\frac12)$ | $\int_0^{1/2}3x^2dx\times\int_{1/2}^12y\,dy=\frac18\times\frac34$ | $\frac3{32}=0.094$ |
| $E(X)$ | $\int_0^1x\cdot3x^2dx$ | $\frac34$ |
| $E(Y)$ | $\int_0^1y\cdot2y\,dy$ | $\frac23$ |
| $E(XY)$ | independent, so $\frac34\times\frac23$ | $\frac12$ |

**A quick way to see independence:** can you split the formula into (only $x$) × (only $y$), on a rectangle? $6x^2y$ splits: yes. $x+y$ does not split: no.

**Common mistake:** integrating with respect to $x$ to get $f_X$. The letter you want to **keep** is the one you do **not** integrate.

**Quick check 6.** $f(x,y)=x+y$ on $0\le x,y\le1$. Find $f_X(x)$, and say whether they are independent.

## 7. Choosing without replacement

> **The question in short:** A lot of 10 has 3 defective items. A sample of 4 is drawn. Find the distribution of $X$, the number of defectives. (January 2025, 2 marks) [Read it exactly as printed: Q36](guide.html#q36)
>
> **What to do:** (ways to choose the bad ones) × (ways to choose the good ones) ÷ (all ways).

$$P(X=k)=\frac{{}^3C_k\times{}^7C_{4-k}}{{}^{10}C_4}\qquad{}^{10}C_4=210$$

| $k$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Ways | $1\times35$ | $3\times35$ | $3\times21$ | $1\times7$ |
| $P$ | $\frac{35}{210}=\frac16$ | $\frac{105}{210}=\frac12$ | $\frac{63}{210}=\frac3{10}$ | $\frac7{210}=\frac1{30}$ |

$P(X\le1)=\frac16+\frac12=\frac23$. $P(0<X\le2)=\frac12+\frac3{10}=\frac45$.

**Quick check 7.** 4 patients, 2 are diabetic. Two are chosen. Find $P(X=1)$.

## Practice problems

1. **(June 2026 Set 2, Q4, 5 marks)** Let **X** be a continuous random variable representing the time (in hours) a machine operates before needing maintenance. The probability density function is given by

    $$f(x)=\begin{cases}\dfrac x8,&0\le x\le4,\\[4pt]0,&\text{otherwise.}\end{cases}$$

    Answer the following questions: [5 Marks]

    a) Show that $f(x)$ is a valid probability density function.

    b) Find the probability that the machine operates between 1 and 3 hours, i.e., find $P(1\le X\le3)$.

    c) Find the mean operating time E(X).

    d) Find the variance of X, denoted by Var(X).

2. **(March 2026, Q4, 7 marks)** Let $X$ be a continuous random variable with probability density function:

    $$f(x)=\begin{cases}6x^5,&0\le x\le1\\0,&\text{otherwise}\end{cases}$$

    (a) Verify that $f(x)$ is a valid probability density function. [1M]

    (b) Find the mean $\mu=E[X]$. [2M]

    (c) Find the standard deviation of $X$. [2M]

    (d) Find the probability $P\left(\frac12<X<\frac32\right)$. [2M]

3. **(March 2026, Q5, 5 marks)** Let $X$ and $Y$ be two discrete random variables with joint probability mass function given below:

    | Y \ X | 0 | 1 | 2 |
    |---|---|---|---|
    | 0 | 0.1 | 0.05 | 0.05 |
    | 1 | 0.15 | 0.2 | 0.1 |
    | 2 | 0.1 | 0.15 | 0.1 |

    (a) Find the marginal probability distributions of $X$ and $Y$. [1M]

    (b) Compute: $P(X\le1,\ Y\ge1)$ [1M]

    (d) Determine whether $X$ and $Y$ are independent random variables. Justify your answer. [2M]

    (e) Find $E[X]$, $E[Y]$, and $E[XY]$. [1M]

4. **(December 2025, Q3a, 3 marks)** a) A random variable X has the following probability function:

    | x | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
    |---|---|---|---|---|---|---|---|---|
    | p(x) | 0 | $k$ | $2k$ | $2k$ | $3k$ | $k^2$ | $2k^2$ | $7k^2+k$ |

    i) Find the value of k [1 mark]

    ii) Evaluate $P(X<6)$, $P(X\ge6)$ [1 mark]

    iii) $P(0<X<5)$ [1 mark]

5. **(June 2025, Q3b)** b) Let X be a discrete random variable with the following probability mass function (PMF):

    $$P(X=x)=\begin{cases}kx^2&\text{if }x=-1,0,1\\0&\text{otherwise}\end{cases}$$

    Find the value of the constant k such that this is a valid PMF. [1 Mark]

    Calculate the expected value (mean) E[X]. [1 Mark]

    Compute the variance Var(X). [1 Mark]

6. **(January 2026, Q4, 5 marks)** A cybersecurity operations team models joint behaviour of two discrete metrics during night shifts:

    Let X = number of servers compromised (0, 1, 2, 3),

    Y = severity level of the attack (values: -1, 0, 1, 2). where (X,Y) has joint probability mass function $f(x,y)=c(x^2+y+1)$ for $x\in\{0,1,2,3\}$, $y\in\{-1,0,1,2\}$

    (Note: The domain includes negative severity — interpreted as "false alarm" or "low-impact probe.")

    (a) Find the normalizing constant c [1 mark]

    (b) Compute $P(X=1,Y\ge0)$ [1 mark]

    (c) Are X and Y independent? Justify using marginal distributions. [1 mark]

    (d) Given that at least one server was compromised ($X\ge1$), what is the probability that the attack severity was non-negative ($Y\ge0$)? [2 marks]

7. **(July 2024, Q5)** Let f(x) be a continuous random variable defined in [0,2] as f(x) = k(x + 1)/4, then find

    a) k value

    b) mean of x

    c) Expectation of $x^2$

    d) Variance

    e) P(0.5 < x < 1.5)

8. **(July 2024 makeup, Q5)** Consider the probability density function f(X,Y) = k ( X + Y)/8 where 0 < X < 2 and 0 < Y < 2. Then find

    a) k value

    b) Marginal probability density function of X

    c) Marginal probability density function of Y

    d) Are X and Y are independent? Justify it

9. **(2024-25 makeup, Q4b)** b) A data scientist is working on a machine learning model that predicts house prices based on various features such as size, location, and number of bedrooms. The model has some error in its predictions, represented by the random variable X. The error X follows the following probability density function (PDF):

    $$f(x)=\begin{cases}\dfrac k6&-3\le x\le3\\0&\text{otherwise}\end{cases}$$

    Calculate i) the value of k, ii) the expected value of error iii) Compute the variance of the error. [3 Marks]

10. (Slides) $f(x)=2e^{-2x}$, $x>0$. Find $P(1<X<3)$ and $P(X>0.5)$.

11. **(July 2023, Q3b)** Consider the following probability distribution.

    | X | -2 | -1 | 1 | 2 |
    |---|---|---|---|---|
    | P(X) | 0.20 | 0.40 | 0.25 | 0.15 |

    i) "Probability distribution is not valid because x is negative". Validate.

    ii) If the distribution is valid then find mean and variance.

    iii) P(X > -1)

12. **(July 2023 makeup, Q3b)** Consider the probabilities of two random variables X and Y, which are independent. P(x = 0) = 0.20, P(x = 1) = 0.50, P(x = 2) = 0.30, P(y = -1) = 0.25, P(y = 0) = 0.35, P(y = 1) = 0.40.

    i) Find the joint the probability distribution of (X, Y).

    ii) P(x < 2 / y = -1).

    iii) P(x < 1 / y < 1).

## Answers

**Quick checks**

1. $0.64$ and $0$. One exact point has no area.
2. $E(X)=0.5+0.6=1.1$. $E(X^2)=0.5+1.2=1.7$. $Var=1.7-1.21=0.49$.
3. $\left[\frac{x^2}{16}\right]_1^3=\frac{9-1}{16}=0.5$. $E(X)=\left[\frac{x^3}{24}\right]_0^4=\frac{64}{24}=2.67$.
4. $f(x)=2e^{-2x}$. $F(3)-F(1)=e^{-2}-e^{-6}=0.1353-0.0025=0.133$.
5. $0.2\times0.25=0.05$. $0.05/0.25=0.2$, the same as $P(X=0)$.
6. $f_X(x)=\int_0^1(x+y)dy=x+\frac12$, and $f_Y(y)=y+\frac12$. The product is not $x+y$, so not independent.
7. ${}^2C_1\times{}^2C_1/{}^4C_2=4/6=\frac23$.

**Practice problems**

1. $\int_0^4\frac x8dx=\frac{16}{16}=1$ ✓. $0.5$. $E(X)=\frac83=2.67$. $E(X^2)=\left[\frac{x^4}{32}\right]_0^4=8$. $Var=8-\frac{64}9=0.889$. [All parts, step by step: Q26](guide.html#q26)
2. $[x^6]_0^1=1$ ✓. $E(X)=\frac67=0.857$. $E(X^2)=\frac68=0.75$. $Var=0.75-\frac{36}{49}=0.0153$, $\sigma=0.124$. $P=1-(\frac12)^6=\frac{63}{64}=0.984$. [All parts, step by step: Q28](guide.html#q28)
3. $p(x)=0.35,0.40,0.25$. $p(y)=0.20,0.45,0.35$. $P(X\le1,Y\ge1)=0.15+0.2+0.1+0.15=0.60$. $0.35(0.20)=0.07\ne0.1$: not independent. $E(X)=0.90$, $E(Y)=1.15$, $E(XY)=0.2+2(0.1)+2(0.15)+4(0.1)=1.10$. [All parts, step by step: Q29](guide.html#q29)
4. $10k^2+9k-1=0$, so $(10k-1)(k+1)=0$ and $k=0.1$. $P(X<6)=8k+k^2=0.81$. $P(X\ge6)=0.19$. $P(0<X<5)=8k=0.8$. [All parts, step by step: Q32](guide.html#q32)
5. $k(1+0+1)=1$, $k=\frac12$. $E(X)=0$. $Var=E(X^2)=1$.
6. Row sums $6,10,22,42$, total $80$: $c=\frac1{80}$. $\frac{2+3+4}{80}=\frac9{80}$. [All parts, step by step: Q30](guide.html#q30)
7. $\frac k4\left[\frac{x^2}2+x\right]_0^2=k=1$. Mean $=\frac14(\frac83+2)=\frac76$. $E(X^2)=\frac14(4+\frac83)=\frac53$. $Var=\frac53-\frac{49}{36}=\frac{11}{36}$. $P=\frac14\left[\frac{x^2}2+x\right]_{0.5}^{1.5}=0.5$.
8. $\frac k8\cdot8=1$, so $k=1$. $f_X=\frac{x+1}4$, $f_Y=\frac{y+1}4$. The product is not $\frac{x+y}8$: not independent.
9. $k=1$. Mean 0 (symmetric). $E(X^2)=\frac16\cdot\frac{54}3=3$, so $Var=3$.
10. $e^{-2}-e^{-6}=0.133$. $e^{-1}=0.368$.
11. (i) False. $x$ can be negative; only probabilities cannot. Sum = 1 ✓. (ii) Mean $=-0.40-0.40+0.25+0.30=-0.25$. $E(X^2)=0.80+0.40+0.25+0.60=2.05$. $Var=2.05-0.0625=1.9875$. (iii) $0.25+0.15=0.40$.
12. (i) Independent, so multiply. For $y=-1,0,1$: $x=0$ gives $0.05,\ 0.07,\ 0.08$; $x=1$ gives $0.125,\ 0.175,\ 0.20$; $x=2$ gives $0.075,\ 0.105,\ 0.12$. Total 1 ✓. (ii) The condition changes nothing: $P(X<2)=0.70$. (iii) $P(X<1)=0.20$.
