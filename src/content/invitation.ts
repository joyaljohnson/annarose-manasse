import type { Invitation } from '../lib/letterTypes';

// The wedding invitation, shown to every guest at the site's home page.
// The repository is public, so everything here is public too.
// `npm test` checks this file.

export const invitation: Invitation = {
  bride: 'Annarose',
  groom: 'Manasse',
  brideDetails: {
    fullName: 'Anna Rose Paul',
    parents: 'D/O CA Pauly and Shaija Pauly',
    home: 'Chettungal House, Ayroor',
  },
  groomDetails: {
    fullName: 'Manasse Sunny',
    parents: 'S/O Sunny and Gracy',
    home: 'Kaithavalappil House',
  },
  fontId: 'parisienne',
  cover: {
    verse: {
      text: 'I have found the one whom my soul loves.',
      reference: 'Song of Songs 3:4',
    },
    intro: 'Together with their families',
    invite: 'request the pleasure of your company as they celebrate their marriage',
  },
  chapters: [
    {
      id: 'ch1',
      number: 1,
      title: 'Maduram vepp',
      theme: 'pearl',
      events: [
        {
          date: '2026-12-25',
          time: '18:30',
          venueName: 'My sweet home',
          mapsUrl: 'https://maps.app.goo.gl/W6GQpP2basVFxs9aA',
        },
      ],
    },
    {
      id: 'ch2',
      number: 2,
      title: 'Betrothal',
      theme: 'jewel',
      events: [
        {
          label: 'Ceremony',
          date: '2026-12-27',
          time: '15:00',
          venueName: "St. Antony's Church, Ayroor",
          mapsUrl: 'https://maps.app.goo.gl/9pLsiWZ1MvfzBZc27',
        },
        {
          label: 'Evening',
          date: '2026-12-27',
          time: '19:00',
          venueName: 'Adlux International Convention Centre, Karukutty',
          mapsUrl: 'https://maps.app.goo.gl/KbvpFx7PzDj17QhKA',
        },
      ],
    },
    {
      id: 'ch3',
      number: 3,
      title: 'English Ceremony & Evening Revelry',
      theme: 'gold',
      events: [
        {
          date: '2027-01-04',
          time: '16:00',
          venueName: 'Riveria Portico, Manjaly',
          mapsUrl: 'https://maps.app.goo.gl/DFafWHWf9P5ja4RQA',
        },
      ],
    },
    {
      id: 'ch4',
      number: 4,
      title: 'The Church Wedding',
      theme: 'pastel-metallic',
      events: [
        {
          label: 'Blessing',
          date: '2027-01-06',
          time: null,
          venueName: 'St. Thomas Forane Church, Ambazhakad',
          mapsUrl: 'https://maps.app.goo.gl/z1o2FkyqUTpKjG6S7',
        },
        {
          label: 'Evening function',
          date: '2027-01-06',
          time: null,
          timeNote: 'Evening function',
          venueName: 'Parekkat Exhibition and Convention Centre, Mala',
          mapsUrl: 'https://maps.app.goo.gl/GMe3dNhPF2bUtpBZ6',
        },
      ],
    },
  ],
  closing: {
    note: 'Your presence is the greatest gift we could ask for. We can’t wait to celebrate this new chapter with you.',
    signoff: 'With love,',
  },
};
