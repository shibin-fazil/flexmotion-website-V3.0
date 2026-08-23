import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BatteryCharging, Boxes, Compass, LayoutDashboard, MonitorSmartphone, Route as RouteIcon } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import { founders } from '@/lib/site';
import botLobbyImg from '@/assets/robots/bot-lobby.jpeg';

function AboutHero() {
	return (
		<section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
			<div className="pointer-events-none absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
			<div className="relative mx-auto max-w-[80rem] px-5 sm:px-8">
				<Reveal>
					<p className="text-[11px] uppercase tracking-[0.22em] text-accent">About FlexMotion</p>
					<h1 className="font-display mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
						We build robots that find their own way through your facility.
					</h1>
					<p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground sm:text-lg">
						FlexMotion exists because indoor delivery in hospitals and hotels has stayed
						manual while everything around it has automated. We're changing that with
						autonomous mobile robots &mdash; not fixed-path AGVs &mdash; designed for the
						reality of shared, crowded, indoor spaces.
					</p>
				</Reveal>
			</div>
		</section>
	);
}

function Mission() {
	return (
		<section className="border-t border-border bg-secondary/60">
			<div className="mx-auto max-w-[80rem] px-5 py-24 sm:px-8 sm:py-32">
				<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
					<Reveal>
						<p className="text-[11px] uppercase tracking-[0.22em] text-accent">Our mission</p>
						<h2 className="font-display mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
							Free up staff time. Keep service moving.
						</h2>
						<p className="mt-5 leading-relaxed text-muted-foreground">
							Front-desk teams, nurses, and kitchen staff lose hours every day to walking
							trays, supplies, and amenities from one point to another. FlexMotion's AMRs
							take over that repetitive movement &mdash; autonomously, reliably, and
							without disrupting how the facility already runs.
						</p>
						<p className="mt-4 leading-relaxed text-muted-foreground">
							We're currently focused on two sectors where this problem is most acute:{' '}
							<span className="font-medium text-foreground">hospitality</span> and{' '}
							<span className="font-medium text-foreground">healthcare</span> &mdash;
							environments with tight corridors, elevators, constant foot traffic, and a
							real need for precision.
						</p>
					</Reveal>
					<Reveal delay={0.1}>
						<div className="overflow-hidden rounded-sm border border-border">
							<img src={botLobbyImg} alt="FlexMotion robot assisting a guest in a hotel lobby" className="aspect-[4/3] w-full object-cover lg:aspect-[5/6]" />
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}

const capabilities = [
	{ icon: RouteIcon, t: 'Autonomous navigation (SLAM)', d: 'Robots map and localize within the facility on their own \u2014 no tracks, tape, or fixed infrastructure required.' },
	{ icon: Compass, t: 'Precise point-to-point delivery', d: 'Kitchen to room, station to ward, reception to door \u2014 every route ends at an exact, repeatable destination.' },
	{ icon: LayoutDashboard, t: 'Motion Galaxy fleet platform', d: 'A central admin system to assign tasks, monitor bots, and manage the whole fleet from one screen.' },
	{ icon: BatteryCharging, t: 'Auto & manual charging', d: 'Robots return to charge automatically between tasks, with manual override when needed.' },
	{ icon: MonitorSmartphone, t: 'Guest & visitor assistant screen', d: 'An onboard screen welcomes, guides, and assists guests or patients at pickup and drop-off.' },
	{ icon: Boxes, t: 'Robots as a Service', d: 'Deployed with low upfront investment and a promised 5\u20136 month ROI \u2014 no large capital outlay.' },
];

function Capabilities() {
	return (
		<section className="mx-auto max-w-[80rem] px-5 py-24 sm:px-8 sm:py-32">
			<Reveal>
				<p className="text-[11px] uppercase tracking-[0.22em] text-accent">How it works</p>
				<h2 className="font-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
					Core capabilities
				</h2>
				<p className="mt-4 max-w-2xl text-muted-foreground">
					Everything FlexMotion ships is built around one idea: the robot should adapt to
					the building, not the other way around.
				</p>
			</Reveal>
			<div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
				{capabilities.map((c, i) => (
					<Reveal key={c.t} delay={0.04 * i}>
						<div className="border-t border-border pt-5">
							<c.icon className="h-5 w-5 text-primary" strokeWidth={1.6} />
							<h3 className="font-display mt-4 text-base font-semibold tracking-tight">{c.t}</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
						</div>
					</Reveal>
				))}
			</div>
		</section>
	);
}

function Founders() {
	return (
		<section className="border-t border-border bg-secondary/60">
			<div className="mx-auto max-w-[80rem] px-5 py-24 sm:px-8 sm:py-32">
				<Reveal>
					<p className="text-[11px] uppercase tracking-[0.22em] text-accent">Leadership</p>
					<h2 className="font-display mt-3 text-3xl font-semibold tracking-tight sm:text-[2.6rem]">Founders</h2>
				</Reveal>
				<div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
					{founders.map((f, i) => (
						<Reveal key={f.name} delay={0.06 * i}>
							<div className="flex items-center gap-4">
								<div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border border-border">
									<img src={f.photo} alt={f.name} className="h-full w-full object-cover" />
								</div>
								<div>
									<p className="font-display text-lg font-semibold tracking-tight">{f.name}</p>
									<p className="mt-1 text-sm text-muted-foreground">NIT Calicut</p>
								</div>
							</div>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}

function CtaBand() {
	return (
		<section className="border-t border-border bg-primary py-24 text-center text-primary-foreground sm:py-28">
			<div className="mx-auto max-w-2xl px-5 sm:px-8">
				<h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
					Want to see FlexMotion in action?
				</h2>
				<p className="mt-4 text-primary-foreground/70">
					Get in touch and we&rsquo;ll walk you through a live deployment.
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
						to="/product"
						className="inline-flex min-h-[48px] items-center rounded-sm border border-primary-foreground/30 px-6 text-sm font-medium text-primary-foreground transition-colors duration-200 hover:border-primary-foreground/60 active:scale-[0.98]"
					>
						Explore the Flexi R1
					</Link>
				</div>
			</div>
		</section>
	);
}

export default function AboutPage() {
	return (
		<>
			<Helmet>
				<title>About FlexMotion</title>
				<meta
					name="description"
					content="FlexMotion builds autonomous mobile robots for indoor delivery and service, built for hospitality and healthcare facilities. Meet the team behind it."
				/>
			</Helmet>
			<Seo
				title="About FlexMotion"
				description="FlexMotion builds robots that find their own way through your facility."
				siteName="FlexMotion"
			/>
			<AboutHero />
			<Mission />
			<Capabilities />
			<Founders />
			<CtaBand />
		</>
	);
}
