import { useEffect, useState } from 'react';
import { RESUME_URL, SOCIALS } from '../constants';

const REVEAL_MIN_DELAY_MS = 250;
const FONT_WAIT_CAP_MS = 400;

export const Hero = () => {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let minTimer: number | undefined;
    let capTimer: number | undefined;

    const minDelay = new Promise<void>((resolve) => {
      minTimer = window.setTimeout(resolve, REVEAL_MIN_DELAY_MS);
    });

    // Wait briefly for webfonts so the headline doesn't reflow mid-reveal, but cap the wait.
    const fontsSettled = document.fonts?.ready
      ? Promise.race([
          document.fonts.ready.catch(() => undefined),
          new Promise<void>((resolve) => {
            capTimer = window.setTimeout(resolve, FONT_WAIT_CAP_MS);
          }),
        ])
      : Promise.resolve();

    Promise.all([minDelay, fontsSettled]).then(() => {
      if (!cancelled) setRevealed(true);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(minTimer);
      window.clearTimeout(capTimer);
    };
  }, []);

  return (
    <section id="home" data-section="home" className="bg-concrete">
      <div className="mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-36 sm:px-8 lg:pb-24">
        <p className="mb-6 max-w-xl font-display text-base font-semibold text-slate">
          Arindam Sharma, AI software engineer at{' '}
          <a href="https://deepklarity.com/" target="_blank" rel="noopener noreferrer">
            DeepKlarity
          </a>
        </p>

        <h1 className="max-w-5xl text-[clamp(2.75rem,8.5vw,7rem)] font-extrabold leading-[0.98]">
          Building{' '}
          <span className="redact" data-reveal={revealed}>
            secure systems
          </span>{' '}
          and scalable full-stack applications.
        </h1>

        <div className="mt-12 grid gap-8 md:grid-cols-[minmax(0,34rem)_1fr] md:items-end">
          <p>
            I hunt for security vulnerabilities and contribute to open-source projects in my free time. My
            projects have real impact and one of them won a university award and was selected for patent filing.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-display font-semibold md:justify-end">
            <li>
              <a href="#projects" className="link-plain">
                See my work
              </a>
            </li>
            <li>
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="link-plain">
                Read my resume
              </a>
            </li>
            {SOCIALS.filter((s) => s.label !== 'Email').map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-plain">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
