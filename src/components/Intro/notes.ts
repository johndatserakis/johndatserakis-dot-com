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
      'M70 92c70-12 150 8 250-4M420 176l250-14M424 186l240-6M92 398c-30-46 60-74 150-66s120 50 60 72-180 22-210-6M560 470c40 20 70 20 96-8m-14-2 16 0-4 16M80 646l190-12M640 690c60-10 120 6 190-4',
    notes: [
      { size: 46, text: 'Late Night, Maudlin Street', tilt: -3, x: 64, y: 80 },
      { color: 'red', size: 34, text: 'side B!! Rubber Ring > Asleep', tilt: 2, x: 480, y: 66 },
      { size: 38, text: 'choc ration 30g to 20g', tilt: -4, x: 410, y: 186 },
      { size: 34, text: 'Moonlight Sonata = secret door', tilt: 3, x: 60, y: 168 },
      { size: 30, text: 'ask Barry about the rope', tilt: -2, x: 96, y: 224 },
      { size: 40, text: 'Comrade Ogilvy never existed', tilt: 1, x: 390, y: 268 },
      { color: 'red', size: 42, text: 'V-JOLT / plant 42', tilt: -5, x: 104, y: 382 },
      { size: 34, text: 'Lester + dollhouse furniture', tilt: 4, x: 420, y: 350 },
      { size: 38, text: '400 eggs a week??', tilt: -3, x: 520, y: 460 },
      { size: 32, text: 'Willingdon Beauty (old Major)', tilt: 2, x: 70, y: 478 },
      { size: 44, text: 'Monadnock Valley', tilt: -2, x: 90, y: 566 },
      { size: 34, text: 'Snot Boogie always played', tilt: 3, x: 470, y: 560 },
      { size: 36, text: 'Half a Person, 16 clumsy + shy', tilt: -3, x: 64, y: 650 },
      { color: 'red', size: 36, text: 'Golden Country', tilt: -4, x: 640, y: 680 },
      { size: 32, text: "Keeper's diary, May 9", tilt: 1, x: 120, y: 738 },
      { size: 34, text: "Robert's Rules @ the co-op", tilt: -2, x: 470, y: 756 },
    ],
  },
  {
    marks:
      'M60 118c90-14 200 8 300-6M500 90l270 12M130 330c60-10 120 8 210-2M540 392c-40-50 80-72 170-60s110 56 40 70-180 14-210-10M90 604l220-16M94 614l200-14',
    notes: [
      { size: 44, text: "Prop Joe's clock", tilt: -4, x: 60, y: 106 },
      { size: 38, text: 'Seasick, Yet Still Docked', tilt: 2, x: 460, y: 96 },
      { size: 34, text: 'Squealer / ladder / white paint', tilt: 3, x: 70, y: 196 },
      { color: 'red', size: 40, text: 'Stoddard Temple', tilt: -3, x: 560, y: 206 },
      { size: 42, text: 'MO disk x3 where', tilt: -2, x: 120, y: 318 },
      { size: 34, text: 'coral in the paperweight', tilt: -3, x: 540, y: 380 },
      { size: 36, text: 'These Things Take Time', tilt: 2, x: 80, y: 420 },
      { size: 34, text: "Colvin's paper bag speech", tilt: -4, x: 420, y: 510 },
      { size: 40, text: 'Newspeak 11th ed.', tilt: -4, x: 84, y: 600 },
      { color: 'red', size: 34, text: "Mollie's ribbons", tilt: 3, x: 560, y: 610 },
      { size: 38, text: 'Lisa Trevor. the shackles', tilt: -2, x: 100, y: 716 },
      { size: 34, text: 'call Henry Cameron', tilt: 2, x: 540, y: 728 },
    ],
  },
  {
    marks:
      'M80 206c80-12 170 6 260-4M470 330l250-18M90 474c-34-44 50-70 150-62s130 46 62 68-180 20-212-6M520 640c70-12 160 8 250-4',
    notes: [
      { size: 40, text: 'Sugarcandy Mountain', tilt: -3, x: 70, y: 96 },
      { size: 36, text: 'Goldstein, ch. 1 + 3 only', tilt: 3, x: 480, y: 110 },
      { size: 44, text: 'Wonderful Woman', tilt: -2, x: 80, y: 194 },
      { color: 'red', size: 36, text: 'boat duty (again)', tilt: -4, x: 560, y: 214 },
      { size: 38, text: 'Alfred Simmonds. poor Boxer', tilt: -4, x: 420, y: 330 },
      { size: 34, text: 'crank handle, courtyard', tilt: 3, x: 70, y: 316 },
      { size: 40, text: 'Honey Nut', tilt: -3, x: 130, y: 460 },
      { size: 34, text: 'Jones, Aaronson, Rutherford', tilt: 2, x: 430, y: 456 },
      { color: 'red', size: 38, text: 'Enright House, not to code', tilt: -2, x: 80, y: 600 },
      { size: 40, text: 'Jack the Ripper (live)', tilt: -3, x: 510, y: 630 },
      { size: 34, text: 'poker w/ Scott + Alias', tilt: 2, x: 120, y: 720 },
    ],
  },
];
