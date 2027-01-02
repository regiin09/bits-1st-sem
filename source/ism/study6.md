# ISM Topic 6: Probability Distributions

These notes start from the exam question. You need Topic 5's $E(X)$ and $Var(X)$, and a calculator with $e^x$ and ${}^nC_r$.

**In one line:** read the story, choose Binomial, Poisson or Normal, then put the numbers in one formula.

## What the exam asks from this topic

| Priority | Question | Where | Seen in |
|---|---|---|---|
| 🔴 High | Binomial: exactly, between, more than | Section 2 | June 2026 Set 1 (4 marks), March 2026, 2024-25 makeup, July 2024 makeup |
| 🔴 High | Poisson, and Poisson as a shortcut for binomial | Section 3 | June 2026 Set 2, March 2026, Jan 2026, Dec 2025, June 2025, Jan 2025 |
| 🔴 High | Normal: probability between two values, cut-off | Section 4 | June 2026 Set 1, Jan 2026, Dec 2025, Jan 2025 |
| 🟡 Medium | Normal approximation to the binomial (continuity correction) | Section 5 | June 2026 Set 2, July 2024, Jan 2024 |
| 🟢 Lower | Bernoulli; what t, chi-square and F are | Sections 1, 6 | slides, quizzes |

**Short of time?** All of Sections 2, 3 and 4. Every EC-2 paper has at least one of them, usually two.

## 1. Which distribution is it?

> **The question will look like this:** a paragraph, with no name of a distribution.
>
> **What to do:** look for these words.

| You see | Use | Mean | Variance |
|---|---|---|---|
| **One** trial, success or failure | Bernoulli | $p$ | $pq$ |
| **$n$** fixed trials, same $p$, count the successes | **Binomial** | $np$ | $npq$ |
| **A rate**: calls per minute, flaws per metre | **Poisson** | $\lambda$ | $\lambda$ |
| $n$ large, $p$ small ($np\le10$) | Poisson with $\lambda=np$ | $np$ | $np$ |
| "Normally distributed", mean and standard deviation | **Normal** | $\mu$ | $\sigma^2$ |
| Binomial with $np\ge15$ and $nq\ge15$ | Normal approximation | $np$ | $npq$ |

Here $q=1-p$ always.

**Trick:** Bi**n**omial has an **$n$**. Poisson has only a rate. Normal has a $\sigma$.

**The words that change the sum (do this before any formula):**

| Words | Symbol | Easy way |
|---|---|---|
| exactly 4 | $P(X=4)$ | one term |
| at most 2 | $P(X\le2)$ | terms 0, 1, 2 |
| less than 2 | $P(X<2)$ | terms 0, 1 |
| at least 3 | $P(X\ge3)$ | $1-P(X\le2)$ |
| more than 4 | $P(X>4)$ | $1-P(X\le4)$ |
| between 2 and 5 inclusive | $P(2\le X\le5)$ | terms 2, 3, 4, 5 |

**Quick check 1.** Which distribution? (a) 12 chips tested, 4% defective. (b) 3 defects per 100 m of cloth. (c) Heights with mean 170 cm and s.d 6 cm.

## 2. Binomial

> **The question in short:** A chip is defective with probability 0.03. 40 chips are inspected. Find the probability of (i) exactly 4, (ii) between 2 and 5 inclusive, (iii) more than 4 defective. (June 2026 Set 1, 4 marks) [Read it exactly as printed: Q38](guide.html#q38)
>
> **What to do:** write $n,p,q$. Make a list of $P(0),P(1),\dots$ once, and use it for all parts.

$$\boxed{P(X=x)={}^nC_x\,p^x\,q^{\,n-x}}$$

${}^nC_x$ = in how many ways the successes can be placed. $p^x$ = the successes happen. $q^{n-x}$ = the rest fail.

**Write first:** $n=40,\ p=0.03,\ q=0.97$. "Success" here means **defective**.

| $x$ | ${}^{40}C_x\,(0.03)^x(0.97)^{40-x}$ | $P$ |
|---|---|---|
| 0 | $1\times1\times0.29571$ | 0.2957 |
| 1 | $40\times0.03\times0.30486$ | 0.3658 |
| 2 | $780\times0.0009\times0.31429$ | 0.2206 |
| 3 | $9880\times0.000027\times0.32401$ | 0.0864 |
| 4 | $91390\times(0.03)^4\times0.33403$ | 0.0247 |
| 5 | $658008\times(0.03)^5\times0.34436$ | 0.0055 |

- (i) $P(X=4)=\mathbf{0.0247}$
- (ii) $0.2206+0.0864+0.0247+0.0055=\mathbf{0.337}$
- (iii) $1-(0.2957+0.3658+0.2206+0.0864+0.0247)=\mathbf{0.0067}$ (with more decimals). So fewer than 1 shipment in 100 is flagged.

**Conditions (write if asked):** fixed $n$, two outcomes, same $p$ every time, independent trials.

**The reverse question.** Mean 6, variance 4. Find $n$ and $p$. $q=\dfrac{npq}{np}=\dfrac46=\dfrac23$, so $p=\dfrac13$ and $n=\dfrac6{1/3}=18$.

**Common mistake:** taking $p$ as the probability of a **good** chip when the question counts **defective** ones.

**Quick check 2.** A student guesses 5 questions with 4 options each. Find $P$(at least one correct).

## 3. Poisson

> **The question in short:** Errors occur at 1.2 per 100 cheques. A teller processes 250 cheques. Find the probability of at most 2 errors, and of more than 4. (January 2026, 3 marks) [Read it exactly as printed: Q44](guide.html#q44)
>
> **What to do:** first change the rate to **your** interval. That number is $\lambda$.

$$\boxed{P(X=x)=\frac{e^{-\lambda}\lambda^x}{x!}}\qquad\text{mean}=\text{variance}=\lambda$$

**Step 1: $\lambda$ for this interval.** $\dfrac{1.2}{100}\times250=\mathbf3$

**Step 2: The list.** $e^{-3}=0.0498$

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $\lambda^x/x!$ | 1 | 3 | 4.5 | 4.5 | 3.375 |

- $P(X\le2)=0.0498(1+3+4.5)=\mathbf{0.4232}$
- $P(X>4)=1-0.0498(1+3+4.5+4.5+3.375)=1-0.8153=\mathbf{0.1847}$

**Shortcut for the list:** each term = previous term $\times\dfrac\lambda x$.

**Poisson instead of binomial.** When $n$ is large and $p$ is small, use $\lambda=np$. (June 2026 Set 2) 5% of computers fail, 120 are tested: $\lambda=120\times0.05=6$.

- Exactly 5: $\dfrac{e^{-6}6^5}{5!}=0.00248\times64.8=\mathbf{0.1606}$
- At least 3: $1-e^{-6}(1+6+18)=1-0.0620=\mathbf{0.9380}$

**How close is it?** (March 2026) $n=15,\ p=0.05$, exactly 2: binomial $0.1348$, Poisson with $\lambda=0.75$ gives $0.1329$. Close, although $n$ is only 15. It gets better when $n$ grows and $p$ shrinks.

**Common mistake:** using 1.2 as $\lambda$ for 250 cheques. The rate must match the interval.

**Quick check 3.** Calls come at 0.6 per minute. Find $P$(at least 1 call in a minute), and $\lambda$ for 4 minutes.

## 4. Normal

> **The question in short:** Delivery time is normal with mean 5 days and standard deviation 1.2 days. Find $P(X<4)$ and $P(4<X<6)$. (June 2026 Set 1, 2 marks) [Read it exactly as printed: Q39](guide.html#q39)
>
> **What to do:** change $x$ to $z$. Draw the bell and shade. Read the table.

$$\boxed{z=\frac{x-\mu}\sigma}$$

$z$ = how many standard deviations $x$ is from the mean. The table gives the area to the **left**, $P(Z<z)$, also written $\Phi(z)$.

$z=\dfrac{4-5}{1.2}=-0.83$ and $z=\dfrac{6-5}{1.2}=0.83$

{{plots}}
{{norm: ,-0.83 | -0.83=-0.83/(4);0=0/(5) | P(X < 4) = 0.2033 }}
{{norm: -0.83,0.83 | -0.83=-0.83;0=0;0.83=0.83 | P(4 < X < 6) = 0.5934 }}
{{/plots}}

| You want | How | Here |
|---|---|---|
| left of $z$ | read the table | $\Phi(-0.83)=\mathbf{0.2033}$ |
| right of $z$ | $1-\Phi(z)$ | $P(X>6)=1-0.7967=0.2033$ |
| between | bigger − smaller | $0.7967-0.2033=\mathbf{0.5934}$ |

**How to read the table for 0.83:** row **0.8**, column **0.03**, value 0.7967. For a negative $z$: $\Phi(-z)=1-\Phi(z)$.

**The 68–95–99.7 rule:** 68% of the values are within $1\sigma$ of the mean, 95% within $2\sigma$, 99.7% within $3\sigma$.

### Backwards: find the cut-off

> *Marks are normal with mean 73 and s.d 8. Only 5% are above the Dean's List cut-off. Find it.* (January 2026)

Top 5% means 95% is to the left. The table gives $z=1.645$ for 0.95.

$$x=\mu+z\sigma=73+1.645\times8=\mathbf{86.16}$$

{{norm: 1.645, | 0=73;1.645=86.16 | The top 5% }}

**How many people?** Probability × total. $500\times0.1587\approx79$ employees.

**Common mistake:** dividing by the variance. $N(20,4)$ in the slides means **variance** 4, so $\sigma=2$.

**Quick check 4.** Marks $N$ with mean 73, s.d 8. Find $P(X<91)$ and $P(65<X<89)$.

## 5. Normal approximation to the binomial

> **The question in short:** 4% of users skip an ad. 1000 users. Use the normal approximation to find the probability of (i) between 30 and 50 inclusive, (ii) more than 45. (June 2026 Set 2, 2 marks) [Read it exactly as printed: Q41](guide.html#q41)
>
> **What to do:** $\mu=np$, $\sigma=\sqrt{npq}$, move each end by 0.5, then use $z$.

**Step 1: Allowed?** $np=40\ge15$ and $nq=960\ge15$ ✓

**Step 2:** $\mu=40$, $\sigma=\sqrt{1000(0.04)(0.96)}=\sqrt{38.4}=6.197$

**Step 3: Continuity correction.** The binomial has bars of width 1. The bar for 50 goes from 49.5 to 50.5. If 50 is **included**, include its whole bar.

| Words | Becomes |
|---|---|
| $X\le50$ | $X<50.5$ |
| $X<50$ | $X<49.5$ |
| $X\ge30$ | $X>29.5$ |
| $X>45$ | $X>45.5$ |
| $X=50$ | $49.5<X<50.5$ |

**Trick:** included → make the range **wider** by 0.5. Not included → make it **narrower**.

**Step 4:**

- (i) $z=\dfrac{29.5-40}{6.197}=-1.69$, $z=\dfrac{50.5-40}{6.197}=1.69$. $0.9545-0.0455=\mathbf{0.909}$
- (ii) $z=\dfrac{45.5-40}{6.197}=0.89$. $1-0.8133=\mathbf{0.187}$

**Common mistake:** $P(X>180)$ starts at **180.5**, not 179.5. The January 2024 answer key made this mistake.

**Quick check 5.** $n=50,\ p=0.31$. Find $\mu$, $\sigma$ and the corrected limit for $P(X<14)$.

## 6. Three names to know: chi-square, t, F

> **The question will look like this:** What is the t distribution? When do we use it?
>
> **What to do:** say how it is built, its degrees of freedom, and its shape.

| | Built from | Degrees of freedom | Shape |
|---|---|---|---|
| **Chi-square** $\chi^2$ | sum of $k$ squared standard normal values | $k$ | only positive, right-skewed |
| **t** | a mean when $\sigma$ is unknown and $n$ is small | $n-1$ | like $z$, with fatter tails |
| **F** | ratio of two sample variances, bigger on top | $n_1-1,\ n_2-1$ | only positive, right-skewed |

As $n$ grows, t becomes the normal curve. You will use these in tests after the mid-semester.

**Quick check 6.** A sample of 16 with unknown $\sigma$. Which distribution, and how many degrees of freedom?

## Practice problems

1. **(March 2026, Q6, 3 marks)** A company produces light bulbs with a probability of defect, p = 0.05. If 15 bulbs are selected randomly, calculate the probability of getting exactly 2 defective bulbs using the binomial distribution formula. Then, assuming n is large and p is small, use the Poisson distribution as an approximation to find the probability of getting exactly 2 defective bulbs, where λ = np. Compare the results from both distributions. [3M]

2. **(2024-25 makeup, Q3b)** b) A biased die has a probability of rolling a "6" equal to p=0.2. The die is rolled n=25 times. Calculate the probability of getting exactly k=3 of "6" using both the Binomial and Poisson assumptions. Compare the results. [3 Marks]

3. **(June 2025, Q5)** In a factory, 8% of all machines break down at least once a year. Use the Poisson approximation to the binomial distribution to determine the probabilities that among 25 machines (randomly chosen in the factory)

    i) 5 will break down at least once a year; [1 Mark]

    ii) at least 4 will break down once a year: [1 Mark]

    iii) anywhere from 3 to 8, inclusive, will break down at least once a year. [1 Mark]

    b) A website receives on average 1.2 visits per hour. Find the probability if, in a 3-hour interval, there will be at least 2 visits. [2 Marks]

4. **(December 2025, Q3b)** b) A factory produces high-precision surgical blades, and quality control data shows that 0.2% (i.e., one-fifth of a percent) of blades are defective. The blades are packed in sterilized packets of 10 each. In a consignment of 10,000 packets, use the Poisson approximation to estimate how many packets contain: (Assume defects occur independently.) [2 marks]

    i. No defective blade

    ii. Exactly one defective blade

5. **(January 2025, Q3a)** a) Based on past experience, it is assumed that the number of flaws per foot in rolls of grade 2 paper follows a Poisson distribution with a mean of 0.2 flaw per foot. What is the probability that in a

    i. 1-foot roll, there will be at least 2 flaws?

    ii. 50-foot roll, there will be greater than or equal to 5 flaws and less than or equal to 8 flaws [3 Marks]

6. **(December 2025, Q5, 5 marks)** The inside diameters of washers produced by an automated manufacturing machine are normally distributed. A random sample of 200 washers yields a mean diameter of 0.500 cm and a standard deviation of 0.005 cm. For proper function in an automotive assembly, each washer must have an inside diameter between 0.492 cm and 0.506 cm. Washers outside this range are classified as defective. Assuming the sample estimates accurately reflect the population parameters, [5 marks]

    (a) Compute the proportion of washers expected to be defective.

    (b) Interpret the result in the context of process capability (no calculation required).

7. **(January 2025, Q6b)** b) A certain machine makes electrical resistors having mean resistance of 40 ohms and standard deviation of 2 ohms. If the resistance follows a normal distribution and can be measured to any degree of accuracy.

    i) What percentage of resistors have resistances that exceed 43 ohms?

    ii) What percentage of resistors will have resistances that exceed 43 ohms to the nearest ohm? [2 Marks]

8. **(July 2024, Q7)** Let X be a random variable which follows binomial distribution with n = 150 and p = 0.2 then find P( 50 < X < 80)

9. **(July 2024 makeup, Q6)** Salaries of 500 employees in a company follows normal distribution with an average salary of 20 (lakhs per annum) and variance of 4 (lakhs). Then find the number of employees

    a) whose salary is above 22 (lakhs)

    b) whose salary is below 16 (lakhs)

    c) Whose salary is between 16 and 22 (Lakhs)

    d) Are there any inconsistencies observed in this data?

10. **(July 2024 makeup, Q2, 4 marks)** If mean and standard deviation of a binomial distribution are given as 4 and $(2/\sqrt3)$. Then find

    a) The probability distribution function

    b) Expectation of $X^2$

    c) P(6 < X < 9)

11. **(July 2023, Q4b)** The rain fall (in cms) in a Country during every July month is normally distributed with mean and standard deviation of rainfall are respectively as 12cms and 1.25cms. For the July month of 2022, calculate the probabilities of having rainfall

    i) more than 15 cms

    ii) in between 13cms and 18cms.

    iii) of 12 cms

12. (Slides) A target is hit with probability 0.2. How many shots, so that $P$(at least one hit) is more than $\frac23$?

13. **(EC-3, 5 September 2026)** (a) A manufacturing process produces electronic chips with a defect probability of 0.04. If 12 chips are selected at random, find the probability that exactly 2 chips are defective using the binomial distribution. [2M]

    (b) Defects occur in a fabric roll at an average rate of 3 defects per 100 meters. Assuming a Poisson distribution, find the probability that a 100-meter roll contains more than 2 defects. [2M]

14. (Slides) A computer crashes once in 4 months on average. Find $P$(no crash in 4 months).

## Answers

**Quick checks**

1. (a) Binomial, $n=12,p=0.04$. (b) Poisson, $\lambda=3$ for 100 m. (c) Normal.
2. $1-(\frac34)^5=1-0.2373=0.7627$.
3. $1-e^{-0.6}=0.4512$. $\lambda=2.4$.
4. $z=2.25$: $0.9878$. $z=-1$ and $2$: $0.9772-0.1587=0.8185$.
5. $\mu=15.5$, $\sigma=\sqrt{10.695}=3.27$. $X<13.5$.
6. t with 15 degrees of freedom.

**Practice problems**

1. ${}^{15}C_2(0.05)^2(0.95)^{13}=0.1348$. $\lambda=0.75$: $e^{-0.75}(0.75)^2/2=0.1329$. A difference of 0.002, so Poisson is a good approximation. [All parts, step by step: Q42](guide.html#q42)
2. ${}^{25}C_3(0.2)^3(0.8)^{22}=0.1358$. $\lambda=5$: $0.1404$. Not so close, because $p=0.2$ is not small.
3. $\lambda=2$: $0.0361$, $1-0.8571=0.1429$, $0.3231$. (b) $\lambda=3.6$: $1-e^{-3.6}(1+3.6)=0.8743$.
4. $\lambda=0.02$. $e^{-0.02}=0.9802$: 9802 packets. $0.0196$: 196 packets.
5. $\lambda=0.2$: $1-e^{-0.2}(1.2)=0.0175$. $\lambda=10$: $0.0378+0.0631+0.0901+0.1126=0.3036$.
6. $z=-1.6$ and $1.2$. Good: $0.8849-0.0548=0.8301$. Defective: $0.1699$, about 17%. [All parts, step by step: Q45](guide.html#q45)
7. $z=1.5$: $6.68\%$. To the nearest ohm, more than 43 means above 43.5: $z=1.75$, $4.01\%$.
8. $\mu=30$, $\sigma=\sqrt{24}=4.90$. From 50.5 to 79.5: $z=4.18$ and $10.1$. About 0.
9. $\sigma=\sqrt4=2$. (a) $z=1$: $500(0.1587)\approx79$. (b) $z=-2$: $500(0.0228)\approx11$. (c) $500(0.8185)\approx409$. (d) No real inconsistency. $79+11+409=499$, not 500, only because of rounding.
10. $q=\frac{4/3}4=\frac13$, $p=\frac23$, $n=6$. $E(X^2)=\frac43+16=\frac{52}3$. $P=0$, because $X$ cannot be more than 6. [All parts, step by step: Q46](guide.html#q46)
11. $z=2.4$: $0.0082$. $z=0.8$ and $4.8$: $1-0.7881=0.2119$. $0$, because it is continuous.
12. $1-0.8^n>\frac23$, so $0.8^n<\frac13$ and $n>4.92$. 5 shots.
13. (a) $66(0.04)^2(0.96)^{10}=0.0702$. (b) $1-e^{-3}(8.5)=0.5768$.
14. $\lambda=1$ for 4 months: $e^{-1}=0.368$. (The slide hint uses $\lambda=4$, which would mean 4 crashes in 4 months.)
