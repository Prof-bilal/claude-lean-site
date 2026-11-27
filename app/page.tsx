import CopyButton from "./CopyButton";
import Reveal from "./Reveal";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const repo = "https://github.com/Prof-bilal/claude-lean";
const install = [
  "claude plugin marketplace add Prof-bilal/claude-lean",
  "claude plugin install lean@claude-lean",
];

export default function Home() {
  return (
    <main>
      <Reveal />
      <div className="glow" aria-hidden="true" />

      <header className="hero">
        <img className="logo" src={`${base}/icon.png`} alt="" width={112} height={112} />
        <p className="eyebrow">A free Claude Code plugin</p>
        <h1>
          Claude, but <span className="green">lean</span>.
        </h1>
        <p className="lede">
          Loads MCP servers only when a tool needs them, puts idle Claude desktop chats to sleep, and keeps heavy
          builds from freezing your machine.
        </p>
        <div className="actions">
          <a className="button primary" href={repo}>
            View on GitHub
          </a>
          <a className="button" href="#install">
            Install
          </a>
        </div>
      </header>

      <section className="memory" data-reveal>
        <p className="eyebrow">MCP servers, per chat, before any tool is called</p>
        <p className="big">
          <span data-count="38" data-from="346">
            346
          </span>{" "}
          MB
        </p>
        <div className="track" aria-hidden="true">
          <div className="fill shrink" />
        </div>
        <p className="note">Three servers took 346 MB in every chat. With lean they start on first use: 38 MB.</p>
      </section>

      <section className="cards">
        <article className="card" data-reveal>
          <div className="art lazy" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <h2>MCP servers on demand</h2>
          <p>
            One small gateway lists every tool. The real server starts on the first call and stops after 10 idle
            minutes. Terminal and desktop.
          </p>
        </article>
        <article className="card" data-reveal>
          <div className="art sleep" aria-hidden="true">
            <span>z</span>
            <span>z</span>
            <span>z</span>
          </div>
          <h2>Idle chats sleep</h2>
          <p>
            Claude desktop chats idle for 15 minutes are stopped, freeing about 312 MB each in our test. History stays
            on disk, and the chat wakes when you open it.
          </p>
        </article>
        <article className="card" data-reveal>
          <div className="art cpu" aria-hidden="true">
            <span />
          </div>
          <h2>Builds that don&rsquo;t freeze</h2>
          <p>
            Run a heavy command with <code>lean-safe</code> and the rest of your machine stays responsive. Or lower a
            busy chat with <code>/lean:low</code>.
          </p>
        </article>
      </section>

      <section className="bench" data-reveal>
        <h2>Benchmarks</h2>
        <p className="note">One Linux machine, 12 threads, 7.2 GB RAM. Medians of 3 runs.</p>

        <h3>Memory for 3 MCP servers (lower is better)</h3>
        <Bar label="Without lean" value="346 MB" width={100} />
        <Bar label="With lean" value="38 MB" width={11} good />

        <h3>A fixed task while the CPU is fully loaded (lower is better)</h3>
        <Bar label="Machine idle" value="0.46 s" width={41} muted />
        <Bar label="Heavy load" value="1.11 s" width={100} />
        <Bar label="Load in lean-safe" value="0.69 s" width={62} good />

        <p className="note">
          The trade-off: the heavy load itself runs 41% slower in <code>lean-safe</code>. The first call to each MCP
          server takes 1.4–2.8 s to start it. The CPU load is synthetic, not a real build.
        </p>
      </section>

      <section className="install" id="install" data-reveal>
        <h2>Install</h2>
        {install.map((command) => (
          <div className="command" key={command}>
            <code>{command}</code>
            <CopyButton text={command} />
          </div>
        ))}
        <p className="note">
          Then open a new chat. Run <code>/lean:import</code> to move your MCP servers behind lean, and{" "}
          <code>/lean:restore</code> before uninstalling. Linux, Python 3, and systemd for <code>lean-safe</code>.
        </p>
      </section>

      <footer>
        <a href={repo}>GitHub</a>
        <span>MIT license</span>
        <span>Early version, tested on one Linux machine. Feedback welcome.</span>
      </footer>
    </main>
  );
}

function Bar({
  label,
  value,
  width,
  good = false,
  muted = false,
}: {
  label: string;
  value: string;
  width: number;
  good?: boolean;
  muted?: boolean;
}) {
  return (
    <div className="bar">
      <span className="label">{label}</span>
      <span className="track">
        <span className={`fill grow${good ? " good" : ""}${muted ? " muted" : ""}`} style={{ width: `${width}%` }} />
      </span>
      <span className="value">{value}</span>
    </div>
  );
}
