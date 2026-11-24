import { methods } from "./methods";
import { asgsPractice } from "./practice-asgs";
import { inequalityPractice } from "./practice-inequalities";
import { sequencePractice } from "./practice-sequences";
import { statisticsPractice } from "./practice-statistics";
import { L, math, p, text } from "./rich";
import type { Question } from "./types";

const methodTags = {
  areaFormula: methods["area-formula"],
  dropPerpendicular: methods["drop-perpendicular"],
  sineRule: methods["sine-rule"],
  cosineRule: methods["cosine-rule"],
  oppositeSide: methods["opposite-side"],
  includedAngle: methods["included-angle"],
};

export const questions: Question[] = [
  ...sequencePractice,
  ...inequalityPractice,
  ...statisticsPractice,
  ...asgsPractice,
  {
    id: "cp-14-area-example",
    subjectId: "math-compulsory",
    role: "worked-example",
    provenance: "original",
    primaryTopicId: "cp-14",
    additionalTopicIds: [],
    level: "non-foundation",
    difficulty: "foundation",
    paperPlacement: "paper1-a2",
    methodTags: [methodTags.areaFormula, methodTags.dropPerpendicular, methodTags.includedAngle],
    stem: [
      p(
        text(
          "三角形 ABC 中，AB = 8 cm，AC = 6 cm，角 A = 50°。求三角形 ABC 的面積。",
          "In triangle ABC, AB = 8 cm, AC = 6 cm, and angle A = 50°. Find the area of triangle ABC.",
        ),
      ),
    ],
    figure: {
      kind: "triangle",
      vertexLabels: { A: "A", B: "B", C: "C" },
      angleLabels: { A: "50°" },
      sideLabels: { c: "8 cm", b: "6 cm", a: "a" },
      sketch: { angleA: 50, sideB: 6, sideC: 8 },
      altitudeToSideC: true,
      altitudeFootLabel: "D",
      caption: L(
        "同一幅圖上的輔助線 CD。示意圖按所給兩邊及夾角描繪。",
        "The auxiliary line CD is on the same figure. The sketch uses the two given sides and the included angle.",
      ),
    },
    steps: [
      {
        act: "locate",
        id: "cp-14-area-example-known",
        find: [p(text("三角形 ABC 的面積。", "The area of triangle ABC."))],
        why: [
          p(
            text(
              "已知兩邊和它們的夾角。面積可以用這三個量直接寫出，不必先求第三邊。",
              "Two sides and their included angle are known. The area can be written from those three measurements, without finding the third side first.",
            ),
          ),
        ],
        action: [
          p(
            text(
              "在圖上確認角 A，以及夾邊 AB 和 AC。AB 記為 c，AC 記為 b。",
              "On the figure, mark angle A and the enclosing sides AB and AC. Call AB side c, and AC side b.",
            ),
          ),
        ],
        hint: [
          p(
            text(
              "先不要算 BC。問自己：面積公式要的是夾角，還是任意一隻角？",
              "Do not start by finding BC. Ask whether the area formula wants the included angle, or just any angle.",
            ),
          ),
        ],
      },
      {
        act: "locate",
        id: "cp-14-area-example-height",
        find: [p(text("以 AB 為底時的高。", "The height when AB is the base."))],
        why: [
          p(
            text(
              "角 A 是銳角。由 C 向直線 AB 作垂線，垂足為 D。在直角三角形 ADC 中，sin A 是對邊 CD 除以斜邊 AC，所以高 CD = AC sin A。",
              "Angle A is acute. Drop a perpendicular from C to the line AB, and call the foot D. In right triangle ADC, sin A is opposite over hypotenuse, so the height CD = AC sin A.",
            ),
          ),
        ],
        action: [
          p(
            text(
              "仍然用同一幅圖，畫出垂線 CD。不要另畫一個三角形來代替原圖。",
              "Stay on the same figure and draw CD. Do not replace the original triangle with a new drawing.",
            ),
          ),
        ],
        hint: [
          p(
            text(
              "垂線是輔助線。高可以用 AC 和角 A 的正弦寫出，不必在圖上量度。",
              "The perpendicular is a construction. The height can be written with AC and sin A; you do not measure the drawing.",
            ),
          ),
        ],
      },
      {
        act: "calculate",
        id: "cp-14-area-example-calc",
        identify: [
          p(
            text(
              "三角形 ABC，以 AB 為底、CD 為高。底是 8 cm。因為 AC = 6 cm，角 A = 50°，高是 6 sin 50° cm。",
              "Triangle ABC, with base AB and height CD. The base is 8 cm. Since AC = 6 cm and angle A = 50°, the height is 6 sin 50° cm.",
            ),
          ),
        ],
        formulaId: "area-sas",
        formulaName: L("三角形面積公式", "Area of a triangle"),
        formulaTex: String.raw`S=\dfrac{1}{2}bc\sin A`,
        formulaReason: [
          p(
            text(
              "已知的是夾角 A 和夾邊 b、c，所以用 ",
              "The included angle A and the enclosing sides b and c are known, so use ",
            ),
            math(String.raw`\dfrac{1}{2}bc\sin A`),
            text(
              "。沒有給出直角，不用畢氏定理。還沒有一組角和它的對邊，也不用正弦公式。",
              ". No right angle is given, so Pythagoras does not apply. There is not yet an angle paired with its opposite side, so the sine rule does not apply either.",
            ),
          ),
        ],
        algebra: [
          {
            tex: String.raw`CD=6\sin 50^{\circ}`,
            note: [p(text("高 = AC sin A。", "Height = AC sin A."))],
          },
          {
            tex: String.raw`S=\dfrac{1}{2}\times 8\times 6\sin 50^{\circ}`,
            note: [
              p(
                text(
                  "面積 = 底的一半乘高。",
                  "Area = half the base times the height.",
                ),
              ),
            ],
          },
          {
            tex: String.raw`S=24\sin 50^{\circ}`,
          },
        ],
        closing: [
          p(
            text("三角形 ABC 的面積是 ", "The area of triangle ABC is "),
            math(String.raw`24\sin 50^{\circ}`),
            text(" cm²。", " cm²."),
          ),
        ],
        hint: [
          p(
            text(
              "先把高寫成一條夾邊乘夾角的正弦，再乘底的一半。先不要按計算機。",
              "Write the height as one side times the sine of the included angle, then multiply by half the base. Leave the calculator for later.",
            ),
          ),
        ],
      },
    ],
  },
  {
    id: "cp-14-sine-q1",
    subjectId: "math-compulsory",
    role: "practice",
    provenance: "original",
    primaryTopicId: "cp-14",
    additionalTopicIds: [],
    level: "non-foundation",
    difficulty: "standard",
    paperPlacement: "paper1-a2",
    methodTags: [methodTags.sineRule, methodTags.oppositeSide],
    stem: [
      p(
        text(
          "三角形 PQR 中，角 P = 37°，角 Q = 68°，邊 p = 11 cm。邊 p 是角 P 的對邊。求邊 q 的精確值。",
          "In triangle PQR, angle P = 37°, angle Q = 68°, and side p = 11 cm. Side p is opposite angle P. Find the exact value of side q.",
        ),
      ),
    ],
    figure: {
      kind: "triangle",
      vertexLabels: { A: "P", B: "Q", C: "R" },
      angleLabels: { A: "37°", B: "68°" },
      sideLabels: { a: "11 cm", b: "q" },
      caption: L(
        "P、Q、R 是頂點名稱。11 cm 是角 P 的對邊。圖不按比例。",
        "P, Q, and R are the vertex names. 11 cm is the side opposite angle P. The figure is not to scale.",
      ),
    },
    steps: [
      {
        act: "locate",
        id: "cp-14-sine-q1-pair",
        find: [
          p(
            text(
              "邊 q，即角 Q 的對邊。",
              "Side q, the side opposite angle Q.",
            ),
          ),
        ],
        why: [
          p(
            text(
              "角 P 和它的對邊都已知，角 Q 也已知。正弦公式把每一條邊和它的對角配成一對。兩隻角已確定三角形的形狀，加上一條對邊後，題目沒有兩解。",
              "Angle P and its opposite side are known, and so is angle Q. The sine rule pairs each side with its opposite angle. Two angles fix the shape, and with one opposite side there is no ambiguous case.",
            ),
          ),
        ],
        action: [
          p(
            text(
              "在圖上標出角 P 與對邊 11 cm，以及角 Q 與待求的對邊 q。",
              "On the figure, mark angle P with the opposite side 11 cm, and angle Q with the opposite side q still to find.",
            ),
          ),
        ],
        hint: [
          p(
            text(
              "先指出哪一組「角和對邊」已經齊全，再指出 q 對著哪一隻角。不必先求角 R。",
              "Point to the angle-and-opposite-side pair that is already complete, then to the angle opposite q. You do not need angle R first.",
            ),
          ),
        ],
      },
      {
        act: "calculate",
        id: "cp-14-sine-q1-calc",
        identify: [
          p(
            text(
              "三角形 PQR。題目沒有給直角。已知角 P = 37°、角 Q = 68°，以及 p = 11 cm。",
              "Triangle PQR. No right angle is given. Angle P = 37°, angle Q = 68°, and p = 11 cm.",
            ),
          ),
        ],
        formulaId: "sine-rule",
        formulaName: L("正弦公式", "Sine rule"),
        formulaTex: String.raw`\dfrac{p}{\sin P}=\dfrac{q}{\sin Q}`,
        formulaReason: [
          p(
            text(
              "已有一隻角和它的對邊，要求另一隻角的對邊，所以用正弦公式。餘弦公式需要三邊，或兩邊及其夾角；夾在角 P 和角 Q 之間的邊並未給出。沒有直角，不用畢氏定理，也不用對邊、鄰邊、斜邊的比值。",
              "One angle is paired with its opposite side, and another opposite side is required, so the sine rule is the match. The cosine rule needs three sides, or two sides and the included angle; the side between angle P and angle Q is not given. There is no right angle, so neither Pythagoras nor the opposite / adjacent / hypotenuse ratios apply.",
            ),
          ),
        ],
        algebra: [
          {
            tex: String.raw`\dfrac{q}{\sin 68^{\circ}}=\dfrac{11}{\sin 37^{\circ}}`,
          },
          {
            tex: String.raw`q=11\times\dfrac{\sin 68^{\circ}}{\sin 37^{\circ}}`,
          },
        ],
        closing: [
          p(
            text("邊 q 的精確值是 ", "The exact value of side q is "),
            math(String.raw`11\dfrac{\sin 68^{\circ}}{\sin 37^{\circ}}`),
            text(" cm。", " cm."),
          ),
        ],
        hint: [
          p(
            text(
              "11 cm 要和角 P 的正弦放在同一對。寫完比例後才把 q 孤立出來。",
              "Keep 11 cm in the same pair as sin of angle P. Isolate q only after the proportion is written.",
            ),
          ),
        ],
      },
    ],
  },
  {
    id: "cp-14-cosine-q2",
    subjectId: "math-compulsory",
    role: "practice",
    provenance: "original",
    primaryTopicId: "cp-14",
    additionalTopicIds: [],
    level: "non-foundation",
    difficulty: "exam",
    paperPlacement: "paper1-b",
    methodTags: [methodTags.cosineRule, methodTags.includedAngle],
    stem: [
      p(
        text(
          "三角形 ABC 中，AB = 5 cm，AC = 8 cm，角 A = 60°。求邊 BC 的長度。",
          "In triangle ABC, AB = 5 cm, AC = 8 cm, and angle A = 60°. Find the length of BC.",
        ),
      ),
    ],
    figure: {
      kind: "triangle",
      vertexLabels: { A: "A", B: "B", C: "C" },
      angleLabels: { A: "60°" },
      sideLabels: { c: "5 cm", b: "8 cm", a: "a" },
      sketch: { angleA: 60, sideB: 8, sideC: 5 },
      caption: L(
        "角 A 是兩邊 AB、AC 的夾角。待求的是它的對邊。圖按所給條件描繪。",
        "Angle A is included by AB and AC. The side to find is the one opposite it. The sketch uses the given data.",
      ),
    },
    steps: [
      {
        act: "locate",
        id: "cp-14-cosine-q2-locate",
        find: [
          p(
            text(
              "邊 BC，即角 A 的對邊。",
              "Side BC, the side opposite angle A.",
            ),
          ),
        ],
        why: [
          p(
            text(
              "已知兩邊和它們的夾角，要求的是夾角所對的邊。這個條件直接對上餘弦公式。",
              "Two sides and the included angle are known, and the side opposite that angle is required. That is the cosine rule's condition.",
            ),
          ),
        ],
        action: [
          p(
            text(
              "在圖上圈出夾角 60°，以及兩條夾邊 5 cm 和 8 cm。對面的 BC 先記為 a。",
              "On the figure, mark the included angle 60° and the enclosing sides 5 cm and 8 cm. Call the opposite side BC side a for now.",
            ),
          ),
        ],
        hint: [
          p(
            text(
              "看已知的角是不是正好夾在兩條已知邊中間。若是，就不必先用正弦公式。",
              "Check whether the known angle sits between the two known sides. If it does, the sine rule is not the first tool.",
            ),
          ),
        ],
      },
      {
        act: "calculate",
        id: "cp-14-cosine-q2-calc",
        identify: [
          p(
            text(
              "三角形 ABC，兩邊及其夾角。設 BC = a，AC = b = 8 cm，AB = c = 5 cm，角 A = 60°。",
              "Triangle ABC, two sides and the included angle. Let BC = a, AC = b = 8 cm, AB = c = 5 cm, and angle A = 60°.",
            ),
          ),
        ],
        formulaId: "cosine-rule",
        formulaName: L("餘弦公式", "Cosine rule"),
        formulaTex: String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A`,
        formulaReason: [
          p(
            text(
              "要求夾角的對邊，用餘弦公式。角是 60°，其餘弦是 ",
              "The opposite side of the included angle is required, so use the cosine rule. The angle is 60°, and its cosine is ",
            ),
            math(String.raw`\dfrac{1}{2}`),
            text(
              "，可以精確化簡。沒有直角，不用畢氏定理。尚未有角和對邊成對，不用正弦公式。",
              ", so the algebra can stay exact. There is no right angle, so Pythagoras does not apply. No angle is yet paired with its opposite side, so the sine rule does not apply.",
            ),
          ),
        ],
        algebra: [
          {
            tex: String.raw`a^{2}=8^{2}+5^{2}-2\times 8\times 5\times\cos 60^{\circ}`,
          },
          {
            tex: String.raw`a^{2}=64+25-80\times\dfrac{1}{2}`,
            note: [
              p(
                text(
                  "先把 cos 60° 寫成 1/2，再做乘法。",
                  "Replace cos 60° with 1/2 before multiplying.",
                ),
              ),
            ],
          },
          { tex: String.raw`a^{2}=89-40` },
          { tex: String.raw`a^{2}=49` },
          {
            tex: String.raw`a=7`,
            note: [p(text("邊長取正值。", "A length is positive."))],
          },
        ],
        closing: [
          p(text("邊 BC 的長度是 7 cm。", "The length of BC is 7 cm."))],
        hint: [
          p(
            text(
              "左方先保留 a²。右方不要跳過 80 乘 1/2 那一步。",
              "Keep a² on the left. On the right, do not skip the step where 80 is multiplied by 1/2.",
            ),
          ),
        ],
      },
    ],
  },
];
