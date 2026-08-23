import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Boxes, Radar, ShieldCheck, Route as RouteIcon, Zap } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import RouteEditorPanel from '@/components/RouteEditorPanel';
import FleetAnalytics from '@/components/FleetAnalytics';
import flexiR1Img from '@/assets/robots/flexi-r1.jpeg';

const PRODUCT_HERO_IMG = flexiR1Img;
const HOSPITALITY_IMG = 'https://images.hostinger.com/5ba1aa9a-aea8-4c3a-9ada-9f025d57239a.png';
const HEALTHCARE_IMG = 'https://images.hostinger.com/0704808f-1b12-4c0c-bda5-577bc2523af4.png';

function ProductHero() {
	const specs = [
		{ v: '40 kg', l: 'Max payload (88 lbs)' },
		{ v: '10\u201312 hrs', l: 'Continuous runtime' },
		{ v: '98%', l: 'Navigation accuracy' },
		{ v: 'Multi-floor', l: 'Smart lift integration' },
	];
	return (
		<section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
			<div className="pointer-events-none absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
			<div className="relative mx-auto max-w-[80rem] px-5 sm:px-8">
				<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
					<Reveal>
						<p className="text-[11px] uppercase tracking-[0.22em] text-accent">Flexi R1 &middot; Autonomous Indoor Delivery Robot</p>
						<h1 className="font-display mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.6rem] lg:leading-[1.05]">
							Precision indoor delivery.
						</h1>
						<p className="mt-6 max-w-xl leading-relaxed text-muted-foreground sm:text-lg">
							The heavy-duty, multi-tier delivery runner engineered for hospitality and
							healthcare logistics. An enterprise-grade Autonomous Mobile Robot designed to
							transport up to 40 kg across multi-floor hotels, clinics and hospitals with
							98% task completion accuracy.
						</p>
						<Link
							to="/contact"
							className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform duration-200 hover:-translate-y-px active:scale-[0.98]"
						>
							Schedule an on-site demo
							<ArrowUpRight className="h-4 w-4" strokeWidth={2} />
						</Link>
					</Reveal>
					<Reveal delay={0.1}>
						<div className="overflow-hidden rounded-sm border border-border bg-secondary">
							<img src={PRODUCT_HERO_IMG} alt="Flexi R1 autonomous mobile robot loaded with amenities and food trays" className="aspect-[4/3] w-full object-cover lg:aspect-[5/6]" />
						</div>
					</Reveal>
				</div>
				<Reveal delay={0.15}>
					<div className="mt-14 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
						{specs.map((s) => (
							<div key={s.l}>
								<p className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{s.v}</p>
								<p className="mt-1 text-xs leading-snug text-muted-foreground">{s.l}</p>
							</div>
						))}
					</div>
				</Reveal>
			</div>
		</section>
	);
}

const solutions = [
	{
		tag: '01 / Hospitality',
		title: 'Elevate guest delight without overstaffing.',
		img: HOSPITALITY_IMG,
		alt: 'Service robot delivering towels in a hotel corridor',
		body: 'Room deliveries, amenity runs, minibar restocking and kitchen-to-floor transfers handled autonomously. Guests get a delightful arrival at the door; your team gets its evenings back.',
		points: ['Direct-to-door room service', 'Linen & housekeeping runs', 'Reception to room amenities', 'VIP guest welcome & lobby guide'],
	},
	{
		tag: '02 / Healthcare',
		title: 'Let nurses nurse. Let FlexMotion run.',
		img: HEALTHCARE_IMG,
		alt: 'Robot carrying sealed medical supply bins in a hospital pharmacy',
		body: 'Move samples, medication, linen and sterile supplies between wards, labs and pharmacy in locked modules. Every trip is logged, access-controlled and repeatable \u2014 so clinical staff stay with patients instead of pushing trolleys.',
		points: ['Urgent lab specimen transport', 'Central pharmacy to nurse station', 'Sterile medical supply dispatch', 'Patient escort & wayfinding'],
	},
];

function Solutions() {
	return (
		<section className="mx-auto max-w-[80rem] px-5 py-24 sm:px-8 sm:py-32">
			<Reveal>
				<p className="text-[11px] uppercase tracking-[0.22em] text-accent">Built for two sectors</p>
				<h2 className="font-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
					One robot. Two environments where minutes matter most.
				</h2>
			</Reveal>
			<div className="mt-16 divide-y divide-border">
				{solutions.map((s, i) => (
					<Reveal key={s.tag} delay={0.05 * i}>
						<article className={`grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 ${i % 2 ? 'lg:[&>figure]:order-first' : ''}`}>
							<div>
								<p className="font-display text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.tag}</p>
								<h3 className="font-display mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">{s.title}</h3>
								<p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">{s.body}</p>
								<ul className="mt-7 space-y-3">
									{s.points.map((p) => (
										<li key={p} className="flex gap-3 text-sm">
											<span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
											<span className="text-foreground/85">{p}</span>
										</li>
									))}
								</ul>
							</div>
							<figure className="group relative overflow-hidden rounded-sm border border-border">
								<img src={s.img} alt={s.alt} className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
							</figure>
						</article>
					</Reveal>
				))}
			</div>
		</section>
	);
}

const techPillars = [
	{ icon: RouteIcon, t: 'Dynamic Task Dispatching', d: 'Assign single-drop or multi-stop delivery routes to the nearest available bot with one click.' },
	{ icon: Radar, t: 'Real-Time 2D/3D Floor Telemetry', d: 'Track exact bot positions, transit speeds, payload status and obstacle alerts live on your facility map.' },
	{ icon: Zap, t: 'Automated Power Routing', d: 'Motion Galaxy monitors fleet battery thresholds and automatically queues bots for charging during low-demand windows.' },
];

const fleetPillars = [
	{ icon: ShieldCheck, t: 'Multi-Bot Traffic Coordination', d: 'Intelligent lane yielding and corridor priority management prevent congestion in narrow hallways and elevator bays.' },
	{ icon: Boxes, t: 'Audit & Performance Analytics', d: 'Export detailed logs of trip times, delivery completion rates and staff interaction metrics to measure productivity gains.' },
];

function MotionGalaxy() {
	return (
		<section className="border-y border-border bg-secondary/60">
			<div className="mx-auto max-w-[80rem] px-5 py-24 sm:px-8 sm:py-32">
				<div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
					<Reveal>
						<p className="text-[11px] uppercase tracking-[0.22em] text-accent">Built-in intelligence</p>
						<h2 className="font-display mt-3 text-3xl font-semibold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
							Powered by Motion Galaxy.
						</h2>
						<p className="mt-5 leading-relaxed text-muted-foreground">
							Every Flexi R1 unit connects natively to Motion Galaxy &mdash; our
							centralised fleet management platform. It eliminates delivery bottlenecks
							by orchestrating your entire robot fleet from any web browser, tablet, or
							central security desk.
						</p>
						<div className="mt-8">
							<RouteEditorPanel />
						</div>
						<div className="mt-8 flex flex-wrap gap-3">
							<Link
								to="/contact"
								className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform duration-200 hover:-translate-y-px active:scale-[0.98]"
							>
								Request a live property audit
							</Link>
							<Link
								to="/contact"
								className="inline-flex min-h-[48px] items-center rounded-sm border border-border px-6 text-sm font-medium transition-colors duration-200 hover:border-foreground/40 hover:bg-secondary active:scale-[0.98]"
							>
								Talk to a robotics specialist
							</Link>
						</div>
					</Reveal>
					<div className="space-y-8">
						{techPillars.map((p, i) => (
							<Reveal key={p.t} delay={0.04 * i}>
								<div className="border-t border-border pt-5">
									<p.icon className="h-5 w-5 text-primary" strokeWidth={1.6} />
									<h3 className="font-display mt-4 text-base font-semibold tracking-tight">{p.t}</h3>
									<p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
								</div>
							</Reveal>
						))}
					</div>
				</div>

				<div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
					<Reveal delay={0.15}>
						<p className="text-[11px] uppercase tracking-[0.22em] text-accent">Live from the fleet</p>
						<h3 className="font-display mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
							Every trip, tracked and measured.
						</h3>
						<FleetAnalytics className="mt-6 max-w-2xl" />
					</Reveal>
					<div className="space-y-8 lg:pt-14">
						{fleetPillars.map((p, i) => (
							<Reveal key={p.t} delay={0.05 * i}>
								<div className="border-t border-border pt-5">
									<p.icon className="h-5 w-5 text-primary" strokeWidth={1.6} />
									<h3 className="font-display mt-4 text-base font-semibold tracking-tight">{p.t}</h3>
									<p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
								</div>
							</Reveal>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

function Raas() {
	const stats = [
		{ v: 'Low', l: 'Initial investment' },
		{ v: '5-6 months', l: 'Promised breakeven' },
		{ v: '98%', l: 'Task completion accuracy' },
		{ v: '24/7', l: 'Autonomous operation' },
	];
	return (
		<section className="mx-auto max-w-[80rem] px-5 py-24 sm:px-8 sm:py-32">
			<Reveal>
				<p className="text-[11px] uppercase tracking-[0.22em] text-accent">Deployment model</p>
				<h2 className="font-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
					Enterprise robotics without the capital expenditure.
				</h2>
				<p className="mt-4 max-w-xl text-muted-foreground">
					Our Robotics-as-a-Service (RaaS) framework lets you deploy on day one with minimal startup cost.
				</p>
			</Reveal>
			<Reveal delay={0.08}>
				<div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-4">
					{stats.map((s) => (
						<div key={s.l} className="bg-background p-6">
							<p className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl">{s.v}</p>
							<p className="mt-1 text-xs leading-snug text-muted-foreground">{s.l}</p>
						</div>
					))}
				</div>
			</Reveal>
		</section>
	);
}

export default function ProductPage() {
	return (
		<>
			<Helmet>
				<title>Flexi R1 &mdash; Autonomous Indoor Delivery Robot | FlexMotion</title>
				<meta
					name="description"
					content="Flexi R1: enterprise-grade AMR for hospitality and healthcare, carrying up to 40kg with 98% task completion. Powered by the Motion Galaxy fleet platform."
				/>
			</Helmet>
			<Seo
				title="Flexi R1 | FlexMotion"
				description="Precision indoor delivery for hospitality and healthcare, powered by Motion Galaxy."
				image={PRODUCT_HERO_IMG}
				siteName="FlexMotion"
			/>
			<ProductHero />
			<Solutions />
			<MotionGalaxy />
			<Raas />
		</>
	);
}
