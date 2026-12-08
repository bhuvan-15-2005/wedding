# The Royal Wedding — Cinematic 3D Digital Invitation (Template 01 of 12)

A luxury, mobile-first Indian wedding digital invitation featuring a 3D royal maroon velvet envelope with wax-seal animation, an interactive Three.js Rajasthani palace entrance with opening golden doors, couple portraits, formal invitation patrika, 5-ceremony itinerary, live countdown timer, Google Maps venue directions, WhatsApp RSVP, and background Indian classical instrumental music.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Personalizing This Invitation

### 1. Edit Wedding Details
All couple names, parents' names, wedding date/time, venue address, Google Maps links, itinerary events, WhatsApp number, and music settings live in one central file:

- `src/config/weddingConfig.js`

### 2. Replace Couple Photographs
Replace these two files while keeping the exact filenames (or update paths in `weddingConfig.js`):

- `public/assets/couple/bride.jpg`
- `public/assets/couple/groom.jpg`

### 3. Replace Background Music (Optional)
By default, an original royalty-free Indian classical instrumental (Raga Yaman tanpura & plucked sitar) begins automatically when a visitor opens the invitation.

To use your own royalty-free MP3 file:
1. Place your audio file at `public/assets/music/royal-wedding-theme.mp3`.
2. In `src/config/weddingConfig.js`, set `music.useCustomAudioFile` to `true`.

### 4. RSVP Mode
The RSVP section validates guest details on the frontend and prepares a pre-filled WhatsApp RSVP message sent directly to the host's configured `rsvp.whatsappNumber`. No backend database is active by default; connect a backend API or database endpoint in `src/components/RSVP.tsx` if you also wish to store responses server-side.

