"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How long does implementation take?",
    answer:
      "Most customers are fully operational within 2-4 weeks. Our team handles the integration process and provides hands-on support throughout onboarding.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We're SOC 2 Type II certified and use enterprise-grade encryption for all data in transit and at rest. We also offer on-premise deployment for organizations with specific security requirements.",
  },
  {
    question: "Can I integrate with my existing systems?",
    answer:
      "Yes. We offer REST APIs, webhooks, and pre-built connectors for major insurance platforms including Guidewire, Duck Creek, and Salesforce. Custom integrations are available for Enterprise customers.",
  },
  {
    question: "What kind of AI models do you use?",
    answer:
      "We leverage state-of-the-art models including GPT-4 for natural language processing, combined with custom-trained models for insurance-specific tasks like fraud detection and risk assessment.",
  },
  {
    question: "Do you offer a free trial?",
    answer:
      "Yes, all plans include a 14-day free trial with full access to features. No credit card required to start. Enterprise customers can request a custom proof-of-concept.",
  },
  {
    question: "What support options are available?",
    answer:
      "Starter plans include email support. Professional plans get priority support with 4-hour response times. Enterprise customers receive 24/7 dedicated support with a named account manager.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-border bg-card/30 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Frequently asked questions
          </h2>
          <p className="text-lg text-muted">
            Everything you need to know about InsuranceAgent AI.
          </p>
        </div>

        <div className="divide-y divide-border">
          {faqs.map((faq, index) => (
            <div key={index} className="py-6">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between text-left"
              >
                <span className="text-base font-medium text-foreground">
                  {faq.question}
                </span>
                <svg
                  className={`h-5 w-5 flex-shrink-0 text-muted transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <p className="mt-4 text-muted leading-relaxed">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
