import { display, L, math, p, text, ul } from "./rich";
import type { Lesson } from "./types";

export const lessons: Lesson[] = [
  {
    topicId: "cp-14",
    title: L("先看已知的是邊還是角", "Start from what is given"),
    summary: L(
      "這課只用三條工具處理三角形。選哪一條，取決於已知的是邊、是角，還是直角。公式的寫法不隨中英文改變。",
      "This unit uses three tools on a triangle. Which one you pick depends on whether you know sides, angles, or a right angle. The formulae themselves do not change with language.",
    ),
    ideas: [
      {
        id: "sort-the-data",
        title: L("先分類，再動筆", "Sort the data before you write"),
        body: [
          p(
            text(
              "看到三角形，先數已知的邊和角，不要立刻套公式。",
              "When you see a triangle, count the known sides and angles before choosing a formula.",
            ),
          ),
          ul([
            [
              text("有兩邊和它們的夾角：可以求面積，也可以用餘弦公式求第三邊。", "Two sides and the included angle: you can find the area, or the third side with the cosine rule."),
            ],
            [
              text("有一組角和它的對邊，又知道另一隻角或另一條對邊：用正弦公式。", "An angle paired with its opposite side, plus another angle or another opposite side: use the sine rule."),
            ],
            [
              text(
                "有直角：仍可用對邊、鄰邊、斜邊。畢氏定理是餘弦公式在夾角為 90° 時的特別情形，因為 cos 90° = 0。",
                "A right angle: opposite, adjacent, and hypotenuse still apply. Pythagoras is the cosine rule when the included angle is 90°, because cos 90° = 0.",
              ),
            ],
          ]),
        ],
      },
      {
        id: "where-area-comes-from",
        title: L("面積公式從一條垂線來", "The area formula comes from a perpendicular"),
        body: [
          p(
            text(
              "設角 A 的兩條夾邊為 b 和 c。由對角的頂點向邊 c 所在的直線作垂線，就得到一個直角三角形。角 A 是銳角時，高是另一條邊乘 sin A。因此",
              "Let the sides enclosing angle A be b and c. Drop a perpendicular from the opposite vertex to the line that contains side c. That cuts out a right triangle. When angle A is acute, the height is the other side times sin A. So",
            ),
          ),
          display(String.raw`S=\dfrac{1}{2}bc\sin A`),
          p(
            text(
              "這條垂線畫在原來的圖上，兩節步驟都看著同一幅圖。",
              "The perpendicular is drawn on the original figure. Both parts of the solution keep looking at that same figure.",
            ),
          ),
        ],
      },
      {
        id: "which-rule",
        title: L("兩條公式不要用錯場合", "Do not swap the two rules"),
        body: [
          display(String.raw`\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}`),
          p(
            text(
              "正弦公式裏，每一條邊只和它的對角配成一對。",
              "In the sine rule, each side is paired only with its opposite angle.",
            ),
          ),
          display(String.raw`c^{2}=a^{2}+b^{2}-2ab\cos C`),
          p(
            text(
              "餘弦公式把要求的邊放在左方；右方是另外兩邊，以及它們的夾角。若三邊都已知，才把公式改寫來求角。下面的練習是已知夾角、求對邊，所以不用改寫。",
              "The cosine rule puts the side you want on the left. The right-hand side is the other two sides and their included angle. Rewrite it to find an angle only when all three sides are known. The practice below gives the included angle and asks for the opposite side, so it is not rewritten.",
            ),
          ),
          p(
            text("角和邊的字母保持 ", "Letters for angles and sides stay as "),
            math("A,B,C,a,b,c"),
            text("，不因界面語言而改動。", ", whatever language the page is in."),
          ),
        ],
      },
    ],
    formulas: [
      {
        id: "area-sas",
        name: L("面積", "Area"),
        tex: String.raw`S=\dfrac{1}{2}bc\sin A`,
        useWhen: L("已知兩邊及其夾角。", "Two sides and the included angle."),
      },
      {
        id: "sine-rule",
        name: L("正弦公式", "Sine rule"),
        tex: String.raw`\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}`,
        useWhen: L("已知一組角和它的對邊，要求另一組。", "A complete opposite pair, seeking another."),
      },
      {
        id: "cosine-rule",
        name: L("餘弦公式", "Cosine rule"),
        tex: String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A`,
        useWhen: L("已知兩邊及夾角而求對邊，或已知三邊而求角。", "Two sides and the included angle, or all three sides."),
      },
    ],
    workedExampleId: "cp-14-area-example",
  },
];
