import { ORGANIZATION } from "@/lib/site";

// Legal name, registration ID, and physical address, rendered as plain text
// (no animation) so verifiers and crawlers read it straight from the HTML.
export default function OrganizationDetails({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-4 text-sm text-zinc-600 leading-relaxed ${className}`}>
      <dl className="flex flex-col gap-3">
        <div>
          <dt className="text-[10px] font-semibold tracking-[0.25em] uppercase text-zinc-400">
            Organization
          </dt>
          <dd>{ORGANIZATION.legalName}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-semibold tracking-[0.25em] uppercase text-zinc-400">
            EIN
          </dt>
          <dd>{ORGANIZATION.ein}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-semibold tracking-[0.25em] uppercase text-zinc-400">
            Tax status
          </dt>
          <dd>{ORGANIZATION.taxStatus}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-semibold tracking-[0.25em] uppercase text-zinc-400">
            Address
          </dt>
          <dd>
            <address className="not-italic">
              {ORGANIZATION.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </dd>
        </div>
      </dl>
      <p className="text-xs text-zinc-400">
        {ORGANIZATION.domain} is the official website and domain of {ORGANIZATION.legalName}.
      </p>
    </div>
  );
}
