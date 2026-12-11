---
title: Open-weight models and the limit of sovereignty
slug: open-weight
samenvatting: Europe now has an open-weight model of a trillion parameters. That solves dependence on the model, but not dependence on the computing power to run it.
date: 2026-11-23
---

In October Mistral released its largest model, Mistral Large 4, with open weights: a model of a trillion parameters that the company says was trained entirely in Europe. Anyone can download, adapt and use the weights. For the European debate on digital sovereignty that is an important moment. For the first time there is a European model at this scale that you do not have to buy from a single provider.

Yet it moves the dependence rather than removing it.

## What open weights solve

With a closed model you depend entirely on the provider. It sets the price, the terms and whether the model still exists tomorrow. With open weights that changes. You can run the model on your own infrastructure, your data need not leave the organisation, and if the provider changes course, you still have the model.

For organisations with sensitive data, such as hospitals, law firms and public authorities, that is a real difference.

## What they do not solve

You do not run a model of a trillion parameters on a laptop. It takes servers with several advanced AI processors, and those are expensive and scarce in Europe. Most organisations will therefore still use the model through a cloud service, and then the question returns of where that cloud is and who controls it.

That is why the debates on open models, the AI Gigafactories and the Cloud and AI Development Act belong together. Open weights give you control over the model. Computing power decides whether you can use that control.

## The legal side

The AI Act makes an exception for models released under a free and open-source licence: their providers need not meet part of the documentation duties of Article 53. That exception does not apply to models with systemic risk, and a model is presumed to have systemic risk when trained with more than 10^25 floating-point operations (Article 51(2)). Models of this size quickly exceed that.

Moreover, not every open-weight licence is an open-source licence. Mistral Large 4's licence is a modified MIT licence: companies wanting to offer the model as a paid service need a separate commercial licence. The AI Act excludes models made available against payment from the exception (recital 103). Whether such a licence falls under the exception is a question the AI Office has yet to answer. The Swiss Apertus, released in September 2025 under Apache 2.0, shows it can be done without reservations.

## Where this needs to go

My argument: sovereignty stops at the chip, but that is no reason to stop at the model. Open European models are the precondition for putting computing power to sensible use. What is missing is the layer in between: affordable European infrastructure on which an ordinary organisation can run such a model without handing it back to a hyperscaler. That is where the public money for the gigafactories should also be aimed.

## Sources

- [Mistral AI, Mistral Large 4 is now open weight](https://mistral.ai/news/mistral-large-4-oss/)
- [Regulation (EU) 2024/1689 (AI Act), Articles 51 and 53 and recital 103](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- [Apertus (Swiss AI Initiative)](https://www.swiss-ai.org/apertus)
