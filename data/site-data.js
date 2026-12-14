(function () {
  "use strict";

  const PREFIX = (typeof window !== "undefined" && window.LUCAS_ASSET_PREFIX) ? window.LUCAS_ASSET_PREFIX : "";

  const LUCAS_DATA = {
    brand: {
      name: "LUCAS SAVES!",
      tagline: "Chasing Excellence in Net",
      jersey: "95",
      intro:
        "My name is Lucas and this is my story. I am striving to become the best hockey goalie that I can be. I really enjoy making new friends and playing the sport that I love. Please follow me on my journey at www.LucasSaves.com.",
      logo: PREFIX + "assets/images/logo-lexington.jpg",
      favicon: PREFIX + "assets/images/favicon.jpg",
      heroPhotos: [
        {
          src: PREFIX + "assets/images/hero-edwardsville.jpg",
          caption: "JV Bulldog game in Edwardsville, IL",
        },
        {
          src: PREFIX + "assets/images/hero-nashville.jpg",
          caption: "At a tournament in Nashville, TN",
        },
        {
          src: PREFIX + "assets/images/carshield-spring-2025.jpg",
          caption: "Carshield AAA Spring League 2025",
        },
      ],
    },

    profile: {
      name: "Lucas Frey",
      age: "14",
      height: "5'6\"",
      weight: "145 lbs",
      hometown: "Highland, IL",
      position: "Goaltender",
      jersey: "#95",
      currentTeams: [
        "Affton Americans 16U A1",
        "Highland Bulldogs Hockey Club (Varsity & JV)",
      ],
      photo: PREFIX + "assets/images/about-lucas.jpg",
      paragraphs: [
        "For many, hockey is more than just a sport; it is a lifestyle defined by early mornings and high-intensity competition. While the ice rink is where I hone my discipline and teamwork, my life is balanced by a diverse array of interests that take me from the quiet of the woods to the digital battlefields of gaming and the roaring stands of Enterprise Center.",
        "The outdoors provides a necessary contrast to the fast-paced nature of hockey. When I am hunting or fishing, the objective shifts from physical speed to patient observation. Hunting requires a deep connection with the environment and a mastery of stealth, while fishing offers a meditative reprieve where success is measured by persistence. Similarly, trap shooting allows me to refine my hand-eye coordination and focus in a way that mirrors the precision needed for a perfect save, yet it remains a distinct discipline that demands its own brand of mental fortitude.",
        "When I am not in the woods or on the water, I often find relaxation and social connection through video games. Gaming serves as a modern competitive outlet, allowing me to strategize and solve problems in real time. It is a space where I can unwind while still engaging the competitive drive that hockey instilled in me. Whether playing solo or with friends, it offers a different kind of immersion that complements my physical hobbies.",
        "However, some of my most cherished moments occur when I step out of the player's role and into the role of a fan. Going to St. Louis Blues games with my father is a cornerstone of my sporting life. Sitting in the stands, I am able to appreciate the game from a different perspective, analyzing the professionals while sharing in the collective energy of the crowd. These outings are about more than just hockey; they are about the bond shared with my dad over a lifelong passion for the \"Note.\"",
        "In conclusion, while hockey is a central pillar of my identity, it is enriched by my love for the outdoors, my interest in gaming, and the time spent at Blues games with my father. These activities provide a well-rounded perspective on life, teaching me that whether I am on the ice, in a deer stand, or in the stands of an arena, there is always a new skill to master and a memory to be made.",
      ],
    },

    socials: [
      {
        id: "youtube",
        platform: "YouTube",
        cta: "Full Highlight Reels",
        handle: "@lucassaves",
        url: "https://www.youtube.com/@lucassaves",
        description:
          "My YouTube channel has the most content with full-length save videos plus my favorite saves in the Shorts section.",
      },
      {
        id: "shorts",
        platform: "YouTube Shorts",
        cta: "My Favorite Saves",
        handle: "@lucassaves/shorts",
        url: "https://www.youtube.com/@lucassaves/shorts",
        description:
          "Quick-hit highlight reel of top glove saves, breakaway stops, and tournament moments.",
      },
      {
        id: "tiktok",
        platform: "TikTok",
        cta: "Follow on TikTok",
        handle: "@lucas.saves.95",
        url: "https://www.tiktok.com/@lucas.saves.95",
        description:
          "My TikTok has many of the same save clips and highlights as my YouTube.",
      },
      {
        id: "instagram",
        platform: "Instagram",
        cta: "Follow on Instagram",
        handle: "@lucassaves_95",
        url: "https://www.instagram.com/lucassaves_95",
        description:
          "Photos from my hockey games and other fun things I get to do.",
      },
    ],

    stats: {
      club: "Affton Americans 16U A1",
      items: [
        { label: "Win / Loss / Tie", value: "1-1-0", shortLabel: "W-L-T" },
        { label: "YTD Save %", value: ".900", shortLabel: "SAVE %" },
        { label: "GAA", value: "4.5", shortLabel: "GAA" },
        { label: "YTD Shots Faced", value: "93", shortLabel: "SHOTS" },
        { label: "YTD Goals Allowed", value: "9", shortLabel: "GA" },
        { label: "Penalty Min", value: "0:00", shortLabel: "PIM" },
      ],
    },

    awards: [
      {
        year: "2024",
        badge: "2024 State Wars Awards",
        title: "Team Missouri Top Goalie Competition Winner",
        image: PREFIX + "assets/images/award-state-wars.jpg",
        description:
          "This was an international roller hockey goalie competition. I faced shooters from many states, Canada, Great Britain, & even Australia!",
      },
      {
        year: "2025",
        badge: "Yeti Series Champs",
        title: "2025 Yeti Series SmackDown Bantam Champion",
        image: PREFIX + "assets/images/award-yeti-series.jpg",
        description:
          "My Big Deke Energy spring team won this 14U tournament in St. Louis. I got a shutout in the championship game.",
      },
      {
        year: "2025",
        badge: "Team Marines Bantam Champs",
        title: "2025 Ice Wars Bantam Champion",
        image: PREFIX + "assets/images/award-ice-wars.jpg",
        description:
          "This is one of my favorite tournaments of the year. I had been trying for many years to win. It's held every spring in Wisconsin Dells. You are assigned a completely random team so you have to make friends fast and learn to play well with people you don't know.",
      },
      {
        year: "2025",
        badge: "FZS Kennel Keeper Award",
        title: "2025 FZS Bulldogs Kennel Keeper Award",
        image: PREFIX + "assets/images/award-fzs-kennel-keeper.jpg",
        description:
          "I received this award for having the highest save percentage (.905) not only for all of Fort Zumwalt South's hockey teams, but also for the entire state of Missouri in roller hockey!",
      },
    ],

    schedule: [
      {
        id: "hhs-bulldogs-varsity-game-11",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Bethalto",
        dateLabel: "Thu, Dec 10, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "6:45 PM – 8:15 PM",
        startISO: "2026-12-10T18:45:00-06:00",
        endISO: "2026-12-10T20:15:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "affton-16u-a1-game-8",
        team: "Affton 16U A1",
        teamKey: "affton",
        opponent: "Vs St. Peters Hockey Club",
        dateLabel: "Sat, Dec 12, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "3:50 PM – 5:20 PM",
        startISO: "2026-12-12T15:50:00-06:00",
        endISO: "2026-12-12T17:20:00-06:00",
        rink: "St. Peters Rec-Plex South",
        address: "5250 Mexico Rd, St Peters, MO 63376, USA",
      },
      {
        id: "hhs-bulldogs-jv-game-8",
        team: "HHS Bulldogs JV",
        teamKey: "jv",
        opponent: "Vs FBWTL",
        dateLabel: "Sat, Dec 12, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "7:45 PM – 9:15 PM",
        startISO: "2026-12-12T19:45:00-06:00",
        endISO: "2026-12-12T21:15:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "hhs-bulldogs-jv-game-6",
        team: "HHS Bulldogs JV",
        teamKey: "jv",
        opponent: "Vs Alton",
        dateLabel: "Sat, Dec 12, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "9:15 PM – 10:45 PM",
        startISO: "2026-12-12T21:15:00-06:00",
        endISO: "2026-12-12T22:45:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "hhs-bulldogs-jv-game-9",
        team: "HHS Bulldogs JV",
        teamKey: "jv",
        opponent: "Vs Edwardsville South",
        dateLabel: "Sun, Dec 13, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "5:30 PM – 7:00 PM",
        startISO: "2026-12-13T17:30:00-06:00",
        endISO: "2026-12-13T19:00:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-12",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Edwardsville",
        dateLabel: "Mon, Dec 14, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "8:15 PM – 9:45 PM",
        startISO: "2026-12-14T20:15:00-06:00",
        endISO: "2026-12-14T21:45:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "affton-16u-a1-game-12",
        team: "Affton 16U A1",
        teamKey: "affton",
        opponent: "Vs St. Louis Rockets",
        dateLabel: "Wed, Dec 16, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "8:30 PM – 10:00 PM",
        startISO: "2026-12-16T20:30:00-06:00",
        endISO: "2026-12-16T22:00:00-06:00",
        rink: "Affton Ice Rink",
        address: "10300 Gravois Rd, Affton, MO 63123, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-13",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Alton",
        dateLabel: "Thu, Dec 17, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "8:15 PM – 9:45 PM",
        startISO: "2026-12-17T20:15:00-06:00",
        endISO: "2026-12-17T21:45:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "hhs-bulldogs-jv-game-10",
        team: "HHS Bulldogs JV",
        teamKey: "jv",
        opponent: "Vs Bethalto",
        dateLabel: "Sat, Dec 19, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "9:00 PM – 10:30 PM",
        startISO: "2026-12-19T21:00:00-06:00",
        endISO: "2026-12-19T22:30:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "hhs-bulldogs-jv-game-11",
        team: "HHS Bulldogs JV",
        teamKey: "jv",
        opponent: "Vs Edwardsville North",
        dateLabel: "Sun, Dec 20, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "6:45 PM – 8:15 PM",
        startISO: "2026-12-20T18:45:00-06:00",
        endISO: "2026-12-20T20:15:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-14",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Collinsville",
        dateLabel: "Mon, Dec 21, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "8:15 PM – 9:45 PM",
        startISO: "2026-12-21T20:15:00-06:00",
        endISO: "2026-12-21T21:45:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "affton-16u-a1-game-9",
        team: "Affton 16U A1",
        teamKey: "affton",
        opponent: "Vs Affton Americans #1",
        dateLabel: "Wed, Dec 23, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "9:40 PM – 11:10 PM",
        startISO: "2026-12-23T21:40:00-06:00",
        endISO: "2026-12-23T23:10:00-06:00",
        rink: "Affton Ice Rink",
        address: "10300 Gravois Rd, Affton, MO 63123, USA",
      },
      {
        id: "hhs-bulldogs-jv-game-12",
        team: "HHS Bulldogs JV",
        teamKey: "jv",
        opponent: "Vs Granite City",
        dateLabel: "Sun, Dec 27, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "4:10 PM – 5:40 PM",
        startISO: "2026-12-27T16:10:00-06:00",
        endISO: "2026-12-27T17:40:00-06:00",
        rink: "Granite City Ice Rink",
        address: "2900 Benton St, Granite City, IL 62040, USA",
      },
      {
        id: "affton-16u-a1-game-10",
        team: "Affton 16U A1",
        teamKey: "affton",
        opponent: "Vs Decatur Flames",
        dateLabel: "Sat, Jan 2, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "12:00 PM – 1:30 PM",
        startISO: "2027-01-02T12:00:00-06:00",
        endISO: "2027-01-02T13:30:00-06:00",
        rink: "Affton Ice Rink",
        address: "10300 Gravois Rd, Affton, MO 63123, USA",
      },
      {
        id: "hhs-bulldogs-jv-game-13",
        team: "HHS Bulldogs JV",
        teamKey: "jv",
        opponent: "Vs Columbia",
        dateLabel: "Sat, Jan 2, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "8:45 PM – 10:15 PM",
        startISO: "2027-01-02T20:45:00-06:00",
        endISO: "2027-01-02T22:15:00-06:00",
        rink: "McKendree Metro Rec Plex",
        address: "205 Rec Plex Dr, O'Fallon, IL 62269, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-15",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs EAWR",
        dateLabel: "Mon, Jan 4, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "7:30 PM – 9:00 PM",
        startISO: "2027-01-04T19:30:00-06:00",
        endISO: "2027-01-04T21:00:00-06:00",
        rink: "East Alton Ice Arena",
        address: "631 Lewis and Clark Blvd, East Alton, IL 62024, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-16",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Granite City",
        dateLabel: "Thu, Jan 7, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "8:15 PM – 9:45 PM",
        startISO: "2027-01-07T20:15:00-06:00",
        endISO: "2027-01-07T21:45:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "affton-16u-a1-game-13",
        team: "Affton 16U A1",
        teamKey: "affton",
        opponent: "Vs Kirkwood Stars",
        dateLabel: "Sat, Jan 9, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "10:45 AM – 12:15 PM",
        startISO: "2027-01-09T10:45:00-06:00",
        endISO: "2027-01-09T12:15:00-06:00",
        rink: "Queeny Park Rink",
        address: "550 Weidman Rd, Manchester, MO 63011, USA",
      },
      {
        id: "hhs-bulldogs-jv-game-14",
        team: "HHS Bulldogs JV",
        teamKey: "jv",
        opponent: "Vs Triad",
        dateLabel: "Sat, Jan 9, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "7:45 PM – 9:15 PM",
        startISO: "2027-01-09T19:45:00-06:00",
        endISO: "2027-01-09T21:15:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-17",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Alton",
        dateLabel: "Tue, Jan 12, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "9:00 PM – 10:30 PM",
        startISO: "2027-01-12T21:00:00-06:00",
        endISO: "2027-01-12T22:30:00-06:00",
        rink: "East Alton Ice Arena",
        address: "631 Lewis and Clark Blvd, East Alton, IL 62024, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-18",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Columbia",
        dateLabel: "Thu, Jan 14, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "6:45 PM – 8:15 PM",
        startISO: "2027-01-14T18:45:00-06:00",
        endISO: "2027-01-14T20:15:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-19",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Triad",
        dateLabel: "Thu, Jan 21, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "6:45 PM – 8:15 PM",
        startISO: "2027-01-21T18:45:00-06:00",
        endISO: "2027-01-21T20:15:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "hhs-bulldogs-jv-game-16",
        team: "HHS Bulldogs JV",
        teamKey: "jv",
        opponent: "Vs Granite City",
        dateLabel: "Sat, Jan 23, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "9:15 PM – 10:45 PM",
        startISO: "2027-01-23T21:15:00-06:00",
        endISO: "2027-01-23T22:45:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "affton-16u-a1-game-14",
        team: "Affton 16U A1",
        teamKey: "affton",
        opponent: "Vs Affton Americans #1",
        dateLabel: "Sun, Jan 24, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "1:50 PM – 3:20 PM",
        startISO: "2027-01-24T13:50:00-06:00",
        endISO: "2027-01-24T15:20:00-06:00",
        rink: "Affton Ice Rink",
        address: "10300 Gravois Rd, Affton, MO 63123, USA",
      },
      {
        id: "hhs-bulldogs-jv-game-17",
        team: "HHS Bulldogs JV",
        teamKey: "jv",
        opponent: "Vs Columbia",
        dateLabel: "Sun, Jan 24, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "4:10 PM – 5:40 PM",
        startISO: "2027-01-24T16:10:00-06:00",
        endISO: "2027-01-24T17:40:00-06:00",
        rink: "Granite City Ice Rink",
        address: "2900 Benton St, Granite City, IL 62040, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-20",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Belleville",
        dateLabel: "Mon, Jan 25, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "6:45 PM – 8:15 PM",
        startISO: "2027-01-25T18:45:00-06:00",
        endISO: "2027-01-25T20:15:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-21",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Mascoutah",
        dateLabel: "Tue, Jan 26, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "9:00 PM – 10:30 PM",
        startISO: "2027-01-26T21:00:00-06:00",
        endISO: "2027-01-26T22:30:00-06:00",
        rink: "McKendree Metro Rec Plex",
        address: "205 Rec Plex Dr, O'Fallon, IL 62269, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-22",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs FBWTL",
        dateLabel: "Thu, Jan 28, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "7:30 PM – 9:00 PM",
        startISO: "2027-01-28T19:30:00-06:00",
        endISO: "2027-01-28T21:00:00-06:00",
        rink: "McKendree Metro Rec Plex",
        address: "205 Rec Plex Dr, O'Fallon, IL 62269, USA",
      },
      {
        id: "affton-16u-a1-game-15",
        team: "Affton 16U A1",
        teamKey: "affton",
        opponent: "Vs Kirkwood Stars",
        dateLabel: "Sat, Jan 30, 2027",
        monthKey: "2027-01",
        monthLabel: "January 2027",
        timeLabel: "1:30 PM – 3:00 PM",
        startISO: "2027-01-30T13:30:00-06:00",
        endISO: "2027-01-30T15:00:00-06:00",
        rink: "Centene Community Ice Center",
        address: "750 Casino Center Dr, Maryland Heights, MO 63043, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-23",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Bethalto",
        dateLabel: "Mon, Feb 1, 2027",
        monthKey: "2027-02",
        monthLabel: "February 2027",
        timeLabel: "9:00 PM – 10:30 PM",
        startISO: "2027-02-01T21:00:00-06:00",
        endISO: "2027-02-01T22:30:00-06:00",
        rink: "East Alton Ice Arena",
        address: "631 Lewis and Clark Blvd, East Alton, IL 62024, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-24",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs O'Fallon",
        dateLabel: "Tue, Feb 2, 2027",
        monthKey: "2027-02",
        monthLabel: "February 2027",
        timeLabel: "7:30 PM – 9:00 PM",
        startISO: "2027-02-02T19:30:00-06:00",
        endISO: "2027-02-02T21:00:00-06:00",
        rink: "McKendree Metro Rec Plex",
        address: "205 Rec Plex Dr, O'Fallon, IL 62269, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-25",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Edwardsville",
        dateLabel: "Thu, Feb 4, 2027",
        monthKey: "2027-02",
        monthLabel: "February 2027",
        timeLabel: "8:15 PM – 9:45 PM",
        startISO: "2027-02-04T20:15:00-06:00",
        endISO: "2027-02-04T21:45:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-26",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Vianney",
        dateLabel: "Mon, Feb 8, 2027",
        monthKey: "2027-02",
        monthLabel: "February 2027",
        timeLabel: "9:00 PM – 10:30 PM",
        startISO: "2027-02-08T21:00:00-06:00",
        endISO: "2027-02-08T22:30:00-06:00",
        rink: "East Alton Ice Arena",
        address: "631 Lewis and Clark Blvd, East Alton, IL 62024, USA",
      },
    ],

    teams: [
      {
        name: "Affton Americans 16U A1",
        season: "26–27 · Current",
        current: true,
        category: "ice",
        logo: PREFIX + "assets/images/team-affton.png",
        story:
          "16U is open district in Missouri Hockey. I tried out for several different teams and had multiple offers. I chose Affton for a change of scenery and I also liked the spirit of their locker room. I hope to have a fun season with them.",
      },
      {
        name: "Highland Bulldogs Hockey Club",
        season: "24–25 – Current",
        current: true,
        category: "ice",
        logo: PREFIX + "assets/images/team-highland.jpg",
        story:
          "I started on the practice team in the 24–25 season and now for the 25–26 season I am the JV starting goalie (also playing Varsity games). It is a lot of fun playing with all my friends from school. I get to develop my skills against bigger and faster players than I was used to.",
      },
      {
        name: "Carshield Blast Roller Hockey Club 14U AAA",
        season: "2026 Spring Season",
        current: false,
        category: "roller",
        logo: PREFIX + "assets/images/team-carshield.png",
        story:
          "I was asked to be the goalie for one of the 2026 Carshield Blast tournament teams. We mostly played in the 14U AAA division with one tourney as 16U AA. We went to all 3 14U championship games—though we couldn't pull off the win, I still had a ton of fun and learned a lot!",
      },
      {
        name: "St. Peters HC (12U C1, 14U B2 & 14U B1)",
        season: "23–24 / 25–26 Seasons",
        current: false,
        category: "ice",
        logo: PREFIX + "assets/images/team-st-peters.png",
        story:
          "I switched to St. Peters Hockey Club in the 23–24 season. It was a big change from the small Twin Bridges club that I left. I have developed SO MUCH since I moved here and have made many new lifelong friends.",
      },
      {
        name: "Fort Zumwalt South Roller Hockey",
        season: "2025 Season / Current",
        current: true,
        category: "roller",
        logo: PREFIX + "assets/images/team-fzs.png",
        story:
          "I was asked to be the goalie for their new roller hockey program and I'm glad I said yes. Even though I don't go to school there, I could play because my school doesn't have a roller team and goalies don't have to enter the draft. I had a great season and made a ton of friends.",
      },
      {
        name: "Missouri Power Punishers",
        season: "2024 & 2025 Seasons",
        current: false,
        category: "roller",
        logo: PREFIX + "assets/images/team-power-punishers.jpg",
        story:
          "I started my roller hockey journey here when a former coach asked me to play for them in their spring league. I am grateful for Johnny being patient with me as I adapted to playing roller. I still sub for them and am hopeful to do some tournaments in 2026.",
      },
      {
        name: "Bearcat Hockey Club",
        season: "2025 Spring Tournaments",
        current: false,
        category: "spring",
        logo: PREFIX + "assets/images/team-bearcats.jpg",
        story:
          "I played for the Bearcats AA Mid-West spring tournament team. I made some great friends from all over the country. It was a great experience.",
      },
      {
        name: "Big Deke Energy",
        season: "2024 & 2025 Spring Tournaments",
        current: false,
        category: "spring",
        logo: PREFIX + "assets/images/team-big-deke.png",
        story:
          "This is a spring tournament team that my dad started for a 3v3 charity tournament. It has evolved into a full spring tournament team that allows me to play with my friends from a lot of the teams I've been on.",
      },
      {
        name: "Twin Bridges Lightning Hockey (10U C2, 12U B3 & 12U C1)",
        season: "20/21 – 22/23 Seasons",
        current: false,
        category: "ice",
        logo: PREFIX + "assets/images/team-twin-bridges.png",
        story:
          "This team is where I started my ice hockey journey. It is the local club that I had to start with and outgrew.",
      },
    ],

    gear: {
      coverImage: PREFIX + "assets/images/gear-cover.jpg",
      maskImage: PREFIX + "assets/images/gear-mask.jpg",
      intro:
        "When it comes to hockey, the goalie is often seen as the last line of defense. This unique position requires not only skill and agility, but also the right equipment to ensure safety and performance. Proper fit and comfort are essential to performance.",
      pillars: [
        {
          title: "Protection",
          text: "Goalie equipment is designed to absorb impacts and protect vital areas such as the head, chest, and legs.",
        },
        {
          title: "Mobility",
          text: "Good gear allows for freedom of movement, enabling goalies to react quickly to shots.",
        },
        {
          title: "Confidence",
          text: "Wearing reliable equipment can boost a goalie's confidence, allowing them to focus on their game.",
        },
      ],
      items: [
        {
          id: "mask",
          category: "1. Goalie Mask",
          product: "Bauer 960 Goal Mask",
          brand: "BAUER",
          summary:
            "The goalie mask is arguably the most critical piece of equipment, protecting the head and face from high-speed pucks and sticks.",
          considerations: [
            { label: "Material", text: "Look for masks made from durable materials like fiberglass or carbon fiber." },
            { label: "Fit", text: "A snug fit is essential for protection and comfort. Ensure the mask is adjustable." },
            { label: "Visibility", text: "Choose a mask that offers a wide field of vision." },
          ],
          recommendation:
            "The crown jewel of the BAUER goalie masks has returned. Upgraded to include a KRAIBON® shell and an improved seamless liner, the BAUER 960 Goal Mask was designed to provide the protection, fit, style, and comfort that elite goalies demand.",
          links: [
            { label: "View Bauer 960 Mask", url: "https://www.bauer.com/products/bauer-960-goal-mask-senior" },
          ],
        },
        {
          id: "chest",
          category: "2. Chest & Arm Protector",
          product: "WARRIOR X5 Pro Chest & Arm",
          brand: "WARRIOR",
          summary:
            "A chest and arm protector shields the upper body from impacts while allowing for mobility.",
          considerations: [
            { label: "Padding", text: "Ensure the protector has adequate padding in critical areas." },
            { label: "Adjustability", text: "Look for adjustable straps for a customized fit." },
            { label: "Breathability", text: "Choose materials that wick away moisture to keep you cool." },
          ],
          recommendation:
            "Comes equipped with an Elite internal protection package with HDPE plastics and HD foams throughout, allowing you to take the crease with confidence in all situations. The AxyFlex2 arm design gives streamlined mobility in a lightweight construction, and the Perfect Fit Velcro System customizes fit at the shoulders, backplate, sides, and torso.",
          links: [
            { label: "View Warrior X5 Pro", url: "https://www.goaliemonkey.com/warrior-chest-and-arm-protectors-ritual-x5-pro-sr-25.html" },
          ],
        },
        {
          id: "pads",
          category: "3. Leg Pads",
          product: "TRUE Catalyst 9X3 Pro Leg Pads",
          brand: "TRUE by Lefevre",
          summary:
            "Leg pads are essential for blocking shots and protecting the legs.",
          considerations: [
            { label: "Size", text: "Pads should be proportional to your height and playing style." },
            { label: "Weight", text: "Lightweight pads allow for better mobility." },
            { label: "Design", text: "Look for pads with a good balance of flexibility and stiffness." },
          ],
          recommendation:
            "Lefevre's innovative design and manufacturing processes in a premium off-the-shelf package. Inspired by function and crafted by form, goaltenders can expect exceptional fit, comfort, and premium performance benefits synonymous with TRUE by Lefevre throughout the TRUE Catalyst 9X3 goalie collection.",
          links: [
            { label: "View TRUE Catalyst 9X3 Pads", url: "https://www.hockeyworld.com/TRUE-Catalyst-9X3-Pro-Leg-Pads-Sr" },
          ],
        },
        {
          id: "gloves",
          category: "4. Blocker & Glove",
          product: "TRUE Catalyst 7X3 Catcher & Blocker",
          brand: "TRUE by Lefevre",
          summary:
            "The blocker and glove are crucial for catching and deflecting pucks.",
          considerations: [
            { label: "Fit", text: "Both should fit comfortably and securely." },
            { label: "Material", text: "Look for durable materials that can withstand impacts." },
            { label: "Break-in Period", text: "Some gloves require a break-in period, so consider this when making a purchase." },
          ],
          recommendation:
            "Pro grade performance ready to hit the ice. An evolution of TRUE's L12.2 series, the Catalyst stock goalie collection features a sleeker design aesthetic in an even lighter package designed to maximize on-ice performance with unmatched feel, comfort, and consistency.",
          links: [
            { label: "View Catalyst 7X3 Catcher", url: "https://www.truetempersports.com/en-us/hockey/catalyst-7x3-intermediate-goalie-catcher.html" },
            { label: "View Catalyst 7X3 Blocker", url: "https://www.truetempersports.com/en-us/hockey/catalyst-7x3-intermediate-goalie-blocker.html" },
          ],
        },
        {
          id: "skates",
          category: "5. Goalie Skates",
          product: "TRUE Catalyst 7X4 Senior Goalie Skates",
          brand: "TRUE",
          summary:
            "Goalie skates are designed differently from player skates, focusing on stability and support.",
          considerations: [
            { label: "Blade Holder", text: "A strong blade holder is essential for quick movements." },
            { label: "Ankle Support", text: "Look for skates with good ankle support to prevent injuries." },
            { label: "Comfort", text: "A comfortable fit is crucial for performance." },
          ],
          recommendation:
            "Designed for serious goaltenders looking to take their game to the next level with ultimate fit, comfort, and performance without compromising on durability.",
          links: [
            { label: "View Catalyst 7X4 Skates", url: "https://www.truetempersports.com/en-us/hockey/catalyst-7x4-senior-goalie-skates.html" },
          ],
        },
      ],
      maintenance: [
        {
          title: "Clean Regularly",
          text: "Wipe down your gear after each use to remove sweat and moisture.",
        },
        {
          title: "Dry Thoroughly",
          text: "Allow your equipment to dry completely before storing it to prevent mold and odors.",
        },
        {
          title: "Inspect for Damage",
          text: "Regularly check for any signs of wear and tear, and replace damaged items promptly.",
        },
      ],
    },

    donate: {
      title: "Support DAWG Nation Hockey Foundation",
      subtitle: "Please Consider Donating",
      image: PREFIX + "assets/images/dawg-nation.jpg",
      description:
        "DAWG Nation does a lot for the hockey community, including one of my previous coaches. From the weekend warrior recovering from a nasty injury or serious illness to the grieving family that has lost a loved one, DAWG Nation Hockey Foundation is always there to help. By providing resources and countless amazing acts of human kindness, they have not only changed the lives of recipients but also the lives of members as well. Their recipients are a diverse group that are all members of the tight-knit part of our hockey community.",
      learnMoreUrl: "https://www.dawgnation.org",
      donateUrl:
        "https://www.paypal.com/donate/?cmd=_s-xclick&hosted_button_id=M5CQXULE9LLZ6",
    },

    contact: {
      email: "corey@lucassaves.com",
      phone: "618-654-8684",
      phoneHref: "tel:+16186548684",
      address: "1001 Washington St, Highland, IL 62249",
    },
  };

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function mapsUrl(address) {
    return (
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(address)
    );
  }

  function toICSUtc(isoString) {
    const d = new Date(isoString);
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function downloadICS(game) {
    const icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//LucasSaves//Hockey Schedule//EN",
      "BEGIN:VEVENT",
      "UID:" + game.id + "@lucassaves.com",
      "DTSTAMP:" + toICSUtc(new Date().toISOString()),
      "DTSTART:" + toICSUtc(game.startISO),
      "DTEND:" + toICSUtc(game.endISO),
      "SUMMARY:" + game.team + " " + game.opponent + " (Lucas #95)",
      "LOCATION:" + game.rink + ", " + game.address,
      "DESCRIPTION:Lucas Frey #95 Goalie Game — " + game.team + " " + game.opponent,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = game.id + ".ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function findGame(id) {
    return LUCAS_DATA.schedule.find(function (g) {
      return g.id === id;
    });
  }

  window.LUCAS_DATA = LUCAS_DATA;
  window.LUCAS_UTILS = {
    escapeHTML: escapeHTML,
    mapsUrl: mapsUrl,
    downloadICS: downloadICS,
    findGame: findGame,
  };
})();
