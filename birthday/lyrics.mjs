// Line starts follow the sung phrases in Happy Birthday-v1.mp3.
export const LYRICS = [
  { t: 15.75, line: "The office doors are quiet now," },
  { t: 21.4, line: "Your day is done, your smile stays bright;" },
  { t: 26.05, line: "A little cake, a ribboned wish," },
  { t: 31.55, line: "And friends have gathered close tonight." },
  { t: 36.4, line: "Happy birthday, lovely you," },
  { t: 40.85, line: "May every kind dream find its way;" },
  { t: 45.15, line: "You make the room feel warm and new," },
  { t: 50.45, line: "Tonight the world is yours to celebrate." },
  { t: 56.7, line: "生日快樂，親愛的你，" },
  { t: 61.9, line: "願每個心願都如期；" },
  { t: 66.95, line: "願溫柔的風陪著你，" },
  { t: 71.65, line: "把幸福寫進新一歲裡。" },
  { t: 76.15, line: "Joyeux anniversaire, belle amie," },
  { t: 81.7, line: "Que tes beaux rêves prennent leur essor;" },
  { t: 86.3, line: "Que la joie te suive aujourd’hui," },
  { t: 91.35, line: "Et que ton cœur s’épanouisse encore." },
  { t: 97.4, line: "Feliz cumpleaños, luz de la noche," },
  { t: 102.4, line: "Que la vida te regale ilusión;" },
  { t: 106.95, line: "Buon compleanno, dolce sorriso," },
  { t: 111.45, line: "Che la felicità viva nel tuo cuore." },
  { t: 118.7, line: "Happy birthday, lovely you," },
  { t: 128.05, line: "生日快樂，願你歡喜；" },
  { t: 136.85, line: "Joyeux anniversaire, tous tes rêves," },
  { t: 141.7, line: "Feliz cumpleaños, stay shining through." },
  { t: 152.05, line: "Buon compleanno, dear one tonight," },
  { t: 158.9, line: "May love make every moment bright." },
  { t: 166.5, line: "" },
];

export function lyricAt(time) {
  if (!Number.isFinite(time)) return "";
  let line = "";
  for (const row of LYRICS) {
    if (time < row.t) break;
    line = row.line;
  }
  return line;
}
