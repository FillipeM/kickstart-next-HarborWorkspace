import { Location } from "@/lib/types";

interface LocationCardProps {
  location: Location;
}

export default function LocationCard({ location }: LocationCardProps) {
    return (
    <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3
        className="text-2xl font-bold text-slate-900" {...location.$?.title}>
            {location.title}
        </h3>

        {location.description ? (
            <p className="mt-3 text-slate-600" {...location.$?.description}>
                {location.description}
            </p>
        ) : null }

        <dl className="mt-6 space-y-4">
            {location.location_image ? (
                <div>
                    <dt className="text-sm font-semibold text-slate-900">Office View</dt>
                    <dd className="mt-1 whitespace-pre-line text-slate-600" {...location.$?.location_image}>
                        <img src={location.location_image.url} alt={location.location_image.title} />
                    </dd>
                </div>
            ) : null}
            <div>
                <dt className="text-sm font-semibold text-slate-900">Address</dt>
                <dd className="mt-1 whitespace-pre-line text-slate-600" {...location.$?.address}>
                    {location.address}
                </dd>
            </div>

            <div>
                <dt className="text-sm font-semibold text-slate-900">Opening hours</dt>
                <dd className="mt-1 whitespace-pre-line text-slate-600" {...location.$?.opening_hour}>
                    {location.opening_hour}
                </dd>
            </div>

            {location.accessibility_details ? (
                <div>
                    <dt className="text-sm font-semibold text-slate-900">Accessibility</dt>
                    <dd className="mt-1 whitespace-pre-line text-slate-600" {...location.$?.accessibility_details}>
                        {location.accessibility_details}
                    </dd>
                </div>
            ) : null}

            {location.amenities ? (
                <div>
                    <dt className="text-sm font-semibold text-slate-900">Amenities</dt>
                    <dd className="mt-1 whitespace-pre-line text-slate-600" {...location.$?.amenities}>
                        {location.amenities}
                    </dd>
                </div>
            ) : null}
        </dl>
    </article>
  );
}