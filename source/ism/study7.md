# ISM Topic 7: Sampling, Central Limit Theorem and Confidence Intervals

These notes start from the exam question. You need Topic 6's $z$ and the normal table.

**In one line:** the average of a sample moves much less than one person does. Divide $\sigma$ by $\sqrt n$, and use the same $z$ table.

## What the exam asks from this topic

| Priority | Question | Where | Seen in |
|---|---|---|---|
| 🟡 Medium | Probability that a sample **mean** is between two values | Section 2 | June 2025, July 2024, Jan 2024, July 2023, EC-3 Sept 2026 |
| 🟡 Medium | Sample size for a given margin of error | Section 5 | June 2025 |
| 🟡 Medium | Confidence interval for a mean | Section 4 | Feb 2024 |
| 🟢 Lower | Probability for a sample **proportion** | Section 3 | EC-3 Sept 2026 |
| 🟢 Lower | CLT in words; types of sampling | Sections 1, 2, 6 | July 2024 makeup, slides |

**Short of time?** Section 2 only. The three papers of 2026 did not ask this topic in EC-2, but the handout lists it, and EC-3 asked it for 4 marks.

## 1. Words

> **The question will look like this:** What is the difference between a parameter and a statistic?
>
> **What to do:** population → parameter. Sample → statistic.

| | Whole group (**population**) | Part we measure (**sample**) |
|---|---|---|
| Number is called | **parameter** | **statistic** |
| Mean | $\mu$ | $\bar x$ |
| Standard deviation | $\sigma$ | $s$ |
| Proportion | $P$ | $\hat p$ |
| Size | $N$ | $n$ |

**Trick:** **P**opulation → **P**arameter. **S**ample → **S**tatistic.

**Sampling error** is the gap between $\bar x$ and $\mu$, only because we took a sample. A bigger sample makes it smaller.

**Quick check 1.** "The average mark of 40 chosen students is 62." Parameter or statistic?

## 2. The Central Limit Theorem

> **The question in short:** Average height is 70 inches, standard deviation 3. A sample of 49 men is taken. Find the probability that the **mean** height is between 69 and 71. (June 2025, 2 marks) [Read it exactly as printed: Q49](guide.html#q49)
>
> **What to do:** see the word "mean of the sample" → divide $\sigma$ by $\sqrt n$ first.

$$\boxed{z=\frac{\bar x-\mu}{\sigma/\sqrt n}}$$

$\dfrac\sigma{\sqrt n}$ is the **standard error** (SE): the standard deviation of the sample mean.

**The theorem in words (write this):** *"If we take samples of size $n$ from any population with mean $\mu$ and standard deviation $\sigma$, the sample means are approximately normal with mean $\mu$ and standard deviation $\sigma/\sqrt n$, when $n\ge30$. If the population is already normal, this is true for any $n$."*

**Step 1:** SE $=3/\sqrt{49}=3/7=0.4286$

**Step 2:** $z=\dfrac{69-70}{0.4286}=-2.33$, $z=\dfrac{71-70}{0.4286}=2.33$

**Step 3:** $0.9901-0.0099=\mathbf{0.9802}$

{{norm: -2.33,2.33 | -2.33=69;0=70;2.33=71 | The sample mean of 49 men }}

**Compare with one man.** For one person, $z=\pm\frac13$, and the probability is only 0.26. One man is often shorter than 69 inches. The average of 49 men almost never is.

| The question says | Divide by |
|---|---|
| "a student", "a battery" | $\sigma$ |
| "the **mean** of 49 students", "the **average** of the sample" | $\sigma/\sqrt n$ |

**Common mistake:** forgetting $\sqrt n$. It is the most common lost mark here.

**Small population.** If the sample is more than 5% of the population ($n/N>0.05$), multiply SE by $\sqrt{\dfrac{N-n}{N-1}}$. Example: 350 employees, mean age 37.6, $\sigma=8.3$, $n=45$, $P(\bar x<40)$. SE $=\dfrac{8.3}{\sqrt{45}}\sqrt{\dfrac{305}{349}}=1.157$, $z=2.07$, probability **0.9808**.

**Quick check 2.** Vehicles: mean age 96 months, $\sigma=16$, $n=36$. Find $P(90<\bar x<100)$.

## 3. A sample proportion

> **The question in short:** 40% of students prefer online resources. A sample of 225 is taken. Find the probability that the sample proportion is between 0.36 and 0.45. (EC-3, 5 September 2026, 4 marks) [Read it exactly as printed: Q54](guide.html#q54)
>
> **What to do:** the same $z$, with a different standard error.

$$\boxed{z=\frac{\hat p-P}{\sqrt{PQ/n}}}\qquad Q=1-P$$

**Step 1: Allowed?** $nP=90$, $nQ=135$, both more than 15 ✓

**Step 2:** SE $=\sqrt{\dfrac{0.4\times0.6}{225}}=0.03266$

**Step 3:** $z=\dfrac{0.36-0.40}{0.03266}=-1.22$, $z=\dfrac{0.45-0.40}{0.03266}=1.53$

**Step 4:** $0.9370-0.1112=\mathbf{0.8258}$

**Common mistake:** putting $\hat p$ inside the root. The root uses the **population** $P$. (One slide example puts 0.5 × 0.5 instead of 0.6 × 0.4.)

**Quick check 3.** A drug works for 60%. In a sample of 120, find $P(\hat p\ge0.5)$.

## 4. Confidence interval

> **The question will look like this:** A sample of 85 has mean 510, and $\sigma=46$. Find a 95% confidence interval for the population mean.
>
> **What to do:** middle ± ($z$ × standard error).

$$\boxed{\bar x\pm z\,\frac\sigma{\sqrt n}}$$

The part after ± is the **margin of error**, $E$.

| Confidence | 90% | 95% | 98% | 99% |
|---|---|---|---|---|
| $z$ | 1.645 | 1.96 | 2.33 | 2.58 (or 2.576) |

$$510\pm1.96\times\frac{46}{\sqrt{85}}=510\pm9.78\ \Rightarrow\ \mathbf{(500.22,\ 519.78)}$$

{{norm: -1.96,1.96 | -1.96=500.22;0=510;1.96=519.78 | 95% in the middle, 2.5% in each tail }}

**What it means:** *"We are 95% confident that the population mean lies between 500.22 and 519.78."* If we repeated this with many samples, about 95% of the intervals would contain $\mu$.

| Change | The interval becomes |
|---|---|
| more confidence (95% → 99%) | **wider** |
| bigger sample | **narrower** |
| bigger $\sigma$ | wider |

**Trick:** to be more sure of catching the fish, throw a wider net.

**If $\sigma$ is unknown and $n<30$,** use $s$ and the **t** table with $n-1$ degrees of freedom: $\bar x\pm t\dfrac s{\sqrt n}$. (February 2024) $n=20$, $\bar x=250$, $s=25$, $SE=5.590$, 19 degrees of freedom:

| | $t$ | Margin | Interval |
|---|---|---|---|
| 90% | 1.729 | 9.67 | 240.3 to 259.7 |
| 95% | 2.093 | 11.70 | 238.3 to 261.7 |
| 99% | 2.861 | 15.99 | 234.0 to 266.0 |

**Two groups:** $(\bar x_1-\bar x_2)\pm z\sqrt{\dfrac{s_1^2}{n_1}+\dfrac{s_2^2}{n_2}}$. If 0 is inside the interval, the two means may be equal.

**Common mistake:** saying "95% of the people are between 500 and 520". The interval is about the **mean**, not about single people.

**Quick check 4.** $\bar x=100$, $\sigma=12$, $n=36$. Find the 90% interval.

## 5. How big must the sample be?

> **The question in short:** $s=14$ minutes. With 0.99 probability, how large a sample gives a margin of error of 2.5 minutes or less? (June 2025, 2 marks) [Read it exactly as printed: Q50](guide.html#q50)
>
> **What to do:** one formula, then **round up**.

$$\boxed{n=\left(\frac{z\,\sigma}E\right)^2}$$

$$n=\left(\frac{2.576\times14}{2.5}\right)^2=(14.43)^2=208.1\ \Rightarrow\ \mathbf{209}$$

With $z=2.58$ it is $208.7$, also 209.

**Half the error needs 4 times the sample**, because $E$ is squared.

**Common mistake:** rounding 208.1 down to 208. Then the error is a little more than 2.5. Always round **up**.

**Quick check 5.** 95% confidence, $\sigma=20$, $E=4$. Find $n$.

## 6. Ways to choose a sample

> **The question will look like this:** Name the sampling method, or find how many to take from each group.
>
> **What to do:** does everybody have a known chance to be chosen? Yes: probability sampling.

| Probability sampling | How | Example |
|---|---|---|
| **Simple random** | lottery | draw 50 names from a box |
| **Systematic** | every $k$th, $k=N/n$ | every 10th customer |
| **Stratified** | split into groups, take some from **each** group | some from each department |
| **Multistage (cluster)** | choose areas, then people inside them | 3 districts, then 20 houses in each |

| Non-probability | How |
|---|---|
| **Convenience** | whoever is near |
| **Purposive** | the researcher chooses |
| **Quota** | fill a fixed number for each group, without a random choice |
| **Snowball** | one person brings the next |

**Stratified numbers.** Groups of 2000, 6000 and 1000 ($N=9000$), sample $n=1500$. Take $\dfrac{1500}{9000}=\dfrac16$ of each: **333, 1000, 167**.

**Quick check 6.** From a list of 800 employees, every 20th is chosen. Name the method. What is $n$?

## Practice problems

1. **(EC-3, 5 September 2026, Set 1 Q4, 4 marks)** The average monthly electricity consumption of households in a city is 480 kWh with a population standard deviation of 60 kWh. A random sample of 64 households is selected. Find the probability that the sample mean consumption lies between 470 kWh and 495 kWh. [4M]

2. **(January 2024, Q4b)** Samples of size 45 are selected randomly from a population having mean 25 and standard deviation 4. Let X be a random variable associated with sampling distribution of means. Then find the probability that

    i) X lies between 20 and 30.

    ii) X is greater than 28

    iv) X is less than 28

3. **(July 2024, Q8, 3 marks)** It is observed that average amount of time that a customer spends in a super market is 40 minutes with a standard deviation of 5 minutes. Then find the probability of sampling distribution of mean time lies between 35 and 45 minutes where the sample size is 50.

4. **(July 2023 makeup, Q4a)** It is assumed that average marks of students in a course is 65 with standard deviation 5. Sampling is done by considering samples of size 45. Then find

    i) the probability that mean of the sampling distribution lies between 55 and 70.

    ii) the probability that mean of the sampling distribution is 70.

5. **(July 2024 makeup, Q7, 3 marks)** a) Consider a population which follows binomial distribution. Sampling is done with a sample of size 45 and the sample mean is 10 with standard deviation 2. Can we conclude that the sampling distribution of mean also follows binomial distribution? Support your answer.

    b) Consider a population which follows binomial distribution. Sampling is done with a sample of size 25 and the sample mean is 10 with standard deviation 2. Can we conclude that the sampling distribution of mean also follows binomial distribution? Support your answer.

    c) Consider a population which normal distribution. Sampling is done with a sample of size 9. Then discuss about the distribution that sampling distribution of mean follows.

6. (Slides) Mean spend 85, $\sigma=9$, $n=40$. Find $P(\bar x\ge87)$.

7. (Slides) Mean 448, $\sigma=21$, $n=49$. Find $P(441<\bar x<446)$.

8. (Slides) 800 engineers, $n=50$, $\bar x=34.3$, $\sigma=8$. Find the 98% interval with the small-population correction.

9. (Slides) $\bar x=10.455$, $\sigma=7.7$, $n=44$. Find the 90% interval.

10. A company wants the mean call time within 1 minute, 95% confidence, $\sigma=8$. Find $n$. What if it wants 0.5 minute?

11. A 95% interval is (48, 56). What are $\bar x$ and the margin of error?

12. (Slides, bounced cheques) $n=23$, $\bar x=23$, $s=4.6$. Find the 95% interval ($t_{22}=2.074$).

## Answers

**Quick checks**

1. Statistic. It comes from a sample.
2. SE $=16/6=2.667$. $z=-2.25$ and $1.50$. $0.9332-0.0122=0.9210$.
3. SE $=\sqrt{0.6(0.4)/120}=0.0447$. $z=-2.24$. $P=0.9875$.
4. $100\pm1.645(2)=(96.71,\ 103.29)$.
5. $(1.96\times20/4)^2=96.04$, so 97.
6. Systematic. $n=800/20=40$.

**Practice problems**

1. SE $=7.5$. $z=-1.33$ and $2.00$. $0.9772-0.0918=0.8854$. [All parts, step by step: Q55](guide.html#q55)
2. SE $=4/\sqrt{45}=0.596$. (i) $z=\pm8.39$: about 1. (ii) $z=5.03$: about 0. (iv) About 1.
3. SE $=0.707$. $z=\pm7.07$: about 1. [All parts, step by step: Q51](guide.html#q51)
4. SE $=5/\sqrt{45}=0.745$. (i) $z=-13.4$ and $6.71$: about 1. (ii) Zero. The sample mean is continuous, so one exact value has probability 0.
5. Normal, with mean $\mu$ and standard deviation $\sigma/3$. When the population is normal, this holds for every sample size. [All parts, step by step: Q52](guide.html#q52)
6. SE $=1.423$. $z=1.41$. $1-0.9207=0.0793$.
7. SE $=3$. $z=-2.33$ and $-0.67$. $0.2514-0.0099=0.2415$.
8. $2.33\times\frac8{\sqrt{50}}\times\sqrt{\frac{750}{799}}=2.55$. $(31.75,\ 36.85)$.
9. $1.645\times7.7/\sqrt{44}=1.91$. $(8.545,\ 12.365)$.
10. $(1.96\times8/1)^2=245.9$: 246. For 0.5: $983.4$: 984. Half the error, 4 times the sample.
11. Middle: 52. Margin: 4.
12. SE $=4.6/\sqrt{23}=0.959$. $2.074(0.959)=1.99$. $(21.01,\ 24.99)$.
