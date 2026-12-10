/**
 * Open TypeScript reference implementation for:
 * - Matriz do Destino (8-Point Destiny Matrix, 1-22 arcana scale)
 * - Cauda Kármica (3-number vertical karma sequence, 26 closed combinations)
 * - Matriz de Compatibilidade (2-date couple octagram composition)
 *
 * Interactive zero-PII Brazilian Portuguese calculators:
 * https://meuarcanopessoal.net/matriz-do-destino/
 * https://meuarcanopessoal.net/cauda-karmica/
 * https://meuarcanopessoal.net/matriz-de-compatibilidade/
 */

export interface BirthDate {
  day: number;
  month: number;
  year: number;
}

export interface DestinyMatrix {
  A: number; // Portrait (day reduced 1-22)
  B: number; // Talent / Sky (month 1-12)
  C: number; // Material / Resources (year digits reduced 1-22)
  D: number; // Karma Base (A + B + C reduced 1-22)
  E: number; // Comfort Zone / Center (A + B + C + D reduced 1-22)
  F: number; // Diagonal A + B
  G: number; // Diagonal B + C
  H: number; // Diagonal C + D
  I: number; // Diagonal D + A
  karmicTail: [number, number, number]; // [entry (D+E), middle (D+entry), base (D)]
  karmicCode: string;
}

export function sumDigits(n: number): number {
  return String(Math.abs(Math.trunc(n)))
    .split("")
    .reduce((acc, ch) => acc + Number(ch), 0);
}

export function reduce22(n: number): number {
  let v = Math.abs(Math.trunc(n));
  while (v > 22) {
    v = sumDigits(v);
  }
  return v === 0 ? 22 : v;
}

export function calculateDestinyMatrix(dob: BirthDate): DestinyMatrix {
  const A = reduce22(dob.day);
  const B = reduce22(dob.month);
  const C = reduce22(sumDigits(dob.year));
  const D = reduce22(A + B + C);
  const E = reduce22(A + B + C + D);
  const F = reduce22(A + B);
  const G = reduce22(B + C);
  const H = reduce22(C + D);
  const I = reduce22(D + A);

  const karmaEntry = reduce22(D + E);
  const karmaMiddle = reduce22(D + karmaEntry);
  const karmicTail: [number, number, number] = [karmaEntry, karmaMiddle, D];

  return {
    A, B, C, D, E, F, G, H, I,
    karmicTail,
    karmicCode: karmicTail.join("-"),
  };
}

export function calculateCompatibilityMatrix(p1: BirthDate, p2: BirthDate): DestinyMatrix {
  const m1 = calculateDestinyMatrix(p1);
  const m2 = calculateDestinyMatrix(p2);

  const A = reduce22(m1.A + m2.A);
  const B = reduce22(m1.B + m2.B);
  const C = reduce22(m1.C + m2.C);
  const D = reduce22(m1.D + m2.D);
  const E = reduce22(m1.E + m2.E);
  const F = reduce22(m1.F + m2.F);
  const G = reduce22(m1.G + m2.G);
  const H = reduce22(m1.H + m2.H);
  const I = reduce22(m1.I + m2.I);

  const karmaEntry = reduce22(D + E);
  const karmaMiddle = reduce22(D + karmaEntry);
  const karmicTail: [number, number, number] = [karmaEntry, karmaMiddle, D];

  return {
    A, B, C, D, E, F, G, H, I,
    karmicTail,
    karmicCode: karmicTail.join("-"),
  };
}
