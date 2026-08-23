import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
import Seo from '@/components/Seo';
import FacilityAnimation from '@/components/FacilityAnimation';
import flexiR1Img from '@/assets/robots/flexi-r1.jpeg';

const HERO_IMG = flexiR1Img;
const HOSPITALITY_IMG = 'https://images.hostinger.com/5ba1aa9a-aea8-4c3a-9ada-9f025d57239a.png';
const HEALTHCARE_IMG = 'https://images.hostinger.com/0704808f-1b12-4c0c-bda5-577bc2523af4.png';

const ticker = [
	'Autonomous Mobile Robots as a Service',
	'India\u2019s first complete autonomous modular technology',
	'Stop paying skilled staff to walk hallways',
	'98% task completion accuracy',
];

function Hero() {
	return (
		<section className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden pt-24">
			<div className="pointer-events-none absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
			<div className="pointer-events-none absolute -right-40 top-[-10%] h-[34rem] w-[34rem] rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
			<div className="relative mx-auto grid w-full max-w-[80rem] flex-1 grid-cols-1 items-end gap-12 px-5 pb-14 pt-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
				<div>
					<span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
						<span className="h-1.5 w-1.5 rounded-full bg-accent" />
						AMR as a Service &middot; Made in India
					</span>
					<h1 className="font-display mt-7 text-[2.7rem] font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.4rem]">
						Stop paying skilled
						<br />
						staff to walk
						<br />
						<span className="relative inline-block">
							<span className="relative z-10">hallways.</span>
							<motion.span
								initial={{ scaleX: 0 }}
								animate={{ scaleX: 1 }}
								transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
								style={{ originX: 0 }}
								className="absolute bottom-1 left-0 z-0 h-3 w-full rounded-sm bg-accent/25 sm:h-4"
								aria-hidden="true"
							/>
						</span>
					</h1>
					<p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
						FlexMotion's Flexi R1 autonomous mobile robots handle point-to-point delivery
						across hotels and healthcare facilities &mdash; increasing efficiency and
						cutting labour cost, deployed as a service with a 5&ndash;6 month payback.
					</p>
					<div className="mt-9 flex flex-wrap items-center gap-3">
						<Link
							to="/contact"
							className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform duration-200 hover:-translate-y-px active:scale-[0.98]"
						>
							Schedule an on-site demo
							<ArrowUpRight className="h-4 w-4" strokeWidth={2} />
						</Link>
						<Link
							to="/product"
							className="inline-flex min-h-[48px] items-center rounded-sm border border-border px-6 text-sm font-medium transition-colors duration-200 hover:border-foreground/40 hover:bg-secondary active:scale-[0.98]"
						>
							See the Flexi R1
						</Link>
					</div>
					<dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-6">
						{[
							{ v: 40, s: '%', l: 'Reduction in manual labour work' },
							{ v: 98, s: '%', l: 'Task completion accuracy' },
							{ v: 5, s: '-6 months', l: 'Promised payback period' },
						].map((m) => (
							<div key={m.l}>
								<dt className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
									<CountUp value={m.v} suffix={m.s} />
								</dt>
								<dd className="mt-1 text-xs leading-snug text-muted-foreground">{m.l}</dd>
							</div>
						))}
					</dl>
				</div>
				<Reveal y={28} delay={0.15}>
					<div className="relative">
						<div className="relative overflow-hidden rounded-sm border border-border bg-secondary shadow-[0_30px_60px_-30px_hsl(218_60%_20%/0.35)]">
							<img src={HERO_IMG} alt="Flexi R1 autonomous delivery robot loaded with amenities and food trays" className="aspect-[4/3] w-full object-cover lg:aspect-[5/6]" />
							<div className="pointer-events-none absolute inset-0 overflow-hidden">
								<div className="fm-scan h-24 w-full bg-gradient-to-b from-transparent via-accent/30 to-transparent" />
							</div>
						</div>
						<div className="absolute -bottom-5 left-5 rounded-sm border border-border bg-background px-4 py-3 shadow-lg">
							<p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Flexi R1 &middot; Live route</p>
							<p className="font-display text-sm font-semibold">Kitchen &rarr; Room 214 &middot; 98% task completion</p>
						</div>
					</div>
				</Reveal>
			</div>
		</section>
	);
}

function Ticker() {
	return (
		<div className="border-y border-border bg-primary py-3.5 text-primary-foreground">
			<div className="flex w-max fm-marquee">
				{[0, 1].map((k) => (
					<div key={k} className="flex shrink-0 items-center">
						{ticker.map((t) => (
							<span key={t + k} className="flex items-center gap-6 whitespace-nowrap px-6 text-xs uppercase tracking-[0.22em] sm:text-sm">
								{t}
								<span className="h-1 w-1 rounded-full bg-accent" />
							</span>
						))}
					</div>
				))}
			</div>
		</div>
	);
}

function Problem() {
	return (
		<section className="mx-auto max-w-[80rem] px-5 py-24 sm:px-8 sm:py-32">
			<div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
				<Reveal>
					<p className="text-[11px] uppercase tracking-[0.22em] text-accent">The challenge</p>
					<p className="font-display mt-4 text-7xl font-semibold leading-none tracking-tight text-primary sm:text-8xl">
						35<span className="text-accent">%</span>
					</p>
					<p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted-foreground">of every shift lost to walking</p>
				</Reveal>
				<Reveal delay={0.08}>
					<h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
						Your staff spends 35% of every shift just carrying things.
					</h2>
					<p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
						In hotels and healthcare facilities, front-desk managers, servers, and nursing
						staff lose hours every shift walking back and forth between kitchens, supply
						closets, pharmacies, and guest rooms.
					</p>
					<p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
						When skilled personnel become hallway couriers, response times lag, operational
						costs rise, and staff burn out. <span className="font-medium text-foreground">FlexMotion solves the transit
						bottleneck</span> so your team can focus on what actually drives revenue: human
						care and guest experience.
					</p>
				</Reveal>
			</div>
		</section>
	);
}

const features = [
	{ t: 'Point-to-Point Autonomous Navigation', d: 'Advanced LiDAR and vision sensors navigate dynamic, crowded indoor environments. No blockages \u2014 AI-optimised shortest and fastest path planning.' },
	{ t: 'Advanced Fleet Management', d: 'Control and monitor every robot from one single platform \u2014 Motion Galaxy \u2014 with API integration to your booking and administration tools.' },
	{ t: 'Continuous Duty & Dual Charging', d: 'Intelligent self-docking returns the AMR to base when idle or low on power, plus rapid manual charge ports for uninterrupted peak-hour shifts.' },
	{ t: 'Contactless, Secure Delivery', d: 'Protected storage bays safeguard food temperature, sensitive amenities, and medical supplies during transit.' },
	{ t: 'Multi-Floor Delivery', d: 'Seamless lift integration for autonomous delivery across different floors of your facility.' },
];

function Intelligence() {
	const [openIndex, setOpenIndex] = useState(0);
	return (
		<section className="border-y border-border bg-secondary/60">
			<div className="mx-auto max-w-[80rem] px-5 py-24 sm:px-8 sm:py-32">
				<Reveal>
					<p className="text-[11px] uppercase tracking-[0.22em] text-accent">Dual-mode intelligence</p>
					<h2 className="font-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
						Engineered for tight corridors, built for continuous uptime.
					</h2>
				</Reveal>
				<div className="mt-14 border-t border-border">
					{features.map((f, i) => {
						const isOpen = openIndex === i;
						return (
							<Reveal key={f.t} delay={0.03 * i} className="border-b border-border">
								<button
									type="button"
									onClick={() => setOpenIndex(isOpen ? -1 : i)}
									className="flex w-full items-center justify-between gap-6 py-7 text-left"
								>
									<span className="font-display text-lg font-semibold tracking-tight sm:text-xl">{f.t}</span>
									<span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border transition-transform duration-300 ${isOpen ? 'rotate-45 border-accent bg-accent text-white' : ''}`}>
										<Plus className="h-4 w-4" strokeWidth={2} />
									</span>
								</button>
								<div className={`grid overflow-hidden transition-all duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
									<p className="min-h-0 max-w-2xl pb-7 leading-relaxed text-muted-foreground">{f.d}</p>
								</div>
							</Reveal>
						);
					})}
				</div>
			</div>
		</section>
	);
}

const sectors = [
	{ tag: 'Hospitality', title: 'Elevate guest delight without overstaffing.', img: HOSPITALITY_IMG, alt: 'Service robot delivering towels in a hotel corridor' },
	{ tag: 'Healthcare', title: 'Let nurses nurse. Let FlexMotion run.', img: HEALTHCARE_IMG, alt: 'FlexMotion autonomous mobile robot navigating a hospital corridor' },
];

function LiveFacilityView() {
	return (
		<section className="mx-auto max-w-[80rem] px-5 py-24 sm:px-8 sm:py-32">
			<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
				<Reveal>
					<p className="text-[11px] uppercase tracking-[0.22em] text-accent">See it in motion</p>
					<h2 className="font-display mt-3 text-3xl font-semibold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
						One floor. Every robot. Live.
					</h2>
					<p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
						Reception, guest rooms, the charging dock, the entrance &mdash; Motion
						Galaxy tracks every Flexi R1 across the whole facility in real time, so
						nothing ever collides, queues, or goes missing.
					</p>
				</Reveal>
				<Reveal delay={0.1}>
					<FacilityAnimation className="aspect-[5/3] w-full" />
				</Reveal>
			</div>
		</section>
	);
}

function SectorTeaser() {
	return (
		<section className="mx-auto max-w-[80rem] px-5 py-24 sm:px-8 sm:py-32">
			<Reveal>
				<p className="text-[11px] uppercase tracking-[0.22em] text-accent">Built for high-stakes verticals</p>
				<h2 className="font-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
					Where FlexMotion runs, every day.
				</h2>
			</Reveal>
			<div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
				{sectors.map((s, i) => (
					<Reveal key={s.tag} delay={0.06 * i}>
						<Link to="/product" className="group block overflow-hidden rounded-sm border border-border">
							<div className="overflow-hidden">
								<img src={s.img} alt={s.alt} className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
							</div>
							<div className="p-6">
								<p className="text-[11px] uppercase tracking-[0.2em] text-accent">{s.tag}</p>
								<p className="font-display mt-2 flex items-center gap-2 text-lg font-semibold tracking-tight">
									{s.title}
									<ArrowUpRight className="h-4 w-4 shrink-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100" strokeWidth={2} />
								</p>
							</div>
						</Link>
					</Reveal>
				))}
			</div>
		</section>
	);
}

function CtaBand() {
	return (
		<section className="border-t border-border bg-primary py-24 text-center text-primary-foreground sm:py-28">
			<div className="mx-auto max-w-2xl px-5 sm:px-8">
				<h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
					See FlexMotion navigate your facility.
				</h2>
				<p className="mt-4 text-primary-foreground/70">
					Book a walkthrough and we&rsquo;ll map a route for your kitchen, ward, or reception floor.
				</p>
				<div className="mt-9 flex flex-wrap items-center justify-center gap-3">
					<Link
						to="/contact"
						className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-accent px-6 text-sm font-medium text-primary transition-transform duration-200 hover:-translate-y-px active:scale-[0.98]"
					>
						Schedule a demo
						<ArrowUpRight className="h-4 w-4" strokeWidth={2} />
					</Link>
					<Link
						to="/about"
						className="inline-flex min-h-[48px] items-center rounded-sm border border-primary-foreground/30 px-6 text-sm font-medium text-primary-foreground transition-colors duration-200 hover:border-primary-foreground/60 active:scale-[0.98]"
					>
						About FlexMotion
					</Link>
				</div>
			</div>
		</section>
	);
}

export default function HomePage() {
	return (
		<>
			<Helmet>
				<title>FlexMotion | Autonomous Mobile Robots for Healthcare &amp; Hospitality</title>
				<meta
					name="description"
					content="FlexMotion's Flexi R1 delivers Autonomous Mobile Robots (AMR) as a Service for hospitality and healthcare - 40kg payload, 98% task completion, powered by the Motion Galaxy fleet platform."
				/>
			</Helmet>
			<Seo
				title="FlexMotion | AMR as a Service"
				description="Stop paying skilled staff to walk hallways. Flexi R1 autonomous mobile robots for hospitality and healthcare, powered by Motion Galaxy."
				image={HERO_IMG}
				siteName="FlexMotion"
			/>
			<Hero />
			<Ticker />
			<Problem />
			<LiveFacilityView />
			<SectorTeaser />
			<Intelligence />
			<CtaBand />
		</>
	);
}
