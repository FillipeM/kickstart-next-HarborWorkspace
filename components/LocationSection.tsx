import LocationCard  from "@/components/LocationCard"
import type { LocationsCardsBlock } from "@/lib/types";

interface LocationSectionProps {
    section: LocationsCardsBlock
}

export default function LocationSection({section}: LocationSectionProps) {
    return (
        <section className="py-8">
            {section.heading ? (
                <h2 className="mb-6 text-3xl font-bold text-slate-900" {...section.$?.heading}>
                    {section.heading}
                </h2>
            ) : null}

            <div
            className="grid gap-6 md:grid-cols-2" {...section.$?.locations}>
                {section.locations?.length ? (
                    section.locations?.map((location) => (
                        <LocationCard key={location.uid} location={location} />
                    ))
                ) : (
                    <p className="text-slate-600">
                        No locations are currently listed.
                    </p>
                )}
            </div>
        </section>
    );
}
