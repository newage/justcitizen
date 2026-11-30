const root = document.querySelector<HTMLElement>('[data-player]');
const q = <T extends Element>(sel: string) => root!.querySelector<T>(sel)!;

if (root) {
  const audio = q<HTMLAudioElement>('[data-p-audio]');
  const toggle = q<HTMLButtonElement>('[data-p-toggle]');
  const seek = q<HTMLInputElement>('[data-p-seek]');
  const bars = Array.from(q('[data-p-wave]').children) as HTMLElement[];
  const playIcon = q('[data-p-play]');
  const pauseIcon = q('[data-p-pause]');
  const label = q('[data-p-label]');
  const now = q('[data-p-now]');
  const total = q('[data-p-total]');

  const fmt = (x: number) => {
    if (!x || !isFinite(x)) return '0:00';
    return `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
  };

  const render = () => {
    const playing = !audio.paused;
    playIcon.toggleAttribute('hidden', playing);
    pauseIcon.toggleAttribute('hidden', !playing);
    toggle.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    label.textContent = playing ? 'Now playing ▸' : 'Featured track';
    const p = audio.duration ? audio.currentTime / audio.duration : 0;
    seek.value = String(Math.round(p * 1000));
    bars.forEach((b, i) => (b.style.background = (i + 0.5) / bars.length <= p ? '#D4FF3A' : '#3A3740'));
    now.textContent = fmt(audio.currentTime);
    total.textContent = fmt(audio.duration);
  };

  const enable = () => {
    const has = audio.hasAttribute('src');
    toggle.disabled = !has;
    seek.disabled = !has;
  };

  toggle.addEventListener('click', () => {
    if (audio.paused) void audio.play();
    else audio.pause();
  });
  seek.addEventListener('input', () => {
    if (audio.duration) audio.currentTime = (Number(seek.value) / 1000) * audio.duration;
    render();
  });
  audio.addEventListener('play', render);
  audio.addEventListener('pause', render);
  audio.addEventListener('timeupdate', render);
  audio.addEventListener('loadedmetadata', render);
  audio.addEventListener('ended', () => {
    audio.pause();
    audio.currentTime = 0;
    render();
  });

  const tagStyle = "border-radius: 999px; padding: 6px 12px; font-family: 'Space Mono', monospace; font-size: 12px";

  const show = (card: HTMLElement) => {
    const d = card.dataset;
    q('[data-p-title]').textContent = d.title ?? '';
    q('[data-p-meta]').textContent = d.meta ?? '';
    const cover = root.querySelector<HTMLImageElement>('[data-p-cover]');
    if (cover && d.cover) {
      cover.src = d.cover;
      cover.alt = `${d.title} cover art`;
    }
    const tags = q('[data-p-tags]');
    tags.replaceChildren(
      ...(JSON.parse(d.tags ?? '[]') as string[]).map((t) => {
        const el = document.createElement('span');
        el.className = 'lg';
        el.setAttribute('style', tagStyle);
        el.textContent = t;
        return el;
      }),
    );
    const suno = q<HTMLAnchorElement>('[data-p-suno]');
    suno.hidden = !d.suno;
    if (d.suno) suno.href = d.suno;
  };

  document.querySelectorAll<HTMLElement>('[data-track]').forEach((card) => {
    if (!card.dataset.audio) return; // без аудіо — звичайний лінк на Suno
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const src = card.dataset.audio!;
      if (!audio.src.endsWith(src)) {
        audio.pause();
        audio.src = src;
        show(card);
        enable();
      }
      void audio.play();
      root.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });

  enable();
  render();
}
