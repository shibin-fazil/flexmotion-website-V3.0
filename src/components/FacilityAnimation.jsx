import React from 'react';

const LOOP_PATH = 'M110,200 L655,200 L655,310 L110,310 Z';

function Robot({ begin, color }) {
	return (
		<g>
			<rect x="-11" y="-11" width="22" height="22" rx="6" fill={color} />
			<rect x="-6" y="-6" width="12" height="7" rx="2" fill="white" fillOpacity="0.85" />
			<path d="M11,-3 L18,0 L11,3 Z" fill={color} />
			<animateMotion dur="11s" begin={begin} repeatCount="indefinite" rotate="auto" path={LOOP_PATH} />
		</g>
	);
}

export default function FacilityAnimation({ className = '' }) {
	return (
		<div className={`overflow-hidden rounded-sm border border-border bg-secondary ${className}`}>
			<svg viewBox="0 0 800 480" className="h-full w-full">
				<rect x="1" y="1" width="798" height="478" rx="8" fill="hsl(var(--background))" />
				<rect x="20" y="20" width="760" height="440" rx="4" fill="none" stroke="hsl(var(--border))" strokeWidth="1.5" />

				{/* corridor band */}
				<rect x="90" y="185" width="590" height="140" fill="hsl(var(--secondary))" opacity="0.6" />
				<path d={LOOP_PATH} fill="none" stroke="hsl(var(--border))" strokeWidth="1.5" strokeDasharray="3 5" />

				{/* Reception desk */}
				<g>
					<rect x="40" y="70" width="140" height="60" rx="4" fill="hsl(var(--secondary))" stroke="hsl(var(--border))" strokeWidth="1.5" />
					<rect x="40" y="118" width="140" height="14" rx="3" fill="hsl(var(--primary))" opacity="0.85" />
					<rect x="150" y="80" width="20" height="16" rx="2" fill="hsl(var(--primary))" opacity="0.5" />
					<text x="110" y="150" textAnchor="middle" fontSize="11" fontWeight="600" letterSpacing="0.05em" fill="hsl(var(--muted-foreground))">RECEPTION</text>
				</g>

				{/* Room doors */}
				{[
					{ x: 230, n: '101' },
					{ x: 340, n: '102' },
					{ x: 450, n: '103' },
					{ x: 560, n: '104' },
				].map((room) => (
					<g key={room.n}>
						<rect x={room.x} y="70" width="60" height="60" rx="3" fill="hsl(var(--background))" stroke="hsl(var(--border))" strokeWidth="1.5" />
						<rect x={room.x + 8} y="78" width="44" height="44" rx="2" fill="none" stroke="hsl(var(--border))" strokeWidth="1.2" />
						<circle cx={room.x + 42} cy="100" r="2" fill="hsl(var(--accent))" />
						<text x={room.x + 30} y="150" textAnchor="middle" fontSize="10" fontWeight="600" fill="hsl(var(--muted-foreground))">{room.n}</text>
					</g>
				))}

				{/* Entrance */}
				<g>
					<rect x="40" y="345" width="100" height="70" rx="3" fill="hsl(var(--background))" stroke="hsl(var(--border))" strokeWidth="1.5" />
					<line x1="90" y1="345" x2="90" y2="415" stroke="hsl(var(--border))" strokeWidth="1.2" />
					<path d="M90,350 A60,60 0 0,1 135,410" fill="none" stroke="hsl(var(--border))" strokeWidth="1" strokeDasharray="2 4" />
					<path d="M50,350 A60,60 0 0,0 85,410" fill="none" stroke="hsl(var(--border))" strokeWidth="1" strokeDasharray="2 4" />
					<text x="90" y="435" textAnchor="middle" fontSize="11" fontWeight="600" letterSpacing="0.05em" fill="hsl(var(--muted-foreground))">ENTRANCE</text>
				</g>

				{/* Charging station */}
				<g>
					<rect x="610" y="345" width="120" height="70" rx="6" fill="hsl(var(--primary))" opacity="0.08" stroke="hsl(var(--primary))" strokeWidth="1.5" />
					<circle cx="670" cy="380" r="20" fill="hsl(var(--background))" stroke="hsl(var(--primary))" strokeWidth="1.5" />
					<path d="M674,368 L662,384 L669,384 L666,394 L680,376 L672,376 Z" fill="hsl(var(--accent))" />
					<text x="670" y="435" textAnchor="middle" fontSize="11" fontWeight="600" letterSpacing="0.05em" fill="hsl(var(--muted-foreground))">CHARGING</text>
				</g>

				{/* Robots traveling the corridor loop */}
				<Robot begin="0s" color="hsl(var(--primary))" />
				<Robot begin="-3.7s" color="hsl(var(--accent))" />
				<Robot begin="-7.3s" color="hsl(var(--primary))" />
			</svg>
		</div>
	);
}
