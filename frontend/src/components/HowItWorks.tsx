import { Shield, Wallet, FileCheck, Scale } from 'lucide-react';

const STEPS = [
  {
    icon: FileCheck,
    title: 'Define the Spec',
    description: 'The client writes a clear deliverable spec and funds the escrow. The contract holds the amount until settlement.',
  },
  {
    icon: Wallet,
    title: 'Deliver the Work',
    description: 'The freelancer accepts the pact and delivers the work against the published spec before the deadline.',
  },
  {
    icon: Scale,
    title: 'AI Judgment',
    description: 'An AI arbitrator evaluates whether the delivery meets the spec. Validators re-run the analysis independently.',
  },
  {
    icon: Shield,
    title: 'Consensus Settlement',
    description: 'When validators agree, the escrow is settled. Approved work releases funds to the freelancer. Rejected work refunds the client.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text-primary mb-4">
            How Pact Works
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            Four steps from gig to settlement. No intermediaries, no chargebacks. Just code and consensus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STEPS.map((step, i) => (
            <div key={i} className="glass-panel p-6 flex gap-5 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-bio-teal/10 to-bio-violet/10 border border-glass-border flex items-center justify-center group-hover:border-bio-teal/30 transition-colors">
                <step.icon className="w-5 h-5 text-bio-teal" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-text-tertiary">0{i + 1}</span>
                  <h3 className="font-display text-base font-semibold text-text-primary">{step.title}</h3>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed text-base">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
