# BITS WILP M.Tech AIML, Semester 1: study notes

Site: https://regiin09.github.io/bits-1st-sem/

| Subject | Start page | Exam covered so far |
|---|---|---|
| Machine Learning (AIMLCZG565) | [`ml/index.html`](ml/index.html) | EC-2 |
| Mathematical Foundations for Machine Learning (AIMLCZC416) | [`mfml/index.html`](mfml/index.html) | EC-2 |
| Deep Neural Networks (AIMLCZG511) | [`dnn/index.html`](dnn/index.html) | EC-2 |
| Introduction to Statistical Methods (AIMLCZC418) | [`ism/index.html`](ism/index.html) | EC-2 |

Personal study notes, not official course material.

---

# For Claude: read this before starting EC-3

The owner will not explain the method again. This file says how the EC-2 notes were made, and how to make the EC-3 notes the same way. Written on 2 January 2027.

## 1. What EC-3 is

| | EC-2 (done) | EC-3 (next) |
|---|---|---|
| Name | Mid-semester test | Comprehensive exam |
| Sessions | 1 to 8 | **1 to 16: all topics** |
| Type | Closed book | **Open book** |
| Time, weight | 2 hours, 30% | 2½ hours, 40% |
| Date | Dec 2026 and Jan 2027 | March 2027 |

- The ISM handout gives ISM's EC-3 as **6 March 2027, morning**. For the other subjects, get the date from the newest handout or the hall ticket.
- Open book: check in the newest handout what may be carried in. Then make the formulas page good to **print and search**, not only to memorise.
- The owner expects about half the marks from sessions 1 to 8 and half from 9 to 16. **Count this from the EC-3 papers first**, for each subject. Do not assume it.

## 2. Sessions 9 to 16, from the handouts

| Session | DNN | ML | MFML | ISM |
|---|---|---|---|---|
| 9 | RNN, backpropagation through time, encoder-decoder | SVM, kernel trick | Gradient descent, Lagrange multipliers, convex optimisation | Hypothesis tests: means, proportions |
| 10 | LSTM, GRU, stacked and bidirectional RNN | MLE, MAP, Bayes optimal classifier | Learning rate decay, SGD, tuning, feature scaling | Maximum likelihood, ANOVA (one and two factor) |
| 11 | Attention, multi-head, positional encoding | Naive Bayes, generative classifiers, Bayesian regression | Momentum, AdaGrad, RMSProp, Adam, local optima | Correlation, regression |
| 12 | Transformer: encoder and decoder | Bagging, random forest, boosting | PCA 1: maximum variance, projection | Time series parts, moving averages |
| 13 | Vision transformer, large-scale pretraining | AdaBoost, gradient boosting, XGBoost | PCA 2: eigenvectors, low rank, high dimensions | AR, ARMA, ARIMA |
| 14 | Optimisers: momentum, AdaGrad, RMSProp, Adadelta, Adam | K-means, mixture models, EM | KKT conditions | SARIMA, SARIMAX, VAR, VARMAX, exponential smoothing |
| 15 | Regularisation: weight decay, dropout, batch and layer norm | Comparing models, bias, fairness, interpretability | Linear SVM: primal and dual | Gaussian mixture model, EM |
| 16 | Review | Review | Nonlinear SVM, kernels | Review |

Check this against the newest handout and the real slides. Teachers sometimes move topics.

## 3. Where things are

Course folder on the owner's computer: `D:\bits-learning-docs\sem-1\BITS-WILP-MTECH-AIML-2026\`

| Inside each subject folder | What |
|---|---|
| `new/` | The owner's own batch: newest slides, newest papers (`new/qp/` or `new/PastQuestionPapers…`) |
| `… Previous Year Papers/` | Older papers. EC-3 papers are named `EC3`, `EndSem`, `Comprehensive` or `compre` |
| `… COURSE HANDOUT.docx` | Syllabus and exam rules |
| `new/html/` | Local copy of the site for that subject |
| `new/html-source/` | Markdown sources and build scripts (DNN and ISM only) |

- Use papers from **both** places.
- When this was written there were no slides for sessions 9 to 16. Ask the owner to add them if they are still missing.
- The course folder is a clone of someone else's repository. **Never push there.** Publish only to this repository.

## 4. How to work: the order that worked for EC-2

1. **List all the EC-3 papers** for the subject, regular and makeup. Remove copies. Read every question.
2. **Count marks by skill** across the papers. This decides the priority.
3. **Build the topic pages** from the slides, in the priority order.
4. **Build the question paper guide**: every real question with a full answer.
5. **Build the priority plan**: 🔴 High, 🟡 Medium, 🟢 Lower, with marks for each.
6. **Build the formulas page.**
7. **Teach live**, topic by topic, and fix the notes where the owner gets stuck.
8. **Make the timetable** only when the exam is near.

After the ISM EC-2 exam, the owner said the questions marked as likely in the guide really came. So the priority step is the most important one.

**Study order:** 🔴 High first, then 🟡 Medium, then revise both, and 🟢 Lower only if time is left.

**For EC-3:** do not rewrite sessions 1 to 8. Keep those pages, re-check their priority against the EC-3 papers, and add new topic pages after them (DNN, ML and ISM continue from topic 8, MFML from lecture 9). Keep the EC-2 guide and add a separate `guide-ec3.html` and `priority-ec3.html`.

## 5. What each page contains

**Topic page**
1. What the exam asks: a table with priority, question type, section, and which paper.
2. For each section: **the question first**, then what to do, then small numbered steps with real numbers, then the exam line to write, a common mistake, a memory trick.
3. Quick checks inside the page, with hidden answers.
4. Practice problems at the end, with hidden answers.

**Guide:** marks analysis, study order, regular against makeup, then every question as `Q1`, `Q2`… with its source, marks and full answer. Say so when an official answer key is wrong.

**Priority plan:** for each skill: how many marks, the steps, the formulas, the reason to write, and links to the questions. Ends with small traps and quick revision questions.

**Formulas:** formulas, memory tricks, a short self-test.

**Timetable:** short strict rounds, not one long revision. Round 1 learn and solve, round 2 from memory, round 3 new questions, round 4 a full paper without notes, round 5 only the mistakes, last round formulas. Ask for the exam time, travel time and sleep first.

## 6. Rules for the writing

- **Simple, short English.** Small steps. One numeric example for each idea.
- **Question first.** Starting with a definition does not work for this reader.
- Pictures, tables and everyday stories work better than formulas alone.
- Explain every symbol and say where each number comes from.
- **Print past-paper questions word for word**: story, all parts, marks. Never shorten them or pull the numbers out. Check symbols against the page image, because text copied from a PDF loses some.
- **Show every inner line of a calculation.** The owner knows the formulas and loses marks on small inner steps, such as a sign, a rounding or the wrong value. Name the trap in each question. In practice, check each line and not only the final answer.
- Recalculate every answer before publishing it.
- Regular and makeup papers: mention a pattern when there is one, but always prepare from both.

## 7. How to build and publish

The sources are in `source/dnn/` and `source/ism/`. ML and MFML have no sources here, only HTML. For their EC-3 pages, copy `source/dnn/` to `source/ml/` or `source/mfml/` and change the topic list and names in `site.js`.

| File | What |
|---|---|
| `study1.md` … `study7.md` | One per topic |
| `guide.md`, `formulas.md`, `priority.md` | The other pages (`priority.md` is DNN only) |
| `site.js` | Builds the pages. The list `P` at the top holds the topics |
| `macros.js` | Turns short codes in the markdown into diagrams |
| `checkmd.js` | Checks the maths, and that questions and answers match |
| `site.css`, `sitejs.js` | Style and behaviour |

```
cd source
npm install
cd dnn
node checkmd.js study5.md topic
node checkmd.js guide.md
node site.js
```

The pages are written to `source/dnn/site/`. Then:

1. In every page, add `<a href="../index.html"><span>← All subjects</span></a>` just before the `Contents` link in the side menu. The build does not add it.
2. Copy the pages to `dnn/`. **Do not overwrite `dnn/index.html`**: its timetable links were added by hand. Edit it in place.
3. `dnn/timetable.html` is written by hand and has no source.
4. Copy the same pages to the local `new/html/` folder, and keep `source/` and the local `html-source/` the same.
5. For a new page, update the subject's `index.html`, the main `index.html` and this file.
6. Commit to `main` and push. The site updates in about a minute. Open the live page and check it.

**Rules for a topic file:** `## Practice problems` and `## Answers` must exist. `## Answers` has exactly two numbered lists: first the quick-check answers, then the practice answers. The counts must match.

**Links:** section *k* of a topic page is usually `#s(k+1)`, because "What the exam asks" is `#s1`. Question *n* in the guide is `guide.html#qn`.

**Permission:** the owner said on 2 January 2027 to publish study pages here without asking each time. This repository is public, so never add ID cards, hall tickets, assignments, slides, books or personal details.

## 8. Checklist for EC-3

- [ ] Newest handout read: date, syllabus, open-book rules
- [ ] Slides for sessions 9 to 16 found
- [ ] All EC-3 papers listed, regular and makeup
- [ ] Marks counted: sessions 1 to 8 against 9 to 16, and by skill
- [ ] Topic pages for sessions 9 to 15
- [ ] EC-3 guide, every question word for word, answers recalculated
- [ ] EC-3 priority plan
- [ ] Formulas page ready to print
- [ ] Main page and this file updated, live site checked
- [ ] Timetable, when the exam is near
