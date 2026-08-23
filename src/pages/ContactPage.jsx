import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import { ADDRESS, contacts, EMAIL, INSTAGRAM_URL, telHref, formatPhone } from '@/lib/site';

// 1. Sign up free at https://formspree.io (no credit card).
// 2. Create a form there — it gives you an endpoint like
//    "https://formspree.io/f/xxxxabcd" and sends every submission straight
//    to your email inbox.
// 3. Paste that endpoint below. That's it — no backend needed, works fine
//    on GitHub Pages since Formspree receives the request directly from
//    the visitor's browser.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

function ContactForm() {
	const [status, setStatus] = useState('idle'); // idle | sending | sent | error

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (FORMSPREE_ENDPOINT.includes('YOUR_FORM_ID')) {
			// eslint-disable-next-line no-console
			console.warn('Set FORMSPREE_ENDPOINT in ContactPage.jsx to receive real submissions.');
			setStatus('sent');
			return;
		}

		setStatus('sending');
		try {
			const res = await fetch(FORMSPREE_ENDPOINT, {
				method: 'POST',
				headers: { Accept: 'application/json' },
				body: new FormData(e.target),
			});
			setStatus(res.ok ? 'sent' : 'error');
		} catch {
			setStatus('error');
		}
	};

	if (status === 'sent') {
		return (
			<div className="rounded-sm border border-border bg-secondary p-8 text-center">
				<p className="font-display text-lg font-semibold">Thanks &mdash; we&rsquo;ll be in touch.</p>
				<p className="mt-2 text-sm text-muted-foreground">
					A member of the FlexMotion team will reach out shortly to schedule your demo.
				</p>
			</div>
		);
	}

	return (
		<form onSubmit={handleSubmit} className="space-y-5">
			<div>
				<label htmlFor="name" className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Full name</label>
				<input id="name" name="name" type="text" required placeholder="Your name" className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary" />
			</div>
			<div>
				<label htmlFor="company" className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Company / Facility</label>
				<input id="company" name="company" type="text" placeholder="Hotel or hospital name" className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary" />
			</div>
			<div>
				<label htmlFor="sector" className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Sector</label>
				<select id="sector" name="sector" className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary">
					<option>Hospitality</option>
					<option>Healthcare</option>
					<option>Other</option>
				</select>
			</div>
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
				<div>
					<label htmlFor="email" className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Email</label>
					<input id="email" name="email" type="email" required placeholder="you@company.com" className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary" />
				</div>
				<div>
					<label htmlFor="phone" className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Phone</label>
					<input id="phone" name="phone" type="tel" placeholder="+91 00000 00000" className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary" />
				</div>
			</div>
			<div>
				<label htmlFor="message" className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Tell us about your facility</label>
				<textarea id="message" name="message" rows={4} placeholder="Facility size, delivery volume, current process..." className="mt-2 w-full resize-y rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary" />
			</div>
			<button
				type="submit"
				disabled={status === 'sending'}
				className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform duration-200 hover:-translate-y-px active:scale-[0.98] disabled:opacity-60"
			>
				{status === 'sending' ? 'Sending\u2026' : 'Request a demo'}
			</button>
			{status === 'error' && (
				<p className="rounded-sm border-l-2 border-destructive bg-secondary px-4 py-3 text-xs leading-relaxed text-muted-foreground">
					Something went wrong sending your message. Please try again, or email us directly at{' '}
					<a href={`mailto:${EMAIL}`} className="font-medium text-foreground underline">{EMAIL}</a>.
				</p>
			)}
			{FORMSPREE_ENDPOINT.includes('YOUR_FORM_ID') && (
				<p className="rounded-sm border-l-2 border-accent bg-secondary px-4 py-3 text-xs leading-relaxed text-muted-foreground">
					Setup needed: this form isn&rsquo;t connected yet. Add your free Formspree
					endpoint to <code>FORMSPREE_ENDPOINT</code> in <code>ContactPage.jsx</code> to
					start receiving submissions by email.
				</p>
			)}
		</form>
	);
}

function ContactInfo() {
	return (
		<div className="rounded-sm border border-border bg-background p-7 shadow-[0_24px_50px_-32px_hsl(218_60%_20%/0.35)] sm:p-9">
			<div className="flex items-start gap-4 border-b border-border pb-6">
				<Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.7} />
				<div>
					<p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Email</p>
					<a href={`mailto:${EMAIL}`} className="mt-1 block font-medium hover:text-accent">{EMAIL}</a>
				</div>
			</div>
			<div className="space-y-4 border-b border-border py-6">
				{contacts.map((c) => (
					<div key={c.phone} className="flex items-start gap-4">
						<Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.7} />
						<div>
							<p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{c.name}</p>
							<a href={telHref(c.phone)} className="mt-1 block font-medium hover:text-accent">{formatPhone(c.phone)}</a>
						</div>
					</div>
				))}
			</div>
			<div className="flex items-start gap-4 border-b border-border py-6">
				<MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.7} />
				<div>
					<p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Office</p>
					<p className="mt-1 font-medium">{ADDRESS}</p>
				</div>
			</div>
			<div className="pt-6">
				<a
					href={INSTAGRAM_URL}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent"
				>
					<Instagram className="h-4 w-4" strokeWidth={1.8} />
					@flexmotion_robotics
				</a>
			</div>
			<div className="mt-6 flex aspect-[16/9] items-center justify-center rounded-sm border border-dashed border-border bg-secondary text-center text-xs uppercase tracking-[0.14em] text-muted-foreground">
				Map embed &mdash; to be added
			</div>
		</div>
	);
}

export default function ContactPage() {
	return (
		<>
			<Helmet>
				<title>Contact &mdash; FlexMotion</title>
				<meta
					name="description"
					content="Get in touch with FlexMotion to request a demo of our autonomous indoor delivery robots for hospitality and healthcare."
				/>
			</Helmet>
			<Seo
				title="Contact FlexMotion"
				description="Book a demo of the Flexi R1 for your hotel or healthcare facility."
				siteName="FlexMotion"
			/>
			<section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
				<div className="pointer-events-none absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
				<div className="relative mx-auto max-w-[80rem] px-5 sm:px-8">
					<Reveal>
						<p className="text-[11px] uppercase tracking-[0.22em] text-accent">Contact</p>
						<h1 className="font-display mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
							Let&rsquo;s map a route for your facility.
						</h1>
						<p className="mt-6 max-w-xl leading-relaxed text-muted-foreground sm:text-lg">
							Tell us about your hotel, hospital, or facility and we&rsquo;ll get back to
							you with next steps for a demo deployment.
						</p>
					</Reveal>
				</div>
			</section>

			<section className="mx-auto max-w-[80rem] px-5 pb-24 sm:px-8 sm:pb-32">
				<div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
					<Reveal>
						<ContactForm />
					</Reveal>
					<Reveal delay={0.1}>
						<ContactInfo />
					</Reveal>
				</div>
			</section>
		</>
	);
}
