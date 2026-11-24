import { lesson } from "../lesson-build";

export const seniorGeometryLessons = [
  lesson({
    topicId: "cp-10",
    recap: [
      "直線由斜率與直線上的一點決定。平行看斜率是否相等，垂直看斜率乘積是否為 −1。",
      "A line is fixed by its slope and one point on it. Parallel lines share a slope. Perpendicular slopes multiply to −1.",
    ],
    facts: [
      ["先求斜率，再選點斜式或截距式。一般式 Ax + By + C = 0 用來做聯立。", "Find the slope first, then choose point-slope or slope-intercept form. The general form Ax + By + C = 0 is for simultaneous equations."],
      ["垂直的條件要兩條線都有斜率。鉛垂線要分開處理。", "The product rule needs both lines to have slopes. Treat a vertical line separately."],
    ],
    formulas: [
      { name: ["斜率", "Slope"], tex: String.raw`m=\dfrac{y_{2}-y_{1}}{x_{2}-x_{1}}`, when: ["兩點不在同一鉛垂線上。", "The two points are not on the same vertical line."] },
      { name: ["點斜式", "Point-slope form"], tex: String.raw`y-y_{1}=m(x-x_{1})`, when: ["已知斜率和一點。", "A slope and one point are known."] },
      { name: ["斜截式", "Slope-intercept form"], tex: String.raw`y=mx+c`, when: ["c 是 y 截距。", "c is the y-intercept."] },
      { name: ["平行", "Parallel lines"], tex: String.raw`m_{1}=m_{2}`, when: ["兩線平行且都不是鉛垂線。", "The lines are parallel and neither is vertical."] },
      { name: ["垂直", "Perpendicular lines"], tex: String.raw`m_{1}m_{2}=-1`, when: ["兩條線都不是鉛垂線。", "Neither line is vertical."] },
    ],
    reminders: [
      ["未知的常常是斜率，或是直線方程。已知的是兩點，或一點加一個方向。", "The unknown is often the slope, or the equation. The knowns are two points, or one point and a direction."],
      ["平行則 m 相等，不必乘。垂直才用乘積 −1。", "Parallel lines have equal slopes. Use the product −1 only for perpendicular lines."],
    ],
    illustration: {
      preset: "line",
      caption: ["通過 (1, 2) 與 (4, 8) 的直線，斜率是上升量除以水平量。", "The line through (1, 2) and (4, 8). Slope is rise over run."],
      stem: ["求通過 (1, 2) 和 (4, 8) 的直線方程。", "Find the equation of the line through (1, 2) and (4, 8)."],
      locate: ["已知兩點，未知的是方程。先用兩點定斜率，再用其中一點寫點斜式。", "Two points are known. The unknown is the equation. Fix the slope from the points, then use one point in point-slope form."],
      steps: [
        { methodId: "slope", tex: String.raw`m=\dfrac{8-2}{4-1}=2`, note: ["y 的差除以 x 的差。", "Difference in y divided by difference in x."] },
        { methodId: "slope", tex: String.raw`y-2=2(x-1)`, note: ["用點 (1, 2) 和斜率 2。", "Use the point (1, 2) and slope 2."] },
      ],
      closing: ["直線方程是 y − 2 = 2(x − 1)，即 y = 2x。", "The equation is y − 2 = 2(x − 1), that is y = 2x."],
    },
    methods: ["slope", "parallel-lines", "perpendicular-lines"],
  }),
  lesson({
    topicId: "cp-11",
    recap: [
      "圓的基本性質把同弧上的角連起來：圓心角是圓周角的兩倍。切線則垂直於過切點的半徑。",
      "The basic circle properties link angles on the same arc: the angle at the centre is twice the angle at the circumference. A tangent is perpendicular to the radius at the point of contact.",
    ],
    facts: [
      ["先找同弧或同弓形，再決定用哪一條角的關係。", "Find the same arc or the same segment before you choose an angle relation."],
      ["切線題先標切點，再看半徑是否要畫出來。", "In a tangent question, mark the point of contact, then decide whether the radius must be drawn."],
    ],
    levelNote: [
      "同弓形內的圓周角、半圓上的圓周角，是較基本的工具。切線與交錯弓形的定理屬非基礎，仍然要會用，但要先說明切線和那條弦。",
      "Angles in the same segment, and the angle in a semicircle, are the more basic tools. Tangent theorems and the alternate segment theorem are non-foundation. You still use them, after naming the tangent and the chord.",
    ],
    formulas: [
      { name: ["圓心角與圓周角", "Centre and circumference"], tex: String.raw`\angle AOB=2\angle ACB`, when: ["兩角對同一段弧 AB，O 是圓心，C 在圓周上。", "Both angles stand on arc AB. O is the centre and C is on the circumference."] },
      { name: ["半圓上的角", "Angle in a semicircle"], tex: String.raw`\angle\text{ in a semicircle}=90^{\circ}`, when: ["直徑所對的圓周角。", "The circumference angle standing on a diameter."] },
      { name: ["同弓形", "Same segment"], tex: String.raw`\angle ACB=\angle ADB`, when: ["C、D 在同一弓形內，對同一段弧 AB。", "C and D are in the same segment, standing on arc AB."] },
      { name: ["圓內接四邊形", "Cyclic quadrilateral"], tex: String.raw`\angle A+\angle C=180^{\circ}`, when: ["對角互補。", "Opposite angles are supplementary."] },
      { name: ["切線與半徑", "Tangent and radius"], tex: String.raw`\text{tangent}\perp\text{radius}`, when: ["半徑畫到切點。交錯弓形屬非基礎。", "The radius meets the tangent at the point of contact. The alternate segment theorem is non-foundation."] },
    ],
    reminders: [
      ["未知角往往和一條已知弧有關。先把那條弧的兩端點圈出。", "An unknown angle is usually tied to a known arc. Circle the two endpoints of that arc."],
      ["若要加半徑或弦，先說它為什麼：為了製造同弧，或為了得到直角。", "If you add a radius or a chord, say why first: to make the same arc, or to produce a right angle."],
    ],
    illustration: {
      preset: "circle-angle",
      caption: ["圓心 O，弧 AB 上的圓心角是圓周角的兩倍。", "Centre O. The angle at the centre on arc AB is twice the angle at the circumference."],
      stem: ["圓心為 O。弧 AB 的圓心角 ∠AOB = 80°。同弧上的圓周角 ∠ACB 是多少？", "O is the centre. The angle at the centre on arc AB is ∠AOB = 80°. Find the angle at the circumference ∠ACB on the same arc."],
      locate: ["兩個角對同一段弧 AB。關係是圓心角等於兩倍圓周角。不必作輔助線。", "Both angles stand on arc AB. The relation is that the centre angle is twice the circumference angle. No extra line is needed."],
      steps: [
        { methodId: "circle-theorem", tex: String.raw`\angle AOB=2\angle ACB`, note: ["同弧。圓心角在左，圓周角在右。", "Same arc. The centre angle is on the left of the relation."] },
        { methodId: "circle-theorem", tex: String.raw`\angle ACB=40^{\circ}`, note: ["80° 的一半。", "Half of 80°."] },
      ],
      closing: ["∠ACB = 40°。", "∠ACB = 40°."],
    },
    methods: ["circle-theorem", "tangent", "alternate-segment"],
  }),
  lesson({
    topicId: "cp-12",
    recap: [
      "軌跡是滿足同一條件的點的集合。先用文字說出條件，再決定它是垂直平分線、圓，還是角平分線。",
      "A locus is the set of points that share one condition. Say the condition in words, then decide whether it is a perpendicular bisector, a circle, or an angle bisector.",
    ],
    facts: [
      ["到兩定點等距的點，在垂直平分線上。", "Points equidistant from two fixed points lie on the perpendicular bisector."],
      ["到一定點距離不變的點，在圓上。到兩條相交直線等距的點，在角平分線上。", "Points at a fixed distance from one point lie on a circle. Points equidistant from two intersecting lines lie on the angle bisectors."],
    ],
    formulas: [
      { name: ["到一定點等距", "Fixed distance from a point"], tex: String.raw`(x-h)^{2}+(y-k)^{2}=r^{2}`, when: ["條件是到 (h, k) 的距離恆為 r。", "The condition is a constant distance r from (h, k)."] },
    ],
    reminders: [
      ["先問「和誰等距」或「距離是否不變」。這句話決定軌跡的種類。", "Ask first whether the point stays equidistant from something, or at a fixed distance. That sentence chooses the locus."],
      ["若要畫垂直平分線，先連兩定點，再在中點作垂線。原因是中點把距離分成相等的兩段。", "To draw a perpendicular bisector, join the two fixed points, then erect a perpendicular at the midpoint, because the midpoint splits the distance into equal parts."],
    ],
    illustration: {
      preset: "bisector",
      caption: ["到 A、B 等距的點在 AB 的垂直平分線上。", "Points equidistant from A and B lie on the perpendicular bisector of AB."],
      stem: ["點 P 到 A(0, 0) 和 B(4, 0) 的距離相等。P 的軌跡是什麼？", "P is equidistant from A(0, 0) and B(4, 0). What is the locus of P?"],
      locate: ["條件是 PA = PB。這不是到一點的固定距離，所以不是圓。關係是 AB 的垂直平分線。", "The condition is PA = PB. That is not a fixed distance from one point, so it is not a circle. The relation is the perpendicular bisector of AB."],
      steps: [
        { methodId: "midpoint", tex: String.raw`M=(2,0)`, note: ["AB 的中點。垂線要經過這裡。", "The midpoint of AB. The perpendicular passes through it."] },
        { methodId: "locus", tex: String.raw`x=2`, note: ["AB 沿水平方向，垂直平分線是鉛垂線 x = 2。", "AB is horizontal, so the perpendicular bisector is the vertical line x = 2."] },
      ],
      closing: ["軌跡是直線 x = 2。", "The locus is the line x = 2."],
    },
    methods: ["locus", "midpoint", "perpendicular-lines"],
  }),
  lesson({
    topicId: "cp-13",
    recap: [
      "圓方程用圓心和半徑寫出。一般式則先配方，把圓心和半徑讀出來。",
      "The equation of a circle is written from its centre and radius. From the general form, complete the square to read the centre and the radius.",
    ],
    facts: [
      ["圓心半徑式直接看到圓心和半徑。一般式要先整理。", "The centre-radius form shows the centre and the radius at once. The general form needs rearranging."],
      ["直線與圓的交點，是把它們聯立後的二次方程的根。", "Where a line meets a circle is given by the roots of the quadratic you get by solving them together."],
    ],
    levelNote: [
      "由圓心和半徑寫方程是基本步驟。一般式的配方，以及用判別式討論直線與圓的交點個數，多屬非基礎。",
      "Writing the equation from a centre and a radius is the basic step. Completing the square on the general form, and using the discriminant to count intersections with a line, are mostly non-foundation.",
    ],
    formulas: [
      { name: ["圓心半徑式", "Centre-radius form"], tex: String.raw`(x-h)^{2}+(y-k)^{2}=r^{2}`, when: ["圓心 (h, k)，半徑 r。", "Centre (h, k), radius r."] },
      { name: ["一般式的圓心與半徑", "Centre and radius from the general form"], tex: String.raw`\text{centre}\left(-\dfrac{D}{2},-\dfrac{E}{2}\right),\quad r=\sqrt{\dfrac{D^{2}+E^{2}}{4}-F}`, when: ["由 x² + y² + Dx + Ey + F = 0 配方讀出。根號內必須為正才是圓。", "Read these by completing the square on x² + y² + Dx + Ey + F = 0. The value inside the square root must be positive."] },
    ],
    reminders: [
      ["未知的是圓心、半徑或方程。已知的往往是圓心加半徑，或一般式。", "The unknown is the centre, the radius, or the equation. The knowns are often a centre with a radius, or the general form."],
      ["要配方時，先說明目的是讀出圓心和半徑，再動手。", "When you complete the square, say first that the aim is to read the centre and the radius."],
    ],
    illustration: {
      preset: "circle-axes",
      caption: ["圓心 (1, −2)、半徑 3 的圓。", "The circle with centre (1, −2) and radius 3."],
      stem: ["寫出圓心 (1, −2)、半徑 3 的圓方程。", "Write the equation of the circle with centre (1, −2) and radius 3."],
      locate: ["已知圓心和半徑。用圓心半徑式，不必先寫一般式。", "The centre and the radius are known. Use the centre-radius form. The general form is not needed yet."],
      steps: [
        { methodId: "circle-equation", tex: String.raw`(x-1)^{2}+(y+2)^{2}=3^{2}`, note: ["y 坐標是 −2，所以括號裡是 y − (−2) = y + 2。", "The y-coordinate is −2, so the bracket is y − (−2) = y + 2."] },
        { methodId: "circle-equation", tex: String.raw`(x-1)^{2}+(y+2)^{2}=9`, note: ["半徑平方是 9。", "The square of the radius is 9."] },
      ],
      closing: ["圓方程是 (x − 1)² + (y + 2)² = 9。", "The equation is (x − 1)² + (y + 2)² = 9."],
    },
    methods: ["circle-equation", "completing-the-square", "discriminant"],
  }),
  lesson({
    topicId: "cp-14",
    recap: [
      "這課用三條工具處理三角形：面積公式、正弦公式、餘弦公式。選哪一條，取決於已知的是邊、是角，還是直角。公式的寫法不隨語言改變。",
      "This unit uses three tools on a triangle: the area formula, the sine rule and the cosine rule. Which one you pick depends on the sides, the angles, or a right angle. The formulae do not change with language.",
    ],
    facts: [
      ["兩邊及其夾角：可以求面積，也可以用餘弦公式求第三邊。", "Two sides and the included angle: you can find the area, or the third side with the cosine rule."],
      ["一組角和它的對邊，再加另一隻角或另一條對邊：用正弦公式。", "An angle paired with its opposite side, plus another angle or another opposite side: use the sine rule."],
      ["有直角時，仍可用對邊、鄰邊、斜邊。畢氏定理是餘弦公式在夾角為 90° 時的特別情形，因為 cos 90° = 0。", "With a right angle, opposite, adjacent and hypotenuse still apply. Pythagoras is the cosine rule when the included angle is 90°, because cos 90° = 0."],
    ],
    levelNote: [
      "平面圖形上的三條公式是這課的核心。立體圖形的問題通常較長，多屬非基礎。下面的小例子和已有的例題都是平面。",
      "The three formulae on plane figures are the core. Questions on solids are usually longer and are non-foundation. The short example below, and the worked example already on this page, stay in the plane.",
    ],
    formulas: [
      { name: ["面積", "Area"], tex: String.raw`S=\dfrac{1}{2}bc\sin A`, when: ["已知兩邊及其夾角。", "Two sides and the included angle."] },
      { name: ["正弦公式", "Sine rule"], tex: String.raw`\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}`, when: ["已知一組角和它的對邊，要求另一組。", "A complete opposite pair, seeking another."] },
      { name: ["餘弦公式", "Cosine rule"], tex: String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A`, when: ["已知兩邊及夾角而求對邊，或已知三邊而求角。", "Two sides and the included angle, or all three sides."] },
    ],
    reminders: [
      ["先數已知的邊和角，不要立刻套公式。", "Count the known sides and angles before you choose a formula."],
      ["面積公式的角必須是兩條已知邊的夾角。正弦公式只把邊和它的對角配對。", "The angle in the area formula must be included by the two known sides. The sine rule pairs a side only with its opposite angle."],
      ["若要作垂線來解釋面積，先說明角是銳角，高可以用另一邊乘 sin。垂線畫在原來的圖上。", "If you drop a perpendicular to explain the area, say first that the angle is acute, so the height is the other side times sine. Draw it on the original figure."],
    ],
    illustration: {
      preset: "included-angle",
      caption: ["夾角 30° 的兩邊標成 4 cm 和 9 cm。頁下的例題用另一組數字，並在圖上作垂線。", "The sides enclosing 30° are marked 4 cm and 9 cm. The worked example lower on the page uses different numbers and drops a perpendicular."],
      stem: ["三角形中，兩邊 4 cm、9 cm，夾角 30°。求面積。", "Two sides of a triangle are 4 cm and 9 cm, and the included angle is 30°. Find the area."],
      locate: ["已知兩邊及其夾角，未知的是面積。用面積公式，不必先求第三邊。", "Two sides and the included angle are known. The unknown is the area. Use the area formula. The third side is not needed first."],
      steps: [
        { methodId: "area-formula", tex: String.raw`S=\dfrac{1}{2}\times 4\times 9\times\sin 30^{\circ}`, note: ["夾角的正弦，乘兩條夾邊，再取一半。", "Sine of the included angle, times the two sides, then half."] },
        { methodId: "area-formula", tex: String.raw`S=18\times\dfrac{1}{2}=9`, note: ["sin 30° = 1/2，所以可以精確化簡。", "sin 30° = 1/2, so the value simplifies exactly."] },
      ],
      closing: ["面積是 9 cm²。", "The area is 9 cm²."],
    },
    methods: ["area-formula", "sine-rule", "cosine-rule", "drop-perpendicular", "included-angle", "opposite-side"],
    workedExampleId: "cp-14-area-example",
  }),
];
