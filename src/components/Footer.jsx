import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';
import logo from '@/assets/logo.png';
import { ADDRESS, contacts, EMAIL, founders, INSTAGRAM_URL, telHref, formatPhone } from '@/lib/site';

export default function Footer() {
	return (
		<footer className="border-t border-border bg-primary text-primary-foreground">
			<div className="mx-auto max-w-[80rem] px-5 py-14 sm:px-8">
				<div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
					<div>
						<img src={logo} alt="FlexMotion" className="h-9 w-auto brightness-0 invert" />
						<p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
							Autonomous Mobile Robots as a Service for hospitality and healthcare.
							India&rsquo;s first complete autonomous modular technology.
						</p>
						<p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-primary-foreground/50">Founders</p>
						<p className="mt-2 text-sm text-primary-foreground/80">{founders.map((f) => f.name).join(' \u00b7 ')}</p>
						<p className="mt-5 text-sm text-primary-foreground/70">{ADDRESS}</p>
						<a
							href={INSTAGRAM_URL}
							target="_blank"
							rel="noopener noreferrer"
							className="mt-3 inline-flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-accent"
						>
							<Instagram className="h-4 w-4" strokeWidth={1.8} />
							@flexmotion_robotics
						</a>
					</div>
					<div className="grid grid-cols-2 gap-10 text-sm">
						<div>
							<p className="text-[11px] uppercase tracking-[0.2em] text-primary-foreground/50">Explore</p>
							<ul className="mt-4 space-y-2 text-primary-foreground/80">
								<li><Link to="/" className="hover:text-accent">Home</Link></li>
								<li><Link to="/product" className="hover:text-accent">Product</Link></li>
								<li><Link to="/about" className="hover:text-accent">About</Link></li>
								<li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
							</ul>
						</div>
						<div>
							<p className="text-[11px] uppercase tracking-[0.2em] text-primary-foreground/50">Reach us</p>
							<ul className="mt-4 space-y-2 text-primary-foreground/80">
								{contacts.map((c) => (
									<li key={c.phone}>
										<a href={telHref(c.phone)} className="hover:text-accent">{c.name} &middot; {formatPhone(c.phone)}</a>
									</li>
								))}
								<li><a href={`mailto:${EMAIL}`} className="hover:text-accent">{EMAIL}</a></li>
							</ul>
						</div>
					</div>
				</div>
				<p className="mt-12 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/55">
					&copy; {new Date().getFullYear()} FlexMotion. All rights reserved.
				</p>
			</div>
		</footer>
	);
}
