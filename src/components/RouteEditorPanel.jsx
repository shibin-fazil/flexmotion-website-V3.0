import React from 'react';
import { GitBranch, MapPin, MousePointer2, Route as RouteIcon, Square, Timer, Bot } from 'lucide-react';

const tools = [
	{ icon: MousePointer2, label: 'Select' },
	{ icon: MapPin, label: 'Destination' },
	{ icon: Square, label: 'Obstacle' },
	{ icon: RouteIcon, label: 'Path' },
	{ icon: Timer, label: 'Queue' },
	{ icon: Bot, label: 'Robot' },
];

const waypoints = [
	{ x: 22, y: 22, color: 'hsl(var(--accent))' },
	{ x: 55, y: 22 },
	{ x: 88, y: 22 },
	{ x: 22, y: 55, color: '#e0447a' },
	{ x: 55, y: 55 },
	{ x: 88, y: 55 },
	{ x: 121, y: 55 },
	{ x: 55, y: 88 },
	{ x: 88, y: 88 },
	{ x: 121, y: 88 },
];

export default function RouteEditorPanel({ className = '' }) {
	return (
		<div className={`overflow-hidden rounded-sm border border-border bg-background ${className}`}>
			<div className="flex">
				<div className="w-32 shrink-0 space-y-1 border-r border-border bg-secondary/60 p-3">
					{tools.map((t) => (
						<div key={t.label} className="flex items-center gap-2 rounded-sm border border-border bg-background px-2 py-1.5">
							<t.icon className="h-3.5 w-3.5 text-primary" strokeWidth={1.8} />
							<span className="text-[10px] font-medium text-muted-foreground">{t.label}</span>
						</div>
					))}
				</div>
				<div className="flex flex-1 items-center justify-center bg-secondary/30 p-6">
					<svg viewBox="0 0 150 115" className="w-full max-w-[220px]">
						<path d="M8,8 H142 V70 H100 V107 H8 Z" fill="none" stroke="hsl(var(--border))" strokeWidth="2" />
						<path d="M8,8 H142 V70 H100 V107 H8 Z" fill="hsl(var(--primary))" fillOpacity="0.06" />
						<line x1="22" y1="22" x2="121" y2="88" stroke="hsl(var(--accent))" strokeWidth="1" strokeDasharray="2 3" opacity="0.5" />
						{waypoints.map((w, i) => (
							<circle
								key={`${w.x}-${w.y}`}
								cx={w.x}
								cy={w.y}
								r={w.color ? 4.5 : 3.5}
								fill={w.color ? 'white' : 'hsl(var(--background))'}
								stroke={w.color ?? 'hsl(var(--primary))'}
								strokeWidth="2"
							/>
						))}
					</svg>
				</div>
			</div>
			<div className="border-t border-border px-4 py-3">
				<p className="text-xs text-muted-foreground">
					Drop destinations, obstacles, and charging queues on the floor map &mdash; Motion Galaxy replans every robot&rsquo;s route instantly.
				</p>
			</div>
		</div>
	);
}
