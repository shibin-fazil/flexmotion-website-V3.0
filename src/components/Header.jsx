import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import logo from '@/assets/logo.png';

const navItems = [
	{ to: '/', label: 'Home' },
	{ to: '/product', label: 'Product' },
	{ to: '/about', label: 'About' },
	{ to: '/contact', label: 'Contact' },
];

export default function Header() {
	const [open, setOpen] = useState(false);

	return (
		<header className="fixed inset-x-0 top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
			<div className="mx-auto flex h-20 max-w-[80rem] items-center justify-between px-5 sm:px-8">
				<Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
					<img src={logo} alt="FlexMotion" className="h-14 w-auto" />
				</Link>

				<nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
					{navItems.map((item) => (
						<NavLink
							key={item.to}
							to={item.to}
							end={item.to === '/'}
							className={({ isActive }) =>
								`transition-colors hover:text-foreground ${isActive ? 'text-foreground' : ''}`
							}
						>
							{item.label}
						</NavLink>
					))}
				</nav>

				<div className="flex items-center gap-3">
					<Link
						to="/contact"
						className="hidden min-h-[44px] items-center gap-2 rounded-sm bg-primary px-4 text-sm font-medium text-primary-foreground transition-transform duration-200 hover:-translate-y-px active:scale-[0.98] sm:inline-flex"
					>
						Schedule a demo
						<ArrowUpRight className="h-4 w-4" strokeWidth={2} />
					</Link>
					<button
						type="button"
						aria-label="Toggle menu"
						aria-expanded={open}
						onClick={() => setOpen((v) => !v)}
						className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border md:hidden"
					>
						{open ? <X className="h-5 w-5" strokeWidth={1.8} /> : <Menu className="h-5 w-5" strokeWidth={1.8} />}
					</button>
				</div>
			</div>

			{open && (
				<nav className="flex flex-col gap-1 border-t border-border bg-background px-5 py-4 md:hidden">
					{navItems.map((item) => (
						<NavLink
							key={item.to}
							to={item.to}
							end={item.to === '/'}
							onClick={() => setOpen(false)}
							className={({ isActive }) =>
								`rounded-sm px-3 py-2.5 text-sm ${isActive ? 'bg-secondary text-foreground' : 'text-muted-foreground'}`
							}
						>
							{item.label}
						</NavLink>
					))}
					<Link
						to="/contact"
						onClick={() => setOpen(false)}
						className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-primary px-4 text-sm font-medium text-primary-foreground"
					>
						Schedule a demo
						<ArrowUpRight className="h-4 w-4" strokeWidth={2} />
					</Link>
				</nav>
			)}
		</header>
	);
}
