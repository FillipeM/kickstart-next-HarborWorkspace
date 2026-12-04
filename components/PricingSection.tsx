import Link from "next/link";
import type { PricingSection } from "../lib/types";

interface PricingSectionProps {
    section: PricingSection;
}

export default function PricingSection({ section }: PricingSectionProps) {
    return (
        <section className="py-8">
            {section.heading ? (
                <h2 className="mb-6 text-3xl font-bold text-slate-900" {...section.$?.heading}>{section.heading}</h2>
            ) : null}

            <div className="grid gap-6 md:grid-cols-3" {...section.$?.plans}>
                {section.plans?.length ? (
                    section.plans?.map((plan) => {
                        const currencyTaxonomy = plan.taxonomies?.find((term) => term.taxonomy_uid === "currency");
                        const billingPeriodTaxonomy = plan.taxonomies?.find((term) => term.taxonomy_uid === "billing_period");

                        const currencyLabel = currencyTaxonomy?.term_name ?? currencyTaxonomy?.taxonomy_uid;
                        const billingPeriodLabel = billingPeriodTaxonomy?.term_name ?? billingPeriodTaxonomy?.taxonomy_uid;
                        return (

                            <article key={plan.uid} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                                <h3 className="text-2xl font-bold text-slate-900">{plan.title}</h3>

                                {plan.description ? (
                                    <p className="mt-3 text-slate-600">{plan.description}</p>
                                ) : null}

                                <p className="mt-6 text-3xl font-bold text-slate-900">
                                    {plan.price != null && plan.price > 0 ? (
                                        <>
                                            {currencyLabel ? `${currencyLabel} ` : ""}
                                            {plan.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            {billingPeriodLabel ? (
                                                <span className="text-base font-normal">
                                                    {" "}/ {billingPeriodLabel}
                                                </span>
                                            ) : null}
                                        </>
                                    ) : (
                                        "Contact for pricing"
                                    )}
                                </p>

                                {plan.features?.length ? (
                                    <ul className="mt-6 list-disc space-y-2 pl-5 text-slate-700">
                                        {plan.features.map((feature, index) => (
                                            <li key={`${plan.uid}-feature-${index}`}>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                ) : null}

                                {plan.pricing_notes ? (
                                    <p className="mt-4 text-sm text-slate-600">
                                        {plan.pricing_notes}
                                    </p>
                                ) : null}

                                <div className="mt-auto pt-6">
                                    <Link href="/contact-us"
                                        className="inline-block rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
                                        aria-label={`Ask about ${plan.title}`}>Ask about this plan</Link>
                                </div>
                            </article>
                        )
                    })
                ) : (
                    <p className="text-slate-600">
                        No plans available at the moment.
                    </p>
                )}
            </div>
        </section>
    );
}