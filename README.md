# Stochastic Modeling and Simulation: Interactive Course Chapters

An interactive, browser-based companion to the lecture course *Stochastic Modeling and Simulation*.

**Live site:** <https://mananvjain.github.io/sms-course/>

**Note:** this repository is the published output of the course site, built automatically from a separate source
repository. Please don't edit the generated HTML by hand. Open an issue here instead and it will be fixed at the source.

---

## Contents

| Chapter | Title |
|:-------:|-------|
| 0 | [Introduction](https://mananvjain.github.io/sms-course/chapters/chapter-0.html) |
| 1 | [Random Variables and Distributions](https://mananvjain.github.io/sms-course/chapters/chapter-1.html) |
| 2 | [Random Variate Generation](https://mananvjain.github.io/sms-course/chapters/chapter-2.html) |
| 3 | [Discrete-Time Markov Chains](https://mananvjain.github.io/sms-course/chapters/chapter-3.html) |
| 4 | [Monte Carlo Methods](https://mananvjain.github.io/sms-course/chapters/chapter-4.html) |
| 5 | [Variance Reduction](https://mananvjain.github.io/sms-course/chapters/chapter-5.html) |
| 6 | [Markov Chain Monte Carlo and the Gibbs Sampler](https://mananvjain.github.io/sms-course/chapters/chapter-6.html) |
| 7 | [The Metropolis–Hastings Algorithm](https://mananvjain.github.io/sms-course/chapters/chapter-7.html) |

## Intended Audience and Prerequisites

The material is intended for advanced undergraduate and early graduate students in mathematics, the natural
sciences, computer science and engineering. Familiarity with multivariate calculus, linear algebra and elementary
probability is assumed.

## Using the Material

### Online

Open the [live site](https://mananvjain.github.io/sms-course/) in a current browser. No installation or account is
required; all simulations run locally in the browser.

Each chapter has interactive figures, questions and code exercises. Solved questions and entered answers are saved in
your own browser and are not sent anywhere. They can be cleared at the end of each chapter.

### Local copy

The site consists of static files. Clone the repository and serve it with any web server, for example:

```bash
git clone https://github.com/MananVJain/sms-course.git
cd sms-course
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Formulas are typeset with MathJax, which is loaded from a content delivery
network; an internet connection is therefore required for the formulas.

## Feedback and Corrections

Errors, unclear explanations and suggestions are welcome. Please open an
[issue](https://github.com/MananVJain/sms-course/issues) and state the chapter and section number, so it can be fixed
quickly. Suggestions for exercises, figures or topics are welcome too.

## Technical Notes

- The chapters are pages in the style of [Pluto](https://plutojl.org/) notebooks. A small runtime
  (`assets/runtime.js`) executes the scripts of the interactive cells, and the file `mc-chapter-N.js` of each chapter
  implements its random number generators, simulations and figures.
- Formulas are typeset with [MathJax](https://www.mathjax.org/) 3.2.2. All figures, the three-dimensional ones included,
  are drawn by the course's own code.

## Licence

The website software is released under the MIT License, see [`LICENSE`](LICENSE). No licence is granted for the course
content. Third-party software and data keep their own terms. Details are in [`NOTICE.md`](NOTICE.md).

## Acknowledgements and Attribution

This course is based on the lecture notes *Stochastic Modeling and Simulation* by
**Ivo F. Sbalzarini** and **Christoph Zechner** (Technische Universität Dresden, Faculty of Computer Science, and
Center for Systems Biology Dresden), winter semester 2021/22. The choice and sequence of topics and the mathematical notation are taken from these notes.

If you refer to this site in teaching or research, please also credit the original lecture notes:

> I. F. Sbalzarini and C. Zechner, *Stochastic Modeling and Simulation*, lecture notes, Technische Universität Dresden,
> Faculty of Computer Science, and Center for Systems Biology Dresden, winter semester 2021/22.
