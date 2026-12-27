export interface Note {
  color?: 'red';
  size: number;
  text: string;
  tilt: number;
  x: number;
  y: number;
}

export interface NotebookPage {
  marks: string;
  notes: Note[];
}

export const notebookPages: NotebookPage[] = [
  {
    marks:
      'M60 98c120-12 480 10 680-4M92 298c-18-40 40-48 90-40s56 48 10 58-90 4-104-22M64 414l660-6M560 670c60-10 120 6 176-2',
    notes: [
      { size: 40, text: 'There Is a Light That Never Goes Out', tilt: -1, x: 60, y: 82 },
      { size: 34, text: 'Still Ill', tilt: -3, x: 80, y: 142 },
      { size: 36, text: 'Late Night, Maudlin Street', tilt: 1, x: 340, y: 146 },
      { size: 32, text: 'Please, Please, Please Let Me Get What I Want', tilt: -1, x: 60, y: 200 },
      { size: 38, text: 'Reel Around the Fountain', tilt: -2, x: 90, y: 262 },
      { color: 'red', size: 38, text: 'Jeane', tilt: -4, x: 650, y: 254 },
      { size: 36, text: 'Asleep', tilt: -2, x: 96, y: 308 },
      { size: 34, text: 'Seasick, Yet Still Docked', tilt: 1, x: 380, y: 312 },
      { size: 44, text: "I Know It's Over", tilt: -2, x: 70, y: 372 },
      { size: 34, text: 'Speedway', tilt: 2, x: 580, y: 364 },
      { size: 32, text: 'We Hate It When Our Friends Become Successful', tilt: 0, x: 60, y: 424 },
      { size: 38, text: 'Half a Person', tilt: -3, x: 90, y: 488 },
      { color: 'red', size: 36, text: 'Well I Wonder', tilt: -2, x: 520, y: 484 },
      { size: 36, text: 'Unloveable', tilt: 2, x: 70, y: 540 },
      { size: 34, text: 'Suffer Little Children', tilt: -1, x: 360, y: 546 },
      { size: 40, text: 'Never Had No One Ever', tilt: -2, x: 80, y: 606 },
      { size: 34, text: 'Boxers', tilt: -3, x: 640, y: 596 },
      { size: 36, text: 'Everyday Is Like Sunday', tilt: 1, x: 60, y: 656 },
      { size: 34, text: 'Rubber Ring', tilt: -2, x: 560, y: 658 },
      { size: 36, text: 'This Night Has Opened My Eyes', tilt: -1, x: 100, y: 720 },
      { color: 'red', size: 34, text: 'Hand in Glove', tilt: -3, x: 610, y: 764 },
    ],
  },
  {
    marks:
      'M70 98c90-12 260 8 360-4M60 320l700-8M64 330l690-6M560 432c-20-44 60-52 140-44s90 50 20 62-140 6-160-20M80 624c100-10 260 8 380-2',
    notes: [
      { size: 42, text: 'Now My Heart Is Full', tilt: -2, x: 70, y: 82 },
      { size: 34, text: 'Accept Yourself', tilt: 2, x: 560, y: 92 },
      { size: 34, text: 'Last Night I Dreamt That Somebody Loved Me', tilt: -1, x: 60, y: 148 },
      { size: 36, text: 'Back to the Old House', tilt: -2, x: 110, y: 208 },
      { color: 'red', size: 36, text: 'Boy Racer', tilt: -4, x: 620, y: 204 },
      { size: 38, text: 'These Things Take Time', tilt: 1, x: 300, y: 264 },
      {
        size: 30,
        text: "Stop Me If You Think You've Heard This One Before",
        tilt: 0,
        x: 60,
        y: 326,
      },
      { size: 38, text: 'Trouble Loves Me', tilt: -3, x: 80, y: 384 },
      { size: 32, text: 'Is It Really So Strange?', tilt: 1, x: 480, y: 374 },
      { size: 40, text: 'Cemetry Gates', tilt: -2, x: 90, y: 444 },
      { size: 32, text: 'Will Never Marry', tilt: -2, x: 570, y: 430 },
      { size: 36, text: "I Know It's Gonna Happen Someday", tilt: -1, x: 70, y: 502 },
      { size: 36, text: 'Stretch Out and Wait', tilt: -2, x: 420, y: 556 },
      { size: 38, text: 'Paint a Vulgar Picture', tilt: -1, x: 80, y: 610 },
      { color: 'red', size: 34, text: 'Girl Afraid', tilt: -4, x: 620, y: 618 },
      { size: 34, text: 'Driving Your Girlfriend Home', tilt: 1, x: 60, y: 664 },
      { size: 38, text: 'Wonderful Woman', tilt: -2, x: 540, y: 706 },
      { size: 36, text: 'Come Back to Camden', tilt: -2, x: 90, y: 728 },
      { size: 34, text: "I Won't Share You", tilt: -1, x: 480, y: 768 },
    ],
  },
  {
    marks:
      'M330 98c100-12 320 8 460-4M66 262l360-10M60 482c120-12 460 8 680-4M96 604c-24-44 60-54 150-46s100 50 30 64-150 8-172-18',
    notes: [
      { size: 40, text: "Heaven Knows I'm Miserable Now", tilt: -1, x: 210, y: 84 },
      { size: 36, text: 'Disappointed', tilt: -3, x: 60, y: 140 },
      { size: 36, text: "That Joke Isn't Funny Anymore", tilt: 1, x: 280, y: 150 },
      { size: 38, text: 'Meat Is Murder', tilt: -2, x: 90, y: 206 },
      { color: 'red', size: 34, text: 'Lucky Lisp', tilt: -3, x: 600, y: 212 },
      { size: 36, text: 'Death of a Disco Dancer', tilt: -2, x: 66, y: 264 },
      { size: 36, text: 'Hairdresser on Fire', tilt: 2, x: 500, y: 268 },
      { size: 34, text: 'Some Girls Are Bigger Than Others', tilt: -1, x: 100, y: 326 },
      { size: 40, text: 'Life Is a Pigsty', tilt: -3, x: 70, y: 392 },
      { color: 'red', size: 36, text: 'Nobody Loves Us', tilt: -1, x: 470, y: 386 },
      { size: 36, text: 'The More You Ignore Me, the Closer I Get', tilt: -1, x: 60, y: 464 },
      { size: 36, text: 'The Headmaster Ritual', tilt: 1, x: 330, y: 530 },
      { size: 34, text: 'Let Me Kiss You', tilt: -2, x: 100, y: 602 },
      { size: 34, text: 'Sweet and Tender Hooligan', tilt: -2, x: 420, y: 600 },
      { size: 34, text: "I'm Throwing My Arms Around Paris", tilt: 0, x: 70, y: 664 },
      { size: 38, text: 'Hold On to Your Friends', tilt: -2, x: 90, y: 728 },
      { color: 'red', size: 36, text: 'Alma Matters', tilt: -4, x: 620, y: 736 },
    ],
  },
];
