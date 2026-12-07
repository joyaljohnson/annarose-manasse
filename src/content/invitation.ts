import type { Invitation } from '../lib/letterTypes';

// The wedding invitation, shown to every guest at the site's home page.
// The repository is public, so everything here is public too.
//
// TODO before sharing: every event below is a PLACEHOLDER (dates, times, venues, map links,
// vibe and dress code). Replace them with the real details. `npm test` checks this file.

export const invitation: Invitation = {
  bride: 'Annarose',
  groom: 'Manasse',
  fontId: 'parisienne',
  cover: {
    intro: 'Together with their families',
    invite: 'request the pleasure of your company as they celebrate their marriage',
  },
  chapters: [
    {
      id: 'betrothal',
      number: 1,
      title: 'The Betrothal',
      theme: 'pearl',
      icon: 'ring',
      events: [
        {
          date: '2027-01-02',
          time: '17:00',
          venueName: 'Venue to be announced',
          mapsUrl: 'https://maps.google.com/',
        },
      ],
      vibe: 'Warm and intimate',
      dressCode: 'Shades of white',
    },
    {
      id: 'wedding',
      number: 2,
      title: 'The Wedding',
      theme: 'jewel',
      icon: 'bible',
      events: [
        {
          label: 'Holy Matrimony',
          date: '2027-01-09',
          time: '11:00',
          venueName: 'Church to be announced',
          mapsUrl: 'https://maps.google.com/',
        },
      ],
      vibe: 'Faith and forever',
      dressCode: 'Any bright colour except red',
    },
    {
      id: 'reception',
      number: 3,
      title: 'The Reception',
      theme: 'gold',
      icon: 'sunset',
      events: [
        {
          date: '2027-01-09',
          time: '18:30',
          venueName: 'Venue to be announced',
          mapsUrl: 'https://maps.google.com/',
        },
      ],
      vibe: 'An evening of celebration',
      dressCode: 'Shades of gold',
    },
  ],
};
