/* Carregador mínimo do Spotify iFrame API (player oficial). Só é baixado quando o visitante interage com a rádio. */

export interface SpotifyController {
  loadUri(uri: string): void;
  play(): void;
  pause(): void;
  resume(): void;
  togglePlay(): void;
  destroy(): void;
  addListener(event: "ready" | "playback_update", cb: (e: { data: { isPaused: boolean; isBuffering?: boolean; position: number; duration: number } }) => void): void;
}
interface SpotifyIFrameAPI {
  createController(el: HTMLElement, opts: { uri: string; width?: string | number; height?: string | number }, cb: (c: SpotifyController) => void): void;
}
declare global {
  interface Window { onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void; __spotifyApi?: Promise<SpotifyIFrameAPI> }
}

export function loadSpotify(): Promise<SpotifyIFrameAPI> {
  if (window.__spotifyApi) return window.__spotifyApi;
  window.__spotifyApi = new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error("spotify timeout")), 12000);
    window.onSpotifyIframeApiReady = (api) => { clearTimeout(timer); resolve(api); };
    const s = document.createElement("script");
    s.src = "https://open.spotify.com/embed/iframe-api/v1";
    s.async = true;
    s.onerror = () => { clearTimeout(timer); window.__spotifyApi = undefined; reject(new Error("spotify blocked")); };
    document.body.appendChild(s);
  });
  return window.__spotifyApi;
}
