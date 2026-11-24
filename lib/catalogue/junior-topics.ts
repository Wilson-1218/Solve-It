import { L } from "./rich";
import type { StrandId, Topic } from "./types";

const juniorScope = L(
  "初中數學的學習單位。教學尚未寫入。",
  "A junior secondary learning unit. Teaching is not written yet.",
);

function junior(unit: number, strandId: StrandId, zhHK: string, en: string): Topic {
  return {
    id: `j-${String(unit).padStart(2, "0")}`,
    subjectId: "math-junior",
    stage: "junior",
    officialUnitNumber: unit,
    strandId,
    name: L(zhHK, en),
    scope: juniorScope,
  };
}

/** Official junior secondary learning units. Names only; no textbook text. */
export const juniorTopics: Topic[] = [
  junior(1, "number-algebra", "基礎計算", "Basic computation"),
  junior(2, "number-algebra", "有向數", "Directed numbers"),
  junior(3, "number-algebra", "近似值與數值估算", "Approximate values and numerical estimation"),
  junior(4, "number-algebra", "有理數與無理數", "Rational and irrational numbers"),
  junior(5, "number-algebra", "百分法", "Using percentages"),
  junior(6, "number-algebra", "率、比及比例", "Rates, ratios and proportions"),
  junior(7, "number-algebra", "代數式", "Algebraic expressions"),
  junior(8, "number-algebra", "一元一次方程", "Linear equations in one unknown"),
  junior(9, "number-algebra", "二元一次方程", "Linear equations in two unknowns"),
  junior(10, "number-algebra", "整數指數律", "Laws of integral indices"),
  junior(11, "number-algebra", "多項式", "Polynomials"),
  junior(12, "number-algebra", "恆等式", "Identities"),
  junior(13, "number-algebra", "公式", "Formulae"),
  junior(14, "number-algebra", "一元一次不等式", "Linear inequalities in one unknown"),
  junior(15, "measures-shape-space", "量度的誤差", "Errors in measurement"),
  junior(16, "measures-shape-space", "弧長和扇形面積", "Arc lengths and areas of sectors"),
  junior(17, "measures-shape-space", "立體圖形", "3-D figures"),
  junior(18, "measures-shape-space", "求積法", "Mensuration"),
  junior(19, "measures-shape-space", "角和平行線", "Angles and parallel lines"),
  junior(20, "measures-shape-space", "多邊形", "Polygons"),
  junior(21, "measures-shape-space", "全等三角形", "Congruent triangles"),
  junior(22, "measures-shape-space", "相似三角形", "Similar triangles"),
  junior(23, "measures-shape-space", "四邊形", "Quadrilaterals"),
  junior(24, "measures-shape-space", "三角形的心", "Centres of triangles"),
  junior(25, "measures-shape-space", "畢氏定理", "Pythagoras’ theorem"),
  junior(26, "measures-shape-space", "直角座標系", "Rectangular coordinate system"),
  junior(27, "measures-shape-space", "三角學", "Trigonometry"),
  junior(28, "data-handling", "數據的組織", "Organisation of data"),
  junior(29, "data-handling", "數據的表達", "Presentation of data"),
  junior(30, "data-handling", "集中趨勢的度量", "Measures of central tendency"),
  junior(31, "data-handling", "概率", "Probability"),
  junior(32, "further-learning", "探索與研究", "Inquiry and investigation"),
];
