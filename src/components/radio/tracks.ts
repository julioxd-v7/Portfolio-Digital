/*
  Faixas da JULIO FM. A reprodução usa o player oficial do Spotify (iFrame API),
  então a música toca a partir da fonte licenciada, sem arquivos de áudio no site.
  Para trocar uma faixa, troque o `uri` pelo link "Compartilhar → Copiar link da música"
  do Spotify (o trecho depois de /track/).
*/
export type RadioTheme = "day" | "night";

export interface RadioTrack {
  station: string;
  title: string;
  artist: string;
  uri: string;
  disc: string;
  freq: string;
}

export const tracks: Record<RadioTheme, RadioTrack> = {
  day: {
    station: "Ascension Radio",
    title: "HIGHEST IN THE ROOM",
    artist: "Travis Scott",
    uri: "spotify:track:3eekarcy7kvN4yt5ZFzltW",
    disc: "/assets/radio/disc-day.webp",
    freq: "97.7",
  },
  night: {
    station: "Currents Radio",
    title: "The Less I Know the Better",
    artist: "Tame Impala",
    uri: "spotify:track:6K4t31amVTZDgR3sKmwUJJ",
    disc: "/assets/radio/disc-night.webp",
    freq: "101.5",
  },
};
