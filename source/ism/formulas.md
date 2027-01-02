# Formulas to memorise (Topics 1–7)

The exam is closed book. This page has only what you must know by heart, each with a short way to remember it. For the full explanation, open the topic.

**How to use this page.** Read one section, close it, and write its formulas on paper. Check, then write again only the ones you missed. Do it again at night and the next morning.

## Learn these ten first

| | Formula | Remember it as | Where it comes in the exam |
|---|---|---|---|
| 1 | position of $Q_k=\dfrac{k(n+1)}4$ | position first, then the value | Question 1 of most papers |
| 2 | fences: $Q_1-1.5\,\text{IQR}$, $Q_3+1.5\,\text{IQR}$ | one and a half boxes outside the box | outliers |
| 3 | $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ | add, then remove the double count | Venn diagrams |
| 4 | $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$ | both ÷ given | tables, joint pmf |
| 5 | posterior $=\dfrac{\text{prior}\times\text{likelihood}}{\text{sum of all such products}}$ | multiply, add, divide | Bayes, Naïve Bayes |
| 6 | $E(X)=\sum x\,p(x)$ or $\int x\,f(x)\,dx$ | value × chance, added | every pdf or pmf question |
| 7 | $Var(X)=E(X^2)-[E(X)]^2$ | mean of squares − square of mean | every pdf or pmf question |
| 8 | $P(X=x)={}^nC_x\,p^xq^{n-x}$ | ways × wins × losses | binomial |
| 9 | $P(X=x)=\dfrac{e^{-\lambda}\lambda^x}{x!}$ | e, lambda, factorial | Poisson |
| 10 | $z=\dfrac{x-\mu}\sigma$ | (value − mean) ÷ spread | normal |

**The letters**

| Symbol | Meaning |
|---|---|
| $\mu,\ \sigma,\ N$ | mean, standard deviation, size of the **population** |
| $\bar x,\ s,\ n$ | the same for the **sample** |
| $p,\ q$ | probability of success, and $q=1-p$ |
| $\lambda$ | average number of events in the interval |
| $P,\ \hat p$ | population proportion, sample proportion |
| $E$ | margin of error |

## 1. Basics of statistics (Topic 1)

$$\bar x=\frac{\sum x}n\qquad s^2=\frac{\sum(x-\bar x)^2}{n-1}\qquad\sigma^2=\frac{\sum(x-\mu)^2}N$$

**Trick:** **s**ample → **s**ubtract 1.

- IQR $=Q_3-Q_1$. Quartile deviation $=\text{IQR}/2$. CV $=\dfrac s{\bar x}\times100\%$ (smaller = more consistent).
- $\text{Mode}\approx3\,\text{Median}-2\,\text{Mean}$. **Trick:** 3 letters "Med", 2 for the "me" in mean. Median 3, mean 2.

| | Skew | Trick |
|---|---|---|
| mean > median | right, positive | the mean chases the tail |
| mean < median | left, negative | |

**Five numbers, "My Quiet Mother Quietly Moves":** **M**in, **Q**1, **M**edian, **Q**3, **M**ax.

**Scales, "NOIR":** **N**ominal, **O**rdinal, **I**nterval, **R**atio.

See [Topic 1](topic1.html).

## 2. Probability (Topic 2)

$$P(A^c)=1-P(A)\qquad P(\text{at least one})=1-P(\text{none})$$

$$P(A\cup B\cup C)=\text{singles}-\text{pairs}+\text{centre}$$

| Words | Formula |
|---|---|
| only $A$ | $P(A)-P(A\cap B)$ |
| exactly one (2 sets) | $P(A)+P(B)-2P(A\cap B)$ |
| exactly two (3 sets) | pairs $-\,3\times$ centre |
| mutually exclusive | $P(A\cap B)=0$ |
| independent | $P(A\cap B)=P(A)P(B)$ |

**Trick:** Venn diagram from the **inside out**. Centre, pairs, singles.

**And → multiply. Or → add.**

$${}^nC_r=\frac{n!}{r!(n-r)!}$$

See [Topic 2](topic2.html).

## 3. Conditional and total probability (Topic 3)

$$P(A\cap B)=P(B)\,P(A\mid B)\qquad P(D)=\sum_iP(A_i)\,P(D\mid A_i)$$

- $P(A^c\mid B)=1-P(A\mid B)$
- $P(A\mid A\cup B)=\dfrac{P(A)}{P(A\cup B)}$, and $P(A\mid A\cap B)=1$
- With replacement: the fractions stay the same. Without: top and bottom drop by 1.

**Trick for the tree:** multiply **along** a branch, add **down** the ends.

See [Topic 3](topic3.html).

## 4. Bayes and Naïve Bayes (Topic 4)

$$P(E_i\mid A)=\frac{P(E_i)\,P(A\mid E_i)}{\sum_jP(E_j)\,P(A\mid E_j)}$$

$$\text{score}=P(\text{class})\prod_iP(x_i\mid\text{class})\qquad\text{then: biggest score wins}$$

| Laplace smoothing | Formula | Bottom |
|---|---|---|
| table | $\dfrac{\text{count}+1}{\text{class rows}+k}$ | $k$ = number of values of that feature |
| text | $\dfrac{\text{count}+1}{\text{class words}+V}$ | $V$ = number of different words |

**Trick, "PLED":** **P**rior, **L**ikelihood, **E**vidence (add), **D**ivide.

**Why multiply by the prior?** The class total cancels:

- Bayes: $\dfrac{\text{all A}}{\text{all products}}\times\dfrac{\text{defective A}}{\text{all A}}=\dfrac{\text{defective A}}{\text{all products}}$
- Naïve Bayes: $\dfrac{\text{all Yes}}{\text{all people}}\times\dfrac{\text{Middle and Yes}}{\text{all Yes}}=\dfrac{\text{Middle and Yes}}{\text{all people}}$

Number of probabilities: $2n+1$ with the naïve assumption, $2^{n+1}-1$ without.

See [Topic 4](topic4.html).

## 5. Random variables (Topic 5)

**PMF or PDF? Look at the values of $X$:**

- **Countable** (1, 2, 3 …) → **PMF** → **add**.
- **A range** (0 to 4) → **PDF** → **integrate**.

A table that gives the chance of each value is a PMF. A formula can be either one: $p(x)=kx$ for $x=1,2,3$ is a PMF, and $f(x)=\dfrac{x}{8}$ for $0\le x\le4$ is a PDF.

| | Discrete | Continuous |
|---|---|---|
| Total | $\sum p(x)=1$ | $\int f(x)\,dx=1$ |
| $E(X)$ | $\sum x\,p(x)$ | $\int x f(x)\,dx$ |
| $E(X^2)$ | $\sum x^2p(x)$ | $\int x^2f(x)\,dx$ |
| Marginal of $X$ | $\sum_yp(x,y)$ | $\int f(x,y)\,dy$ |

$$F(x)=P(X\le x)\qquad P(a<X\le b)=F(b)-F(a)\qquad f=F'$$

$$E(aX+b)=aE(X)+b\qquad Var(aX+b)=a^2Var(X)$$

$$Var(X\pm Y)=Var(X)+Var(Y)\ \text{ if independent}$$

**Independent:** $p(x,y)=p(x)\,p(y)$ in **every** cell. One failure → not independent.

**Trick:** for the marginal, integrate the **other** letter away.

**Integrals to know:** $\int x^ndx=\dfrac{x^{n+1}}{n+1}$, $\ \int_0^\infty e^{-ax}dx=\dfrac1a$, $\ P(X>t)=e^{-at}$ for $f=ae^{-ax}$.

See [Topic 5](topic5.html).

## 6. Distributions (Topic 6)

| | Mean | Variance | Use when |
|---|---|---|---|
| Bernoulli | $p$ | $pq$ | one trial |
| Binomial | $np$ | $npq$ | $n$ fixed trials |
| Poisson | $\lambda$ | $\lambda$ | a rate |
| Normal | $\mu$ | $\sigma^2$ | bell curve |

**From mean and variance to $n,p$:** $q=\dfrac{\text{variance}}{\text{mean}}$, then $p=1-q$, then $n=\dfrac{\text{mean}}p$.

**Poisson for binomial:** $\lambda=np$, when $n$ is large, $p$ small, $np\le10$.

**Normal for binomial:** $\mu=np$, $\sigma=\sqrt{npq}$, when $np\ge15$ and $nq\ge15$. Move the limit by 0.5: **included → wider, not included → narrower.**

| Normal | |
|---|---|
| left of $z$ | $\Phi(z)$ |
| right of $z$ | $1-\Phi(z)$ |
| between | $\Phi(z_2)-\Phi(z_1)$ |
| negative $z$ | $\Phi(-z)=1-\Phi(z)$ |
| cut-off | $x=\mu+z\sigma$ |

**"More than" in a binomial: use 1 minus.** With $n=40$, more than 4 means 5, 6, … 40, which is too many to add. So find the small side and subtract:

$$P(X>4)=1-P(X\le4)=1-[P(0)+P(1)+P(2)+P(3)+P(4)]$$

4 **is** in the list, because "more than 4" starts at 5. Do not forget 0. (Q38: $1-0.9933=0.0067$)

**"Between" in a normal: find two $z$ values.** One for each end, then bigger − smaller:

$$P(4<X<6)=\Phi(0.83)-\Phi(-0.83)=0.7967-0.2033=0.5934$$

Here $z_1=\dfrac{4-5}{1.2}=-0.83$ and $z_2=\dfrac{6-5}{1.2}=0.83$. (Q39)

**68, 95, 99.7** for 1, 2, 3 standard deviations.

**Useful:** $e^{-1}=0.3679$, $e^{-2}=0.1353$, $e^{-3}=0.0498$.

See [Topic 6](topic6.html).

## 7. Sampling and confidence intervals (Topic 7)

$$z=\frac{\bar x-\mu}{\sigma/\sqrt n}\qquad z=\frac{\hat p-P}{\sqrt{PQ/n}}\qquad\bar x\pm z\frac\sigma{\sqrt n}\qquad n=\left(\frac{z\sigma}E\right)^2$$

| Confidence | 90% | 95% | 99% |
|---|---|---|---|
| $z$ | 1.645 | 1.96 | 2.576 |

- **CLT:** $n\ge30$ → the sample mean is normal, with mean $\mu$ and standard deviation $\sigma/\sqrt n$.
- $\sigma$ unknown and $n<30$ → **t** with $n-1$ degrees of freedom.
- Sample more than 5% of the population → multiply SE by $\sqrt{\dfrac{N-n}{N-1}}$.
- Two means: SE $=\sqrt{\dfrac{s_1^2}{n_1}+\dfrac{s_2^2}{n_2}}$.

**Trick:** the word "**mean** of the sample" → **$\sqrt n$**. Sample size → always round **up**.

See [Topic 7](topic7.html).

## Test yourself

Cover the right column.

| Question | Answer |
|---|---|
| Position of $Q_3$ when $n=11$? | $3(12)/4=9$th value |
| Mean 50, median 60. Which skew? | left (negative) |
| $P(A)=0.5,P(B)=0.4$, independent. $P(A\cup B)$? | $0.5+0.4-0.2=0.7$ |
| Bayes in four words? | multiply, add, divide, compare |
| Count 0, class of 5 rows, 3 values. Smoothed? | $1/8$ |
| $E(X)=2$, $E(X^2)=7$. Variance? | $7-4=3$ |
| $Var(3X-1)$ if $Var(X)=2$? | $18$ |
| Binomial $n=20,p=0.1$: mean and variance? | $2$ and $1.8$ |
| 6 calls per hour. $\lambda$ for 20 minutes? | $2$ |
| $P(X\ge30)$, normal approximation starts at? | $29.5$ |
| $\sigma=10,n=25$. Standard error? | $2$ |
| $z$ for 95% confidence? | $1.96$ |
