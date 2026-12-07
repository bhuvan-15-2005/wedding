THE ROYAL WEDDING — BACKGROUND MUSIC PLACEHOLDER
=================================================

To use your own royalty-free Indian wedding instrumental track:

1. Copy your MP3 file into this folder and name it:
   royal-wedding-theme.mp3

2. Open `src/config/weddingConfig.js` and update:
   music: {
     trackTitle: 'Your Track Name',
     audioFile: '/assets/music/royal-wedding-theme.mp3',
     useCustomAudioFile: true,
     defaultVolume: 0.45,
   }

By default (`useCustomAudioFile: false`), the invitation plays an original,
royalty-free Indian classical instrumental (Raga Yaman tanpura drone and
plucked sitar/santoor phrases) synthesized locally via Web Audio API so the
template works immediately with zero external audio dependencies.
