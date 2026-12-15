const heroVideo = document.querySelector('.hero__video');
const heroFallback = document.querySelector('.hero__fallback');

if (heroVideo && heroFallback) {
  const showFallback = () => { heroFallback.hidden = false; };
  const hideFallback = () => { heroFallback.hidden = true; };

  // Keep the designed fallback visible until the local video actually plays.
  heroVideo.addEventListener('playing', hideFallback);
  heroVideo.addEventListener('error', showFallback);
  heroVideo.addEventListener('stalled', showFallback);
  heroVideo.addEventListener('abort', showFallback);

  const playAttempt = heroVideo.play();
  if (playAttempt && typeof playAttempt.catch === 'function') {
    playAttempt.catch(showFallback);
  }
}
