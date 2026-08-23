import React from 'react';

const stats = [
	{ l: 'Total Locations', v: '1,340', d: '+12%', up: true },
	{ l: 'Total Robots', v: '48', d: '-0.4%', up: false },
	{ l: 'Total Distance', v: '4,158 km', d: '+23%', up: true },
];

const week = [
	{ d: 'Mon', h: 78 },
	{ d: 'Tue', h: 42 },
	{ d: 'Wed', h: 70 },
	{ d: 'Thu', h: 30 },
	{ d: 'Fri', h: 52 },
	{ d: 'Sat', h: 64 },
	{ d: 'Sun', h: 74 },
];

export default function FleetAnalytics({ className = '' }) {
	return (
		<div className={`rounded-sm border border-border bg-background p-6 ${className}`}>
			<div className="grid grid-cols-3 gap-3">
				{stats.map((s) => (
					<div key={s.l} className="rounded-sm border border-border bg-secondary/50 px-3 py-3">
						<p className="text-[10px] uppercase tracking-[0.08em] text-muted-foreground">{s.l}</p>
						<div className="mt-1.5 flex items-baseline gap-1.5">
							<span className="font-display text-lg font-semibold tracking-tight">{s.v}</span>
							<span className={`text-[10px] font-medium ${s.up ? 'text-emerald-600' : 'text-destructive'}`}>{s.d}</span>
						</div>
					</div>
				))}
			</div>

			<div className="mt-6 flex items-end justify-between gap-2.5" style={{ height: '92px' }}>
				{week.map((w) => (
					<div key={w.d} className="flex flex-1 flex-col items-center gap-2">
						<div className="flex h-16 w-full items-end">
							<div
								className="w-full rounded-full bg-primary/80"
								style={{ height: `${w.h}%` }}
							/>
						</div>
						<span className="text-[9px] uppercase tracking-[0.05em] text-muted-foreground">{w.d}</span>
					</div>
				))}
			</div>

			<div className="mt-6 border-t border-border pt-5">
				<div className="flex items-center justify-between">
					<p className="text-[11px] uppercase tracking-[0.1em] text-muted-foreground">Fleet usage trend</p>
					<span className="rounded-sm bg-primary px-2 py-0.5 text-[10px] font-medium text-primary-foreground">Yearly</span>
				</div>
				<svg viewBox="0 0 300 60" className="mt-3 w-full" preserveAspectRatio="none">
					<defs>
						<linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.25" />
							<stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
						</linearGradient>
					</defs>
					<path
						d="M0,42 C20,15 35,15 50,32 C65,50 80,55 95,40 C115,20 130,8 150,10 C170,12 185,30 205,26 C225,22 240,5 260,4 C275,3 288,8 300,6 L300,60 L0,60 Z"
						fill="url(#trendFill)"
					/>
					<path
						d="M0,42 C20,15 35,15 50,32 C65,50 80,55 95,40 C115,20 130,8 150,10 C170,12 185,30 205,26 C225,22 240,5 260,4 C275,3 288,8 300,6"
						fill="none"
						stroke="hsl(var(--primary))"
						strokeWidth="2"
					/>
				</svg>
			</div>
		</div>
	);
}
