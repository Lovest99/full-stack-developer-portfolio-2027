interface ProjectDiagramProps {
  type: 'pipeline' | 'edge-auth';
}

export function ProjectDiagram({ type }: ProjectDiagramProps) {
  if (type === 'pipeline') {
    return (
      <div className="w-full h-full bg-slate-50 border-b border-slate-200 p-6 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>ARROW IPC STREAM</span>
          <span className="tabular-nums text-[#2563EB]">115k msg/s</span>
        </div>

        <svg
          viewBox="0 0 420 140"
          className="w-full h-36 my-2"
          role="img"
          aria-label="Zero-copy Arrow IPC to Parquet ingestion pipeline schematic"
        >
          <defs>
            <pattern id="grid-pipe" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="420" height="140" fill="url(#grid-pipe)" rx="6" />

          {/* Connectors */}
          <line x1="108" y1="70" x2="152" y2="70" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="258" y1="70" x2="302" y2="70" stroke="#2563EB" strokeWidth="1.75" />

          {/* Node 1 */}
          <rect x="18" y="42" width="90" height="56" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <text x="63" y="66" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Ingest Edge
          </text>
          <text x="63" y="83" textAnchor="middle" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Rust / gRPC
          </text>

          {/* Node 2 */}
          <rect x="152" y="34" width="106" height="72" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="205" y="64" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Arrow Batcher
          </text>
          <text x="205" y="82" textAnchor="middle" fill="#2563EB" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Zstd · 5s ring
          </text>

          {/* Node 3 */}
          <rect x="302" y="42" width="100" height="56" rx="6" fill="#0F172A" stroke="#0F172A" strokeWidth="1.2" />
          <text x="352" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Parquet Sink
          </text>
          <text x="352" y="83" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            ClickHouse
          </text>
        </svg>

        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>ZERO-ALLOCATION BUFFER</span>
          <span className="tabular-nums">-70% COMPUTE</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-slate-900 text-slate-200 border-b border-slate-800 p-6 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>34 GLOBAL EDGE POPS</span>
        <span className="tabular-nums text-sky-400">7.4ms P99</span>
      </div>

      <svg
        viewBox="0 0 420 140"
        className="w-full h-36 my-2"
        role="img"
        aria-label="Global edge session verification and Bloom filter revocation mesh"
      >
        <defs>
          <pattern id="grid-auth" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#1E293B"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="420" height="140" fill="url(#grid-auth)" rx="6" />

        <line x1="112" y1="70" x2="162" y2="70" stroke="#38BDF8" strokeWidth="1.5" />
        <line x1="258" y1="54" x2="306" y2="42" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="258" y1="86" x2="306" y2="98" stroke="#38BDF8" strokeWidth="1.5" />

        <rect x="20" y="42" width="92" height="56" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.2" />
        <text x="66" y="66" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          WebAuthn
        </text>
        <text x="66" y="83" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Ed25519 JWT
        </text>

        <rect x="162" y="38" width="96" height="64" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="210" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Edge Verify
        </text>
        <text x="210" y="83" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Bloom Delta
        </text>

        <rect x="306" y="20" width="94" height="42" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.2" />
        <text x="353" y="45" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontWeight="500" fontFamily="Plus Jakarta Sans, sans-serif">
          PubSub Sync
        </text>

        <rect x="306" y="78" width="94" height="42" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.2" />
        <text x="353" y="103" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontWeight="500" fontFamily="Plus Jakarta Sans, sans-serif">
          Core Origin
        </text>
      </svg>

      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>ED25519 STATELESS VERIFY</span>
        <span className="tabular-nums">0.4s REVOCATION</span>
      </div>
    </div>
  );
}
