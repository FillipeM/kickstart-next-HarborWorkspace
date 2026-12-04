import type {Callout as CalloutData} from '@/lib/types';

interface CalloutProps {
    callout: CalloutData;
}

export default function Callout({callout}: CalloutProps) {
    return (
        <section className="rounded-lg bg-blue-50 p-6">
            {callout.eyebrow ? (
                <p className="text-sm font-semibold" {...callout.$?.eyebrow}>
                    {callout.eyebrow}
                </p>
            ) : <p>Baaaa</p>}
            {callout.heading ? (
                <h2 className="text-2xl font-bold" {...callout.$?.heading}>
                    {callout.heading}
                </h2>
            ) : null}
            {callout.message ? (
                <p className="mt-2" {...callout.$?.message}>
                    {callout.message}
                </p>
            ): null}
        </section>
    );
}