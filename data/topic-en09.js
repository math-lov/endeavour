// 自動生成，請勿手改（來源：data/learn/；重新生成：python tools/make_learn_data.py）
window.LEARN_TOPIC_EN09 = {
 "id": "en09",
 "stage": 1,
 "unit": 11,
 "subtopic": "basic-properties-of-circles",
 "source": "S.K.H. Bishop Baker Secondary School · S.5 After-School Tutorial · Endeavour Lesson 6（Basic Properties of Circles，25 題）",
 "name": {
  "zh": "Lesson 6 · 圓的基本性質（圓周角、圓內接四邊形、切線與相似三角形）",
  "en": "Lesson 6 · Basic Properties of Circles (angles, cyclic quads, tangents & similar △s)"
 },
 "intro": {
  "zh": "這一節是「圓的基本性質」工作紙，共 25 題，清楚分成兩部分：\n① Classwork 課堂練習（約 60 分鐘｜40 分）：Section A 結構題 Q1–Q8（32 分）＋ Section B 選擇題 Q9–Q16（8 分）；\n② Homework 家課練習（約 30 分鐘｜24 分）：Section A 結構題 HW Q1–Q3（18 分）＋ Section B 選擇題 HW Q4–Q9（6 分）。\n每題均配有互動式分步圖解：按「下一步」逐層高亮等腰半徑、圓心角與圓周角、半圓直角、同弓形、圓內接四邊形、平行線、切線與交錯弓形角，並附上標準 HKDSE 理由。",
  "en": "This lesson covers the Basic Properties of Circles worksheet with all 25 questions in two clear parts:\n(1) Classwork (~60 min | 40 marks): Section A conventional questions Q1–Q8 (32 marks) + Section B multiple-choice Q9–Q16 (8 marks);\n(2) Homework (~30 min | 24 marks): Section A conventional questions HW Q1–Q3 (18 marks) + Section B multiple-choice HW Q4–Q9 (6 marks).\nEvery question includes an interactive step-by-step figure showing equal radii, angles at centre and circumference, semi-circle right angles, same-segment angles, cyclic quadrilaterals, parallel chords, tangents and angles in the alternate segment with standard HKDSE reasons."
 },
 "cmdHints": [
  {
   "en": "$AB$ is a diameter",
   "zh": "見到直徑 → 立即在半圓找 $90^\\circ$（$\\angle$ in semi-circle）"
  },
  {
   "en": "$ABCD$ is a cyclic quad.",
   "zh": "圓內接四邊形 → 對角和 $=180^\\circ$（opp. $\\angle$s, cyclic quad.）"
  },
  {
   "en": "$O$ is the centre",
   "zh": "圓心兩條半徑等長（isos. $\\triangle$）；同弧圓心角 $= 2\\times$ 圓周角"
  },
  {
   "en": "$AB = BC$ / $\\widehat{AB} = \\widehat{BC}$",
   "zh": "等弦對等角與等弧（equal chords, equal angles / arcs）"
  },
  {
   "en": "$RS$ is the tangent at $R$",
   "zh": "切線垂直半徑，或找弦切角（$\\angle$ in alt. segment）"
  },
  {
   "en": "Prove that $\\triangle PQT \\sim \\triangle SRT$",
   "zh": "交叉弦常配同弓形角與對頂角 → 寫出 AAA 相似"
  }
 ],
 "lessons": [
  {
   "id": "en09-1",
   "title": {
    "zh": "Classwork 課堂練習（~60 分鐘｜40 分：Q1–Q8 結構題 ＋ Q9–Q16 選擇題）",
    "en": "Classwork (~60 min | 40 marks: Q1–Q8 conventional + Q9–Q16 MC)"
   },
   "cards": [
    {
     "id": "en9-c1",
     "topic": "en09",
     "title": {
      "zh": "圓心角與圓周角（$\\angle$ at centre twice $\\angle$ at $\\odot^{\\text{ce}}$）",
      "en": "Angle at centre twice angle at circumference ($\\angle$ at centre twice $\\angle$ at $\\odot^{\\text{ce}}$)"
     },
     "body": {
      "zh": "當圓心角與圓周角對着同一條弧 $AB$ 時，圓心角永遠是圓周角的兩倍：\n{{math:0}}\n· 若頂點 $P$ 位於劣弧 $AB$ 上，它對着的是優弧 $AB$，必須配反角 $\\text{reflex }\\angle AOB = 2\\angle APB$。\n· 同一圓內所有半徑都相等（$OA = OB$），看到圓心連到圓周兩點，立即想起等腰三角形底角相等（base $\\angle$s, isos. $\\triangle$）。",
      "en": "When an angle at the centre and an angle at the circumference stand on the same arc $AB$, the angle at the centre is twice the angle at the circumference:\n{{math:0}}\n· If the vertex $P$ lies on the minor arc $AB$, then $\\angle APB$ stands on the major arc $AB$, so use the reflex angle: $\\text{reflex }\\angle AOB = 2\\angle APB$.\n· All radii of a circle are equal ($OA = OB$), forming an isosceles triangle with equal base angles (base $\\angle$s, isos. $\\triangle$)."
     },
     "math": [
      "\\angle AOB = 2\\angle APB"
     ],
     "warn": {
      "zh": "兩個頂點都在圓周上時是「同弓形內的圓周角相等」，不是兩倍；另外要注意分清應否使用反角。",
      "en": "Two angles both at the circumference in the same segment are equal, not doubled. Always check whether the reflex centre angle is needed."
     },
     "vocab": [
      {
       "en": "angle at centre twice angle at circumference",
       "zh": "圓心角兩倍於圓周角"
      },
      {
       "en": "reflex angle",
       "zh": "反角（大於 $180^\\circ$ 小於 $360^\\circ$）"
      },
      {
       "en": "radii of the same circle",
       "zh": "同圓半徑相等"
      }
     ],
     "anim": {
      "cx": 210,
      "cy": 200,
      "r": 135,
      "points": {
       "O": {
        "centre": true
       },
       "A": {
        "at": 215
       },
       "B": {
        "at": 325
       },
       "P": {
        "at": 80
       }
      },
      "segments": [
       [
        "O",
        "A"
       ],
       [
        "O",
        "B"
       ],
       [
        "P",
        "A"
       ],
       [
        "P",
        "B"
       ]
      ],
      "steps": [
       {
        "zh": "觀察圓周角與圓心角是否對着同一條弧 AB：$\\widehat{AB}$。",
        "en": "Check that both angles stand on the same arc AB: $\\widehat{AB}$.",
        "circleArcs": [
         [
          "A",
          "B",
          "P",
          "accent"
         ]
        ],
        "mathLines": [
         "\\text{Same arc } AB"
        ],
        "clearAngle": [
         "O",
         "A",
         "B",
         "P"
        ]
       },
       {
        "zh": "同弧上的圓心角永遠是圓周角的兩倍：$\\angle AOB = 2\\angle APB = 2x$。",
        "en": "The angle at the centre is twice the angle at the circumference: $\\angle AOB = 2\\angle APB = 2x$.",
        "arcs": [
         [
          "O",
          "A",
          "B",
          "2x",
          "claim",
          28
         ]
        ],
        "circleArcs": [
         [
          "A",
          "B",
          "P",
          "accent"
         ]
        ],
        "ref": "(∠ at centre twice ∠ at ○ᶜᵉ)",
        "mathLines": [
         "\\angle AOB = 2\\angle APB = 2x"
        ],
        "final": true,
        "clearGoal": true,
        "answer": "∠AOB = 2∠APB",
        "clearAngle": [
         "O",
         "A",
         "B",
         "P"
        ]
       }
      ],
      "goal": [
       [
        "O",
        "A",
        "B",
        "2x"
       ]
      ],
      "givens": {
       "arcs": [
        [
         "P",
         "A",
         "B",
         "x",
         "given",
         28
        ]
       ]
      },
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "Angle at centre twice angle at circumference"
      }
     }
    },
    {
     "id": "en9-c2",
     "topic": "en09",
     "title": {
      "zh": "半圓上的圓周角與同弓形角（$\\angle$ in semi-circle & $\\angle$s in the same segment）",
      "en": "Angle in semi-circle & angles in the same segment"
     },
     "body": {
      "zh": "這兩條定理是圓形幾何最常用的工具：\n① 若 $AB$ 是直徑、$P$ 在圓周上，則半圓上的圓周角必為直角：\n{{math:0}}\n② 同一條弧（或弦）同一側的圓周角全部相等：\n{{math:1}}\n做題時先找「有沒有直徑」，再找「兩隻角是不是落在同一條弧的腳上」。",
      "en": "These two properties appear in almost every circle question:\n(1) If $AB$ is a diameter and $P$ lies on the circle, the angle in the semi-circle is a right angle:\n{{math:0}}\n(2) Angles at the circumference standing on the same arc (in the same segment) are equal:\n{{math:1}}\nCheck for diameters first, then trace the endpoints of each angle back to the same arc."
     },
     "math": [
      "\\angle APB = 90^\\circ \\quad (\\angle \\text{ in semi-circle})",
      "\\angle AXB = \\angle AYB \\quad (\\angle\\text{s in the same segment})"
     ],
     "warn": {
      "zh": "直徑必須「通過圓心」，且 $90^\\circ$ 的頂點要在圓周上；若兩隻角在弦的兩側，則是互補而不是相等。",
      "en": "The $90^\\circ$ vertex must lie on the circumference opposite a true diameter. Angles on opposite sides of a chord are supplementary, not equal."
     },
     "vocab": [
      {
       "en": "angle in semi-circle",
       "zh": "半圓上的圓周角"
      },
      {
       "en": "angles in the same segment",
       "zh": "同弓形內的圓周角"
      }
     ],
     "anim": {
      "cx": 210,
      "cy": 200,
      "r": 135,
      "points": {
       "O": {
        "centre": true
       },
       "A": {
        "at": 180
       },
       "B": {
        "at": 0
       },
       "P": {
        "at": 115
       },
       "Q": {
        "at": 62
       }
      },
      "segments": [
       [
        "A",
        "B"
       ],
       [
        "P",
        "A"
       ],
       [
        "P",
        "B"
       ],
       [
        "Q",
        "A"
       ],
       [
        "Q",
        "B"
       ]
      ],
      "steps": [
       {
        "zh": "AB 為直徑，半圓上的圓周角必為直角：$\\angle APB = 90^\\circ$。",
        "en": "AB is a diameter, so the angle in the semi-circle is right: $\\angle APB = 90^\\circ$.",
        "arcs": [
         [
          "P",
          "A",
          "B",
          "90°",
          "claim",
          24
         ]
        ],
        "polygons": [
         [
          "A",
          "P",
          "B"
         ]
        ],
        "ref": "(∠ in semi-circle)",
        "mathLines": [
         "\\angle APB = 90^\\circ"
        ],
        "clearAngle": [
         "O",
         "A",
         "B",
         "P",
         "Q"
        ]
       },
       {
        "zh": "同弓形內的圓周角對着同一條弧 AB，所以大小相等：$\\angle AQB = \\angle APB = 90^\\circ$。",
        "en": "Angles in the same segment stand on the same arc AB and are equal: $\\angle AQB = \\angle APB = 90^\\circ$.",
        "arcs": [
         [
          "Q",
          "A",
          "B",
          "90°",
          "accent",
          24
         ]
        ],
        "circleArcs": [
         [
          "A",
          "B",
          "P",
          "accent"
         ]
        ],
        "ref": "(∠s in the same segment)",
        "mathLines": [
         "\\angle AQB = \\angle APB = 90^\\circ"
        ],
        "final": true,
        "clearGoal": true,
        "answer": "∠APB = ∠AQB = 90°",
        "clearAngle": [
         "O",
         "A",
         "B",
         "P",
         "Q"
        ]
       }
      ],
      "goal": [
       [
        "P",
        "A",
        "B",
        "?"
       ]
      ],
      "givens": {},
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "Angle in semi-circle and angles in the same segment"
      }
     }
    },
    {
     "id": "en9-c3",
     "topic": "en09",
     "title": {
      "zh": "等弦、等弧與等角（equal chords, equal arcs, equal angles）",
      "en": "Equal chords, equal arcs and equal angles"
     },
     "body": {
      "zh": "在同一個圓（或等圓）內，弦長相等、弧長相等、圓心角／圓周角相等可以互相推導：\n{{math:0}}\n另外，若兩條相鄰弦相等（例如 $BC = CD$），除了 $\\triangle BCD$ 是等腰三角形之外，兩段弧所對的圓周角也相等（例如 $\\angle BAC = \\angle CAD$）。",
      "en": "In the same circle (or equal circles), equal chords, equal arcs, and equal angles at the centre or circumference correspond to one another:\n{{math:0}}\nWhenever two adjacent chords are equal (such as $BC = CD$), $\\triangle BCD$ is isosceles AND the circumference angles subtended by those two chords are equal."
     },
     "math": [
      "BC = CD \\iff \\widehat{BC} = \\widehat{CD}\n\\iff \\angle BOC = \\angle COD \\iff \\angle BAC = \\angle CAD"
     ],
     "warn": {
      "zh": "弧長與圓心角（或圓周角）成正比，但「弦長」並不是跟角度成正比，不要把 $2:1$ 的角度比例直接當成弦長比例。",
      "en": "Arc lengths are proportional to centre or circumference angles, but chord lengths are NOT proportional to angles."
     },
     "vocab": [
      {
       "en": "equal chords, equal angles",
       "zh": "等弦對等角"
      },
      {
       "en": "base angles of isosceles triangle",
       "zh": "等腰三角形底角"
      }
     ],
     "anim": {
      "cx": 210,
      "cy": 200,
      "r": 135,
      "points": {
       "O": {
        "centre": true,
        "hidden": true
       },
       "A": {
        "at": 160
       },
       "B": {
        "at": 100
       },
       "C": {
        "at": 40
       },
       "D": {
        "at": 260
       }
      },
      "segments": [
       [
        "A",
        "B"
       ],
       [
        "B",
        "C"
       ],
       [
        "D",
        "A"
       ],
       [
        "D",
        "B"
       ],
       [
        "D",
        "C"
       ]
      ],
      "steps": [
       {
        "zh": "兩條相鄰弦 AB 與 BC 等長，對應弧也相等：$AB = BC \\implies \\widehat{AB} = \\widehat{BC}$。",
        "en": "Equal chords AB and BC subtend equal arcs: $AB = BC \\implies \\widehat{AB} = \\widehat{BC}$.",
        "circleArcs": [
         [
          "A",
          "B",
          "D",
          "accent"
         ],
         [
          "B",
          "C",
          "D",
          "accent"
         ]
        ],
        "ticks": [
         [
          "A",
          "B",
          1
         ],
         [
          "B",
          "C",
          1
         ]
        ],
        "ref": "(equal chords, equal arcs)",
        "mathLines": [
         "AB = BC \\implies \\widehat{AB} = \\widehat{BC}"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D"
        ]
       },
       {
        "zh": "等弦所對的圓周角相等：$\\angle BDC = \\angle ADB = 30^\\circ$。",
        "en": "Equal chords subtend equal angles at the circumference: $\\angle BDC = \\angle ADB = 30^\\circ$.",
        "arcs": [
         [
          "D",
          "B",
          "C",
          "30°",
          "claim",
          34
         ]
        ],
        "ref": "(equal chords, equal angles)",
        "mathLines": [
         "\\angle BDC = \\angle ADB = 30^\\circ"
        ],
        "final": true,
        "clearGoal": true,
        "answer": "∠BDC = 30°",
        "clearAngle": [
         "A",
         "B",
         "C",
         "D"
        ]
       }
      ],
      "goal": [
       [
        "D",
        "B",
        "C",
        "?"
       ]
      ],
      "givens": {
       "ticks": [
        [
         "A",
         "B",
         1
        ],
        [
         "B",
         "C",
         1
        ]
       ],
       "arcs": [
        [
         "D",
         "A",
         "B",
         "30°",
         "given",
         34
        ]
       ]
      },
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "Equal chords and equal angles"
      }
     }
    },
    {
     "id": "en9-c4",
     "topic": "en09",
     "title": {
      "zh": "圓內接四邊形（opp. $\\angle$s, cyclic quad. & ext. $\\angle$, cyclic quad.）",
      "en": "Cyclic quadrilaterals: opposite angles & exterior angle"
     },
     "body": {
      "zh": "只要四個頂點都在圓上（五邊形 $ABCDE$ 內任何四點都可以！），它們就組成圓內接四邊形：\n① 對角互補：\n{{math:0}}\n② 外角等於內對角：\n{{math:1}}\n小技巧：遇到圓內接五邊形 $ABCDE$ 時，懂得選出合適的四點組成圓內接四邊形，往往一兩步就解到題目。",
      "en": "Any four vertices on a circle (including four vertices chosen from a cyclic pentagon $ABCDE$) form a cyclic quadrilateral:\n(1) Opposite angles are supplementary:\n{{math:0}}\n(2) An exterior angle equals the interior opposite angle:\n{{math:1}}\nTip: in a pentagon $ABCDE$ inscribed in a circle, pick the 4 vertices that connect the given angle to the target angle."
     },
     "math": [
      "\\angle A + \\angle C = 180^\\circ \\quad (\\text{opp. }\\angle\\text{s, cyclic quad.})",
      "\\angle CDE = \\angle B \\quad (\\text{ext. }\\angle\\text{, cyclic quad.})"
     ],
     "warn": {
      "zh": "圓內接四邊形是指四個頂點都在圓上；若其中一個頂點在圓心（例如 $ABCO$），就不是圓內接四邊形。",
      "en": "All four vertices must lie on the circle. A quadrilateral with one vertex at the centre $O$ is not cyclic."
     },
     "vocab": [
      {
       "en": "opposite angles, cyclic quadrilateral",
       "zh": "圓內接四邊形對角"
      },
      {
       "en": "exterior angle, cyclic quadrilateral",
       "zh": "圓內接四邊形外角"
      }
     ],
     "anim": {
      "cx": 195,
      "cy": 200,
      "r": 125,
      "points": {
       "O": {
        "centre": true,
        "hidden": true
       },
       "A": {
        "at": 140
       },
       "B": {
        "at": 55
       },
       "C": {
        "at": 335
       },
       "D": {
        "at": 215
       },
       "E": {
        "extend": [
         "D",
         "C"
        ],
        "k": 0.55
       }
      },
      "segments": [
       [
        "A",
        "B"
       ],
       [
        "B",
        "C"
       ],
       [
        "C",
        "D"
       ],
       [
        "D",
        "A"
       ],
       [
        "C",
        "E"
       ]
      ],
      "steps": [
       {
        "zh": "圓內接四邊形對角互補：$\\angle BCD = 180^\\circ - 105^\\circ = 75^\\circ$。",
        "en": "Opposite angles of a cyclic quadrilateral are supplementary: $\\angle BCD = 180^\\circ - 105^\\circ = 75^\\circ$.",
        "arcs": [
         [
          "C",
          "B",
          "D",
          "75°",
          "claim",
          26
         ]
        ],
        "polygons": [
         [
          "A",
          "B",
          "C",
          "D"
         ]
        ],
        "ref": "(opp. ∠s, cyclic quad.)",
        "mathLines": [
         "\\angle BCD = 180^\\circ - 105^\\circ = 75^\\circ"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "圓內接四邊形外角等於內對角：$\\angle BCE = \\angle BAD = 105^\\circ$。",
        "en": "An exterior angle of a cyclic quad. equals the interior opposite angle: $\\angle BCE = \\angle BAD = 105^\\circ$.",
        "arcs": [
         [
          "C",
          "B",
          "E",
          "105°",
          "accent",
          28
         ]
        ],
        "ref": "(ext. ∠, cyclic quad.)",
        "mathLines": [
         "\\angle BCE = \\angle BAD = 105^\\circ"
        ],
        "final": true,
        "clearGoal": true,
        "answer": "∠BCD = 75°, ∠BCE = 105°",
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       }
      ],
      "goal": [
       [
        "C",
        "B",
        "D",
        "?"
       ],
       [
        "C",
        "B",
        "E",
        "?"
       ]
      ],
      "givens": {
       "arcs": [
        [
         "A",
         "D",
         "B",
         "105°",
         "given",
         26
        ]
       ]
      },
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "Cyclic quadrilateral properties"
      }
     }
    },
    {
     "id": "en9-c5",
     "topic": "en09",
     "title": {
      "zh": "平行弦、相似三角形與畢氏定理逆定理",
      "en": "Parallel chords, similar triangles & converse of Pythagoras"
     },
     "body": {
      "zh": "圓內接幾何題常把以下三個工具結合起來：\n① 平行線：內錯角（alt. $\\angle$s）相等、同旁內角（int. $\\angle$s）互補；\n② 兩弦相交於 $T$ 時，利用同弓形角及對頂角證相似（AAA），再列對應邊比例：\n{{math:0}}\n③ 判斷兩條弦是否垂直，可檢查交點兩側三角形的三邊是否符合畢氏定理逆定理：\n{{math:1}}",
      "en": "Three algebraic-geometric tools often appear with circle theorems:\n(1) Parallel chords give equal alternate angles (alt. $\\angle$s) and supplementary interior angles (int. $\\angle$s).\n(2) Intersecting chords $PR$ and $QS$ at $T$ form similar triangles by AAA (angles in the same segment + vertically opposite angles):\n{{math:0}}\n(3) To test whether two chords are perpendicular, check the converse of Pythagoras' theorem:\n{{math:1}}"
     },
     "math": [
      "\\triangle PQT \\sim \\triangle SRT \\ (\\text{AAA}) \\implies \\frac{ST}{PT} = \\frac{RT}{QT}",
      "AE^{2} + BE^{2} = AB^{2}\n\\implies \\angle AEB = 90^\\circ \\ (\\text{converse of Pyth. theorem})"
     ],
     "warn": {
      "zh": "寫相似三角形時，頂點次序必須按等角對應排列；用畢氏逆定理時，只可用已知邊長計算，不可先假設 $90^\\circ$。",
      "en": "Match vertices in order of equal angles when writing similar triangles. Do not assume $90^\\circ$ before verifying $a^2+b^2=c^2$."
     },
     "vocab": [
      {
       "en": "corresponding sides, similar triangles",
       "zh": "相似三角形對應邊"
      },
      {
       "en": "converse of Pythagoras' theorem",
       "zh": "畢氏定理的逆定理"
      }
     ],
     "anim": {
      "cx": 210,
      "cy": 200,
      "r": 135,
      "points": {
       "O": {
        "centre": true,
        "hidden": true
       },
       "P": {
        "at": 165
       },
       "Q": {
        "at": 55
       },
       "R": {
        "at": 335
       },
       "S": {
        "at": 210
       },
       "T": {
        "cross": [
         "P",
         "R",
         "Q",
         "S"
        ]
       }
      },
      "segments": [
       [
        "P",
        "Q"
       ],
       [
        "R",
        "S"
       ],
       [
        "P",
        "R"
       ],
       [
        "Q",
        "S"
       ]
      ],
      "steps": [
       {
        "zh": "兩對同弓形圓周角分別相等：$\\angle QPT = \\angle RST$，$\\angle PQT = \\angle SRT$。",
        "en": "Two pairs of circumference angles stand on the same arcs: $\\angle QPT = \\angle RST,\\ \\angle PQT = \\angle SRT$.",
        "arcs": [
         [
          "P",
          "Q",
          "T",
          "α",
          "claim",
          26
         ],
         [
          "S",
          "R",
          "T",
          "α",
          "claim",
          26
         ],
         [
          "Q",
          "P",
          "T",
          "β",
          "accent",
          26
         ],
         [
          "R",
          "S",
          "T",
          "β",
          "accent",
          26
         ]
        ],
        "ref": "(∠s in the same segment)",
        "mathLines": [
         "\\angle QPT = \\angle RST",
         "\\angle PQT = \\angle SRT"
        ],
        "clearAngle": [
         "P",
         "Q",
         "R",
         "S",
         "T"
        ]
       },
       {
        "zh": "配對頂角 $\\angle PTQ = \\angle STR$，得 AAA 相似：$\\triangle PQT \\sim \\triangle SRT$。",
        "en": "With vertically opposite angles at T, AAA similarity gives $\\triangle PQT \\sim \\triangle SRT$.",
        "polygons": [
         [
          "P",
          "Q",
          "T"
         ],
         [
          "S",
          "R",
          "T"
         ]
        ],
        "arcs": [
         [
          "T",
          "P",
          "Q",
          "γ",
          "given",
          22
         ],
         [
          "T",
          "S",
          "R",
          "γ",
          "given",
          22
         ]
        ],
        "ref": "(vert. opp. ∠s); (AAA)",
        "mathLines": [
         "\\triangle PQT \\sim \\triangle SRT"
        ],
        "final": true,
        "answer": "△PQT ~ △SRT (AAA)",
        "clearAngle": [
         "P",
         "Q",
         "R",
         "S",
         "T"
        ]
       }
      ],
      "goal": [],
      "givens": {},
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "Similar triangles from intersecting chords"
      }
     }
    },
    {
     "id": "en9-c6",
     "topic": "en09",
     "title": {
      "zh": "圓的切線與交錯弓形角（tangent $\\perp$ radius & $\\angle$ in alt. segment）",
      "en": "Tangents and angle in the alternate segment"
     },
     "body": {
      "zh": "若 $RS$ 是圓在 $R$ 點的切線，$P$、$Q$ 在圓上：\n① 切線與接觸點半徑垂直（tangent $\\perp$ radius）；\n② 交錯弓形角定理：切線與弦的夾角，等於弦在另一側弓形所對的圓周角：\n{{math:0}}\n當切線 $RS$ 與割線 $QPS$ 從同一外點 $S$ 出發時，配共用角 $\\angle PSR$ 即得 $\\triangle PRS \\sim \\triangle RQS$（AAA）。",
      "en": "When $RS$ is tangent to the circle at $R$ and $P, Q$ lie on the circle:\n(1) The tangent is perpendicular to the radius at the contact point (tangent $\\perp$ radius).\n(2) Angle in the alternate segment: the angle between the tangent and a chord equals the angle in the alternate segment:\n{{math:0}}\nWith a secant $QPS$ meeting the tangent at $S$, the common angle $\\angle PSR$ gives $\\triangle PRS \\sim \\triangle RQS$ (AAA)."
     },
     "math": [
      "\\angle PRS = \\angle RQS \\quad (\\angle \\text{ in alt. segment})"
     ],
     "warn": {
      "zh": "$\\angle PRS$ 與 $\\angle RQS$ 必須站在「同一條弦 $PR$」兩側：切線一側的角對着弦另一側的圓周角。",
      "en": "Always identify the shared chord $PR$: the tangent–chord angle on one side equals the circumference angle on the opposite side of $PR$."
     },
     "vocab": [
      {
       "en": "angle in the alternate segment",
       "zh": "交錯弓形的圓周角"
      },
      {
       "en": "common angle",
       "zh": "公共角"
      }
     ],
     "anim": {
      "cx": 250,
      "cy": 195,
      "r": 85,
      "points": {
       "O": {
        "centre": true,
        "hidden": true
       },
       "Q": {
        "at": 28
       },
       "P": {
        "at": 208
       },
       "S": {
        "at": 208,
        "r": 2.05
       },
       "R": {
        "at": 269.18
       }
      },
      "segments": [
       [
        "P",
        "Q"
       ],
       [
        "Q",
        "R"
       ],
       [
        "P",
        "R"
       ],
       [
        "Q",
        "S"
       ],
       [
        "R",
        "S"
       ]
      ],
      "steps": [
       {
        "zh": "弦 $PR$ 將圓分成兩側，切線角 $\\angle PRS$ 對着另一側弓形的圓周角 $\\angle RQS$：$\\angle RQS = \\angle PRS = 40^\\circ$。",
        "en": "Chord $PR$ separates the circle; the tangent–chord angle equals the angle in the alternate segment: $\\angle RQS = \\angle PRS = 40^\\circ$.",
        "arcs": [
         [
          "Q",
          "P",
          "R",
          "40°",
          "claim",
          28
         ]
        ],
        "rays": [
         [
          "P",
          "R",
          "accent"
         ],
         [
          "R",
          "S",
          "given"
         ],
         [
          "Q",
          "P",
          "claim"
         ],
         [
          "Q",
          "R",
          "claim"
         ]
        ],
        "ref": "(∠ in alt. segment)",
        "mathLines": [
         "\\angle RQS = \\angle PRS = 40^\\circ"
        ],
        "final": true,
        "clearGoal": true,
        "answer": "∠RQS = ∠PRS",
        "clearAngle": [
         "P",
         "Q",
         "R",
         "S"
        ]
       }
      ],
      "goal": [
       [
        "Q",
        "P",
        "R",
        "?"
       ]
      ],
      "givens": {
       "arcs": [
        [
         "R",
         "P",
         "S",
         "40°",
         "given",
         26
        ]
       ]
      },
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "Angle in the alternate segment"
      }
     }
    }
   ],
   "long": [
    {
     "id": "eph-en09-q1",
     "type": "long",
     "topic": "en09",
     "unit": 11,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 1,
     "code": "CW-Q1",
     "source": "Classwork Sec. A Q1 · [EPH Skills 11&12.1 — Cyclic Quadrilateral]",
     "stem": {
      "en": "In the figure, $ABCD$ is a circle. $AC$ and $BD$ intersect at the point $E$. It is given that $BC = CD$, $\\angle ABD = 27^\\circ$ and $\\angle BDC = 70^\\circ$. Find $\\angle CBD$ and $\\angle ADB$.",
      "zh": "圖中，$ABCD$ 為一圓。$AC$ 與 $BD$ 相交於點 $E$。已知 $BC = CD$、$\\angle ABD = 27^\\circ$ 及 $\\angle BDC = 70^\\circ$。求 $\\angle CBD$ 及 $\\angle ADB$。"
     },
     "marks": 3,
     "review": null,
     "anim": {
      "cx": 210,
      "cy": 200,
      "r": 135,
      "points": {
       "O": {
        "centre": true,
        "hidden": true
       },
       "D": {
        "at": 90
       },
       "A": {
        "at": 144
       },
       "B": {
        "at": 170
       },
       "C": {
        "at": 310
       },
       "E": {
        "cross": [
         "A",
         "C",
         "B",
         "D"
        ],
        "labelOffset": [
         0,
         -14
        ]
       }
      },
      "segments": [
       [
        "A",
        "B"
       ],
       [
        "B",
        "C"
       ],
       [
        "C",
        "D"
       ],
       [
        "D",
        "A"
       ],
       [
        "A",
        "C"
       ],
       [
        "B",
        "D"
       ]
      ],
      "steps": [
       {
        "zh": "在 $\\triangle BCD$ 中，因 $BC = CD$，底角相等：$\\angle CBD = \\angle BDC = 70^\\circ$。",
        "en": "In $\\triangle BCD$, $BC = CD$ gives equal base angles: $\\angle CBD = \\angle BDC = 70^\\circ$.",
        "polygons": [
         [
          "B",
          "C",
          "D"
         ]
        ],
        "arcs": [
         [
          "B",
          "C",
          "D",
          "70°",
          "claim",
          24
         ]
        ],
        "ref": "(base ∠s, isos. △)",
        "mathLines": [
         "\\angle CBD = \\angle BDC = 70^\\circ"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "由 $\\triangle BCD$ 內角和求頂角：$\\angle BCD = 180^\\circ - 70^\\circ - 70^\\circ = 40^\\circ$。",
        "en": "Use the angle sum of $\\triangle BCD$: $\\angle BCD = 180^\\circ - 70^\\circ - 70^\\circ = 40^\\circ$.",
        "polygons": [
         [
          "B",
          "C",
          "D"
         ]
        ],
        "arcs": [
         [
          "C",
          "B",
          "D",
          "40°",
          "claim",
          26
         ]
        ],
        "ref": "(∠ sum of △)",
        "mathLines": [
         "\\angle BCD = 180^\\circ - 70^\\circ - 70^\\circ = 40^\\circ"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "圓內接四邊形 $ABCD$ 對角互補：$\\angle BAD = 180^\\circ - 40^\\circ = 140^\\circ$。",
        "en": "Opposite angles of cyclic quad. $ABCD$ are supplementary: $\\angle BAD = 180^\\circ - 40^\\circ = 140^\\circ$.",
        "polygons": [
         [
          "A",
          "B",
          "C",
          "D"
         ]
        ],
        "arcs": [
         [
          "A",
          "B",
          "D",
          "140°",
          "claim",
          20
         ]
        ],
        "ref": "(opp. ∠s, cyclic quad.)",
        "mathLines": [
         "\\angle BAD = 180^\\circ - 40^\\circ = 140^\\circ"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "最後在 $\\triangle ABD$ 用內角和：$\\angle ADB = 180^\\circ - 140^\\circ - 27^\\circ = 13^\\circ$。",
        "en": "Finally, by the angle sum of $\\triangle ABD$: $\\angle ADB = 180^\\circ - 140^\\circ - 27^\\circ = 13^\\circ$.",
        "polygons": [
         [
          "A",
          "B",
          "D"
         ]
        ],
        "arcs": [
         [
          "B",
          "C",
          "D",
          "70°",
          "claim",
          24
         ],
         [
          "D",
          "A",
          "B",
          "13°",
          "accent",
          42
         ]
        ],
        "ref": "(∠ sum of △)",
        "mathLines": [
         "\\angle ADB = 180^\\circ - 140^\\circ - 27^\\circ = 13^\\circ"
        ],
        "final": true,
        "clearGoal": true,
        "answer": "∠CBD = 70°, ∠ADB = 13°",
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       }
      ],
      "goal": [
       [
        "B",
        "C",
        "D",
        "∠CBD"
       ],
       [
        "D",
        "A",
        "B",
        "∠ADB"
       ]
      ],
      "givens": {
       "ticks": [
        [
         "B",
         "C",
         1
        ],
        [
         "C",
         "D",
         1
        ]
       ],
       "arcs": [
        [
         "B",
         "A",
         "D",
         "27°",
         "given",
         34
        ],
        [
         "D",
         "B",
         "C",
         "70°",
         "given",
         24
        ]
       ]
      },
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "CW Q1: Cyclic quadrilateral ABCD"
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 用等腰三角形求 $\\angle CBD$",
         "en": "Step 1 · Find $\\angle CBD$ from the isosceles triangle"
        },
        "math": "\\because BC = CD\n\\therefore \\angle CBD = \\angle BDC = 70^\\circ",
        "zh": "在 $\\triangle BCD$ 中，因為 $BC = CD$，兩隻底角相等（base $\\angle$s, isos. $\\triangle$），所以 $\\angle CBD = 70^\\circ$。",
        "en": "In $\\triangle BCD$, since $BC = CD$, the base angles are equal (base $\\angle$s, isos. $\\triangle$), so $\\angle CBD = 70^\\circ$.",
        "marking": "(1A)",
        "highlight": [
         "\\angle CBD = 70^\\circ"
        ]
       },
       {
        "title": {
         "zh": "第 2 步 · 求 $\\angle BCD$ 再用圓內接四邊形對角",
         "en": "Step 2 · Find $\\angle BCD$, then use cyclic quadrilateral"
        },
        "math": "\\angle BCD = 180^\\circ - 70^\\circ - 70^\\circ = 40^\\circ\n\\angle BAD = 180^\\circ - 40^\\circ = 140^\\circ",
        "zh": "由 $\\triangle BCD$ 內角和（$\\angle$ sum of $\\triangle$）得 $\\angle BCD = 40^\\circ$。因為 $ABCD$ 是圓內接四邊形（opp. $\\angle$s, cyclic quad.），所以 $\\angle BAD = 180^\\circ - 40^\\circ = 140^\\circ$。",
        "en": "By the angle sum of $\\triangle BCD$ ($\\angle$ sum of $\\triangle$), $\\angle BCD = 40^\\circ$. Since $ABCD$ is a cyclic quadrilateral (opp. $\\angle$s, cyclic quad.), $\\angle BAD = 180^\\circ - 40^\\circ = 140^\\circ$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 在 $\\triangle ABD$ 求 $\\angle ADB$",
         "en": "Step 3 · Find $\\angle ADB$ in $\\triangle ABD$"
        },
        "math": "\\angle ADB = 180^\\circ - 140^\\circ - 27^\\circ = 13^\\circ",
        "zh": "在 $\\triangle ABD$ 中用三角形內角和（$\\angle$ sum of $\\triangle$），得 $\\angle ADB = 180^\\circ - 140^\\circ - 27^\\circ = 13^\\circ$。",
        "en": "By the angle sum of $\\triangle ABD$ ($\\angle$ sum of $\\triangle$), $\\angle ADB = 180^\\circ - 140^\\circ - 27^\\circ = 13^\\circ$.",
        "marking": "(1A)",
        "highlight": [
         "\\angle ADB = 13^\\circ"
        ]
       }
      ],
      "traps": [
       {
        "label": "看錯等角",
        "labelEn": "Wrong equal angles",
        "zh": "$BC = CD$ 給出 $\\angle CBD = \\angle BDC$，不要誤寫成 $\\angle BCD = 70^\\circ$。",
        "en": "$BC = CD$ gives $\\angle CBD = \\angle BDC$, not $\\angle BCD = 70^\\circ$."
       }
      ],
      "tip": {
       "zh": "等腰三角形配圓內接四邊形：先算出頂角 $\\angle BCD$，再用對角互補轉到對面 $\\triangle ABD$。",
       "en": "Find the apex angle $\\angle BCD$ in the isosceles triangle first, then use opposite angles of the cyclic quadrilateral to move across to $\\triangle ABD$."
      },
      "alt": [
       {
        "name": {
         "zh": "同弓形解法",
         "en": "Same-segment method"
        },
        "zh": "亦可用同弓形角：$\\angle ACD = \\angle ABD = 27^\\circ$（$\\angle$s in the same segment），故 $\\angle ACB = 40^\\circ - 27^\\circ = 13^\\circ$，再由同弓形得 $\\angle ADB = \\angle ACB = 13^\\circ$。",
        "en": "Using $\\angle$s in the same segment: $\\angle ACD = \\angle ABD = 27^\\circ$, so $\\angle ACB = 40^\\circ - 27^\\circ = 13^\\circ$, and $\\angle ADB = \\angle ACB = 13^\\circ$."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en09-q2",
     "type": "long",
     "topic": "en09",
     "unit": 11,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 1,
     "code": "CW-Q2",
     "source": "Classwork Sec. A Q2 · [EPH Skills 11&12.2 — Angle in Semi-circle & Cyclic Quad.]",
     "stem": {
      "en": "In the figure, $AD$ is a diameter of the circle $ABCDE$. $AD$ and $CE$ intersect at the point $F$. It is given that $\\angle ABC = 108^\\circ$. Find $\\angle AEC$ and $\\angle CED$.",
      "zh": "圖中，$AD$ 為圓 $ABCDE$ 的直徑。$AD$ 與 $CE$ 相交於點 $F$。已知 $\\angle ABC = 108^\\circ$。求 $\\angle AEC$ 及 $\\angle CED$。"
     },
     "marks": 3,
     "review": null,
     "anim": {
      "cx": 210,
      "cy": 200,
      "r": 135,
      "points": {
       "O": {
        "centre": true,
        "hidden": true
       },
       "A": {
        "at": 196
       },
       "B": {
        "at": 122
       },
       "C": {
        "at": 52
       },
       "D": {
        "at": 16
       },
       "E": {
        "at": 265
       },
       "F": {
        "cross": [
         "A",
         "D",
         "C",
         "E"
        ],
        "labelOffset": [
         -13,
         -8
        ]
       }
      },
      "segments": [
       [
        "A",
        "B"
       ],
       [
        "B",
        "C"
       ],
       [
        "C",
        "D"
       ],
       [
        "D",
        "E"
       ],
       [
        "E",
        "A"
       ],
       [
        "A",
        "D"
       ],
       [
        "A",
        "C"
       ],
       [
        "C",
        "E"
       ]
      ],
      "steps": [
       {
        "zh": "選定圓內接四邊形 $ABCE$，對角互補：$\\angle AEC = 180^\\circ - 108^\\circ = 72^\\circ$。",
        "en": "In cyclic quadrilateral $ABCE$, opposite angles are supplementary: $\\angle AEC = 180^\\circ - 108^\\circ = 72^\\circ$.",
        "polygons": [
         [
          "A",
          "B",
          "C",
          "E"
         ]
        ],
        "arcs": [
         [
          "E",
          "A",
          "C",
          "72°",
          "claim",
          28
         ]
        ],
        "ref": "(opp. ∠s, cyclic quad.)",
        "mathLines": [
         "\\angle AEC = 180^\\circ - 108^\\circ = 72^\\circ"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F"
        ]
       },
       {
        "zh": "$AD$ 為直徑，半圓上的圓周角是直角：$\\angle AED = 90^\\circ$。",
        "en": "Since $AD$ is a diameter, the angle in the semi-circle is a right angle: $\\angle AED = 90^\\circ$.",
        "polygons": [
         [
          "A",
          "E",
          "D"
         ]
        ],
        "arcs": [
         [
          "E",
          "A",
          "D",
          "90°",
          "accent",
          22
         ]
        ],
        "ref": "(∠ in semi-circle)",
        "mathLines": [
         "\\angle AED = 90^\\circ"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F"
        ]
       },
       {
        "zh": "將直角減去 $\\angle AEC$：$\\angle CED = 90^\\circ - 72^\\circ = 18^\\circ$。",
        "en": "Subtract $\\angle AEC$ from $90^\\circ$: $\\angle CED = 90^\\circ - 72^\\circ = 18^\\circ$.",
        "arcs": [
         [
          "E",
          "A",
          "C",
          "72°",
          "claim",
          28
         ],
         [
          "E",
          "C",
          "D",
          "18°",
          "accent",
          42
         ]
        ],
        "mathLines": [
         "\\angle CED = 90^\\circ - 72^\\circ = 18^\\circ"
        ],
        "final": true,
        "clearGoal": true,
        "answer": "∠AEC = 72°, ∠CED = 18°",
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F"
        ]
       }
      ],
      "goal": [
       [
        "E",
        "A",
        "C",
        "∠AEC"
       ],
       [
        "E",
        "C",
        "D",
        "∠CED"
       ]
      ],
      "givens": {
       "arcs": [
        [
         "B",
         "A",
         "C",
         "108°",
         "given",
         24
        ]
       ]
      },
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "CW Q2: Diameter AD in circle ABCDE"
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 選圓內接四邊形 $ABCE$ 求 $\\angle AEC$",
         "en": "Step 1 · Use cyclic quadrilateral $ABCE$ to find $\\angle AEC$"
        },
        "math": "\\angle AEC = 180^\\circ - 108^\\circ = 72^\\circ",
        "zh": "$A$、$B$、$C$、$E$ 四點共圓，由圓內接四邊形對角互補（opp. $\\angle$s, cyclic quad.）得 $\\angle AEC = 180^\\circ - 108^\\circ = 72^\\circ$。",
        "en": "Since $ABCE$ is a cyclic quadrilateral (opp. $\\angle$s, cyclic quad.), $\\angle AEC = 180^\\circ - 108^\\circ = 72^\\circ$.",
        "marking": "(1A)",
        "highlight": [
         "\\angle AEC = 72^\\circ"
        ]
       },
       {
        "title": {
         "zh": "第 2 步 · 用直徑 $AD$ 找半圓直角 $\\angle AED$",
         "en": "Step 2 · Use diameter $AD$ to get $\\angle AED = 90^\\circ$"
        },
        "math": "\\angle AED = 90^\\circ",
        "zh": "因為 $AD$ 是直徑，半圓上的圓周角是直角（$\\angle$ in semi-circle），所以 $\\angle AED = 90^\\circ$。",
        "en": "Since $AD$ is a diameter, the angle in the semi-circle is a right angle ($\\angle$ in semi-circle), so $\\angle AED = 90^\\circ$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 相減求 $\\angle CED$",
         "en": "Step 3 · Subtract to find $\\angle CED$"
        },
        "math": "\\angle CED = 90^\\circ - 72^\\circ = 18^\\circ",
        "zh": "將直角減去 $\\angle AEC$：$\\angle CED = \\angle AED - \\angle AEC = 90^\\circ - 72^\\circ = 18^\\circ$。",
        "en": "Subtracting $\\angle AEC$ from $\\angle AED$ gives $\\angle CED = 90^\\circ - 72^\\circ = 18^\\circ$.",
        "marking": "(1A)",
        "highlight": [
         "\\angle CED = 18^\\circ"
        ]
       }
      ],
      "traps": [
       {
        "label": "誤看五邊形",
        "labelEn": "Picking the wrong 4 vertices",
        "zh": "五邊形 $ABCDE$ 不是四邊形，必須從五點中挑出 $ABCE$ 才能對着 $\\angle ABC$ 用對角互補。",
        "en": "The pentagon $ABCDE$ has 5 vertices; choose the 4 vertices $ABCE$ so that $\\angle ABC$ and $\\angle AEC$ are opposite angles."
       }
      ],
      "tip": {
       "zh": "直徑 $AD$ 配五邊形時，先用半圓直角 $\\angle AED = 90^\\circ$ 與四點共圓 $ABCE$。",
       "en": "With diameter $AD$ inside a pentagon, look for the semi-circle right angle $\\angle AED = 90^\\circ$ and the 4-point cyclic quad. $ABCE$."
      },
      "alt": [
       {
        "name": {
         "zh": "連弦 $CD$ 做法",
         "en": "Using $\\angle ACD = 90^\\circ$"
        },
        "zh": "亦可考慮四邊形 $ABCD$：$\\angle ADC = 180^\\circ - 108^\\circ = 72^\\circ$，且 $\\angle ACD = 90^\\circ$（半圓直角），所以 $\\angle CAD = 18^\\circ$，再由同弓形得 $\\angle CED = \\angle CAD = 18^\\circ$。",
        "en": "Using cyclic quad. $ABCD$: $\\angle ADC = 72^\\circ$, and $\\angle ACD = 90^\\circ$ ($\\angle$ in semi-circle), giving $\\angle CAD = 18^\\circ = \\angle CED$ ($\\angle$s in the same segment)."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en09-q3",
     "type": "long",
     "topic": "en09",
     "unit": 11,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 2,
     "code": "CW-Q3",
     "source": "Classwork Sec. A Q3 · [EPH Skills 11&12.2 — Angle at Centre & Circumference]",
     "stem": {
      "en": "In the figure, $O$ is the centre of the semi-circle $ABCD$. $OC$ and $BD$ intersect at $E$. It is given that $\\angle ODB = 35^\\circ$ and $\\angle CBD = 32^\\circ$. Find $\\angle DOE$ and $\\angle BOC$.",
      "zh": "圖中，$O$ 為半圓 $ABCD$ 的圓心。$OC$ 與 $BD$ 相交於 $E$。已知 $\\angle ODB = 35^\\circ$ 及 $\\angle CBD = 32^\\circ$。求 $\\angle DOE$ 及 $\\angle BOC$。"
     },
     "marks": 3,
     "review": null,
     "anim": {
      "cx": 210,
      "cy": 235,
      "r": 145,
      "points": {
       "O": {
        "centre": true,
        "labelOffset": [
         0,
         16
        ]
       },
       "A": {
        "at": 180
       },
       "D": {
        "at": 0
       },
       "B": {
        "at": 110
       },
       "C": {
        "at": 64
       },
       "E": {
        "cross": [
         "O",
         "C",
         "B",
         "D"
        ],
        "labelOffset": [
         12,
         4
        ]
       }
      },
      "segments": [
       [
        "A",
        "D"
       ],
       [
        "O",
        "B"
       ],
       [
        "O",
        "C"
       ],
       [
        "B",
        "D"
       ],
       [
        "B",
        "C"
       ],
       [
        "C",
        "D"
       ]
      ],
      "steps": [
       {
        "zh": "在弧 $CD$ 上，圓心角是圓周角的兩倍：$\\angle DOE = \\angle DOC = 2(32^\\circ) = 64^\\circ$。",
        "en": "On arc $CD$, the centre angle is twice the circumference angle: $\\angle DOE = 2(32^\\circ) = 64^\\circ$.",
        "circleArcs": [
         [
          "C",
          "D",
          "B",
          "accent"
         ]
        ],
        "arcs": [
         [
          "O",
          "D",
          "C",
          "64°",
          "claim",
          28
         ]
        ],
        "ref": "(∠ at centre twice ∠ at ○ᶜᵉ)",
        "mathLines": [
         "\\angle DOE = 2\\angle CBD = 64^\\circ"
        ],
        "clearAngle": [
         "O",
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "$OB = OD$ 為半徑，等腰 $\\triangle OBD$ 底角相等：$\\angle OBD = \\angle ODB = 35^\\circ$。",
        "en": "$OB = OD$ (radii), so base angles of isosceles $\\triangle OBD$ are equal: $\\angle OBD = 35^\\circ$.",
        "radii": [
         "B",
         "D"
        ],
        "polygons": [
         [
          "O",
          "B",
          "D"
         ]
        ],
        "arcs": [
         [
          "B",
          "O",
          "D",
          "35°",
          "claim",
          32
         ]
        ],
        "ref": "(radii of same circle); (base ∠s, isos. △)",
        "mathLines": [
         "\\angle OBD = \\angle ODB = 35^\\circ"
        ],
        "clearAngle": [
         "O",
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "在 $\\triangle OBD$ 用內角和求 $\\angle BOD$：$\\angle BOD = 180^\\circ - 35^\\circ - 35^\\circ = 110^\\circ$。",
        "en": "By angle sum of $\\triangle OBD$: $\\angle BOD = 180^\\circ - 35^\\circ - 35^\\circ = 110^\\circ$.",
        "polygons": [
         [
          "O",
          "B",
          "D"
         ]
        ],
        "arcs": [
         [
          "O",
          "B",
          "D",
          "110°",
          "accent",
          22
         ]
        ],
        "ref": "(∠ sum of △)",
        "mathLines": [
         "\\angle BOD = 110^\\circ"
        ],
        "clearAngle": [
         "O",
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "相減求 $\\angle BOC$：$\\angle BOC = 110^\\circ - 64^\\circ = 46^\\circ$。",
        "en": "Subtract to find $\\angle BOC$: $\\angle BOC = 110^\\circ - 64^\\circ = 46^\\circ$.",
        "arcs": [
         [
          "O",
          "D",
          "C",
          "64°",
          "claim",
          28
         ],
         [
          "O",
          "B",
          "C",
          "46°",
          "accent",
          38
         ]
        ],
        "mathLines": [
         "\\angle BOC = 110^\\circ - 64^\\circ = 46^\\circ"
        ],
        "final": true,
        "clearGoal": true,
        "answer": "∠DOE = 64°, ∠BOC = 46°",
        "clearAngle": [
         "O",
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       }
      ],
      "goal": [
       [
        "O",
        "D",
        "C",
        "∠DOE"
       ],
       [
        "O",
        "B",
        "C",
        "∠BOC"
       ]
      ],
      "givens": {
       "arcs": [
        [
         "D",
         "O",
         "B",
         "35°",
         "given",
         34
        ],
        [
         "B",
         "C",
         "D",
         "32°",
         "given",
         30
        ]
       ]
      },
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "CW Q3: Semi-circle ABCD"
      },
      "semi": [
       "A",
       "D",
       "B"
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 圓心角兩倍於圓周角求 $\\angle DOE$",
         "en": "Step 1 · Find $\\angle DOE$ using angle at centre twice angle at circumference"
        },
        "math": "\\angle DOE = \\angle DOC = 2\\angle CBD = 2(32^\\circ) = 64^\\circ",
        "zh": "弧 $CD$ 所對的圓心角 $\\angle DOC$ 是圓周角 $\\angle CBD$ 的兩倍（$\\angle$ at centre twice $\\angle$ at $\\odot^{\\text{ce}}$），因此 $\\angle DOE = 64^\\circ$。",
        "en": "Both $\\angle DOC$ and $\\angle CBD$ stand on arc $CD$, so $\\angle DOE = \\angle DOC = 2(32^\\circ) = 64^\\circ$ ($\\angle$ at centre twice $\\angle$ at $\\odot^{\\text{ce}}$).",
        "marking": "(1A)",
        "highlight": [
         "\\angle DOE = 64^\\circ"
        ]
       },
       {
        "title": {
         "zh": "第 2 步 · 用等腰三角形 $OBD$ 求 $\\angle BOD$",
         "en": "Step 2 · Use isosceles $\\triangle OBD$ to find $\\angle BOD$"
        },
        "math": "OB = OD \\implies \\angle OBD = \\angle ODB = 35^\\circ\n\\angle BOD = 180^\\circ - 35^\\circ - 35^\\circ = 110^\\circ",
        "zh": "$OB$ 與 $OD$ 都是半徑，所以 $\\angle OBD = \\angle ODB = 35^\\circ$（base $\\angle$s, isos. $\\triangle$）。由三角形內角和得 $\\angle BOD = 110^\\circ$。",
        "en": "Since $OB = OD$ (radii), $\\angle OBD = \\angle ODB = 35^\\circ$ (base $\\angle$s, isos. $\\triangle$). By angle sum of $\\triangle OBD$, $\\angle BOD = 110^\\circ$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 相減求 $\\angle BOC$",
         "en": "Step 3 · Subtract to find $\\angle BOC$"
        },
        "math": "\\angle BOC = \\angle BOD - \\angle DOE = 110^\\circ - 64^\\circ = 46^\\circ",
        "zh": "因為 $\\angle BOD = \\angle BOC + \\angle DOE$，所以 $\\angle BOC = 110^\\circ - 64^\\circ = 46^\\circ$。",
        "en": "Since $\\angle BOD = \\angle BOC + \\angle DOE$, $\\angle BOC = 110^\\circ - 64^\\circ = 46^\\circ$.",
        "marking": "(1A)",
        "highlight": [
         "\\angle BOC = 46^\\circ"
        ]
       }
      ],
      "traps": [
       {
        "label": "誤當直角",
        "labelEn": "Assuming $\\angle OCB = 90^\\circ$",
        "zh": "$OC$ 是半徑不是直徑，沒有題目說明時切勿假設 $\\angle OEC = 90^\\circ$。",
        "en": "$OC$ is a radius, not perpendicular to $BD$. Do not assume $\\angle OEC = 90^\\circ$."
       }
      ],
      "tip": {
       "zh": "看到圓心 $O$，立即標出等長的半徑，等腰三角形往往就是解開第二問的關鍵。",
       "en": "When the centre $O$ is given, mark the equal radii right away — the resulting isosceles triangle unlocks the second angle."
      },
      "alt": [
       {
        "name": {
         "zh": "用 $\\triangle OBC$ 等腰驗算",
         "en": "Check with isosceles $\\triangle OBC$"
        },
        "zh": "$\\angle OBC = \\angle OBD + \\angle CBD = 35^\\circ + 32^\\circ = 67^\\circ$。因 $OB = OC$，$\\angle OCB = 67^\\circ$，故 $\\angle BOC = 180^\\circ - 2(67^\\circ) = 46^\\circ$。",
        "en": "$\\angle OBC = 35^\\circ + 32^\\circ = 67^\\circ$. Since $OB = OC$, $\\angle OCB = 67^\\circ$, so $\\angle BOC = 180^\\circ - 2(67^\\circ) = 46^\\circ$."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en09-q4",
     "type": "long",
     "topic": "en09",
     "unit": 11,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 2,
     "code": "CW-Q4",
     "source": "Classwork Sec. A Q4 · [EPH Skills 11&12.3 — Similar Triangles]",
     "stem": {
      "en": "In the figure, $PQ$, $QR$, $RS$ and $PS$ are chords of the circle. $PR$ and $QS$ intersect at $T$.",
      "zh": "圖中，$PQ$、$QR$、$RS$ 及 $PS$ 為圓上的弦。$PR$ 與 $QS$ 相交於 $T$。"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "Prove that $\\triangle PQT \\sim \\triangle SRT$.",
       "zh": "證明 $\\triangle PQT \\sim \\triangle SRT$。",
       "marks": 2
      },
      {
       "label": "(b)",
       "en": "If $PT = 9$, $QT = 18$ and $RT = 21$, find $ST$.",
       "zh": "若 $PT = 9$、$QT = 18$ 及 $RT = 21$，求 $ST$。",
       "marks": 2
      }
     ],
     "marks": 4,
     "review": null,
     "anim": {
      "cx": 210,
      "cy": 200,
      "r": 135,
      "points": {
       "O": {
        "centre": true,
        "hidden": true
       },
       "P": {
        "at": 165
       },
       "Q": {
        "at": 55
       },
       "R": {
        "at": 335
       },
       "S": {
        "at": 210
       },
       "T": {
        "cross": [
         "P",
         "R",
         "Q",
         "S"
        ],
        "labelOffset": [
         0,
         16
        ]
       }
      },
      "segments": [
       [
        "P",
        "Q"
       ],
       [
        "Q",
        "R"
       ],
       [
        "R",
        "S"
       ],
       [
        "P",
        "S"
       ],
       [
        "P",
        "R"
       ],
       [
        "Q",
        "S"
       ]
      ],
      "steps": [
       {
        "zh": "(a) 對着弧 $QR$ 的同弓形圓周角相等：$\\angle QPT = \\angle RST$。",
        "en": "(a) Angles in the same segment on arc $QR$ are equal: $\\angle QPT = \\angle RST$.",
        "circleArcs": [
         [
          "Q",
          "R",
          "P",
          "accent"
         ]
        ],
        "arcs": [
         [
          "P",
          "Q",
          "T",
          "α",
          "claim",
          28
         ],
         [
          "S",
          "R",
          "T",
          "α",
          "claim",
          28
         ]
        ],
        "ref": "(∠s in the same segment)",
        "mathLines": [
         "\\angle QPT = \\angle RST"
        ],
        "clearAngle": [
         "P",
         "Q",
         "R",
         "S",
         "T"
        ]
       },
       {
        "zh": "(a) 同樣對着弧 $PS$ 的圓周角相等，加上對頂角：$\\triangle PQT \\sim \\triangle SRT$。",
        "en": "(a) Angles on arc $PS$ and vertically opposite angles at $T$ match, so $\\triangle PQT \\sim \\triangle SRT$.",
        "polygons": [
         [
          "P",
          "Q",
          "T"
         ],
         [
          "S",
          "R",
          "T"
         ]
        ],
        "arcs": [
         [
          "Q",
          "P",
          "T",
          "β",
          "accent",
          26
         ],
         [
          "R",
          "S",
          "T",
          "β",
          "accent",
          26
         ],
         [
          "T",
          "P",
          "Q",
          "γ",
          "given",
          20
         ],
         [
          "T",
          "S",
          "R",
          "γ",
          "given",
          20
         ]
        ],
        "ref": "(∠s in the same segment); (vert. opp. ∠s); (AAA)",
        "mathLines": [
         "\\angle PQT = \\angle SRT",
         "\\angle PTQ = \\angle STR",
         "\\therefore \\triangle PQT \\sim \\triangle SRT"
        ],
        "clearAngle": [
         "P",
         "Q",
         "R",
         "S",
         "T"
        ]
       },
       {
        "zh": "(b) 標出已知邊長並寫出相似三角形對應邊比例：$\\frac{ST}{PT} = \\frac{RT}{QT}$。",
        "en": "(b) Label the given lengths and match corresponding sides: $\\frac{ST}{PT} = \\frac{RT}{QT}$.",
        "polygons": [
         [
          "P",
          "Q",
          "T"
         ],
         [
          "S",
          "R",
          "T"
         ]
        ],
        "segmentLabels": [
         {
          "between": [
           "P",
           "T"
          ],
          "text": "9",
          "id": "PT",
          "dx": -4,
          "dy": -12,
          "colour": "given"
         },
         {
          "between": [
           "Q",
           "T"
          ],
          "text": "18",
          "id": "QT",
          "dx": -12,
          "dy": -8,
          "colour": "given"
         },
         {
          "between": [
           "R",
           "T"
          ],
          "text": "21",
          "id": "RT",
          "dx": 8,
          "dy": -10,
          "colour": "given"
         },
         {
          "between": [
           "S",
           "T"
          ],
          "text": "ST = ?",
          "id": "ST",
          "dx": 6,
          "dy": 15,
          "colour": "claim"
         }
        ],
        "ref": "(corr. sides, ~ △s)",
        "mathLines": [
         "\\frac{ST}{PT} = \\frac{RT}{QT}"
        ],
        "clearAngle": [
         "P",
         "Q",
         "R",
         "S",
         "T"
        ]
       },
       {
        "zh": "(b) 代入 $PT = 9$、$QT = 18$、$RT = 21$ 求得：$ST = 10.5$。",
        "en": "(b) Substitute $PT = 9$, $QT = 18$, $RT = 21$: $ST = 10.5$.",
        "polygons": [
         [
          "P",
          "Q",
          "T"
         ],
         [
          "S",
          "R",
          "T"
         ]
        ],
        "segmentLabels": [
         {
          "between": [
           "S",
           "T"
          ],
          "text": "ST = 10.5",
          "id": "ST",
          "dx": 8,
          "dy": 16,
          "colour": "claim"
         }
        ],
        "mathLines": [
         "\\frac{ST}{9} = \\frac{21}{18} \\implies ST = 10.5"
        ],
        "final": true,
        "answer": "△PQT ~ △SRT; ST = 10.5",
        "clearAngle": [
         "P",
         "Q",
         "R",
         "S",
         "T"
        ]
       }
      ],
      "goal": [],
      "givens": {},
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "CW Q4: Similar triangles PQT and SRT"
      },
      "replaceSolvedGivens": true
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 列出三對相等的角",
         "en": "Step 1 · (a) List the three pairs of equal angles"
        },
        "math": "\\angle QPT = \\angle RST \\quad (\\angle\\text{s in the same segment})\n\\angle PQT = \\angle SRT \\quad (\\angle\\text{s in the same segment})\n\\angle PTQ = \\angle STR \\quad (\\text{vert. opp. }\\angle\\text{s})",
        "zh": "在 $\\triangle PQT$ 與 $\\triangle SRT$ 中，兩組圓周角分別對着弧 $QR$ 及弧 $PS$，加上對頂角相等，三對角完全相等。",
        "en": "In $\\triangle PQT$ and $\\triangle SRT$, two pairs of angles stand on arcs $QR$ and $PS$ ($\\angle$s in the same segment), and the vertically opposite angles at $T$ are equal.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 由 AAA 得出相似三角形",
         "en": "Step 2 · (a) Conclude similarity by AAA"
        },
        "math": "\\therefore \\triangle PQT \\sim \\triangle SRT \\quad (\\text{AAA})",
        "zh": "因此 $\\triangle PQT \\sim \\triangle SRT$，理由寫明（AAA）。",
        "en": "Therefore $\\triangle PQT \\sim \\triangle SRT$ with reason (AAA).",
        "marking": "(1A)",
        "highlight": [
         "\\triangle PQT \\sim \\triangle SRT"
        ]
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 寫出相似三角形對應邊比例",
         "en": "Step 3 · (b) Write the ratio of corresponding sides"
        },
        "math": "\\frac{ST}{PT} = \\frac{RT}{QT}",
        "zh": "由 $\\triangle PQT \\sim \\triangle SRT$，對應邊成比例（corr. sides, $\\sim \\triangle$s）：$ST$ 對應 $PT$，$RT$ 對應 $QT$。",
        "en": "Since $\\triangle PQT \\sim \\triangle SRT$, corresponding sides are proportional (corr. sides, $\\sim \\triangle$s): $ST$ corresponds to $PT$ and $RT$ corresponds to $QT$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 代入數值求 $ST$",
         "en": "Step 4 · (b) Substitute values to find $ST$"
        },
        "math": "\\frac{ST}{9} = \\frac{21}{18} \\implies ST = 10.5",
        "zh": "代入 $PT = 9$、$QT = 18$、$RT = 21$，解得 $ST = 9 \\times \\frac{21}{18} = \\frac{21}{2} = 10.5$。",
        "en": "Substituting $PT = 9$, $QT = 18$ and $RT = 21$ gives $ST = 9 \\times \\frac{21}{18} = 10.5$.",
        "marking": "(1A)",
        "highlight": [
         "ST = 10.5"
        ]
       }
      ],
      "traps": [
       {
        "label": "對應邊次序倒轉",
        "labelEn": "Swapped corresponding sides",
        "zh": "不可寫成 $\\frac{ST}{QT} = \\frac{RT}{PT}$！先按三角形寫法 $\\triangle PQT \\sim \\triangle SRT$ 對齊第 1、3 位（$PT$ 對 $ST$）及第 2、3 位（$QT$ 對 $RT$）。",
        "en": "Do not swap $PT$ and $QT$. Match letters directly from $\\triangle PQT \\sim \\triangle SRT$: $PT$ corresponds to $ST$ and $QT$ corresponds to $RT$."
       }
      ],
      "tip": {
       "zh": "交叉弦相似題：先照題目給的三角形字母順序寫出對應邊比例，一定不會配錯邊。",
       "en": "Read the corresponding sides straight from the vertex order in $\\triangle PQT \\sim \\triangle SRT$."
      },
      "alt": [
       {
        "name": {
         "zh": "交叉相乘核對",
         "en": "Intersecting chords check"
        },
        "zh": "由 $PT \\times TR = QT \\times TS$ 驗算：$9 \\times 21 = 189$，而 $18 \\times 10.5 = 189$，兩邊相等。",
        "en": "Check $PT \\cdot TR = QT \\cdot TS$: $9 \\times 21 = 189$ and $18 \\times 10.5 = 189$."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en09-q5",
     "type": "long",
     "topic": "en09",
     "unit": 11,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 2,
     "code": "CW-Q5",
     "source": "Classwork Sec. A Q5 · [Modified from HKDSE 2023 Paper 1 Q7]",
     "stem": {
      "en": "In the figure, $AC$ is a diameter of the circle $ABCD$. Denote the point of intersection of $AC$ and $BD$ by $E$. If $\\angle BDC = 30^\\circ$ and $\\angle BEC = 88^\\circ$, find $\\angle ABD$ and $\\angle CBD$.",
      "zh": "圖中，$AC$ 為圓 $ABCD$ 的直徑。設 $AC$ 與 $BD$ 的交點為 $E$。若 $\\angle BDC = 30^\\circ$ 及 $\\angle BEC = 88^\\circ$，求 $\\angle ABD$ 及 $\\angle CBD$。"
     },
     "marks": 4,
     "review": null,
     "anim": {
      "cx": 210,
      "cy": 200,
      "r": 135,
      "points": {
       "O": {
        "centre": true,
        "hidden": true
       },
       "A": {
        "at": 195
       },
       "C": {
        "at": 15
       },
       "B": {
        "at": 75
       },
       "D": {
        "at": 311
       },
       "E": {
        "cross": [
         "A",
         "C",
         "B",
         "D"
        ],
        "labelOffset": [
         6,
         16
        ]
       }
      },
      "segments": [
       [
        "A",
        "B"
       ],
       [
        "B",
        "C"
       ],
       [
        "C",
        "D"
       ],
       [
        "D",
        "A"
       ],
       [
        "A",
        "C"
       ],
       [
        "B",
        "D"
       ]
      ],
      "steps": [
       {
        "zh": "同弓形內圓周角相等，將 $30^\\circ$ 移至 $\\angle BAC$：$\\angle BAC = \\angle BDC = 30^\\circ$。",
        "en": "Angles in the same segment on arc $BC$ are equal: $\\angle BAC = \\angle BDC = 30^\\circ$.",
        "circleArcs": [
         [
          "B",
          "C",
          "A",
          "accent"
         ]
        ],
        "arcs": [
         [
          "A",
          "B",
          "C",
          "30°",
          "claim",
          28
         ]
        ],
        "ref": "(∠s in the same segment)",
        "mathLines": [
         "\\angle BAC = \\angle BDC = 30^\\circ"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "利用 $\\triangle ABE$ 的外角 $\\angle BEC = 88^\\circ$ 求 $\\angle ABD$：$\\angle ABD = 88^\\circ - 30^\\circ = 58^\\circ$。",
        "en": "Use exterior angle $\\angle BEC = 88^\\circ$ of $\\triangle ABE$: $\\angle ABD = 88^\\circ - 30^\\circ = 58^\\circ$.",
        "polygons": [
         [
          "A",
          "B",
          "E"
         ]
        ],
        "arcs": [
         [
          "B",
          "A",
          "D",
          "58°",
          "claim",
          28
         ]
        ],
        "ref": "(ext. ∠ of △)",
        "mathLines": [
         "\\angle ABD = 88^\\circ - 30^\\circ = 58^\\circ"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "$AC$ 為直徑，故半圓上的圓周角是直角：$\\angle ABC = 90^\\circ$。",
        "en": "Since $AC$ is a diameter, the angle in the semi-circle is $90^\\circ$: $\\angle ABC = 90^\\circ$.",
        "arcs": [
         [
          "B",
          "A",
          "C",
          "90°",
          "accent",
          22
         ]
        ],
        "ref": "(∠ in semi-circle)",
        "mathLines": [
         "\\angle ABC = 90^\\circ"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "由 $90^\\circ$ 減去 $\\angle ABD$ 求 $\\angle CBD$：$\\angle CBD = 90^\\circ - 58^\\circ = 32^\\circ$。",
        "en": "Subtract $\\angle ABD$ from $90^\\circ$: $\\angle CBD = 90^\\circ - 58^\\circ = 32^\\circ$.",
        "arcs": [
         [
          "B",
          "A",
          "D",
          "58°",
          "claim",
          28
         ],
         [
          "B",
          "C",
          "D",
          "32°",
          "accent",
          42
         ]
        ],
        "mathLines": [
         "\\angle CBD = 90^\\circ - 58^\\circ = 32^\\circ"
        ],
        "final": true,
        "clearGoal": true,
        "answer": "∠ABD = 58°, ∠CBD = 32°",
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       }
      ],
      "goal": [
       [
        "B",
        "A",
        "D",
        "∠ABD"
       ],
       [
        "B",
        "C",
        "D",
        "∠CBD"
       ]
      ],
      "givens": {
       "arcs": [
        [
         "D",
         "B",
         "C",
         "30°",
         "given",
         28
        ],
        [
         "E",
         "B",
         "C",
         "88°",
         "given",
         22
        ]
       ]
      },
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "CW Q5: Diameter AC and intersecting chords"
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 用同弓形圓周角將 $30^\\circ$ 移到 $\\angle BAC$",
         "en": "Step 1 · Transfer $30^\\circ$ to $\\angle BAC$ in the same segment"
        },
        "math": "\\angle BAC = \\angle BDC = 30^\\circ",
        "zh": "$\\angle BAC$ 與 $\\angle BDC$ 對着同一條弧 $BC$，由同弓形內的圓周角相等（$\\angle$s in the same segment）得 $\\angle BAC = 30^\\circ$。",
        "en": "$\\angle BAC$ and $\\angle BDC$ stand on arc $BC$, so $\\angle BAC = \\angle BDC = 30^\\circ$ ($\\angle$s in the same segment).",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 用 $\\triangle ABE$ 的外角求 $\\angle ABD$",
         "en": "Step 2 · Use the exterior angle of $\\triangle ABE$ to find $\\angle ABD$"
        },
        "math": "\\angle ABD + \\angle BAC = \\angle BEC\n\\angle ABD = 88^\\circ - 30^\\circ = 58^\\circ",
        "zh": "在 $\\triangle ABE$ 中，$\\angle BEC = 88^\\circ$ 是外角（ext. $\\angle$ of $\\triangle$），因此 $\\angle ABD = 88^\\circ - 30^\\circ = 58^\\circ$。",
        "en": "In $\\triangle ABE$, $\\angle BEC = 88^\\circ$ is an exterior angle (ext. $\\angle$ of $\\triangle$), so $\\angle ABD = 88^\\circ - 30^\\circ = 58^\\circ$.",
        "marking": "(1A)",
        "highlight": [
         "\\angle ABD = 58^\\circ"
        ]
       },
       {
        "title": {
         "zh": "第 3 步 · 用直徑 $AC$ 得半圓直角",
         "en": "Step 3 · Use diameter $AC$ for the right angle in the semi-circle"
        },
        "math": "\\angle ABC = 90^\\circ",
        "zh": "因為 $AC$ 是直徑，所以 $\\angle ABC = 90^\\circ$（$\\angle$ in semi-circle）。",
        "en": "Since $AC$ is a diameter, $\\angle ABC = 90^\\circ$ ($\\angle$ in semi-circle).",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 4 步 · 相減求 $\\angle CBD$",
         "en": "Step 4 · Subtract to find $\\angle CBD$"
        },
        "math": "\\angle CBD = 90^\\circ - 58^\\circ = 32^\\circ",
        "zh": "因為 $\\angle ABC = \\angle ABD + \\angle CBD$，所以 $\\angle CBD = 90^\\circ - 58^\\circ = 32^\\circ$。",
        "en": "Since $\\angle ABC = \\angle ABD + \\angle CBD$, $\\angle CBD = 90^\\circ - 58^\\circ = 32^\\circ$.",
        "marking": "(1A)",
        "highlight": [
         "\\angle CBD = 32^\\circ"
        ]
       }
      ],
      "traps": [
       {
        "label": "誤認 $\\angle BDC = 90^\\circ$",
        "labelEn": "Confusing which angle is $90^\\circ$",
        "zh": "$AC$ 是直徑，所以半圓直角是 $\\angle ABC = 90^\\circ$ 及 $\\angle ADC = 90^\\circ$，不是 $\\angle BDC$。",
        "en": "$AC$ is the diameter, so the right angles are $\\angle ABC$ and $\\angle ADC$, not $\\angle BDC$."
       }
      ],
      "tip": {
       "zh": "看到直徑 $AC$ 與交叉角 $\\angle BEC$，把 $30^\\circ$ 移進 $\\triangle ABE$ 用外角，再配合 $\\angle ABC = 90^\\circ$ 即可。",
       "en": "Move $30^\\circ$ into $\\triangle ABE$ via the same segment, use the exterior angle at $E$, then use $\\angle ABC = 90^\\circ$."
      },
      "alt": [
       {
        "name": {
         "zh": "先用 $\\angle ADC = 90^\\circ$ 做法",
         "en": "Starting from $\\angle ADC = 90^\\circ$"
        },
        "zh": "由 $AC$ 是直徑得 $\\angle ADC = 90^\\circ$，故 $\\angle ADB = 90^\\circ - 30^\\circ = 60^\\circ$；在 $\\triangle ADE$ 中 $\\angle AED = 180^\\circ - 88^\\circ = 92^\\circ$，故 $\\angle DAC = 180^\\circ - 92^\\circ - 60^\\circ = 28^\\circ$，再得 $\\angle CBD = 28^\\circ$？小心：$\\angle ADB = 60^\\circ$ 但 $\\angle AED = 92^\\circ \\implies \\angle DAC = 28^\\circ$ 嗎？其實 $\\angle DAE$ 與 $\\angle CBD$ 同對弧 $CD$：先算 $\\angle ADE = 90^\\circ - 30^\\circ = 60^\\circ$ 其實是對的，但在 $\\triangle ADE$ 是 $180^\\circ - 92^\\circ - 60^\\circ = 28^\\circ$？不對！$\\angle ADC = 90^\\circ$ 且 $E$ 在 $AC$ 上，為何會有 $\\angle DAE = 28^\\circ$？因為 $90^\\circ - 30^\\circ = 60^\\circ$ 是對的，而 $\\angle CED = 92^\\circ$ 才在 $\\triangle CDE$ 中，$\\angle AED = 92^\\circ$ 是在 $\\triangle ADE$，所以 $\\angle DAE = 180^\\circ - 92^\\circ - 60^\\circ = 28^\\circ$？注意 $\\angle BEC = 88^\\circ \\implies \\angle AED = 88^\\circ$（對頂角相等，不是 $92^\\circ$！）故 $\\angle DAC = 180^\\circ - 88^\\circ - 60^\\circ = 32^\\circ = \\angle CBD$！",
        "en": "Using $\\angle ADC = 90^\\circ$: $\\angle ADB = 90^\\circ - 30^\\circ = 60^\\circ$. By vertically opposite angles, $\\angle AED = \\angle BEC = 88^\\circ$, so $\\angle DAC = 180^\\circ - 88^\\circ - 60^\\circ = 32^\\circ = \\angle CBD$."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en09-q6",
     "type": "long",
     "topic": "en09",
     "unit": 11,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 2,
     "code": "CW-Q6",
     "source": "Classwork Sec. A Q6 · [Modified from HKDSE 2015 Paper 1 Q8]",
     "stem": {
      "en": "In the figure, $ABCD$ is a circle. $E$ is a point lying on $BD$ such that $AB = BE$. It is given that $AD = CD$, $\\angle ACD = 32^\\circ$ and $\\angle BAC = 65^\\circ$. Find $\\angle ACB$ and $\\angle DAE$.",
      "zh": "圖中，$ABCD$ 為一圓。$E$ 為 $BD$ 上的一點使得 $AB = BE$。已知 $AD = CD$、$\\angle ACD = 32^\\circ$ 及 $\\angle BAC = 65^\\circ$。求 $\\angle ACB$ 及 $\\angle DAE$。"
     },
     "marks": 5,
     "review": null,
     "anim": {
      "cx": 210,
      "cy": 200,
      "r": 135,
      "points": {
       "O": {
        "centre": true,
        "hidden": true
       },
       "A": {
        "at": 120
       },
       "B": {
        "at": 222
       },
       "C": {
        "at": 352
       },
       "D": {
        "at": 56
       },
       "E": {
        "between": [
         "B",
         "D",
         0.783
        ],
        "labelOffset": [
         12,
         8
        ]
       }
      },
      "segments": [
       [
        "A",
        "B"
       ],
       [
        "B",
        "C"
       ],
       [
        "C",
        "D"
       ],
       [
        "D",
        "A"
       ],
       [
        "A",
        "C"
       ],
       [
        "B",
        "D"
       ],
       [
        "A",
        "E"
       ]
      ],
      "steps": [
       {
        "zh": "在等腰 $\\triangle ACD$ 中（$AD = CD$），先求頂角：$\\angle ADC = 180^\\circ - 32^\\circ - 32^\\circ = 116^\\circ$。",
        "en": "In isosceles $\\triangle ACD$ ($AD = CD$), find $\\angle ADC$: $\\angle ADC = 180^\\circ - 32^\\circ - 32^\\circ = 116^\\circ$.",
        "polygons": [
         [
          "A",
          "C",
          "D"
         ]
        ],
        "arcs": [
         [
          "A",
          "C",
          "D",
          "32°",
          "claim",
          26
         ],
         [
          "D",
          "A",
          "C",
          "116°",
          "claim",
          20
         ]
        ],
        "ref": "(base ∠s, isos. △); (∠ sum of △)",
        "mathLines": [
         "\\angle CAD = 32^\\circ",
         "\\angle ADC = 116^\\circ"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "圓內接四邊形 $ABCD$ 對角互補，再求 $\\angle ACB$：$\\angle ABC = 64^\\circ,\\ \\angle ACB = 51^\\circ$。",
        "en": "Use cyclic quad. $ABCD$ and angle sum of $\\triangle ABC$: $\\angle ABC = 64^\\circ,\\ \\angle ACB = 51^\\circ$.",
        "polygons": [
         [
          "A",
          "B",
          "C"
         ]
        ],
        "arcs": [
         [
          "B",
          "A",
          "C",
          "64°",
          "claim",
          26
         ],
         [
          "C",
          "A",
          "B",
          "51°",
          "accent",
          32
         ]
        ],
        "ref": "(opp. ∠s, cyclic quad.); (∠ sum of △)",
        "mathLines": [
         "\\angle ABC = 180^\\circ - 116^\\circ = 64^\\circ",
         "\\angle ACB = 180^\\circ - 65^\\circ - 64^\\circ = 51^\\circ"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "同弓形得 $\\angle ABD = 32^\\circ$；在等腰 $\\triangle ABE$（$AB=BE$）：$\\angle BAE = \\frac{180^\\circ - 32^\\circ}{2} = 74^\\circ$。",
        "en": "By same segment, $\\angle ABD = 32^\\circ$; in isosceles $\\triangle ABE$ ($AB=BE$): $\\angle BAE = 74^\\circ$.",
        "polygons": [
         [
          "A",
          "B",
          "E"
         ]
        ],
        "arcs": [
         [
          "B",
          "A",
          "D",
          "32°",
          "claim",
          40
         ],
         [
          "A",
          "B",
          "E",
          "74°",
          "claim",
          48,
          "",
          [
           10,
           6
          ]
         ]
        ],
        "ref": "(∠s in the same segment); (base ∠s, isos. △)",
        "mathLines": [
         "\\angle ABD = 32^\\circ",
         "\\angle BAE = 74^\\circ"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "相減求 $\\angle DAE$：$\\angle DAE = (65^\\circ + 32^\\circ) - 74^\\circ = 23^\\circ$。",
        "en": "Subtract to find $\\angle DAE$: $\\angle DAE = (65^\\circ + 32^\\circ) - 74^\\circ = 23^\\circ$.",
        "arcs": [
         [
          "C",
          "A",
          "B",
          "51°",
          "accent",
          32
         ],
         [
          "A",
          "D",
          "E",
          "23°",
          "accent",
          44
         ]
        ],
        "mathLines": [
         "\\angle DAE = 97^\\circ - 74^\\circ = 23^\\circ"
        ],
        "final": true,
        "clearGoal": true,
        "answer": "∠ACB = 51°, ∠DAE = 23°",
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       }
      ],
      "goal": [
       [
        "C",
        "A",
        "B",
        "∠ACB"
       ],
       [
        "A",
        "D",
        "E",
        "∠DAE",
        "goal",
        52
       ]
      ],
      "givens": {
       "ticks": [
        [
         "A",
         "D",
         1
        ],
        [
         "C",
         "D",
         1
        ],
        [
         "A",
         "B",
         2
        ],
        [
         "B",
         "E",
         2
        ]
       ],
       "arcs": [
        [
         "A",
         "B",
         "C",
         "65°",
         "given",
         22
        ],
        [
         "C",
         "A",
         "D",
         "32°",
         "given",
         28
        ]
       ]
      },
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "CW Q6: Circle ABCD with AB = BE and AD = CD"
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 用等腰 $\\triangle ACD$ 求 $\\angle ADC$",
         "en": "Step 1 · Find $\\angle ADC$ from isosceles $\\triangle ACD$"
        },
        "math": "\\angle CAD = \\angle ACD = 32^\\circ\n\\angle ADC = 180^\\circ - 32^\\circ - 32^\\circ = 116^\\circ",
        "zh": "因為 $AD = CD$，所以 $\\angle CAD = \\angle ACD = 32^\\circ$（base $\\angle$s, isos. $\\triangle$），再由內角和得 $\\angle ADC = 116^\\circ$。",
        "en": "Since $AD = CD$, $\\angle CAD = \\angle ACD = 32^\\circ$ (base $\\angle$s, isos. $\\triangle$). By angle sum of $\\triangle ACD$, $\\angle ADC = 116^\\circ$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 用圓內接四邊形 $ABCD$ 求 $\\angle ABC$ 與 $\\angle ACB$",
         "en": "Step 2 · Find $\\angle ABC$ and $\\angle ACB$"
        },
        "math": "\\angle ABC = 180^\\circ - 116^\\circ = 64^\\circ\n\\angle ACB = 180^\\circ - 65^\\circ - 64^\\circ = 51^\\circ",
        "zh": "由圓內接四邊形對角互補（opp. $\\angle$s, cyclic quad.）得 $\\angle ABC = 64^\\circ$。在 $\\triangle ABC$ 中用內角和得 $\\angle ACB = 51^\\circ$。",
        "en": "By opposite angles of cyclic quad. $ABCD$ (opp. $\\angle$s, cyclic quad.), $\\angle ABC = 64^\\circ$. In $\\triangle ABC$, $\\angle ACB = 180^\\circ - 65^\\circ - 64^\\circ = 51^\\circ$.",
        "marking": "(1M)+(1A)",
        "highlight": [
         "\\angle ACB = 51^\\circ"
        ]
       },
       {
        "title": {
         "zh": "第 3 步 · 用同弓形與等腰 $\\triangle ABE$ 求 $\\angle BAE$",
         "en": "Step 3 · Use the same segment and isosceles $\\triangle ABE$ to find $\\angle BAE$"
        },
        "math": "\\angle ABD = \\angle ACD = 32^\\circ\n\\because AB = BE, \\ \\angle BAE = \\frac{180^\\circ - 32^\\circ}{2} = 74^\\circ",
        "zh": "由同弓形圓周角得 $\\angle ABD = \\angle ACD = 32^\\circ$（$\\angle$s in the same segment）。因為 $AB = BE$，在等腰 $\\triangle ABE$ 中得 $\\angle BAE = 74^\\circ$。",
        "en": "By $\\angle$s in the same segment, $\\angle ABD = \\angle ACD = 32^\\circ$. Since $AB = BE$, $\\angle BAE = \\frac{180^\\circ - 32^\\circ}{2} = 74^\\circ$ (base $\\angle$s, isos. $\\triangle$).",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 4 步 · 求 $\\angle DAE$",
         "en": "Step 4 · Find $\\angle DAE$"
        },
        "math": "\\angle DAE = \\angle BAD - \\angle BAE\n= (65^\\circ + 32^\\circ) - 74^\\circ = 23^\\circ",
        "zh": "$\\angle BAD = \\angle BAC + \\angle CAD = 97^\\circ$，減去 $\\angle BAE = 74^\\circ$ 即得 $\\angle DAE = 23^\\circ$。",
        "en": "Since $\\angle BAD = 65^\\circ + 32^\\circ = 97^\\circ$, subtracting $\\angle BAE = 74^\\circ$ gives $\\angle DAE = 23^\\circ$.",
        "marking": "(1A)",
        "highlight": [
         "\\angle DAE = 23^\\circ"
        ]
       }
      ],
      "traps": [
       {
        "label": "誤認 $A, E, C$ 共線",
        "labelEn": "Assuming $A, E, C$ are collinear",
        "zh": "題目只說明 $E$ 在 $BD$ 上，並沒有說 $E$ 在 $AC$ 上！實際上 $\\angle BAE = 74^\\circ > \\angle BAC = 65^\\circ$，$E$ 在 $AC$ 右上方。",
        "en": "$E$ lies on $BD$, NOT on $AC$. Notice $\\angle BAE = 74^\\circ > \\angle BAC = 65^\\circ$."
       }
      ],
      "tip": {
       "zh": "幾何題有兩條等腰條件（$AD=CD$ 與 $AB=BE$）時，分開處理兩個等腰三角形再合併角度。",
       "en": "Handle the two isosceles conditions ($AD = CD$ and $AB = BE$) in turn, linking them through cyclic quad. $ABCD$ and same-segment angles."
      },
      "alt": [
       {
        "name": {
         "zh": "用 $\\triangle ADE$ 外角驗算",
         "en": "Check with exterior angle of $\\triangle ADE$"
        },
        "zh": "$\\angle BEA = \\angle BAE = 74^\\circ$，又 $\\angle ADE = \\angle ACB = 51^\\circ$（同弓形）。由 $\\triangle ADE$ 外角得 $\\angle DAE = 74^\\circ - 51^\\circ = 23^\\circ$。",
        "en": "$\\angle BEA = 74^\\circ$ and $\\angle ADE = \\angle ACB = 51^\\circ$ ($\\angle$s in the same segment). By exterior angle of $\\triangle ADE$, $\\angle DAE = 74^\\circ - 51^\\circ = 23^\\circ$."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en09-q7",
     "type": "long",
     "topic": "en09",
     "unit": 11,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 3,
     "code": "CW-Q7",
     "source": "Classwork Sec. A Q7 · [Modified from HKDSE 2018 Paper 1 Q8]",
     "stem": {
      "en": "In the figure, $ABCDE$ is a circle. It is given that $AB // DC$. $AC$ and $BD$ intersect at the point $F$. Express $x$ and $y$ in terms of $\\theta$.",
      "zh": "圖中，$ABCDE$ 為一圓。已知 $AB // DC$。$AC$ 與 $BD$ 相交於點 $F$。以 $\\theta$ 表示 $x$ 及 $y$。"
     },
     "marks": 5,
     "review": null,
     "anim": {
      "cx": 210,
      "cy": 200,
      "r": 135,
      "points": {
       "O": {
        "centre": true,
        "hidden": true
       },
       "A": {
        "at": 130
       },
       "B": {
        "at": 230
       },
       "C": {
        "at": 310
       },
       "D": {
        "at": 50
       },
       "E": {
        "at": 88
       },
       "F": {
        "cross": [
         "A",
         "C",
         "B",
         "D"
        ],
        "labelOffset": [
         -14,
         4
        ]
       }
      },
      "segments": [
       [
        "A",
        "B"
       ],
       [
        "B",
        "C"
       ],
       [
        "C",
        "D"
       ],
       [
        "D",
        "E"
       ],
       [
        "E",
        "A"
       ],
       [
        "A",
        "C"
       ],
       [
        "B",
        "D"
       ]
      ],
      "steps": [
       {
        "zh": "在圓內接四邊形 $ABDE$ 中，對角互補：$x = 180^\\circ - \\theta$。",
        "en": "In cyclic quadrilateral $ABDE$, opposite angles are supplementary: $x = 180^\\circ - \\theta$.",
        "polygons": [
         [
          "A",
          "B",
          "D",
          "E"
         ]
        ],
        "arcs": [
         [
          "B",
          "A",
          "D",
          "180° − θ",
          "claim",
          36,
          "",
          [
           14,
           -4
          ]
         ]
        ],
        "ref": "(opp. ∠s, cyclic quad.)",
        "mathLines": [
         "x = 180^\\circ - \\theta"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F"
        ]
       },
       {
        "zh": "由 $AB // DC$ 的內錯角得 $\\angle BDC = x$：$\\angle BDC = \\angle ABD = x$。",
        "en": "By alternate angles ($AB // DC$), $\\angle BDC = x$: $\\angle BDC = \\angle ABD = x$.",
        "arcs": [
         [
          "D",
          "B",
          "C",
          "x",
          "claim",
          28
         ]
        ],
        "ref": "(alt. ∠s, AB // DC)",
        "mathLines": [
         "\\angle BDC = x"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F"
        ]
       },
       {
        "zh": "由同弓形內圓周角得 $\\angle ACD = x$：$\\angle ACD = \\angle ABD = x$。",
        "en": "By angles in the same segment on arc $AD$: $\\angle ACD = \\angle ABD = x$.",
        "circleArcs": [
         [
          "A",
          "D",
          "B",
          "accent"
         ]
        ],
        "arcs": [
         [
          "C",
          "A",
          "D",
          "x",
          "accent",
          28
         ]
        ],
        "ref": "(∠s in the same segment)",
        "mathLines": [
         "\\angle ACD = x"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F"
        ]
       },
       {
        "zh": "在 $\\triangle CFD$ 用三角形內角和求 $y$：$y = 180^\\circ - 2(180^\\circ - \\theta) = 2\\theta - 180^\\circ$。",
        "en": "By the angle sum of $\\triangle CFD$: $y = 180^\\circ - 2(180^\\circ - \\theta) = 2\\theta - 180^\\circ$.",
        "polygons": [
         [
          "C",
          "F",
          "D"
         ]
        ],
        "arcs": [
         [
          "F",
          "C",
          "D",
          "2θ − 180°",
          "accent",
          24,
          "",
          [
           22,
           0
          ]
         ]
        ],
        "ref": "(∠ sum of △)",
        "mathLines": [
         "y = 180^\\circ - 2x = 2\\theta - 180^\\circ"
        ],
        "final": true,
        "answer": "x = 180° − θ, y = 2θ − 180°",
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F"
        ]
       }
      ],
      "goal": [],
      "givens": {
       "parallel": [
        [
         "A",
         "B",
         0.5,
         1
        ],
        [
         "D",
         "C",
         0.5,
         1
        ]
       ],
       "arcs": [
        [
         "E",
         "A",
         "D",
         "θ",
         "given",
         22
        ],
        [
         "B",
         "A",
         "D",
         "x",
         "given",
         34
        ],
        [
         "F",
         "C",
         "D",
         "y",
         "given",
         22
        ]
       ]
      },
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "CW Q7: Express x and y in terms of theta"
      },
      "replaceSolvedGivens": true
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 選圓內接四邊形 $ABDE$ 以 $\\theta$ 表示 $x$",
         "en": "Step 1 · Express $x$ in terms of $\\theta$ using cyclic quad. $ABDE$"
        },
        "math": "x + \\theta = 180^\\circ\nx = 180^\\circ - \\theta",
        "zh": "$A$、$B$、$D$、$E$ 四點共圓，對角互補（opp. $\\angle$s, cyclic quad.），所以 $\\angle ABD + \\angle AED = 180^\\circ$，即 $x = 180^\\circ - \\theta$。",
        "en": "Since $ABDE$ is a cyclic quadrilateral (opp. $\\angle$s, cyclic quad.), $x + \\theta = 180^\\circ$, so $x = 180^\\circ - \\theta$.",
        "marking": "(1M)+(1A)",
        "highlight": [
         "x = 180^\\circ - \\theta"
        ]
       },
       {
        "title": {
         "zh": "第 2 步 · 用平行線內錯角求 $\\angle BDC$",
         "en": "Step 2 · Use alternate angles for $\\angle BDC$"
        },
        "math": "\\angle BDC = \\angle ABD = x",
        "zh": "因為 $AB // DC$，內錯角相等（alt. $\\angle$s, $AB // DC$），得 $\\angle BDC = x$。",
        "en": "Since $AB // DC$, alternate angles are equal (alt. $\\angle$s, $AB // DC$), giving $\\angle BDC = x$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 用同弓形角求 $\\angle ACD$",
         "en": "Step 3 · Use angles in the same segment for $\\angle ACD$"
        },
        "math": "\\angle ACD = \\angle ABD = x",
        "zh": "$\\angle ACD$ 與 $\\angle ABD$ 對着同一條弧 $AD$，同弓形圓周角相等（$\\angle$s in the same segment），所以 $\\angle ACD = x$。",
        "en": "$\\angle ACD$ and $\\angle ABD$ stand on arc $AD$, so $\\angle ACD = x$ ($\\angle$s in the same segment).",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 4 步 · 在 $\\triangle CFD$ 求 $y$",
         "en": "Step 4 · Find $y$ in $\\triangle CFD$"
        },
        "math": "y = 180^\\circ - x - x\n= 180^\\circ - 2(180^\\circ - \\theta)\n= 2\\theta - 180^\\circ",
        "zh": "在 $\\triangle CFD$ 中用三角形內角和，再把 $x = 180^\\circ - \\theta$ 代入並化簡，得 $y = 2\\theta - 180^\\circ$。",
        "en": "By the angle sum of $\\triangle CFD$, $y = 180^\\circ - 2x = 180^\\circ - 2(180^\\circ - \\theta) = 2\\theta - 180^\\circ$.",
        "marking": "(1A)",
        "highlight": [
         "y = 2\\theta - 180^\\circ"
        ]
       }
      ],
      "traps": [
       {
        "label": "括號變號錯誤",
        "labelEn": "Sign error when expanding",
        "zh": "展開 $180^\\circ - 2(180^\\circ - \\theta)$ 時是 $180^\\circ - 360^\\circ + 2\\theta = 2\\theta - 180^\\circ$，負負得正，不要寫成 $180^\\circ - 2\\theta$。",
        "en": "Expanding $180^\\circ - 2(180^\\circ - \\theta)$ gives $180^\\circ - 360^\\circ + 2\\theta = 2\\theta - 180^\\circ$, not $180^\\circ - 2\\theta$."
       }
      ],
      "tip": {
       "zh": "代入數值驗算代數答案：取 $\\theta = 130^\\circ$，得 $x = 50^\\circ$、$y = 80^\\circ$，與 $\\triangle CFD$ 內角和 $50^\\circ + 50^\\circ + 80^\\circ = 180^\\circ$ 完全脗合。",
       "en": "Test your algebraic expressions with a sample number: if $\\theta = 130^\\circ$, then $x = 50^\\circ$ and $y = 80^\\circ$, checking $50^\\circ + 50^\\circ + 80^\\circ = 180^\\circ$."
      },
      "alt": [
       {
        "name": {
         "zh": "外角做法",
         "en": "Using exterior angle of $\\triangle ABF$"
        },
        "zh": "同樣在 $\\triangle ABF$ 中，$\\angle BAF = \\angle BDC = x$（同弓形），所以 $y = \\angle CFD = \\angle BAF + \\angle ABF = x + x = 2x = 2\\theta - 180^\\circ$。",
        "en": "In $\\triangle ABF$, $\\angle BAF = \\angle BDC = x$ ($\\angle$s in the same segment), so exterior angle $y = x + x = 2x = 2\\theta - 180^\\circ$."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en09-q8",
     "type": "long",
     "topic": "en09",
     "unit": 11,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 3,
     "code": "CW-Q8",
     "source": "Classwork Sec. A Q8 · [Modified from HKDSE 2012 Paper 1 Q8]",
     "stem": {
      "en": "In the figure, $AB$, $BC$, $CD$ and $AD$ are chords of the circle. $AC$ and $BD$ intersect at $E$. It is given that $AE = CE = 12\\text{ cm}$ and $DE = 16\\text{ cm}$.",
      "zh": "圖中，$AB$、$BC$、$CD$ 及 $AD$ 為圓上的弦。$AC$ 與 $BD$ 相交於 $E$。已知 $AE = CE = 12\\text{ cm}$ 及 $DE = 16\\text{ cm}$。"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "Write down a pair of similar triangles in the figure. Also, find $BE$.",
       "zh": "寫出圖中的一對相似三角形，並求 $BE$。",
       "marks": 3
      },
      {
       "label": "(b)",
       "en": "Suppose that $AB = 15\\text{ cm}$. Are $AC$ and $BD$ perpendicular to each other? Explain your answer.",
       "zh": "假設 $AB = 15\\text{ cm}$。$AC$ 與 $BD$ 是否互相垂直？試解釋你的答案。",
       "marks": 2
      }
     ],
     "marks": 5,
     "review": null,
     "anim": {
      "cx": 210,
      "cy": 200,
      "r": 135,
      "points": {
       "O": {
        "centre": true,
        "hidden": true
       },
       "B": {
        "at": 65
       },
       "D": {
        "at": 245
       },
       "A": {
        "at": 138.74
       },
       "C": {
        "at": 351.26
       },
       "E": {
        "between": [
         "D",
         "B",
         0.64
        ],
        "labelOffset": [
         -13,
         10
        ]
       }
      },
      "segments": [
       [
        "A",
        "B"
       ],
       [
        "B",
        "C"
       ],
       [
        "C",
        "D"
       ],
       [
        "D",
        "A"
       ],
       [
        "A",
        "C"
       ],
       [
        "B",
        "D"
       ]
      ],
      "steps": [
       {
        "zh": "(a) 由同弓形角及對頂角證相似：$\\triangle ABE \\sim \\triangle DCE$。",
        "en": "(a) By angles in the same segment and vertically opposite angles: $\\triangle ABE \\sim \\triangle DCE$.",
        "polygons": [
         [
          "A",
          "B",
          "E"
         ],
         [
          "D",
          "C",
          "E"
         ]
        ],
        "arcs": [
         [
          "A",
          "B",
          "E",
          "α",
          "claim",
          24
         ],
         [
          "D",
          "C",
          "E",
          "α",
          "claim",
          24
         ],
         [
          "B",
          "A",
          "E",
          "β",
          "accent",
          24
         ],
         [
          "C",
          "D",
          "E",
          "β",
          "accent",
          24
         ]
        ],
        "ref": "(∠s in the same segment); (vert. opp. ∠s); (AAA)",
        "mathLines": [
         "\\triangle ABE \\sim \\triangle DCE"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "(a) 由對應邊比例求 $BE$：$\\frac{BE}{12} = \\frac{12}{16} \\implies BE = 9\\text{ cm}$。",
        "en": "(a) Corresponding sides give $BE$: $\\frac{BE}{12} = \\frac{12}{16} \\implies BE = 9\\text{ cm}$.",
        "polygons": [
         [
          "A",
          "B",
          "E"
         ],
         [
          "D",
          "C",
          "E"
         ]
        ],
        "segmentLabels": [
         {
          "between": [
           "B",
           "E"
          ],
          "text": "BE = 9 cm",
          "id": "BE",
          "dx": 22,
          "dy": 2,
          "colour": "claim"
         }
        ],
        "ref": "(corr. sides, ~ △s)",
        "mathLines": [
         "BE = \\frac{12 \\times 12}{16} = 9\\text{ cm}"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "(b) 加上 $AB = 15\\text{ cm}$，檢驗 $\\triangle ABE$ 三邊：$12^{2} + 9^{2} = 225 = 15^{2}$。",
        "en": "(b) Given $AB = 15\\text{ cm}$, test $\\triangle ABE$: $12^{2} + 9^{2} = 225 = 15^{2}$.",
        "polygons": [
         [
          "A",
          "B",
          "E"
         ]
        ],
        "segmentLabels": [
         {
          "between": [
           "A",
           "B"
          ],
          "text": "15 cm",
          "id": "AB",
          "dx": -12,
          "dy": -14,
          "colour": "given"
         }
        ],
        "mathLines": [
         "AE^{2} + BE^{2} = 12^{2} + 9^{2} = 225 = AB^{2}"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "(b) 由畢氏定理逆定理得直角，故互相垂直：$\\angle AEB = 90^\\circ$。",
        "en": "(b) By the converse of Pythagoras' theorem, $AC$ and $BD$ are perpendicular: $\\angle AEB = 90^\\circ$.",
        "polygons": [
         [
          "A",
          "B",
          "E"
         ]
        ],
        "arcs": [
         [
          "E",
          "A",
          "B",
          "90°",
          "accent",
          20
         ]
        ],
        "ref": "(converse of Pyth. theorem)",
        "mathLines": [
         "\\therefore \\angle AEB = 90^\\circ \\text{ (Yes, } AC \\perp BD\\text{)}"
        ],
        "final": true,
        "answer": "BE = 9 cm; Yes (AC ⊥ BD)",
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       }
      ],
      "goal": [],
      "givens": {
       "segmentLabels": [
        {
         "between": [
          "A",
          "E"
         ],
         "text": "12 cm",
         "id": "AE",
         "dx": -14,
         "dy": 12,
         "colour": "given"
        },
        {
         "between": [
          "C",
          "E"
         ],
         "text": "12 cm",
         "id": "CE",
         "dx": 14,
         "dy": 12,
         "colour": "given"
        },
        {
         "between": [
          "D",
          "E"
         ],
         "text": "16 cm",
         "id": "DE",
         "dx": 18,
         "dy": 6,
         "colour": "given"
        }
       ]
      },
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "CW Q8: Similar triangles and converse of Pythagoras"
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 寫出相似三角形並說明理由",
         "en": "Step 1 · (a) Name a pair of similar triangles"
        },
        "math": "\\triangle ABE \\sim \\triangle DCE",
        "zh": "由同弓形圓周角相等（$\\angle BAE = \\angle CDE$ 及 $\\angle ABE = \\angle DCE$）及對頂角（$\\angle AEB = \\angle DEC$），得 $\\triangle ABE \\sim \\triangle DCE$（AAA）。（寫 $\\triangle ADE \\sim \\triangle BCE$ 亦正確。）",
        "en": "By angles in the same segment ($\\angle BAE = \\angle CDE$, $\\angle ABE = \\angle DCE$) and vertically opposite angles ($\\angle AEB = \\angle DEC$), $\\triangle ABE \\sim \\triangle DCE$ (AAA). ($\\triangle ADE \\sim \\triangle BCE$ is also valid.)",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 利用對應邊比例求 $BE$",
         "en": "Step 2 · (a) Find $BE$ using corresponding sides"
        },
        "math": "\\frac{BE}{CE} = \\frac{AE}{DE}\n\\frac{BE}{12} = \\frac{12}{16} \\implies BE = 9\\text{ cm}",
        "zh": "由相似三角形對應邊成比例（corr. sides, $\\sim \\triangle$s），代入 $AE = CE = 12\\text{ cm}$ 及 $DE = 16\\text{ cm}$，求得 $BE = 9\\text{ cm}$。",
        "en": "Using corresponding sides of similar triangles (corr. sides, $\\sim \\triangle$s) with $AE = CE = 12\\text{ cm}$ and $DE = 16\\text{ cm}$, $BE = \\frac{12^2}{16} = 9\\text{ cm}$.",
        "marking": "(1M)+(1A)",
        "highlight": [
         "BE = 9\\text{ cm}"
        ]
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 計算 $AE^2 + BE^2$ 與 $AB^2$ 比較",
         "en": "Step 3 · (b) Compare $AE^2 + BE^2$ with $AB^2$"
        },
        "math": "AE^{2} + BE^{2} = 12^{2} + 9^{2} = 144 + 81 = 225\nAB^{2} = 15^{2} = 225",
        "zh": "在 $\\triangle ABE$ 中計算兩條較短邊的平方和：$AE^{2} + BE^{2} = 12^{2} + 9^{2} = 225$，與 $AB^{2} = 15^{2} = 225$ 相等。",
        "en": "In $\\triangle ABE$, compute $AE^{2} + BE^{2} = 12^{2} + 9^{2} = 225$ and compare it with $AB^{2} = 15^{2} = 225$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 用畢氏定理逆定理下結論",
         "en": "Step 4 · (b) Conclude using converse of Pythagoras' theorem"
        },
        "math": "\\because AE^{2} + BE^{2} = AB^{2}, \\ \\therefore \\angle AEB = 90^\\circ",
        "zh": "由畢氏定理的逆定理（converse of Pyth. theorem）可知 $\\angle AEB = 90^\\circ$。因此 $AC$ 與 $BD$ 互相垂直（Yes）。",
        "en": "By the converse of Pythagoras' theorem, $\\angle AEB = 90^\\circ$. Therefore $AC$ and $BD$ are perpendicular to each other (Yes).",
        "marking": "(1A)",
        "highlight": [
         "\\text{Yes (}AC \\perp BD\\text{)}"
        ]
       }
      ],
      "traps": [
       {
        "label": "不可先假設直角",
        "labelEn": "Never assume $90^\\circ$ first",
        "zh": "第 (b) 部分不可直接用 $AB^2 - AE^2 = BE^2$！必須把 $AE^2 + BE^2$ 與 $AB^2$ 分開計算，再寫上 converse of Pyth. theorem。",
        "en": "In part (b), evaluate $AE^2 + BE^2$ and $AB^2$ separately, then quote the converse of Pythagoras' theorem."
       }
      ],
      "tip": {
       "zh": "記熟常見畢氏三元數：$9, 12, 15$（$3:4:5$ 的 3 倍），見到 12 和 15 便能立即預計 $BE = 9$。",
       "en": "Recognise the $3:4:5$ triple scaled by 3 ($9, 12, 15$) — it confirms $BE = 9\\text{ cm}$ and perpendicularity at once."
      },
      "alt": [
       {
        "name": {
         "zh": "另一對相似三角形",
         "en": "Using the other similar pair"
        },
        "zh": "用 $\\triangle ADE \\sim \\triangle BCE$ 亦可得 $\\frac{BE}{AE} = \\frac{CE}{DE}$，即 $\\frac{BE}{12} = \\frac{12}{16} \\implies BE = 9\\text{ cm}$。",
        "en": "Using $\\triangle ADE \\sim \\triangle BCE$ gives $\\frac{BE}{AE} = \\frac{CE}{DE}$, which yields the same $BE = 9\\text{ cm}$."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    }
   ],
   "pages": [
    [
     {
      "id": "eph-en09-m1",
      "type": "mc",
      "topic": "en09",
      "unit": 11,
      "subtopic": "basic-properties-of-circles",
      "difficulty": 1,
      "code": "CW-Q9",
      "source": "Classwork Sec. B Q9 · [HKDSE 2014 Paper 2 Q20]",
      "stem": {
       "en": "In the figure, $PR$ is a diameter of the circle $PQRST$. If $\\angle RTS = 26^\\circ$, then $\\angle PQS =$",
       "zh": "圖中，$PR$ 為圓 $PQRST$ 的直徑。若 $\\angle RTS = 26^\\circ$，則 $\\angle PQS =$"
      },
      "options": {
       "A": "$52^\\circ$",
       "B": "$64^\\circ$",
       "C": "$73^\\circ$",
       "D": "$76^\\circ$"
      },
      "review": null,
      "anim": {
       "cx": 210,
       "cy": 200,
       "r": 135,
       "points": {
        "O": {
         "centre": true,
         "hidden": true
        },
        "P": {
         "at": 95
        },
        "R": {
         "at": 275
        },
        "S": {
         "at": 327
        },
        "T": {
         "at": 50
        },
        "Q": {
         "at": 215
        }
       },
       "segments": [
        [
         "P",
         "Q"
        ],
        [
         "Q",
         "R"
        ],
        [
         "R",
         "S"
        ],
        [
         "S",
         "T"
        ],
        [
         "T",
         "P"
        ],
        [
         "P",
         "R"
        ],
        [
         "Q",
         "S"
        ],
        [
         "R",
         "T"
        ]
       ],
       "steps": [
        {
         "zh": "$PR$ 為直徑，半圓上的圓周角是直角：$\\angle PTR = 90^\\circ$。",
         "en": "Since $PR$ is a diameter, the angle in the semi-circle is $90^\\circ$: $\\angle PTR = 90^\\circ$.",
         "polygons": [
          [
           "P",
           "T",
           "R"
          ]
         ],
         "arcs": [
          [
           "T",
           "P",
           "R",
           "90°",
           "claim",
           22
          ]
         ],
         "ref": "(∠ in semi-circle)",
         "mathLines": [
          "\\angle PTR = 90^\\circ"
         ],
         "clearAngle": [
          "P",
          "Q",
          "R",
          "S",
          "T"
         ]
        },
        {
         "zh": "將 $\\angle PTR$ 與 $\\angle RTS$ 相加求 $\\angle PTS$：$\\angle PTS = 90^\\circ + 26^\\circ = 116^\\circ$。",
         "en": "Add $\\angle PTR$ and $\\angle RTS$: $\\angle PTS = 90^\\circ + 26^\\circ = 116^\\circ$.",
         "arcs": [
          [
           "T",
           "P",
           "S",
           "116°",
           "claim",
           28
          ]
         ],
         "mathLines": [
          "\\angle PTS = 90^\\circ + 26^\\circ = 116^\\circ"
         ],
         "clearAngle": [
          "P",
          "Q",
          "R",
          "S",
          "T"
         ]
        },
        {
         "zh": "圓內接四邊形 $PQST$ 對角互補：$\\angle PQS = 180^\\circ - 116^\\circ = 64^\\circ$。",
         "en": "Opposite angles of cyclic quad. $PQST$ are supplementary: $\\angle PQS = 180^\\circ - 116^\\circ = 64^\\circ$.",
         "polygons": [
          [
           "P",
           "Q",
           "S",
           "T"
          ]
         ],
         "arcs": [
          [
           "Q",
           "P",
           "S",
           "64°",
           "accent",
           28
          ]
         ],
         "ref": "(opp. ∠s, cyclic quad.)",
         "mathLines": [
          "\\angle PQS = 180^\\circ - 116^\\circ = 64^\\circ"
         ],
         "final": true,
         "clearGoal": true,
         "answer": "B: 64°",
         "clearAngle": [
          "P",
          "Q",
          "R",
          "S",
          "T"
         ]
        }
       ],
       "goal": [
        [
         "Q",
         "P",
         "S",
         "?"
        ]
       ],
       "givens": {
        "arcs": [
         [
          "T",
          "R",
          "S",
          "26°",
          "given",
          30
         ]
        ]
       },
       "layout": "side-by-side",
       "readable": true,
       "hideSolvedGoals": true,
       "intro": {
        "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
        "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
       },
       "label": {
        "en": "CW Q9: Diameter PR in circle PQRST"
       }
      },
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 用直徑 $PR$ 得半圓直角",
          "en": "Step 1 · Use diameter $PR$ to get $90^\\circ$"
         },
         "math": "\\angle PTR = 90^\\circ",
         "zh": "因為 $PR$ 是圓的直徑，半圓上的圓周角 $\\angle PTR = 90^\\circ$（$\\angle$ in semi-circle）。",
         "en": "Since $PR$ is a diameter, $\\angle PTR = 90^\\circ$ ($\\angle$ in semi-circle)."
        },
        {
         "title": {
          "zh": "第 2 步 · 加上 $\\angle RTS$ 求 $\\angle PTS$",
          "en": "Step 2 · Add $\\angle RTS$ to find $\\angle PTS$"
         },
         "math": "\\angle PTS = 90^\\circ + 26^\\circ = 116^\\circ",
         "zh": "看清楚線段位置：$TR$ 在 $TP$ 與 $TS$ 之間，所以 $\\angle PTS = \\angle PTR + \\angle RTS = 90^\\circ + 26^\\circ = 116^\\circ$。",
         "en": "Since ray $TR$ lies between $TP$ and $TS$, $\\angle PTS = 90^\\circ + 26^\\circ = 116^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 用圓內接四邊形 $PQST$ 求 $\\angle PQS$",
          "en": "Step 3 · Use cyclic quad. $PQST$ to find $\\angle PQS$"
         },
         "math": "\\angle PQS = 180^\\circ - 116^\\circ = 64^\\circ",
         "zh": "$PQST$ 是圓內接四邊形（opp. $\\angle$s, cyclic quad.），故 $\\angle PQS = 180^\\circ - 116^\\circ = 64^\\circ$。",
         "en": "In cyclic quadrilateral $PQST$ (opp. $\\angle$s, cyclic quad.), $\\angle PQS = 180^\\circ - 116^\\circ = 64^\\circ$."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "只把 $26^\\circ$ 乘兩倍得 $52^\\circ$，這是弧 $RS$ 的圓心角，並非 $\\angle PQS$。",
         "en": "$52^\\circ$ is $2 \\times 26^\\circ$, the central angle on arc $RS$, not $\\angle PQS$."
        },
        {
         "opt": "C",
         "zh": "誤將 $180^\\circ - 34^\\circ$ 再除 2，未認出 $PQST$ 對角互補。",
         "en": "Do not treat $\\triangle PQS$ as isosceles; use cyclic quad. $PQST$."
        },
        {
         "opt": "D",
         "zh": "誤把 $\\angle PTS$ 算成 $90^\\circ - 26^\\circ = 64^\\circ$ 後再與 $140^\\circ$ 混淆。",
         "en": "Check the diagram carefully: $\\angle PTS = 90^\\circ + 26^\\circ$, not $90^\\circ - 26^\\circ$."
        }
       ],
       "tip": {
        "zh": "五邊形內見到直徑 $PR$，找出以 $PR$ 為斜邊的直角 $\\angle PTR = 90^\\circ$，再與包含目標角的四邊形 $PQST$ 配對。",
        "en": "Spot the semi-circle right angle $\\angle PTR = 90^\\circ$, then pair it with cyclic quadrilateral $PQST$."
       },
       "alt": [
        {
         "name": {
          "zh": "連弦 $PS$ 解法",
          "en": "Joining $PS$"
         },
         "zh": "連 $PS$：$\\angle RPS = \\angle RTS = 26^\\circ$（同弓形），且 $\\angle PSR = 90^\\circ$（半圓直角），故 $\\angle PRS = 64^\\circ$，再由同弓形得 $\\angle PQS = \\angle PRS = 64^\\circ$。",
         "en": "Join $PS$: $\\angle RPS = \\angle RTS = 26^\\circ$ and $\\angle PSR = 90^\\circ$, so $\\angle PRS = 64^\\circ$, giving $\\angle PQS = \\angle PRS = 64^\\circ$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-en09-m2",
      "type": "mc",
      "topic": "en09",
      "unit": 11,
      "subtopic": "basic-properties-of-circles",
      "difficulty": 2,
      "code": "CW-Q10",
      "source": "Classwork Sec. B Q10 · [HKDSE Sample Paper 2 Q22]",
      "stem": {
       "en": "In the figure, $O$ is the centre of the circle $ABCDE$. If $\\angle AEB = 50^\\circ$ and $\\text{reflex }\\angle AOD = 240^\\circ$, then $\\angle BCD =$",
       "zh": "圖中，$O$ 為圓 $ABCDE$ 的圓心。若 $\\angle AEB = 50^\\circ$ 及反角 $\\angle AOD = 240^\\circ$，則 $\\angle BCD =$"
      },
      "options": {
       "A": "$105^\\circ$",
       "B": "$110^\\circ$",
       "C": "$115^\\circ$",
       "D": "$120^\\circ$"
      },
      "review": null,
      "anim": {
       "cx": 210,
       "cy": 200,
       "r": 135,
       "points": {
        "O": {
         "centre": true,
         "labelOffset": [
          12,
          -10
         ]
        },
        "A": {
         "at": 210
        },
        "B": {
         "at": 110
        },
        "C": {
         "at": 50
        },
        "D": {
         "at": 330
        },
        "E": {
         "at": 270
        }
       },
       "segments": [
        [
         "A",
         "B"
        ],
        [
         "B",
         "C"
        ],
        [
         "C",
         "D"
        ],
        [
         "D",
         "E"
        ],
        [
         "E",
         "A"
        ],
        [
         "O",
         "A"
        ],
        [
         "O",
         "D"
        ],
        [
         "B",
         "E"
        ]
       ],
       "steps": [
        {
         "zh": "反角 $\\angle AOD = 240^\\circ$ 與 $\\angle AED$ 對着優弧 $ABCD$：$\\angle AED = \\frac{1}{2}(240^\\circ) = 120^\\circ$。",
         "en": "Reflex $\\angle AOD = 240^\\circ$ and $\\angle AED$ stand on major arc $ABCD$: $\\angle AED = \\frac{1}{2}(240^\\circ) = 120^\\circ$.",
         "circleArcs": [
          [
           "A",
           "D",
           "E",
           "accent"
          ]
         ],
         "arcs": [
          [
           "E",
           "A",
           "D",
           "120°",
           "claim",
           22
          ]
         ],
         "ref": "(∠ at centre twice ∠ at ○ᶜᵉ)",
         "mathLines": [
          "\\angle AED = \\frac{1}{2}(240^\\circ) = 120^\\circ"
         ],
         "clearAngle": [
          "O",
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "減去 $\\angle AEB = 50^\\circ$ 得 $\\angle BED$：$\\angle BED = 120^\\circ - 50^\\circ = 70^\\circ$。",
         "en": "Subtract $\\angle AEB = 50^\\circ$: $\\angle BED = 120^\\circ - 50^\\circ = 70^\\circ$.",
         "arcs": [
          [
           "E",
           "B",
           "D",
           "70°",
           "claim",
           32
          ]
         ],
         "mathLines": [
          "\\angle BED = 120^\\circ - 50^\\circ = 70^\\circ"
         ],
         "clearAngle": [
          "O",
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "圓內接四邊形 $BCDE$ 對角互補：$\\angle BCD = 180^\\circ - 70^\\circ = 110^\\circ$。",
         "en": "In cyclic quad. $BCDE$, opposite angles add to $180^\\circ$: $\\angle BCD = 180^\\circ - 70^\\circ = 110^\\circ$.",
         "polygons": [
          [
           "B",
           "C",
           "D",
           "E"
          ]
         ],
         "arcs": [
          [
           "C",
           "B",
           "D",
           "110°",
           "accent",
           26
          ]
         ],
         "ref": "(opp. ∠s, cyclic quad.)",
         "mathLines": [
          "\\angle BCD = 180^\\circ - 70^\\circ = 110^\\circ"
         ],
         "final": true,
         "clearGoal": true,
         "answer": "B: 110°",
         "clearAngle": [
          "O",
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        }
       ],
       "goal": [
        [
         "C",
         "B",
         "D",
         "?"
        ]
       ],
       "givens": {
        "arcs": [
         [
          "E",
          "A",
          "B",
          "50°",
          "given",
          28
         ],
         [
          "O",
          "A",
          "D",
          "240°",
          "given",
          22,
          "reflex"
         ]
        ]
       },
       "layout": "side-by-side",
       "readable": true,
       "hideSolvedGoals": true,
       "intro": {
        "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
        "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
       },
       "label": {
        "en": "CW Q10: Reflex angle AOD = 240 degrees"
       }
      },
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 用反角 $\\angle AOD$ 求 $\\angle AED$",
          "en": "Step 1 · Use reflex $\\angle AOD$ to find $\\angle AED$"
         },
         "math": "\\angle AED = \\frac{1}{2} \\times 240^\\circ = 120^\\circ",
         "zh": "$\\angle AED$ 與反角 $\\angle AOD = 240^\\circ$ 都對着優弧 $ABCD$，由圓心角兩倍於圓周角（$\\angle$ at centre twice $\\angle$ at $\\odot^{\\text{ce}}$）得 $\\angle AED = 120^\\circ$。",
         "en": "$\\angle AED$ and reflex $\\angle AOD = 240^\\circ$ stand on the major arc $ABCD$, so $\\angle AED = \\frac{1}{2}(240^\\circ) = 120^\\circ$ ($\\angle$ at centre twice $\\angle$ at $\\odot^{\\text{ce}}$)."
        },
        {
         "title": {
          "zh": "第 2 步 · 相減求 $\\angle BED$",
          "en": "Step 2 · Subtract to find $\\angle BED$"
         },
         "math": "\\angle BED = 120^\\circ - 50^\\circ = 70^\\circ",
         "zh": "從 $\\angle AED = 120^\\circ$ 減去已知的 $\\angle AEB = 50^\\circ$，得 $\\angle BED = 70^\\circ$。",
         "en": "Subtracting $\\angle AEB = 50^\\circ$ from $\\angle AED = 120^\\circ$ gives $\\angle BED = 70^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 用圓內接四邊形 $BCDE$ 求 $\\angle BCD$",
          "en": "Step 3 · Use cyclic quad. $BCDE$ to find $\\angle BCD$"
         },
         "math": "\\angle BCD = 180^\\circ - 70^\\circ = 110^\\circ",
         "zh": "$BCDE$ 為圓內接四邊形（opp. $\\angle$s, cyclic quad.），因此 $\\angle BCD = 180^\\circ - 70^\\circ = 110^\\circ$。",
         "en": "In cyclic quadrilateral $BCDE$ (opp. $\\angle$s, cyclic quad.), $\\angle BCD = 180^\\circ - 70^\\circ = 110^\\circ$."
        }
       ],
       "traps": [
        {
         "opt": "D",
         "zh": "若誤以為 $\\angle BCD = \\frac{1}{2}(240^\\circ) = 120^\\circ$，便是沒看清 $B, C$ 與 $E$ 並不對着同一段弧。",
         "en": "$\\angle BCD$ does not stand on the same arc as reflex $\\angle AOD = 240^\\circ$; $\\angle AED$ does."
        },
        {
         "opt": "A",
         "zh": "把 $240^\\circ$ 的補角 $120^\\circ$ 減半得 $60^\\circ$ 後直接代入會得到錯誤數值。",
         "en": "Using the minor angle $120^\\circ$ instead of the reflex angle $240^\\circ$ gives the wrong circumference angle at $E$."
        }
       ],
       "tip": {
        "zh": "反角圓心角配在劣弧上的圓周角：永遠先問「反角 $240^\\circ$ 的手臂張開面向哪一側？」那側的圓周角就是它的一半。",
        "en": "Match the reflex centre angle $240^\\circ$ to the circumference angle $\\angle AED$ on the minor arc $AD$, then use cyclic quad. $BCDE$."
       },
       "alt": [
        {
         "name": {
          "zh": "連 $BD$ 解法",
          "en": "Joining $BD$"
         },
         "zh": "連 $BD$：由劣弧 $AD$ 的圓心角 $360^\\circ - 240^\\circ = 120^\\circ$ 得 $\\angle ABD = 60^\\circ$，再由同弓形 $\\angle ADB = \\angle AEB = 50^\\circ$ 得 $\\angle BAD = 70^\\circ$，故 $\\angle BCD = 180^\\circ - 70^\\circ = 110^\\circ$。",
         "en": "Join $BD$: minor $\\angle AOD = 120^\\circ \\implies \\angle ABD = 60^\\circ$; $\\angle ADB = \\angle AEB = 50^\\circ \\implies \\angle BAD = 70^\\circ$, so $\\angle BCD = 110^\\circ$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-en09-m3",
      "type": "mc",
      "topic": "en09",
      "unit": 11,
      "subtopic": "basic-properties-of-circles",
      "difficulty": 2,
      "code": "CW-Q11",
      "source": "Classwork Sec. B Q11 · [HKDSE 2015 Paper 2 Q20]",
      "stem": {
       "en": "In the figure, $AD$ is a diameter of the circle $ABCDE$. If $\\angle ADC = 46^\\circ$ and $AB = BC$, then $\\angle BED =$",
       "zh": "圖中，$AD$ 為圓 $ABCDE$ 的直徑。若 $\\angle ADC = 46^\\circ$ 及 $AB = BC$，則 $\\angle BED =$"
      },
      "options": {
       "A": "$44^\\circ$",
       "B": "$46^\\circ$",
       "C": "$67^\\circ$",
       "D": "$73^\\circ$"
      },
      "review": null,
      "anim": {
       "cx": 210,
       "cy": 200,
       "r": 135,
       "points": {
        "O": {
         "centre": true,
         "hidden": true
        },
        "A": {
         "at": 180
        },
        "D": {
         "at": 0
        },
        "C": {
         "at": 88
        },
        "B": {
         "at": 134
        },
        "E": {
         "at": 265
        }
       },
       "segments": [
        [
         "A",
         "B"
        ],
        [
         "B",
         "C"
        ],
        [
         "C",
         "D"
        ],
        [
         "D",
         "E"
        ],
        [
         "E",
         "A"
        ],
        [
         "A",
         "D"
        ],
        [
         "B",
         "E"
        ]
       ],
       "steps": [
        {
         "zh": "連輔助線 $AC$。因 $AD$ 是直徑，半圓直角給出 $\\angle CAD$：$\\angle ACD = 90^\\circ,\\ \\angle CAD = 44^\\circ$。",
         "en": "Join $AC$. Diameter $AD$ gives $\\angle ACD = 90^\\circ$, so $\\angle CAD = 44^\\circ$.",
         "lines": [
          [
           "A",
           "C",
           "ink"
          ]
         ],
         "polygons": [
          [
           "A",
           "C",
           "D"
          ]
         ],
         "arcs": [
          [
           "C",
           "A",
           "D",
           "90°",
           "claim",
           22
          ],
          [
           "A",
           "C",
           "D",
           "44°",
           "claim",
           32
          ]
         ],
         "ref": "(∠ in semi-circle); (∠ sum of △)",
         "mathLines": [
          "\\angle ACD = 90^\\circ",
          "\\angle CAD = 44^\\circ"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "由 $ABCD$ 對角互補與 $AB = BC$ 求 $\\angle BAC$：$\\angle ABC = 134^\\circ,\\ \\angle BAC = 23^\\circ$。",
         "en": "Cyclic quad. $ABCD$ gives $\\angle ABC = 134^\\circ$, and $AB = BC$ gives $\\angle BAC = 23^\\circ$.",
         "polygons": [
          [
           "A",
           "B",
           "C"
          ]
         ],
         "arcs": [
          [
           "B",
           "A",
           "C",
           "134°",
           "claim",
           20
          ],
          [
           "A",
           "B",
           "C",
           "23°",
           "claim",
           44
          ]
         ],
         "ref": "(opp. ∠s, cyclic quad.); (base ∠s, isos. △)",
         "mathLines": [
          "\\angle ABC = 134^\\circ",
          "\\angle BAC = 23^\\circ"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "由同弓形圓周角得 $\\angle BED$：$\\angle BED = \\angle BAD = 23^\\circ + 44^\\circ = 67^\\circ$。",
         "en": "By angles in the same segment on arc $BCD$: $\\angle BED = \\angle BAD = 23^\\circ + 44^\\circ = 67^\\circ$.",
         "circleArcs": [
          [
           "B",
           "D",
           "E",
           "accent"
          ]
         ],
         "arcs": [
          [
           "A",
           "B",
           "D",
           "67°",
           "accent",
           26
          ],
          [
           "E",
           "B",
           "D",
           "67°",
           "accent",
           28
          ]
         ],
         "ref": "(∠s in the same segment)",
         "mathLines": [
          "\\angle BED = \\angle BAD = 67^\\circ"
         ],
         "final": true,
         "clearGoal": true,
         "answer": "C: 67°",
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        }
       ],
       "goal": [
        [
         "E",
         "B",
         "D",
         "?"
        ]
       ],
       "givens": {
        "ticks": [
         [
          "A",
          "B",
          1
         ],
         [
          "B",
          "C",
          1
         ]
        ],
        "arcs": [
         [
          "D",
          "A",
          "C",
          "46°",
          "given",
          28
         ]
        ]
       },
       "layout": "side-by-side",
       "readable": true,
       "hideSolvedGoals": true,
       "intro": {
        "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
        "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
       },
       "label": {
        "en": "CW Q11: Diameter AD and AB = BC"
       }
      },
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 連 $AC$，用半圓直角求 $\\angle CAD$",
          "en": "Step 1 · Join $AC$ and find $\\angle CAD$"
         },
         "math": "\\angle ACD = 90^\\circ \\implies \\angle CAD = 90^\\circ - 46^\\circ = 44^\\circ",
         "zh": "連接 $AC$。因 $AD$ 是直徑，故 $\\angle ACD = 90^\\circ$（$\\angle$ in semi-circle），在 $\\triangle ACD$ 得 $\\angle CAD = 44^\\circ$。",
         "en": "Join $AC$. Since $AD$ is a diameter, $\\angle ACD = 90^\\circ$ ($\\angle$ in semi-circle), so $\\angle CAD = 44^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用圓內接四邊形 $ABCD$ 與 $AB = BC$ 求 $\\angle BAC$",
          "en": "Step 2 · Find $\\angle BAC$ from cyclic quad. $ABCD$ and $AB = BC$"
         },
         "math": "\\angle ABC = 180^\\circ - 46^\\circ = 134^\\circ\n\\angle BAC = \\frac{180^\\circ - 134^\\circ}{2} = 23^\\circ",
         "zh": "由 $ABCD$ 對角互補得 $\\angle ABC = 134^\\circ$（opp. $\\angle$s, cyclic quad.）；又因 $AB = BC$，底角 $\\angle BAC = 23^\\circ$（base $\\angle$s, isos. $\\triangle$）。",
         "en": "By cyclic quad. $ABCD$, $\\angle ABC = 180^\\circ - 46^\\circ = 134^\\circ$. Since $AB = BC$, $\\angle BAC = \\frac{180^\\circ - 134^\\circ}{2} = 23^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 用同弓形角求 $\\angle BED$",
          "en": "Step 3 · Use angles in the same segment for $\\angle BED$"
         },
         "math": "\\angle BED = \\angle BAD = 23^\\circ + 44^\\circ = 67^\\circ",
         "zh": "$\\angle BAD = 23^\\circ + 44^\\circ = 67^\\circ$。$\\angle BED$ 與 $\\angle BAD$ 同對弧 $BCD$（$\\angle$s in the same segment），故 $\\angle BED = 67^\\circ$。",
         "en": "$\\angle BAD = 23^\\circ + 44^\\circ = 67^\\circ$. Since $\\angle BED$ and $\\angle BAD$ stand on arc $BCD$ ($\\angle$s in the same segment), $\\angle BED = 67^\\circ$."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$44^\\circ$ 只是 $\\angle CAD$ 的一部分，漏了再加上 $\\angle BAC = 23^\\circ$。",
         "en": "$44^\\circ$ is only $\\angle CAD$; you still need to add $\\angle BAC = 23^\\circ$."
        },
        {
         "opt": "B",
         "zh": "$46^\\circ$ 是已知角 $\\angle ADC$，並非 $\\angle BED$。",
         "en": "$46^\\circ$ is the given angle $\\angle ADC$, not $\\angle BED$."
        }
       ],
       "tip": {
        "zh": "直徑 $AD$ 常要自己連輔助弦 $AC$ 或 $BD$ 做出 $90^\\circ$ 直角，再透過同弓形把角轉到目標 $\\angle BED$。",
        "en": "Draw auxiliary chord $AC$ to unlock the $90^\\circ$ angle in semi-circle, then transfer $\\angle BAD$ to $\\angle BED$."
       },
       "alt": [
        {
         "name": {
          "zh": "連 $BD$ 解法",
          "en": "Joining $BD$"
         },
         "zh": "連 $BD$：$\\angle ABD = 90^\\circ$（半圓直角）。因 $AB=BC$ 得 $\\angle BDC = \\angle ADB$？小心：只有同弓形對 $AB$ 與 $BC$ 的圓周角才相等：$\\angle BDC = \\angle ADB$ 是對的嗎？不，對着 $AB$ 是 $\\angle ADB$、對着 $BC$ 是 $\\angle BDC$！由弧 $AB=$ 弧 $BC$ 得 $\\angle ADB = \\angle BDC$（equal chords, equal angles），而 $\\angle ADC = 46^\\circ$ 嗎？注意 $B$ 在 $AC$ 之間，所以 $\\angle ADB + \\angle BDC = \\angle ADC$ 並非直接相加除非看清射線位置：$A-B-C-D$ 依序排列時 $BD$ 在 $DA$ 與 $DC$ 之間，故 $2\\angle ADB = 46^\\circ \\implies \\angle ADB = 23^\\circ$！再由 $\\triangle ABD$ 得 $\\angle BAD = 90^\\circ - 23^\\circ = 67^\\circ = \\angle BED$！超快！",
         "en": "Join $BD$: $\\angle ABD = 90^\\circ$ ($\\angle$ in semi-circle). Since $AB = BC$, $\\angle ADB = \\angle BDC = 46^\\circ \\div 2 = 23^\\circ$, so $\\angle BAD = 90^\\circ - 23^\\circ = 67^\\circ = \\angle BED$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-en09-m4",
      "type": "mc",
      "topic": "en09",
      "unit": 11,
      "subtopic": "basic-properties-of-circles",
      "difficulty": 2,
      "code": "CW-Q12",
      "source": "Classwork Sec. B Q12 · [HKDSE 2013 Paper 2 Q19]",
      "stem": {
       "en": "In the figure, $ABCD$ is a circle. $AC$ and $BD$ intersect at $E$. If $AB = BC$ and $AB // DC$, then $\\angle AED =$",
       "zh": "圖中，$ABCD$ 為一圓。$AC$ 與 $BD$ 相交於 $E$。若 $AB = BC$ 及 $AB // DC$，則 $\\angle AED =$"
      },
      "options": {
       "A": "$66^\\circ$",
       "B": "$68^\\circ$",
       "C": "$70^\\circ$",
       "D": "$72^\\circ$"
      },
      "review": null,
      "anim": {
       "cx": 210,
       "cy": 200,
       "r": 135,
       "points": {
        "O": {
         "centre": true,
         "hidden": true
        },
        "D": {
         "at": 176
        },
        "A": {
         "at": 244
        },
        "B": {
         "at": 312
        },
        "C": {
         "at": 20
        },
        "E": {
         "cross": [
          "A",
          "C",
          "B",
          "D"
         ],
         "labelOffset": [
          -6,
          -14
         ]
        }
       },
       "segments": [
        [
         "A",
         "B"
        ],
        [
         "B",
         "C"
        ],
        [
         "C",
         "D"
        ],
        [
         "D",
         "A"
        ],
        [
         "A",
         "C"
        ],
        [
         "B",
         "D"
        ]
       ],
       "steps": [
        {
         "zh": "設 $\\angle BAC = x$。因 $AB = BC$ 且 $AB // DC$，故 $\\angle BCA = \\angle ACD = x$。",
         "en": "Let $\\angle BAC = x$. Since $AB = BC$ and $AB // DC$, $\\angle BCA = \\angle ACD = x$.",
         "arcs": [
          [
           "A",
           "B",
           "C",
           "x",
           "claim",
           30
          ],
          [
           "C",
           "A",
           "B",
           "x",
           "claim",
           28
          ],
          [
           "C",
           "A",
           "D",
           "x",
           "accent",
           42
          ]
         ],
         "ref": "(base ∠s, isos. △); (alt. ∠s, AB // DC)",
         "mathLines": [
          "\\angle BAC = \\angle BCA = \\angle ACD = x"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "同弓形得 $\\angle BDC = x$；在 $\\triangle BCD$ 解 $x$：$x + 78^\\circ + 2x = 180^\\circ \\implies x = 34^\\circ$。",
         "en": "Same segment gives $\\angle BDC = x$; in $\\triangle BCD$: $x + 78^\\circ + 2x = 180^\\circ \\implies x = 34^\\circ$.",
         "polygons": [
          [
           "B",
           "C",
           "D"
          ]
         ],
         "arcs": [
          [
           "D",
           "B",
           "C",
           "34°",
           "claim",
           30
          ]
         ],
         "ref": "(∠s in the same segment); (∠ sum of △)",
         "mathLines": [
          "3x + 78^\\circ = 180^\\circ \\implies x = 34^\\circ"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "同弓形得 $\\angle ABD = 34^\\circ$，由 $\\triangle ABE$ 外角得 $\\angle AED$：$\\angle AED = 34^\\circ + 34^\\circ = 68^\\circ$。",
         "en": "Same segment gives $\\angle ABD = 34^\\circ$, so exterior angle of $\\triangle ABE$ is $34^\\circ + 34^\\circ = 68^\\circ$.",
         "polygons": [
          [
           "A",
           "B",
           "E"
          ]
         ],
         "arcs": [
          [
           "B",
           "A",
           "D",
           "34°",
           "claim",
           34
          ],
          [
           "E",
           "A",
           "D",
           "68°",
           "accent",
           28
          ]
         ],
         "ref": "(∠s in the same segment); (ext. ∠ of △)",
         "mathLines": [
          "\\angle AED = 34^\\circ + 34^\\circ = 68^\\circ"
         ],
         "final": true,
         "clearGoal": true,
         "answer": "B: 68°",
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        }
       ],
       "goal": [
        [
         "E",
         "A",
         "D",
         "?"
        ]
       ],
       "givens": {
        "ticks": [
         [
          "A",
          "B",
          1
         ],
         [
          "B",
          "C",
          1
         ]
        ],
        "parallel": [
         [
          "A",
          "B",
          0.5,
          1
         ],
         [
          "D",
          "C",
          0.5,
          1
         ]
        ],
        "arcs": [
         [
          "B",
          "C",
          "D",
          "78°",
          "given",
          26
         ]
        ]
       },
       "layout": "side-by-side",
       "readable": true,
       "hideSolvedGoals": true,
       "intro": {
        "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
        "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
       },
       "label": {
        "en": "CW Q12: Circle ABCD with AB = BC and AB // DC"
       }
      },
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 設等腰底角為 $x$，用平行線連起來",
          "en": "Step 1 · Let base angles be $x$ and use $AB // DC$"
         },
         "math": "\\angle BAC = \\angle BCA = x\n\\angle ACD = \\angle BAC = x \\quad (\\text{alt. }\\angle\\text{s, }AB // DC)",
         "zh": "因 $AB = BC$，設 $\\angle BAC = \\angle BCA = x$。又因 $AB // DC$，內錯角相等得 $\\angle ACD = x$。",
         "en": "Since $AB = BC$, let $\\angle BAC = \\angle BCA = x$. Since $AB // DC$, alternate angles give $\\angle ACD = x$."
        },
        {
         "title": {
          "zh": "第 2 步 · 在 $\\triangle BCD$ 求 $x$",
          "en": "Step 2 · Find $x$ in $\\triangle BCD$"
         },
         "math": "\\angle BDC = \\angle BAC = x\nx + 78^\\circ + 2x = 180^\\circ\n\\implies 3x = 102^\\circ \\implies x = 34^\\circ",
         "zh": "同弓形得 $\\angle BDC = \\angle BAC = x$。在 $\\triangle BCD$ 中，$\\angle BCD = 2x$、$\\angle CBD = 78^\\circ$，由內角和解得 $x = 34^\\circ$。",
         "en": "By $\\angle$s in the same segment, $\\angle BDC = \\angle BAC = x$. In $\\triangle BCD$, $x + 78^\\circ + 2x = 180^\\circ \\implies x = 34^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 用 $\\triangle ABE$ 的外角求 $\\angle AED$",
          "en": "Step 3 · Find $\\angle AED$ using exterior angle of $\\triangle ABE$"
         },
         "math": "\\angle ABD = \\angle ACD = x = 34^\\circ\n\\angle AED = \\angle BAE + \\angle ABE = 34^\\circ + 34^\\circ = 68^\\circ",
         "zh": "同弓形得 $\\angle ABD = \\angle ACD = 34^\\circ$。$\\angle AED$ 是 $\\triangle ABE$ 的外角（ext. $\\angle$ of $\\triangle$），所以 $\\angle AED = 34^\\circ + 34^\\circ = 68^\\circ$。",
         "en": "By $\\angle$s in the same segment, $\\angle ABD = \\angle ACD = 34^\\circ$. As exterior angle of $\\triangle ABE$, $\\angle AED = 34^\\circ + 34^\\circ = 68^\\circ$."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤把 $\\angle BCD$ 當成 $78^\\circ$（而非 $\\angle CBD = 78^\\circ$），計算就會偏移。",
         "en": "Read the figure carefully: $78^\\circ$ is $\\angle CBD$, not $\\angle BCD$."
        },
        {
         "opt": "C",
         "zh": "將 $102^\\circ \\div 3$ 錯算或將對角關係套錯方向。",
         "en": "Double check $102^\\circ \\div 3 = 34^\\circ$, so $2x = 68^\\circ$."
        }
       ],
       "tip": {
        "zh": "設等腰底角為 $x$，先在 $\\triangle BCD$ 一次解出 $x = 34^\\circ$，再用 $\\triangle ABE$ 外角直接得 $\\angle AED = 2x$。",
        "en": "Let the equal base angles be $x$, solve $3x + 78^\\circ = 180^\\circ$ in $\\triangle BCD$, then $\\angle AED = 2x = 68^\\circ$."
       },
       "alt": [
        {
         "name": {
          "zh": "在 $\\triangle ADE$ 驗算",
          "en": "Check in $\\triangle ADE$"
         },
         "zh": "同弓形得 $\\angle DAE = \\angle CBD = 78^\\circ$ 及 $\\angle ADE = \\angle ACB = 34^\\circ$，故 $\\angle AED = 180^\\circ - 78^\\circ - 34^\\circ = 68^\\circ$。",
         "en": "By $\\angle$s in the same segment, $\\angle DAE = 78^\\circ$ and $\\angle ADE = 34^\\circ$, so $\\angle AED = 180^\\circ - 78^\\circ - 34^\\circ = 68^\\circ$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-en09-m5",
      "type": "mc",
      "topic": "en09",
      "unit": 11,
      "subtopic": "basic-properties-of-circles",
      "difficulty": 2,
      "code": "CW-Q13",
      "source": "Classwork Sec. B Q13 · [HKDSE 2017 Paper 2 Q21]",
      "stem": {
       "en": "In the figure, $AD$ is a diameter of the circle $ABCDE$. If $BC = CD$ and $\\angle BCD = 138^\\circ$, then $\\angle AEC =$",
       "zh": "圖中，$AD$ 為圓 $ABCDE$ 的直徑。若 $BC = CD$ 及 $\\angle BCD = 138^\\circ$，則 $\\angle AEC =$"
      },
      "options": {
       "A": "$42^\\circ$",
       "B": "$69^\\circ$",
       "C": "$74^\\circ$",
       "D": "$82^\\circ$"
      },
      "review": null,
      "anim": {
       "cx": 210,
       "cy": 200,
       "r": 135,
       "points": {
        "O": {
         "centre": true,
         "hidden": true
        },
        "A": {
         "at": 230
        },
        "D": {
         "at": 50
        },
        "C": {
         "at": 92
        },
        "B": {
         "at": 134
        },
        "E": {
         "at": 330
        }
       },
       "segments": [
        [
         "A",
         "B"
        ],
        [
         "B",
         "C"
        ],
        [
         "C",
         "D"
        ],
        [
         "D",
         "E"
        ],
        [
         "E",
         "A"
        ],
        [
         "A",
         "D"
        ],
        [
         "C",
         "E"
        ]
       ],
       "steps": [
        {
         "zh": "圓內接四邊形 $ABCD$ 對角互補：$\\angle BAD = 180^\\circ - 138^\\circ = 42^\\circ$。",
         "en": "Opposite angles of cyclic quad. $ABCD$ are supplementary: $\\angle BAD = 180^\\circ - 138^\\circ = 42^\\circ$.",
         "polygons": [
          [
           "A",
           "B",
           "C",
           "D"
          ]
         ],
         "arcs": [
          [
           "A",
           "B",
           "D",
           "42°",
           "claim",
           28
          ]
         ],
         "ref": "(opp. ∠s, cyclic quad.)",
         "mathLines": [
          "\\angle BAD = 180^\\circ - 138^\\circ = 42^\\circ"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "連 $AC$。因 $BC = CD$，兩圓周角相等，平分 $42^\\circ$：$\\angle CAD = \\angle BAC = 21^\\circ$。",
         "en": "Join $AC$. Equal chords $BC = CD$ bisect $\\angle BAD$: $\\angle CAD = \\angle BAC = 21^\\circ$.",
         "lines": [
          [
           "A",
           "C",
           "ink"
          ]
         ],
         "arcs": [
          [
           "A",
           "C",
           "D",
           "21°",
           "claim",
           38
          ]
         ],
         "ref": "(equal chords, equal angles)",
         "mathLines": [
          "\\angle CAD = \\frac{42^\\circ}{2} = 21^\\circ"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "$AD$ 是直徑得 $\\angle ACD = 90^\\circ$，故 $\\angle ADC = 69^\\circ$，同弓形得 $\\angle AEC = 69^\\circ$。",
         "en": "Diameter $AD$ gives $\\angle ACD = 90^\\circ$, so $\\angle ADC = 69^\\circ$, and same segment gives $\\angle AEC = 69^\\circ$.",
         "arcs": [
          [
           "C",
           "A",
           "D",
           "90°",
           "claim",
           22
          ],
          [
           "D",
           "A",
           "C",
           "69°",
           "claim",
           28
          ],
          [
           "E",
           "A",
           "C",
           "69°",
           "accent",
           28
          ]
         ],
         "ref": "(∠ in semi-circle); (∠s in the same segment)",
         "mathLines": [
          "\\angle ADC = 69^\\circ",
          "\\angle AEC = \\angle ADC = 69^\\circ"
         ],
         "final": true,
         "clearGoal": true,
         "answer": "B: 69°",
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        }
       ],
       "goal": [
        [
         "E",
         "A",
         "C",
         "?"
        ]
       ],
       "givens": {
        "ticks": [
         [
          "B",
          "C",
          1
         ],
         [
          "C",
          "D",
          1
         ]
        ],
        "arcs": [
         [
          "C",
          "B",
          "D",
          "138°",
          "given",
          22
         ]
        ]
       },
       "layout": "side-by-side",
       "readable": true,
       "hideSolvedGoals": true,
       "intro": {
        "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
        "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
       },
       "label": {
        "en": "CW Q13: Diameter AD and BC = CD"
       }
      },
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 用圓內接四邊形 $ABCD$ 求 $\\angle BAD$",
          "en": "Step 1 · Find $\\angle BAD$ from cyclic quad. $ABCD$"
         },
         "math": "\\angle BAD = 180^\\circ - 138^\\circ = 42^\\circ",
         "zh": "$ABCD$ 為圓內接四邊形，對角互補（opp. $\\angle$s, cyclic quad.），所以 $\\angle BAD = 180^\\circ - 138^\\circ = 42^\\circ$。",
         "en": "In cyclic quadrilateral $ABCD$ (opp. $\\angle$s, cyclic quad.), $\\angle BAD = 180^\\circ - 138^\\circ = 42^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 連 $AC$，用等弦對等角求 $\\angle CAD$",
          "en": "Step 2 · Join $AC$ and use $BC = CD$"
         },
         "math": "\\angle BAC = \\angle CAD = \\frac{42^\\circ}{2} = 21^\\circ",
         "zh": "連 $AC$。因為 $BC = CD$，兩條等弦對着相等的圓周角（equal chords, equal angles），各佔 $\\angle BAD$ 的一半，即 $21^\\circ$。",
         "en": "Join $AC$. Since $BC = CD$, equal chords subtend equal angles at the circumference, so $\\angle CAD = \\angle BAC = 21^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 用半圓直角與同弓形求 $\\angle AEC$",
          "en": "Step 3 · Use semi-circle right angle and same segment"
         },
         "math": "\\angle ACD = 90^\\circ \\implies \\angle ADC = 90^\\circ - 21^\\circ = 69^\\circ\n\\angle AEC = \\angle ADC = 69^\\circ",
         "zh": "$AD$ 是直徑，所以 $\\angle ACD = 90^\\circ$（$\\angle$ in semi-circle），得 $\\angle ADC = 69^\\circ$。同弓形圓周角得 $\\angle AEC = \\angle ADC = 69^\\circ$。",
         "en": "Since $AD$ is a diameter, $\\angle ACD = 90^\\circ$ ($\\angle$ in semi-circle), giving $\\angle ADC = 69^\\circ$. By $\\angle$s in the same segment, $\\angle AEC = \\angle ADC = 69^\\circ$."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$42^\\circ$ 是 $\\angle BAD$，不是題目要求的 $\\angle AEC$。",
         "en": "$42^\\circ$ is $\\angle BAD$, not $\\angle AEC$."
        },
        {
         "opt": "C",
         "zh": "在等腰 $\\triangle BCD$ 求得底角 $21^\\circ$ 後，若錯減或加錯半圓直角就會偏離 $69^\\circ$。",
         "en": "Subtract $21^\\circ$ from $90^\\circ$ inside $\\triangle ACD$ to get $69^\\circ$."
        }
       ],
       "tip": {
        "zh": "等弦 $BC = CD$ 與直徑 $AD$ 同時出現時，連 $AC$ 可一次取得「對角平分」與「半圓直角 $\\angle ACD = 90^\\circ$」。",
        "en": "Joining $AC$ gives both the equal angles from $BC = CD$ and the semi-circle right angle $\\angle ACD = 90^\\circ$."
       },
       "alt": [
        {
         "name": {
          "zh": "連 $BD$ 解法",
          "en": "Joining $BD$"
         },
         "zh": "連 $BD$：$\\angle ABD = 90^\\circ$（半圓直角），故 $\\angle ADB = 90^\\circ - 42^\\circ = 48^\\circ$。在等腰 $\\triangle BCD$ 得 $\\angle BDC = 21^\\circ$，所以 $\\angle ADC = 48^\\circ + 21^\\circ = 69^\\circ = \\angle AEC$。",
         "en": "Join $BD$: $\\angle ABD = 90^\\circ \\implies \\angle ADB = 48^\\circ$. In isosceles $\\triangle BCD$, $\\angle BDC = 21^\\circ$, so $\\angle ADC = 69^\\circ = \\angle AEC$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-en09-m6",
      "type": "mc",
      "topic": "en09",
      "unit": 11,
      "subtopic": "basic-properties-of-circles",
      "difficulty": 2,
      "code": "CW-Q14",
      "source": "Classwork Sec. B Q14 · [HKDSE 2022 Paper 2 Q21]",
      "stem": {
       "en": "In the figure, $O$ is the centre of the circle $ABC$. If $\\angle ABO = 30^\\circ$ and $\\angle BOC = 138^\\circ$, then $\\angle ACO =$",
       "zh": "圖中，$O$ 為圓 $ABC$ 的圓心。若 $\\angle ABO = 30^\\circ$ 及 $\\angle BOC = 138^\\circ$，則 $\\angle ACO =$"
      },
      "options": {
       "A": "$39^\\circ$",
       "B": "$41^\\circ$",
       "C": "$48^\\circ$",
       "D": "$54^\\circ$"
      },
      "review": null,
      "anim": {
       "cx": 210,
       "cy": 200,
       "r": 135,
       "points": {
        "O": {
         "centre": true,
         "labelOffset": [
          6,
          -12
         ]
        },
        "A": {
         "at": 45
        },
        "B": {
         "at": 165
        },
        "C": {
         "at": 303
        }
       },
       "segments": [
        [
         "A",
         "B"
        ],
        [
         "A",
         "C"
        ],
        [
         "O",
         "B"
        ],
        [
         "O",
         "C"
        ]
       ],
       "steps": [
        {
         "zh": "對着弧 $BC$ 的圓周角是圓心角的一半：$\\angle BAC = \\frac{1}{2}(138^\\circ) = 69^\\circ$。",
         "en": "The angle at the circumference is half the angle at the centre: $\\angle BAC = \\frac{1}{2}(138^\\circ) = 69^\\circ$.",
         "circleArcs": [
          [
           "B",
           "C",
           "A",
           "accent"
          ]
         ],
         "arcs": [
          [
           "A",
           "B",
           "C",
           "69°",
           "claim",
           26
          ]
         ],
         "ref": "(∠ at centre twice ∠ at ○ᶜᵉ)",
         "mathLines": [
          "\\angle BAC = \\frac{1}{2}(138^\\circ) = 69^\\circ"
         ],
         "clearAngle": [
          "O",
          "A",
          "B",
          "C"
         ]
        },
        {
         "zh": "連半徑 $OA$，$OA = OB$ 得 $\\angle OAB = 30^\\circ$，故 $\\angle OAC = 69^\\circ - 30^\\circ = 39^\\circ$。",
         "en": "Join $OA$; $OA = OB$ gives $\\angle OAB = 30^\\circ$, so $\\angle OAC = 69^\\circ - 30^\\circ = 39^\\circ$.",
         "radii": [
          "A",
          "B"
         ],
         "polygons": [
          [
           "O",
           "A",
           "B"
          ]
         ],
         "arcs": [
          [
           "A",
           "O",
           "C",
           "39°",
           "claim",
           34
          ]
         ],
         "ref": "(radii of same circle); (base ∠s, isos. △)",
         "mathLines": [
          "\\angle OAB = 30^\\circ",
          "\\angle OAC = 39^\\circ"
         ],
         "clearAngle": [
          "O",
          "A",
          "B",
          "C"
         ]
        },
        {
         "zh": "因 $OA = OC$，等腰 $\\triangle OAC$ 底角相等：$\\angle ACO = \\angle OAC = 39^\\circ$。",
         "en": "Since $OA = OC$, base angles of isosceles $\\triangle OAC$ are equal: $\\angle ACO = 39^\\circ$.",
         "radii": [
          "A",
          "C"
         ],
         "polygons": [
          [
           "O",
           "A",
           "C"
          ]
         ],
         "arcs": [
          [
           "C",
           "A",
           "O",
           "39°",
           "accent",
           30
          ]
         ],
         "ref": "(base ∠s, isos. △)",
         "mathLines": [
          "\\angle ACO = \\angle OAC = 39^\\circ"
         ],
         "final": true,
         "clearGoal": true,
         "answer": "A: 39°",
         "clearAngle": [
          "O",
          "A",
          "B",
          "C"
         ]
        }
       ],
       "goal": [
        [
         "C",
         "A",
         "O",
         "?"
        ]
       ],
       "givens": {
        "arcs": [
         [
          "B",
          "A",
          "O",
          "30°",
          "given",
          30
         ],
         [
          "O",
          "B",
          "C",
          "138°",
          "given",
          22
         ]
        ]
       },
       "layout": "side-by-side",
       "readable": true,
       "hideSolvedGoals": true,
       "intro": {
        "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
        "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
       },
       "label": {
        "en": "CW Q14: Circle ABC with centre O"
       }
      },
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 用圓心角求 $\\angle BAC$",
          "en": "Step 1 · Find $\\angle BAC$ from $\\angle BOC$"
         },
         "math": "\\angle BAC = \\frac{1}{2}\\angle BOC = \\frac{1}{2}(138^\\circ) = 69^\\circ",
         "zh": "$\\angle BOC$ 與 $\\angle BAC$ 對着同一條弧 $BC$，由圓心角兩倍於圓周角得 $\\angle BAC = 69^\\circ$。",
         "en": "By $\\angle$ at centre twice $\\angle$ at $\\odot^{\\text{ce}}$ on arc $BC$, $\\angle BAC = \\frac{1}{2}(138^\\circ) = 69^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 連半徑 $OA$，用等腰 $\\triangle OAB$ 求 $\\angle OAC$",
          "en": "Step 2 · Join radius $OA$ to find $\\angle OAC$"
         },
         "math": "OA = OB \\implies \\angle OAB = \\angle ABO = 30^\\circ\n\\angle OAC = 69^\\circ - 30^\\circ = 39^\\circ",
         "zh": "連 $OA$。因為 $OA = OB$（半徑相等），$\\angle OAB = 30^\\circ$，因此 $\\angle OAC = 69^\\circ - 30^\\circ = 39^\\circ$。",
         "en": "Join $OA$. Since $OA = OB$ (radii), $\\angle OAB = 30^\\circ$, so $\\angle OAC = 69^\\circ - 30^\\circ = 39^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 再用等腰 $\\triangle OAC$ 求 $\\angle ACO$",
          "en": "Step 3 · Use isosceles $\\triangle OAC$ to find $\\angle ACO$"
         },
         "math": "OA = OC \\implies \\angle ACO = \\angle OAC = 39^\\circ",
         "zh": "因為 $OA = OC$（半徑相等），由等腰三角形底角相等（base $\\angle$s, isos. $\\triangle$）得 $\\angle ACO = 39^\\circ$。",
         "en": "Since $OA = OC$ (radii), $\\angle ACO = \\angle OAC = 39^\\circ$ (base $\\angle$s, isos. $\\triangle$)."
        }
       ],
       "traps": [
        {
         "opt": "C",
         "zh": "$48^\\circ$ 是誤把 $\\angle OBC = 21^\\circ$ 或反角當成直線補角的錯解。",
         "en": "Do not treat $BO$ and $CO$ as a straight line or confuse $\\angle OCB$ with $\\angle ACO$."
        },
        {
         "opt": "D",
         "zh": "$54^\\circ$ 可能是誤用 $\\frac{138^\\circ - 30^\\circ}{2}$，忽略了 $\\angle BOC$ 與 $\\angle BAC$ 的兩倍關係。",
         "en": "Use $\\angle BAC = \\frac{1}{2}\\angle BOC = 69^\\circ$ rather than subtracting $30^\\circ$ from $138^\\circ$."
        }
       ],
       "tip": {
        "zh": "連一條半徑 $OA$，整幅圖立刻拆成兩個等腰三角形 $\\triangle OAB$ 與 $\\triangle OAC$。",
        "en": "Drawing the third radius $OA$ splits the figure into two clean isosceles triangles: $\\triangle OAB$ and $\\triangle OAC$."
       },
       "alt": [
        {
         "name": {
          "zh": "四邊形 $ABOC$ 內角和",
          "en": "Interior angles of quad. $ABOC$"
         },
         "zh": "凹四邊形 $ABOC$ 的優角 $\\text{reflex }\\angle BOC = 360^\\circ - 138^\\circ = 222^\\circ$，由四邊形內角和 $360^\\circ$ 得 $\\angle ACO = 360^\\circ - 222^\\circ - 69^\\circ - 30^\\circ = 39^\\circ$。",
         "en": "In quad. $ABOC$, reflex $\\angle BOC = 360^\\circ - 138^\\circ = 222^\\circ$, so $\\angle ACO = 360^\\circ - 222^\\circ - 69^\\circ - 30^\\circ = 39^\\circ$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-en09-m7",
      "type": "mc",
      "topic": "en09",
      "unit": 11,
      "subtopic": "basic-properties-of-circles",
      "difficulty": 2,
      "code": "CW-Q15",
      "source": "Classwork Sec. B Q15 · [HKDSE 2024 Paper 2 Q22]",
      "stem": {
       "en": "In the figure, $ABCDE$ is a circle. $AC$ and $BD$ are diameters of the circle. Let $F$ be the point of intersection of $BD$ and $CE$. If $\\angle ACB = 44^\\circ$ and $\\angle ACE = 18^\\circ$, then $\\angle BFE =$",
       "zh": "圖中，$ABCDE$ 為一圓。$AC$ 及 $BD$ 為該圓的直徑。設 $F$ 為 $BD$ 與 $CE$ 的交點。若 $\\angle ACB = 44^\\circ$ 及 $\\angle ACE = 18^\\circ$，則 $\\angle BFE =$"
      },
      "options": {
       "A": "$104^\\circ$",
       "B": "$106^\\circ$",
       "C": "$116^\\circ$",
       "D": "$124^\\circ$"
      },
      "review": null,
      "anim": {
       "cx": 210,
       "cy": 200,
       "r": 135,
       "points": {
        "O": {
         "centre": true,
         "hidden": true,
         "labelOffset": [
          -13,
          -4
         ]
        },
        "A": {
         "at": 135
        },
        "C": {
         "at": 315
        },
        "B": {
         "at": 223
        },
        "D": {
         "at": 43
        },
        "E": {
         "at": 99
        },
        "F": {
         "cross": [
          "B",
          "D",
          "C",
          "E"
         ],
         "labelOffset": [
          12,
          6
         ]
        }
       },
       "segments": [
        [
         "A",
         "C"
        ],
        [
         "B",
         "D"
        ],
        [
         "B",
         "C"
        ],
        [
         "C",
         "E"
        ]
       ],
       "steps": [
        {
         "zh": "兩直徑 $AC$、$BD$ 交於圓心 $O$，$OB = OC$ 得等腰底角：$\\angle DBC = \\angle ACB = 44^\\circ$。",
         "en": "Diameters $AC$ and $BD$ meet at centre $O$; $OB = OC$ gives $\\angle DBC = \\angle ACB = 44^\\circ$.",
         "show": [
          "O"
         ],
         "radii": [
          "B",
          "C"
         ],
         "polygons": [
          [
           "O",
           "B",
           "C"
          ]
         ],
         "arcs": [
          [
           "B",
           "C",
           "D",
           "44°",
           "claim",
           28
          ]
         ],
         "ref": "(radii of same circle); (base ∠s, isos. △)",
         "mathLines": [
          "\\angle DBC = \\angle ACB = 44^\\circ"
         ],
         "clearAngle": [
          "O",
          "A",
          "B",
          "C",
          "D",
          "E",
          "F"
         ]
        },
        {
         "zh": "合起兩隻已知角求 $\\angle BCE$：$\\angle BCE = 44^\\circ + 18^\\circ = 62^\\circ$。",
         "en": "Combine the two angles at $C$: $\\angle BCE = 44^\\circ + 18^\\circ = 62^\\circ$.",
         "arcs": [
          [
           "C",
           "B",
           "E",
           "62°",
           "claim",
           48,
           "",
           [
            -8,
            -6
           ]
          ]
         ],
         "mathLines": [
          "\\angle BCE = 44^\\circ + 18^\\circ = 62^\\circ"
         ],
         "clearAngle": [
          "O",
          "A",
          "B",
          "C",
          "D",
          "E",
          "F"
         ]
        },
        {
         "zh": "利用 $\\triangle BCF$ 的外角求 $\\angle BFE$：$\\angle BFE = 44^\\circ + 62^\\circ = 106^\\circ$。",
         "en": "Use the exterior angle of $\\triangle BCF$: $\\angle BFE = 44^\\circ + 62^\\circ = 106^\\circ$.",
         "polygons": [
          [
           "B",
           "C",
           "F"
          ]
         ],
         "arcs": [
          [
           "F",
           "B",
           "E",
           "106°",
           "accent",
           24
          ]
         ],
         "ref": "(ext. ∠ of △)",
         "mathLines": [
          "\\angle BFE = 44^\\circ + 62^\\circ = 106^\\circ"
         ],
         "final": true,
         "clearGoal": true,
         "answer": "B: 106°",
         "clearAngle": [
          "O",
          "A",
          "B",
          "C",
          "D",
          "E",
          "F"
         ]
        }
       ],
       "goal": [
        [
         "F",
         "B",
         "E",
         "?"
        ]
       ],
       "givens": {
        "arcs": [
         [
          "C",
          "A",
          "B",
          "44°",
          "given",
          28
         ],
         [
          "C",
          "A",
          "E",
          "18°",
          "given",
          40
         ]
        ]
       },
       "layout": "side-by-side",
       "readable": true,
       "hideSolvedGoals": true,
       "intro": {
        "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
        "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
       },
       "label": {
        "en": "CW Q15: Diameters AC and BD"
       }
      },
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 兩條直徑交於圓心 $O$，用等腰求 $\\angle DBC$",
          "en": "Step 1 · Diameters meet at centre $O$; find $\\angle DBC$"
         },
         "math": "OB = OC \\implies \\angle DBC = \\angle ACB = 44^\\circ",
         "zh": "兩條直徑 $AC$ 與 $BD$ 的交點就是圓心 $O$，因此半徑 $OB = OC$，得 $\\angle DBC = \\angle ACB = 44^\\circ$（base $\\angle$s, isos. $\\triangle$）。",
         "en": "Diameters $AC$ and $BD$ intersect at the centre $O$, so $OB = OC$ (radii) and $\\angle DBC = \\angle ACB = 44^\\circ$ (base $\\angle$s, isos. $\\triangle$)."
        },
        {
         "title": {
          "zh": "第 2 步 · 合併求 $\\angle BCE$",
          "en": "Step 2 · Add to find $\\angle BCE$"
         },
         "math": "\\angle BCE = \\angle ACB + \\angle ACE = 44^\\circ + 18^\\circ = 62^\\circ",
         "zh": "$CA$ 位於 $CB$ 與 $CE$ 之間，所以 $\\angle BCE = 44^\\circ + 18^\\circ = 62^\\circ$。",
         "en": "Since ray $CA$ lies between $CB$ and $CE$, $\\angle BCE = 44^\\circ + 18^\\circ = 62^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 用 $\\triangle BCF$ 外角求 $\\angle BFE$",
          "en": "Step 3 · Find $\\angle BFE$ via exterior angle of $\\triangle BCF$"
         },
         "math": "\\angle BFE = \\angle FBC + \\angle FCB = 44^\\circ + 62^\\circ = 106^\\circ",
         "zh": "$C-F-E$ 是一條直線，$\\angle BFE$ 是 $\\triangle BCF$ 的外角（ext. $\\angle$ of $\\triangle$），得 $\\angle BFE = 44^\\circ + 62^\\circ = 106^\\circ$。",
         "en": "Since $CFE$ is a straight line, $\\angle BFE$ is the exterior angle of $\\triangle BCF$ (ext. $\\angle$ of $\\triangle$), so $\\angle BFE = 44^\\circ + 62^\\circ = 106^\\circ$."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "若誤計 $\\angle BFE = 180^\\circ - 76^\\circ$，可能是將 $\\angle FBC$ 與 $\\angle FCB$ 算錯。",
         "en": "Verify $\\angle FBC = 44^\\circ$ and $\\angle FCB = 44^\\circ + 18^\\circ = 62^\\circ$."
        },
        {
         "opt": "C",
         "zh": "誤算成 $180^\\circ - 64^\\circ = 116^\\circ$，漏了加上 $18^\\circ$ 或將兩角相減。",
         "en": "Add $44^\\circ$ and $18^\\circ$ for $\\angle BCE$, then add $44^\\circ$ for $\\angle BFE$."
        }
       ],
       "tip": {
        "zh": "兩條直徑在圓內交出一個「等腰十字架」：相交點即圓心 $O$，四段半徑全等！",
        "en": "Two diameters always intersect at the centre $O$, forming four equal radii and two pairs of isosceles triangles."
       },
       "alt": [
        {
         "name": {
          "zh": "在 $\\triangle OCF$ 驗算",
          "en": "Check in $\\triangle OCF$"
         },
         "zh": "由 $OB = OC$ 得 $\\angle DOC = 44^\\circ + 44^\\circ = 88^\\circ$（外角）；在 $\\triangle OCF$ 中，$\\angle BFE$ 是外角，所以 $\\angle BFE = \\angle DOC + \\angle ACE = 88^\\circ + 18^\\circ = 106^\\circ$。",
         "en": "In isosceles $\\triangle OBC$, exterior $\\angle DOC = 88^\\circ$. In $\\triangle OCF$, exterior $\\angle BFE = 88^\\circ + 18^\\circ = 106^\\circ$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-en09-m8",
      "type": "mc",
      "topic": "en09",
      "unit": 11,
      "subtopic": "basic-properties-of-circles",
      "difficulty": 3,
      "code": "CW-Q16",
      "source": "Classwork Sec. B Q16 · [HKDSE 2025 Paper 2 Q22]",
      "stem": {
       "en": "In the figure, $ABCDE$ is a circle. It is given that $BC // AD$ and $AD$ is the angle bisector of $\\angle CAE$. If $\\angle BAC = \\angle ADE = 30^\\circ$, then $\\angle ACD =$",
       "zh": "圖中，$ABCDE$ 為一圓。已知 $BC // AD$，且 $AD$ 為 $\\angle CAE$ 的角平分線。若 $\\angle BAC = \\angle ADE = 30^\\circ$，則 $\\angle ACD =$"
      },
      "options": {
       "A": "$40^\\circ$",
       "B": "$66^\\circ$",
       "C": "$70^\\circ$",
       "D": "$74^\\circ$"
      },
      "review": null,
      "anim": {
       "cx": 210,
       "cy": 200,
       "r": 135,
       "points": {
        "O": {
         "centre": true,
         "hidden": true
        },
        "A": {
         "at": 160
        },
        "B": {
         "at": 80
        },
        "C": {
         "at": 20
        },
        "D": {
         "at": 300
        },
        "E": {
         "at": 220
        }
       },
       "segments": [
        [
         "A",
         "B"
        ],
        [
         "B",
         "C"
        ],
        [
         "C",
         "D"
        ],
        [
         "D",
         "E"
        ],
        [
         "E",
         "A"
        ],
        [
         "A",
         "C"
        ],
        [
         "A",
         "D"
        ]
       ],
       "steps": [
        {
         "zh": "設 $\\angle CAD = x$；由角平分線與平行線內錯角得：$\\angle DAE = \\angle ACB = x$。",
         "en": "Let $\\angle CAD = x$; angle bisector and $BC // AD$ give $\\angle DAE = \\angle ACB = x$.",
         "arcs": [
          [
           "A",
           "C",
           "D",
           "x",
           "claim",
           44
          ],
          [
           "A",
           "D",
           "E",
           "x",
           "claim",
           30
          ],
          [
           "C",
           "A",
           "B",
           "x",
           "accent",
           28
          ]
         ],
         "ref": "(alt. ∠s, BC // AD)",
         "mathLines": [
          "\\angle CAD = \\angle DAE = \\angle ACB = x"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "連 $CE$；由 $\\triangle ABC$ 與四點共圓 $ABCE$ 及同弓形得：$\\angle AED = 30^\\circ + 2x$。",
         "en": "Join $CE$; cyclic quad. $ABCE$ gives $\\angle AEC = 30^\\circ + x$, and same segment $\\angle CED = x$, so $\\angle AED = 30^\\circ + 2x$.",
         "lines": [
          [
           "C",
           "E",
           "ink"
          ]
         ],
         "polygons": [
          [
           "A",
           "D",
           "E"
          ]
         ],
         "arcs": [
          [
           "E",
           "A",
           "C",
           "30°+x",
           "claim",
           28
          ],
          [
           "E",
           "C",
           "D",
           "x",
           "accent",
           34
          ]
         ],
         "ref": "(opp. ∠s, cyclic quad.); (∠s in the same segment)",
         "mathLines": [
          "\\angle AED = 30^\\circ + 2x"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "在 $\\triangle ADE$ 解出 $x = 40^\\circ$，再由 $ACDE$ 對角互補得：$\\angle ACD = 70^\\circ$。",
         "en": "In $\\triangle ADE$, $3x + 60^\\circ = 180^\\circ \\implies x = 40^\\circ$; cyclic quad. $ACDE$ gives $\\angle ACD = 70^\\circ$.",
         "polygons": [
          [
           "A",
           "C",
           "D",
           "E"
          ]
         ],
         "arcs": [
          [
           "C",
           "A",
           "D",
           "70°",
           "accent",
           26
          ]
         ],
         "ref": "(∠ sum of △); (opp. ∠s, cyclic quad.)",
         "mathLines": [
          "x = 40^\\circ \\implies \\angle AED = 110^\\circ",
          "\\angle ACD = 180^\\circ - 110^\\circ = 70^\\circ"
         ],
         "final": true,
         "clearGoal": true,
         "answer": "C: 70°",
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        }
       ],
       "goal": [
        [
         "C",
         "A",
         "D",
         "?"
        ]
       ],
       "givens": {
        "parallel": [
         [
          "B",
          "C",
          0.5,
          1
         ],
         [
          "A",
          "D",
          0.5,
          1
         ]
        ],
        "arcs": [
         [
          "A",
          "B",
          "C",
          "30°",
          "given",
          34
         ],
         [
          "D",
          "A",
          "E",
          "30°",
          "given",
          32
         ]
        ]
       },
       "layout": "side-by-side",
       "readable": true,
       "hideSolvedGoals": true,
       "intro": {
        "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
        "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
       },
       "label": {
        "en": "CW Q16: Circle ABCDE with BC // AD"
       }
      },
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 設 $\\angle CAD = x$，結合角平分與平行線",
          "en": "Step 1 · Let $\\angle CAD = x$ using bisector and parallel lines"
         },
         "math": "\\angle DAE = \\angle CAD = x\n\\angle ACB = \\angle CAD = x \\quad (\\text{alt. }\\angle\\text{s, }BC // AD)",
         "zh": "設 $\\angle CAD = x$。因 $AD$ 平分 $\\angle CAE$，故 $\\angle DAE = x$；又因 $BC // AD$，內錯角得 $\\angle ACB = x$。",
         "en": "Let $\\angle CAD = x$. Since $AD$ bisects $\\angle CAE$, $\\angle DAE = x$. Since $BC // AD$, $\\angle ACB = x$ (alt. $\\angle$s)."
        },
        {
         "title": {
          "zh": "第 2 步 · 連 $CE$，用圓內接四邊形 $ABCE$ 求 $\\angle AED$",
          "en": "Step 2 · Join $CE$ and find $\\angle AED$ in terms of $x$"
         },
         "math": "\\angle ABC = 150^\\circ - x \\implies \\angle AEC = 30^\\circ + x\n\\angle CED = \\angle CAD = x \\implies \\angle AED = 30^\\circ + 2x",
         "zh": "在 $\\triangle ABC$ 得 $\\angle ABC = 150^\\circ - x$，由圓內接四邊形 $ABCE$ 對角互補得 $\\angle AEC = 30^\\circ + x$。連 $CE$，同弓形得 $\\angle CED = x$，故 $\\angle AED = 30^\\circ + 2x$。",
         "en": "In $\\triangle ABC$, $\\angle ABC = 150^\\circ - x$, so cyclic quad. $ABCE$ gives $\\angle AEC = 30^\\circ + x$. Joining $CE$, $\\angle CED = x$ (same segment), so $\\angle AED = 30^\\circ + 2x$."
        },
        {
         "title": {
          "zh": "第 3 步 · 在 $\\triangle ADE$ 解 $x$，再求 $\\angle ACD$",
          "en": "Step 3 · Solve for $x$ in $\\triangle ADE$, then find $\\angle ACD$"
         },
         "math": "x + 30^\\circ + (30^\\circ + 2x) = 180^\\circ \\implies x = 40^\\circ\n\\angle ACD = 180^\\circ - \\angle AED = 70^\\circ",
         "zh": "在 $\\triangle ADE$ 用內角和解得 $3x = 120^\\circ \\implies x = 40^\\circ$，因此 $\\angle AED = 110^\\circ$。最後由圓內接四邊形 $ACDE$ 對角互補得 $\\angle ACD = 180^\\circ - 110^\\circ = 70^\\circ$。",
         "en": "In $\\triangle ADE$, $3x + 60^\\circ = 180^\\circ \\implies x = 40^\\circ$, so $\\angle AED = 110^\\circ$. By cyclic quad. $ACDE$, $\\angle ACD = 180^\\circ - 110^\\circ = 70^\\circ$."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$40^\\circ$ 只是所設的 $x = \\angle CAD$，不是題目要找的 $\\angle ACD$。",
         "en": "$40^\\circ$ is $x = \\angle CAD$, not $\\angle ACD$."
        },
        {
         "opt": "D",
         "zh": "若在 $\\triangle ADE$ 列式時漏計 $\\angle CED = x$，便會算錯成另一數值。",
         "en": "Remember that $\\angle AED = \\angle AEC + \\angle CED = (30^\\circ + x) + x$."
        }
       ],
       "tip": {
        "zh": "遇到圓內接五邊形加未知角，亦可用圓周角比例法驗算：五段弧所對圓周角之和 $= 180^\\circ$，心算秒出 $x = 40^\\circ$！",
        "en": "Quick MC check: circumference angles around the 5 sides add to $180^\\circ$: $30^\\circ + 30^\\circ + 3x = 180^\\circ \\implies x = 40^\\circ$, $\\angle ACD = 30^\\circ + 40^\\circ = 70^\\circ$."
       },
       "alt": [
        {
         "name": {
          "zh": "五段弧之和秒殺法",
          "en": "Fast MC arc-sum check"
         },
         "zh": "五段弧所對圓周角分別為：弧 $BC \\to 30^\\circ$、弧 $AE \\to 30^\\circ$、弧 $AB \\to x$、弧 $CD \\to x$、弧 $DE \\to x$，總和 $60^\\circ + 3x = 180^\\circ \\implies x = 40^\\circ$。而 $\\angle ACD$ 對着弧 $AE +$ 弧 $DE$，故 $\\angle ACD = 30^\\circ + 40^\\circ = 70^\\circ$。",
         "en": "The circumference angles on the five arcs sum to $180^\\circ$: $30^\\circ + 30^\\circ + 3x = 180^\\circ \\implies x = 40^\\circ$. Since $\\angle ACD$ stands on arcs $AE + DE$, $\\angle ACD = 30^\\circ + 40^\\circ = 70^\\circ$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     }
    ]
   ],
   "short": {
    "zh": "課堂",
    "en": "Classwork"
   }
  },
  {
   "id": "en09-2",
   "title": {
    "zh": "Homework 家課練習（~30 分鐘｜24 分：HW Q1–Q3 結構題 ＋ HW Q4–Q9 選擇題）",
    "en": "Homework (~30 min | 24 marks: HW Q1–Q3 conventional + HW Q4–Q9 MC)"
   },
   "cards": [
    {
     "id": "en9-c7",
     "topic": "en09",
     "title": {
      "zh": "家課解題清單：扇形周界、延長線與切線相似",
      "en": "Homework checklist: sector perimeter, produced lines & tangent similarity"
     },
     "body": {
      "zh": "家課 Section A（Q1–Q3）與 Section B（Q4–Q9）集中練習三個綜合考點：\n① 圓內接四邊形 ＋ 延長線交點（HW Q5, Q7）：設未知角 $x$，用外角／對角互補／內角和列一次方程；\n② 扇形周界（HW Q2）：周界一定要加兩條半徑，不能只算弧長：\n{{math:0}}\n③ 切線＋直徑綜合題（HW Q3）：先用交錯弓形角證相似求出直徑，再用 $\\angle$ in semi-circle 配比例或畢氏定理求其餘兩邊。",
      "en": "Homework Section A (Q1–Q3) and Section B (Q4–Q9) bring together three DSE patterns:\n(1) Produced chords meeting outside (HW Q5, Q7): let an unknown angle be $x$ and form a linear equation using cyclic quad. properties and angle sum of $\\triangle$.\n(2) Perimeter of a sector (HW Q2): include BOTH radii as well as the arc length:\n{{math:0}}\n(3) Tangent + diameter (HW Q3): use $\\angle$ in alt. segment to get similar triangles and the diameter, then $\\angle$ in semi-circle for the right triangle."
     },
     "math": [
      "\\text{Perimeter of sector } OST\n= 2r + 2\\pi r \\times \\frac{\\theta}{360^\\circ}"
     ],
     "warn": {
      "zh": "計算扇形周界時，最常見的失分位是漏加兩條半徑 $2r$（本題為 $25 + 25 = 50\\text{ cm}$），只算弧長 $19.2\\text{ cm}$。",
      "en": "The most common mistake for sector perimeter is forgetting the two straight radii $2r$, reporting only the arc length."
     },
     "vocab": [
      {
       "en": "perimeter of sector",
       "zh": "扇形周界（兩半徑加弧長）"
      },
      {
       "en": "produced to meet",
       "zh": "延長線相交"
      }
     ]
    }
   ],
   "long": [
    {
     "id": "eph-en09-q9",
     "type": "long",
     "topic": "en09",
     "unit": 11,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 1,
     "code": "HW-Q1",
     "source": "Homework Sec. A Q1 · [EPH Skills 11&12.1 — Angles in the Same Segment]",
     "stem": {
      "en": "In the figure, $ABCD$ is a circle. $AC$ and $BD$ intersect at the point $E$. It is given that $AD // BC$ and $\\angle CBD = 28^\\circ$. Find $\\angle AED$.",
      "zh": "圖中，$ABCD$ 為一圓。$AC$ 與 $BD$ 相交於點 $E$。已知 $AD // BC$ 及 $\\angle CBD = 28^\\circ$。求 $\\angle AED$。"
     },
     "marks": 3,
     "review": null,
     "anim": {
      "cx": 210,
      "cy": 200,
      "r": 135,
      "points": {
       "O": {
        "centre": true,
        "hidden": true
       },
       "D": {
        "at": 105
       },
       "C": {
        "at": 49
       },
       "B": {
        "at": 251
       },
       "A": {
        "at": 195
       },
       "E": {
        "cross": [
         "A",
         "C",
         "B",
         "D"
        ],
        "labelOffset": [
         14,
         4
        ]
       }
      },
      "segments": [
       [
        "A",
        "B"
       ],
       [
        "B",
        "C"
       ],
       [
        "C",
        "D"
       ],
       [
        "D",
        "A"
       ],
       [
        "A",
        "C"
       ],
       [
        "B",
        "D"
       ]
      ],
      "steps": [
       {
        "zh": "因為 $AD // BC$，內錯角相等：$\\angle ADB = \\angle CBD = 28^\\circ$。",
        "en": "Since $AD // BC$, alternate angles are equal: $\\angle ADB = \\angle CBD = 28^\\circ$.",
        "arcs": [
         [
          "D",
          "A",
          "B",
          "28°",
          "claim",
          32
         ]
        ],
        "ref": "(alt. ∠s, AD // BC)",
        "mathLines": [
         "\\angle ADB = \\angle CBD = 28^\\circ"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "同弓形內的圓周角都對着弧 $CD$：$\\angle CAD = \\angle CBD = 28^\\circ$。",
        "en": "Angles in the same segment on arc $CD$ are equal: $\\angle CAD = \\angle CBD = 28^\\circ$.",
        "circleArcs": [
         [
          "C",
          "D",
          "B",
          "accent"
         ]
        ],
        "arcs": [
         [
          "A",
          "C",
          "D",
          "28°",
          "claim",
          32
         ]
        ],
        "ref": "(∠s in the same segment)",
        "mathLines": [
         "\\angle CAD = \\angle CBD = 28^\\circ"
        ],
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       },
       {
        "zh": "在 $\\triangle ADE$ 中用三角形內角和求 $\\angle AED$：$\\angle AED = 180^\\circ - 28^\\circ - 28^\\circ = 124^\\circ$。",
        "en": "By the angle sum of $\\triangle ADE$: $\\angle AED = 180^\\circ - 28^\\circ - 28^\\circ = 124^\\circ$.",
        "polygons": [
         [
          "A",
          "D",
          "E"
         ]
        ],
        "arcs": [
         [
          "E",
          "A",
          "D",
          "124°",
          "accent",
          24
         ]
        ],
        "ref": "(∠ sum of △)",
        "mathLines": [
         "\\angle AED = 180^\\circ - 28^\\circ - 28^\\circ = 124^\\circ"
        ],
        "final": true,
        "clearGoal": true,
        "answer": "∠AED = 124°",
        "clearAngle": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ]
       }
      ],
      "goal": [
       [
        "E",
        "A",
        "D",
        "∠AED"
       ]
      ],
      "givens": {
       "parallel": [
        [
         "A",
         "D",
         0.5,
         1
        ],
        [
         "B",
         "C",
         0.5,
         1
        ]
       ],
       "arcs": [
        [
         "B",
         "C",
         "D",
         "28°",
         "given",
         32
        ]
       ]
      },
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "HW Q1: Circle ABCD with AD // BC"
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 用平行線內錯角求 $\\angle ADB$",
         "en": "Step 1 · Use alternate angles to find $\\angle ADB$"
        },
        "math": "\\angle ADB = \\angle CBD = 28^\\circ",
        "zh": "因為 $AD // BC$，內錯角相等（alt. $\\angle$s, $AD // BC$），所以 $\\angle ADB = 28^\\circ$。",
        "en": "Since $AD // BC$, alternate angles are equal (alt. $\\angle$s, $AD // BC$), so $\\angle ADB = 28^\\circ$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 用同弓形角求 $\\angle CAD$",
         "en": "Step 2 · Use angles in the same segment to find $\\angle CAD$"
        },
        "math": "\\angle CAD = \\angle CBD = 28^\\circ",
        "zh": "$\\angle CAD$ 與 $\\angle CBD$ 同對弧 $CD$，由同弓形內的圓周角相等（$\\angle$s in the same segment）得 $\\angle CAD = 28^\\circ$。",
        "en": "$\\angle CAD$ and $\\angle CBD$ stand on arc $CD$, so $\\angle CAD = \\angle CBD = 28^\\circ$ ($\\angle$s in the same segment).",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 在 $\\triangle ADE$ 求 $\\angle AED$",
         "en": "Step 3 · Find $\\angle AED$ in $\\triangle ADE$"
        },
        "math": "\\angle AED = 180^\\circ - 28^\\circ - 28^\\circ = 124^\\circ",
        "zh": "在 $\\triangle ADE$ 中用三角形內角和（$\\angle$ sum of $\\triangle$），得 $\\angle AED = 180^\\circ - 28^\\circ - 28^\\circ = 124^\\circ$。",
        "en": "By the angle sum of $\\triangle ADE$ ($\\angle$ sum of $\\triangle$), $\\angle AED = 180^\\circ - 28^\\circ - 28^\\circ = 124^\\circ$.",
        "marking": "(1A)",
        "highlight": [
         "\\angle AED = 124^\\circ"
        ]
       }
      ],
      "traps": [
       {
        "label": "看錯目標角",
        "labelEn": "Wrong angle at $E$",
        "zh": "題目問的是鈍角 $\\angle AED = 124^\\circ$，不要答成它的鄰角 $\\angle AEB = 56^\\circ$。",
        "en": "The question asks for the obtuse angle $\\angle AED = 124^\\circ$, not its supplement $\\angle AEB = 56^\\circ$."
       }
      ],
      "tip": {
       "zh": "平行弦 $AD // BC$ 配對角線交點，先用內錯角再用同弓形，總會形成一對等腰三角形 $\\triangle ADE$ 與 $\\triangle BCE$。",
       "en": "Parallel chords with diagonals always create two isosceles triangles $\\triangle ADE$ and $\\triangle BCE$."
      },
      "alt": [
       {
        "name": {
         "zh": "鄰角做法",
         "en": "Via $\\angle AEB$"
        },
        "zh": "先在 $\\triangle BCE$ 用 $\\angle ACB = \\angle ADB = 28^\\circ$ 得 $\\angle AEB = 28^\\circ + 28^\\circ = 56^\\circ$（外角），再由直線鄰角得 $\\angle AED = 180^\\circ - 56^\\circ = 124^\\circ$。",
        "en": "In $\\triangle BCE$, $\\angle ACB = 28^\\circ$ gives exterior $\\angle AEB = 56^\\circ$, so $\\angle AED = 180^\\circ - 56^\\circ = 124^\\circ$."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en09-q10",
     "type": "long",
     "topic": "en09",
     "unit": 11,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 3,
     "code": "HW-Q2",
     "source": "Homework Sec. A Q2 · [Modified from HKDSE 2019 Paper 1 Q13]",
     "stem": {
      "en": "In the figure, $O$ is the centre of the circle $PQRST$. $PS$ is a diameter of the circle. $OS$ and $RT$ intersect at the point $U$. It is given that $\\angle PQR = 124^\\circ$.",
      "zh": "圖中，$O$ 為圓 $PQRST$ 的圓心。$PS$ 為該圓的直徑。$OS$ 與 $RT$ 相交於點 $U$。已知 $\\angle PQR = 124^\\circ$。"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "Find $\\angle STU$.",
       "zh": "求 $\\angle STU$。",
       "marks": 3
      },
      {
       "label": "(b)",
       "en": "Suppose that $OR // TS$ and $OT = 25\\text{ cm}$. Is the perimeter of the sector $OST$ greater than $70\\text{ cm}$? Explain your answer.",
       "zh": "假設 $OR // TS$ 及 $OT = 25\\text{ cm}$。扇形 $OST$ 的周界是否大於 $70\\text{ cm}$？試解釋你的答案。",
       "marks": 5
      }
     ],
     "marks": 8,
     "review": null,
     "anim": {
      "cx": 210,
      "cy": 200,
      "r": 135,
      "points": {
       "O": {
        "centre": true,
        "labelOffset": [
         -13,
         -6
        ]
       },
       "P": {
        "at": 90
       },
       "S": {
        "at": 270
       },
       "T": {
        "at": 226
       },
       "R": {
        "at": 338
       },
       "Q": {
        "at": 50
       },
       "U": {
        "cross": [
         "O",
         "S",
         "R",
         "T"
        ],
        "labelOffset": [
         12,
         12
        ]
       }
      },
      "segments": [
       [
        "P",
        "Q"
       ],
       [
        "Q",
        "R"
       ],
       [
        "R",
        "S"
       ],
       [
        "S",
        "T"
       ],
       [
        "T",
        "P"
       ],
       [
        "P",
        "S"
       ],
       [
        "O",
        "R"
       ],
       [
        "O",
        "T"
       ],
       [
        "R",
        "T"
       ]
      ],
      "steps": [
       {
        "zh": "(a) 圓內接四邊形 $PQRT$ 對角互補：$\\angle PTR = 180^\\circ - 124^\\circ = 56^\\circ$。",
        "en": "(a) Opposite angles of cyclic quad. $PQRT$ are supplementary: $\\angle PTR = 56^\\circ$.",
        "polygons": [
         [
          "P",
          "Q",
          "R",
          "T"
         ]
        ],
        "arcs": [
         [
          "T",
          "P",
          "R",
          "56°",
          "claim",
          26
         ]
        ],
        "ref": "(opp. ∠s, cyclic quad.)",
        "mathLines": [
         "\\angle PTR = 180^\\circ - 124^\\circ = 56^\\circ"
        ],
        "clearAngle": [
         "O",
         "P",
         "Q",
         "R",
         "S",
         "T",
         "U"
        ]
       },
       {
        "zh": "(a) $PS$ 為直徑得 $\\angle PTS = 90^\\circ$，故 $\\angle STU = 90^\\circ - 56^\\circ = 34^\\circ$。",
        "en": "(a) Diameter $PS$ gives $\\angle PTS = 90^\\circ$, so $\\angle STU = 90^\\circ - 56^\\circ = 34^\\circ$.",
        "arcs": [
         [
          "T",
          "P",
          "S",
          "90°",
          "claim",
          20
         ],
         [
          "T",
          "S",
          "U",
          "34°",
          "accent",
          34
         ]
        ],
        "ref": "(∠ in semi-circle)",
        "mathLines": [
         "\\angle PTS = 90^\\circ",
         "\\angle STU = 34^\\circ"
        ],
        "clearAngle": [
         "O",
         "P",
         "Q",
         "R",
         "S",
         "T",
         "U"
        ]
       },
       {
        "zh": "(b) 加入 $OR // TS$；由內錯角及半徑 $OT = OR$ 得：$\\angle OTS = 34^\\circ + 34^\\circ = 68^\\circ$。",
        "en": "(b) With $OR // TS$, alternate angles and radii $OT = OR$ give $\\angle OTS = 68^\\circ$.",
        "parallel": [
         [
          "O",
          "R",
          0.5,
          1
         ],
         [
          "T",
          "S",
          0.5,
          1
         ]
        ],
        "radii": [
         "T",
         "R"
        ],
        "arcs": [
         [
          "R",
          "O",
          "T",
          "34°",
          "claim",
          30
         ],
         [
          "T",
          "O",
          "R",
          "34°",
          "claim",
          34
         ]
        ],
        "ref": "(alt. ∠s, OR // TS); (base ∠s, isos. △)",
        "mathLines": [
         "\\angle ORT = \\angle OTR = 34^\\circ",
         "\\angle OTS = 68^\\circ"
        ],
        "clearAngle": [
         "O",
         "P",
         "Q",
         "R",
         "S",
         "T",
         "U"
        ]
       },
       {
        "zh": "(b) 在等腰 $\\triangle OST$（$OT = OS$）中求扇形圓心角：$\\angle SOT = 180^\\circ - 2(68^\\circ) = 44^\\circ$。",
        "en": "(b) In isosceles $\\triangle OST$ ($OT = OS$): $\\angle SOT = 180^\\circ - 2(68^\\circ) = 44^\\circ$.",
        "polygons": [
         [
          "O",
          "S",
          "T"
         ]
        ],
        "radii": [
         "T",
         "S"
        ],
        "arcs": [
         [
          "O",
          "S",
          "T",
          "44°",
          "claim",
          30
         ]
        ],
        "ref": "(base ∠s, isos. △); (∠ sum of △)",
        "mathLines": [
         "\\angle OST = 68^\\circ",
         "\\angle SOT = 44^\\circ"
        ],
        "clearAngle": [
         "O",
         "P",
         "Q",
         "R",
         "S",
         "T",
         "U"
        ]
       },
       {
        "zh": "(b) 計算扇形 $OST$ 周界（兩半徑加弧長）並與 $70\\text{ cm}$ 比較：$50 + \\frac{55}{9}\\pi \\approx 69.2\\text{ cm} < 70\\text{ cm}$。",
        "en": "(b) Perimeter of sector $OST$ (two radii + arc) is $50 + \\frac{55}{9}\\pi \\approx 69.2\\text{ cm} < 70\\text{ cm}$ (No).",
        "polygons": [
         [
          "O",
          "S",
          "T"
         ]
        ],
        "segmentLabels": [
         {
          "between": [
           "O",
           "T"
          ],
          "text": "25 cm",
          "id": "OT",
          "dx": -22,
          "dy": -6,
          "colour": "given"
         },
         {
          "between": [
           "O",
           "S"
          ],
          "text": "25 cm",
          "id": "OS",
          "dx": 22,
          "dy": 8,
          "colour": "given"
         }
        ],
        "arcMeasures": [
         {
          "from": "T",
          "to": "S",
          "avoid": "P",
          "text": "55π/9 cm",
          "offset": 20,
          "dy": 6
         }
        ],
        "mathLines": [
         "25 + 25 + 2\\pi(25)\\cdot\\frac{44^\\circ}{360^\\circ} \\approx 69.2\\text{ cm} < 70\\text{ cm}"
        ],
        "final": true,
        "clearGoal": true,
        "answer": "(a) 34°; (b) ≈ 69.2 cm < 70 cm (No)",
        "clearAngle": [
         "O",
         "P",
         "Q",
         "R",
         "S",
         "T",
         "U"
        ]
       }
      ],
      "goal": [
       [
        "T",
        "S",
        "U",
        "∠STU"
       ]
      ],
      "givens": {
       "arcs": [
        [
         "Q",
         "P",
         "R",
         "124°",
         "given",
         24
        ]
       ]
      },
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "HW Q2: Circle PQRST and sector OST"
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 用圓內接四邊形 $PQRT$ 求 $\\angle PTR$",
         "en": "Step 1 · (a) Find $\\angle PTR$ using cyclic quad. $PQRT$"
        },
        "math": "\\angle PTR = 180^\\circ - 124^\\circ = 56^\\circ",
        "zh": "$PQRT$ 為圓內接四邊形（opp. $\\angle$s, cyclic quad.），所以 $\\angle PTR = 180^\\circ - 124^\\circ = 56^\\circ$。",
        "en": "In cyclic quadrilateral $PQRT$ (opp. $\\angle$s, cyclic quad.), $\\angle PTR = 180^\\circ - 124^\\circ = 56^\\circ$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 用直徑 $PS$ 得半圓直角並求 $\\angle STU$",
         "en": "Step 2 · (a) Use diameter $PS$ to find $\\angle STU$"
        },
        "math": "\\angle PTS = 90^\\circ\n\\angle STU = \\angle PTS - \\angle PTR = 90^\\circ - 56^\\circ = 34^\\circ",
        "zh": "因為 $PS$ 是直徑，故 $\\angle PTS = 90^\\circ$（$\\angle$ in semi-circle），相減得 $\\angle STU = 34^\\circ$。",
        "en": "Since $PS$ is a diameter, $\\angle PTS = 90^\\circ$ ($\\angle$ in semi-circle), so $\\angle STU = 90^\\circ - 56^\\circ = 34^\\circ$.",
        "marking": "(1M)+(1A)",
        "highlight": [
         "\\angle STU = 34^\\circ"
        ]
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 由 $OR // TS$ 與半徑求 $\\angle OTS$",
         "en": "Step 3 · (b) Find $\\angle OTS$ using $OR // TS$ and equal radii"
        },
        "math": "\\angle ORT = \\angle STU = 34^\\circ \\quad (\\text{alt. }\\angle\\text{s, }OR // TS)\n\\angle OTR = \\angle ORT = 34^\\circ \\quad (OT = OR)",
        "zh": "由平行線內錯角得 $\\angle ORT = 34^\\circ$；又因 $OT = OR$（半徑相等），得 $\\angle OTR = 34^\\circ$，故 $\\angle OTS = 34^\\circ + 34^\\circ = 68^\\circ$。",
        "en": "By alternate angles ($OR // TS$), $\\angle ORT = 34^\\circ$. Since $OT = OR$ (radii), $\\angle OTR = 34^\\circ$, so $\\angle OTS = 68^\\circ$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 求扇形圓心角 $\\angle SOT$",
         "en": "Step 4 · (b) Find the sector angle $\\angle SOT$"
        },
        "math": "\\angle OST = \\angle OTS = 68^\\circ\n\\angle SOT = 180^\\circ - 68^\\circ - 68^\\circ = 44^\\circ",
        "zh": "在等腰 $\\triangle OST$ 中，$OT = OS$，所以 $\\angle OST = 68^\\circ$，由內角和得 $\\angle SOT = 44^\\circ$。",
        "en": "In isosceles $\\triangle OST$ ($OT = OS$), $\\angle OST = 68^\\circ$, so $\\angle SOT = 180^\\circ - 68^\\circ - 68^\\circ = 44^\\circ$.",
        "marking": "(1M)+(1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 計算扇形 $OST$ 的周界並比較 $70\\text{ cm}$",
         "en": "Step 5 · (b) Compute the perimeter of sector $OST$ and compare with $70\\text{ cm}$"
        },
        "math": "\\text{Perimeter} = 25 + 25 + 2\\pi(25) \\times \\frac{44^\\circ}{360^\\circ}\n= 50 + \\frac{55}{9}\\pi \\approx 69.2\\text{ cm} < 70\\text{ cm}",
        "zh": "扇形周界等於兩條半徑加弧長：$50 + \\frac{55}{9}\\pi \\approx 69.2\\text{ cm} < 70\\text{ cm}$。因此不是大於 $70\\text{ cm}$（No）。",
        "en": "Perimeter of sector $OST = 25 + 25 + 2\\pi(25) \\times \\frac{44^\\circ}{360^\\circ} = 50 + \\frac{55}{9}\\pi \\approx 69.2\\text{ cm} < 70\\text{ cm}$. Hence No, it is not greater than $70\\text{ cm}$.",
        "marking": "(1M)+(1A)",
        "highlight": [
         "\\text{No } (\\approx 69.2\\text{ cm} < 70\\text{ cm})"
        ]
       }
      ],
      "traps": [
       {
        "label": "漏加兩條半徑",
        "labelEn": "Forgetting the two radii in sector perimeter",
        "zh": "扇形周界一定要包含 $OT + OS = 50\\text{ cm}$，不可只算弧長 $19.2\\text{ cm}$。",
        "en": "The perimeter of sector $OST$ must include $OT + OS = 50\\text{ cm}$ plus the arc length."
       }
      ],
      "tip": {
       "zh": "求扇形圓心角時，亦可直接用圓心角兩倍於圓周角：$\\angle POR = 2\\angle PTR = 112^\\circ$，故 $\\angle ROS = 180^\\circ - 112^\\circ = 68^\\circ$，再由 $OR // TS$ 跳到 $\\angle OST = 68^\\circ$。",
       "en": "Alternatively, $\\angle POR = 2\\angle PTR = 112^\\circ$, so $\\angle ROS = 68^\\circ$, and $OR // TS$ immediately gives $\\angle OST = 68^\\circ$."
      },
      "alt": [
       {
        "name": {
         "zh": "圓心角直接求 $\\angle SOT$",
         "en": "Direct central-angle route"
        },
        "zh": "$\\angle POR = 2(56^\\circ) = 112^\\circ \\implies \\angle ROS = 68^\\circ$。由 $OR // TS$ 得 $\\angle OST = 68^\\circ$，因 $OS = OT$ 故 $\\angle OTS = 68^\\circ$，從而 $\\angle SOT = 44^\\circ$。",
        "en": "$\\angle POR = 112^\\circ \\implies \\angle ROS = 68^\\circ$. Since $OR // TS$, $\\angle OST = 68^\\circ = \\angle OTS$, giving $\\angle SOT = 44^\\circ$."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en09-q11",
     "type": "long",
     "topic": "en09",
     "unit": 12,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 3,
     "code": "HW-Q3",
     "source": "Homework Sec. A Q3 · [Modified from HKDSE 2020 Paper 1 Q18]",
     "stem": {
      "en": "In the figure, $P$, $Q$ and $R$ are points lying on a circle. Denote the circle by $C$. $RS$ is the tangent to $C$ at $R$ such that $QPS$ is a straight line.",
      "zh": "圖中，$P$、$Q$ 及 $R$ 為圓上的點，記該圓為 $C$。$RS$ 為 $C$ 於 $R$ 的切線，使得 $QPS$ 為一條直線。"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "Prove that $\\triangle PRS \\sim \\triangle RQS$.",
       "zh": "證明 $\\triangle PRS \\sim \\triangle RQS$。",
       "marks": 2
      },
      {
       "label": "(b)(i)",
       "en": "It is given that $PQ$ is a diameter of $C$. Suppose that $PS = 90\\text{ cm}$ and $RS = 120\\text{ cm}$. Express the circumference of $C$ in terms of $\\pi$.",
       "zh": "已知 $PQ$ 為 $C$ 的直徑。假設 $PS = 90\\text{ cm}$ 及 $RS = 120\\text{ cm}$。以 $\\pi$ 表示 $C$ 的圓周。",
       "marks": 2
      },
      {
       "label": "(b)(ii)",
       "en": "Someone claims that the perimeter of $\\triangle PQR$ exceeds $170\\text{ cm}$. Do you agree? Explain your answer.",
       "zh": "有人宣稱 $\\triangle PQR$ 的周界超過 $170\\text{ cm}$。你是否同意？試解釋你的答案。",
       "marks": 3
      }
     ],
     "marks": 7,
     "review": null,
     "anim": {
      "cx": 250,
      "cy": 195,
      "r": 85,
      "points": {
       "O": {
        "centre": true,
        "hidden": true
       },
       "Q": {
        "at": 28
       },
       "P": {
        "at": 208,
        "labelOffset": [
         -10,
         -10
        ]
       },
       "S": {
        "at": 208,
        "r": 2.1,
        "labelOffset": [
         -14,
         8
        ]
       },
       "R": {
        "at": 269.5579,
        "labelOffset": [
         0,
         16
        ]
       }
      },
      "segments": [
       [
        "Q",
        "S"
       ],
       [
        "Q",
        "R"
       ],
       [
        "P",
        "R"
       ],
       [
        "R",
        "S"
       ]
      ],
      "steps": [
       {
        "zh": "(a) 由交錯弓形角定理及公共角 $\\angle S$，得相似三角形：$\\triangle PRS \\sim \\triangle RQS$。",
        "en": "(a) By angle in the alternate segment ($\\angle PRS = \\angle RQS$) and common $\\angle S$: $\\triangle PRS \\sim \\triangle RQS$.",
        "polygons": [
         [
          "P",
          "R",
          "S"
         ],
         [
          "R",
          "Q",
          "S"
         ]
        ],
        "arcs": [
         [
          "R",
          "P",
          "S",
          "α",
          "claim",
          26
         ],
         [
          "Q",
          "P",
          "R",
          "α",
          "claim",
          28
         ],
         [
          "S",
          "P",
          "R",
          "β",
          "accent",
          34
         ]
        ],
        "ref": "(∠ in alt. segment); (common ∠); (AAA)",
        "mathLines": [
         "\\angle PRS = \\angle RQS",
         "\\triangle PRS \\sim \\triangle RQS"
        ],
        "clearAngle": [
         "P",
         "Q",
         "R",
         "S"
        ]
       },
       {
        "zh": "(b)(i) 代入 $PS=90$、$RS=120$，由相似比例求 $QS$ 與直徑 $PQ$：$QS = 160\\text{ cm},\\ PQ = 70\\text{ cm}$。",
        "en": "(b)(i) Using $\\frac{QS}{120} = \\frac{120}{90}$: $QS = 160\\text{ cm}$, so diameter $PQ = 70\\text{ cm}$.",
        "segmentLabels": [
         {
          "between": [
           "P",
           "S"
          ],
          "text": "90 cm",
          "id": "PS",
          "dx": -10,
          "dy": -12,
          "colour": "given"
         },
         {
          "between": [
           "R",
           "S"
          ],
          "text": "120 cm",
          "id": "RS",
          "dx": 4,
          "dy": 16,
          "colour": "given"
         },
         {
          "between": [
           "P",
           "Q"
          ],
          "text": "70 cm",
          "id": "PQ",
          "dx": -14,
          "dy": -16,
          "colour": "claim"
         }
        ],
        "ref": "(corr. sides, ~ △s)",
        "mathLines": [
         "QS = \\frac{120^2}{90} = 160\\text{ cm}",
         "PQ = 70\\text{ cm},\\ C = 70\\pi\\text{ cm}"
        ],
        "clearAngle": [
         "P",
         "Q",
         "R",
         "S"
        ]
       },
       {
        "zh": "(b)(ii) $PQ$ 為直徑得 $\\angle PRQ = 90^\\circ$，且 $PR:RQ = 90:120 = 3:4$：$\\angle PRQ = 90^\\circ,\\ PR:RQ = 3:4$。",
        "en": "(b)(ii) Diameter $PQ$ gives $\\angle PRQ = 90^\\circ$, and similarity gives $PR:RQ = 3:4$.",
        "polygons": [
         [
          "P",
          "Q",
          "R"
         ]
        ],
        "arcs": [
         [
          "R",
          "P",
          "Q",
          "90°",
          "claim",
          18
         ]
        ],
        "ref": "(∠ in semi-circle); (corr. sides, ~ △s)",
        "mathLines": [
         "\\angle PRQ = 90^\\circ",
         "PR : RQ = 3 : 4"
        ],
        "clearAngle": [
         "P",
         "Q",
         "R",
         "S"
        ]
       },
       {
        "zh": "(b)(ii) 由畢氏定理算得 $PR = 42$、$RQ = 56$，周界 $= 168\\text{ cm} < 170\\text{ cm}$：$42 + 56 + 70 = 168\\text{ cm}$。",
        "en": "(b)(ii) Pythagoras gives $PR = 42\\text{ cm}$, $RQ = 56\\text{ cm}$, so perimeter $= 168\\text{ cm} < 170\\text{ cm}$ (Disagree).",
        "polygons": [
         [
          "P",
          "Q",
          "R"
         ]
        ],
        "segmentLabels": [
         {
          "between": [
           "P",
           "R"
          ],
          "text": "42 cm",
          "id": "PR",
          "dx": -18,
          "dy": 10,
          "colour": "claim"
         },
         {
          "between": [
           "Q",
           "R"
          ],
          "text": "56 cm",
          "id": "QR",
          "dx": 22,
          "dy": 8,
          "colour": "claim"
         }
        ],
        "ref": "(Pyth. theorem)",
        "mathLines": [
         "PR = 42,\\ RQ = 56",
         "\\text{Perimeter} = 168\\text{ cm} < 170\\text{ cm}"
        ],
        "final": true,
        "answer": "(b)(i) 70π cm; (ii) 168 cm (Disagree)",
        "clearAngle": [
         "P",
         "Q",
         "R",
         "S"
        ]
       }
      ],
      "goal": [],
      "givens": {},
      "layout": "side-by-side",
      "readable": true,
      "hideSolvedGoals": true,
      "intro": {
       "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
       "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
      },
      "label": {
       "en": "HW Q3: Tangent RS and secant QPS"
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 用交錯弓形角與公共角證相似",
         "en": "Step 1 · (a) Prove $\\triangle PRS \\sim \\triangle RQS$"
        },
        "math": "\\angle PRS = \\angle RQS \\quad (\\angle\\text{ in alt. segment})\n\\angle PSR = \\angle RSQ \\quad (\\text{common }\\angle)\n\\angle RPS = \\angle QRS \\quad (\\angle\\text{ sum of }\\triangle)\n\\therefore \\triangle PRS \\sim \\triangle RQS \\quad (\\text{AAA})",
        "zh": "在 $\\triangle PRS$ 與 $\\triangle RQS$ 中，$RS$ 是切線故 $\\angle PRS = \\angle RQS$（$\\angle$ in alt. segment），兩三角形共用 $\\angle S$，第三對角亦相等，故 $\\triangle PRS \\sim \\triangle RQS$（AAA）。",
        "en": "In $\\triangle PRS$ and $\\triangle RQS$, $\\angle PRS = \\angle RQS$ ($\\angle$ in alt. segment) and $\\angle PSR = \\angle RSQ$ (common $\\angle$), so the third angles match too; hence $\\triangle PRS \\sim \\triangle RQS$ (AAA).",
        "marking": "(1M)+(1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b)(i) 用相似三角形比例求 $QS$ 與直徑 $PQ$",
         "en": "Step 2 · (b)(i) Find $QS$ and diameter $PQ$"
        },
        "math": "\\frac{QS}{RS} = \\frac{RS}{PS}\n\\implies \\frac{QS}{120} = \\frac{120}{90} \\implies QS = 160\\text{ cm}\nPQ = 160 - 90 = 70\\text{ cm}",
        "zh": "由相似三角形對應邊成比例（corr. sides, $\\sim \\triangle$s），算得 $QS = 160\\text{ cm}$。因此直徑 $PQ = QS - PS = 70\\text{ cm}$。",
        "en": "By corresponding sides of similar triangles (corr. sides, $\\sim \\triangle$s), $QS = 160\\text{ cm}$, so diameter $PQ = 160 - 90 = 70\\text{ cm}$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b)(i) 以 $\\pi$ 表示圓周",
         "en": "Step 3 · (b)(i) Express the circumference in terms of $\\pi$"
        },
        "math": "\\text{Circumference} = 70\\pi\\text{ cm}",
        "zh": "圓周等於直徑乘圓周率，即 $70 \\times \\pi = 70\\pi\\text{ cm}$（注意題目要求「in terms of $\\pi$」，不要代成小數）。",
        "en": "Circumference $= 70\\pi\\text{ cm}$ (leave in terms of $\\pi$ as requested).",
        "marking": "(1A)",
        "highlight": [
         "70\\pi\\text{ cm}"
        ]
       },
       {
        "title": {
         "zh": "第 4 步 · (b)(ii) 求 $PR : RQ$ 並算出 $PR$ 與 $RQ$",
         "en": "Step 4 · (b)(ii) Find $PR$ and $RQ$ using $PQ = 70\\text{ cm}$"
        },
        "math": "\\frac{PR}{RQ} = \\frac{PS}{RS} = \\frac{90}{120} = \\frac{3}{4}\n\\angle PRQ = 90^\\circ \\ (\\angle\\text{ in semi-circle})\n(3k)^{2} + (4k)^{2} = 70^{2} \\implies 5k = 70 \\implies k = 14\nPR = 42\\text{ cm}, \\ RQ = 56\\text{ cm}",
        "zh": "由相似得 $PR:RQ = 3:4$，加上直徑對直角 $\\angle PRQ = 90^\\circ$（$\\angle$ in semi-circle），設 $PR=3k$、$RQ=4k$，由畢氏定理解得 $k=14$，故 $PR=42\\text{ cm}$、$RQ=56\\text{ cm}$。",
        "en": "From the similarity ratio, $PR:RQ = 90:120 = 3:4$. Since $\\angle PRQ = 90^\\circ$ ($\\angle$ in semi-circle), Pythagoras gives $(3k)^2 + (4k)^2 = 70^2 \\implies k = 14$, so $PR = 42\\text{ cm}$ and $RQ = 56\\text{ cm}$.",
        "marking": "(1M)+(1M)"
       },
       {
        "title": {
         "zh": "第 5 步 · (b)(ii) 求 $\\triangle PQR$ 周界並回應宣稱",
         "en": "Step 5 · (b)(ii) Find perimeter of $\\triangle PQR$ and decide"
        },
        "math": "\\text{Perimeter} = 42 + 56 + 70 = 168\\text{ cm} < 170\\text{ cm}",
        "zh": "$\\triangle PQR$ 周界 $= 42 + 56 + 70 = 168\\text{ cm} < 170\\text{ cm}$，故不同意該宣稱（Disagree）。",
        "en": "Perimeter of $\\triangle PQR = 42 + 56 + 70 = 168\\text{ cm} < 170\\text{ cm}$, so disagree with the claim.",
        "marking": "(1A)",
        "highlight": [
         "\\text{Disagree } (168\\text{ cm} < 170\\text{ cm})"
        ]
       }
      ],
      "traps": [
       {
        "label": "忘記減去 $PS$",
        "labelEn": "Taking $QS$ as the diameter",
        "zh": "$QS = 160\\text{ cm}$ 是整條割線長度，直徑 $PQ$ 必須再減去 $PS = 90\\text{ cm}$ 才得 $70\\text{ cm}$。",
        "en": "$QS = 160\\text{ cm}$ is the whole secant; subtract $PS = 90\\text{ cm}$ to get diameter $PQ = 70\\text{ cm}$."
       }
      ],
      "tip": {
       "zh": "切線＋割線模型必出 $\\triangle PRS \\sim \\triangle RQS$ 與 $RS^2 = PS \\cdot QS$；配直徑後更是 $3:4:5$ 直角三角形（$42, 56, 70$）。",
       "en": "Tangent + secant gives $RS^2 = PS \\cdot QS$ immediately, and with $PQ$ a diameter, $\\triangle PQR$ is a $3:4:5$ triangle ($42, 56, 70$)."
      },
      "alt": [
       {
        "name": {
         "zh": "聯立 $\\triangle ORS$ 畢氏定理驗算",
         "en": "Check with radius $r$ and $\\triangle ORS$"
        },
        "zh": "設半徑為 $r$，因 $\\angle ORS = 90^\\circ$（tangent $\\perp$ radius），在 $\\triangle ORS$ 中 $r^{2} + 120^{2} = (90 + r)^{2} \\implies 180r = 6300 \\implies r = 35\\text{ cm}$，故直徑 $PQ = 70\\text{ cm}$。",
        "en": "Let the radius be $r$. Since $\\angle ORS = 90^\\circ$ (tangent $\\perp$ radius), $r^{2} + 120^{2} = (90 + r)^{2} \\implies 180r = 6300 \\implies r = 35\\text{ cm}$, so $PQ = 70\\text{ cm}$."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    }
   ],
   "pages": [
    [
     {
      "id": "eph-en09-m9",
      "type": "mc",
      "topic": "en09",
      "unit": 11,
      "subtopic": "basic-properties-of-circles",
      "difficulty": 2,
      "code": "HW-Q4",
      "source": "Homework Sec. B Q4 · [HKDSE 2016 Paper 2 Q22]",
      "stem": {
       "en": "In the figure, $OABC$ is a rhombus. $O$ is the centre of the circle $ACD$ and $BCD$ is a straight line. $OC$ and $AD$ intersect at $E$. If $\\angle OCB = 130^\\circ$, then $\\angle CED =$",
       "zh": "圖中，$OABC$ 為一菱形。$O$ 為圓 $ACD$ 的圓心，且 $BCD$ 為一條直線。$OC$ 與 $AD$ 相交於 $E$。若 $\\angle OCB = 130^\\circ$，則 $\\angle CED =$"
      },
      "options": {
       "A": "$100^\\circ$",
       "B": "$105^\\circ$",
       "C": "$110^\\circ$",
       "D": "$115^\\circ$"
      },
      "review": null,
      "anim": {
       "cx": 165,
       "cy": 205,
       "r": 118,
       "points": {
        "O": {
         "centre": true,
         "labelOffset": [
          -14,
          0
         ]
        },
        "D": {
         "at": 80
        },
        "C": {
         "at": 0,
         "labelOffset": [
          12,
          -10
         ]
        },
        "A": {
         "at": 310
        },
        "B": {
         "at": 335,
         "r": 1.81261557
        },
        "E": {
         "cross": [
          "O",
          "C",
          "A",
          "D"
         ],
         "labelOffset": [
          12,
          14
         ]
        }
       },
       "segments": [
        [
         "O",
         "A"
        ],
        [
         "O",
         "C"
        ],
        [
         "A",
         "B"
        ],
        [
         "B",
         "D"
        ],
        [
         "A",
         "D"
        ]
       ],
       "steps": [
        {
         "zh": "$OABC$ 是菱形（$OA // BC$），求圓心角 $\\angle AOC$：$\\angle AOC = 180^\\circ - 130^\\circ = 50^\\circ$。",
         "en": "Since $OABC$ is a rhombus ($OA // BC$), $\\angle AOC = 180^\\circ - 130^\\circ = 50^\\circ$.",
         "polygons": [
          [
           "O",
           "A",
           "B",
           "C"
          ]
         ],
         "arcs": [
          [
           "O",
           "A",
           "C",
           "50°",
           "claim",
           20,
           "",
           [
            -10,
            4
           ]
          ]
         ],
         "ref": "(int. ∠s, OA // BC)",
         "mathLines": [
          "\\angle AOC = 180^\\circ - 130^\\circ = 50^\\circ"
         ],
         "clearAngle": [
          "O",
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "圓周角等於圓心角一半，加上直線 $BCD$ 鄰角：$\\angle ADC = 25^\\circ,\\ \\angle OCD = 50^\\circ$。",
         "en": "Half the centre angle gives $\\angle ADC = 25^\\circ$, and straight line $BCD$ gives $\\angle OCD = 50^\\circ$.",
         "arcs": [
          [
           "D",
           "A",
           "C",
           "25°",
           "claim",
           36
          ],
          [
           "C",
           "O",
           "D",
           "50°",
           "claim",
           26
          ]
         ],
         "ref": "(∠ at centre twice ∠ at ○ᶜᵉ); (adj. ∠s on st. line)",
         "mathLines": [
          "\\angle ADC = 25^\\circ",
          "\\angle OCD = 50^\\circ"
         ],
         "clearAngle": [
          "O",
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "在 $\\triangle CDE$ 用內角和求 $\\angle CED$：$\\angle CED = 180^\\circ - 50^\\circ - 25^\\circ = 105^\\circ$。",
         "en": "By the angle sum of $\\triangle CDE$: $\\angle CED = 180^\\circ - 50^\\circ - 25^\\circ = 105^\\circ$.",
         "polygons": [
          [
           "C",
           "D",
           "E"
          ]
         ],
         "arcs": [
          [
           "E",
           "C",
           "D",
           "105°",
           "accent",
           22
          ]
         ],
         "ref": "(∠ sum of △)",
         "mathLines": [
          "\\angle CED = 180^\\circ - 50^\\circ - 25^\\circ = 105^\\circ"
         ],
         "final": true,
         "clearGoal": true,
         "answer": "B: 105°",
         "clearAngle": [
          "O",
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        }
       ],
       "goal": [
        [
         "E",
         "C",
         "D",
         "?"
        ]
       ],
       "givens": {
        "arcs": [
         [
          "C",
          "O",
          "B",
          "130°",
          "given",
          22
         ]
        ]
       },
       "layout": "side-by-side",
       "readable": true,
       "hideSolvedGoals": true,
       "intro": {
        "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
        "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
       },
       "label": {
        "en": "HW Q4: Rhombus OABC and circle ACD"
       }
      },
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 用菱形對邊平行求 $\\angle AOC$",
          "en": "Step 1 · Find $\\angle AOC$ from rhombus $OABC$"
         },
         "math": "\\angle AOC = 180^\\circ - 130^\\circ = 50^\\circ",
         "zh": "菱形 $OABC$ 中 $OA // BC$，同旁內角互補（或菱形對角相等），得 $\\angle AOC = 180^\\circ - 130^\\circ = 50^\\circ$。",
         "en": "In rhombus $OABC$, $OA // BC$ (int. $\\angle$s), so $\\angle AOC = 180^\\circ - 130^\\circ = 50^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用圓心角求 $\\angle ADC$，再用直線鄰角求 $\\angle OCD$",
          "en": "Step 2 · Find $\\angle ADC$ and $\\angle OCD$"
         },
         "math": "\\angle ADC = \\frac{1}{2}\\angle AOC = 25^\\circ\n\\angle OCD = 180^\\circ - 130^\\circ = 50^\\circ",
         "zh": "由圓心角兩倍於圓周角得 $\\angle ADC = 25^\\circ$；又因 $BCD$ 是直線，鄰角得 $\\angle OCD = 180^\\circ - 130^\\circ = 50^\\circ$。",
         "en": "By $\\angle$ at centre twice $\\angle$ at $\\odot^{\\text{ce}}$, $\\angle ADC = 25^\\circ$. Since $BCD$ is a straight line, $\\angle OCD = 50^\\circ$ (adj. $\\angle$s on st. line)."
        },
        {
         "title": {
          "zh": "第 3 步 · 在 $\\triangle CDE$ 求 $\\angle CED$",
          "en": "Step 3 · Find $\\angle CED$ in $\\triangle CDE$"
         },
         "math": "\\angle CED = 180^\\circ - 50^\\circ - 25^\\circ = 105^\\circ",
         "zh": "在 $\\triangle CDE$ 中用內角和得 $\\angle CED = 180^\\circ - 50^\\circ - 25^\\circ = 105^\\circ$。",
         "en": "By angle sum of $\\triangle CDE$, $\\angle CED = 180^\\circ - 50^\\circ - 25^\\circ = 105^\\circ$."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤把 $\\angle ADC$ 當成 $30^\\circ$ 或在 $\\triangle CDE$ 減錯角度。",
         "en": "Check $\\angle ADC = \\frac{1}{2}(50^\\circ) = 25^\\circ$, not $30^\\circ$."
        },
        {
         "opt": "C",
         "zh": "忘記 $B$ 並不在圓上，將 $ABCO$ 當成圓內接四邊形會出錯。",
         "en": "$B$ lies outside the circle, so $OABC$ is a rhombus, not cyclic."
        }
       ],
       "tip": {
        "zh": "菱形 $OABC$ 只用對邊平行與 $\\angle AOC = 50^\\circ$，配圓心角即得 $\\angle ADC = 25^\\circ$。",
        "en": "Rhombus $OABC$ gives $\\angle AOC = 50^\\circ$, then $\\angle$ at centre twice $\\angle$ at $\\odot^{\\text{ce}}$ gives $\\angle ADC = 25^\\circ$."
       },
       "alt": [
        {
         "name": {
          "zh": "等腰 $\\triangle OCD$ 與 $\\triangle OAD$ 驗算",
          "en": "Using isosceles $\\triangle OCD$ and $\\triangle OAD$"
         },
         "zh": "$OC = OD \\implies \\angle COD = 180^\\circ - 2(50^\\circ) = 80^\\circ$，故 $\\angle AOD = 50^\\circ + 80^\\circ = 130^\\circ$，由 $OA = OD$ 得 $\\angle OAD = 25^\\circ$，在 $\\triangle OAE$ 中 $\\angle OEA = 180^\\circ - 50^\\circ - 25^\\circ = 105^\\circ = \\angle CED$。",
         "en": "$OC = OD \\implies \\angle COD = 80^\\circ$, so $\\angle AOD = 130^\\circ$. In isosceles $\\triangle OAD$, $\\angle OAD = 25^\\circ$, so in $\\triangle OAE$, $\\angle CED = \\angle OEA = 105^\\circ$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-en09-m10",
      "type": "mc",
      "topic": "en09",
      "unit": 11,
      "subtopic": "basic-properties-of-circles",
      "difficulty": 2,
      "code": "HW-Q5",
      "source": "Homework Sec. B Q5 · [HKDSE 2018 Paper 2 Q22]",
      "stem": {
       "en": "In the figure, $ABCD$ is a circle. $BC$ produced and $AD$ produced meet at the point $E$. It is given that $AC = CE$, $\\angle ABD = 44^\\circ$ and $\\angle BAC = 40^\\circ$. Find $\\angle DEC$.",
       "zh": "圖中，$ABCD$ 為一圓。$BC$ 的延線與 $AD$ 的延線相交於點 $E$。已知 $AC = CE$、$\\angle ABD = 44^\\circ$ 及 $\\angle BAC = 40^\\circ$。求 $\\angle DEC$。"
      },
      "options": {
       "A": "$32^\\circ$",
       "B": "$42^\\circ$",
       "C": "$46^\\circ$",
       "D": "$50^\\circ$"
      },
      "review": null,
      "anim": {
       "cx": 138,
       "cy": 205,
       "r": 92,
       "points": {
        "O": {
         "centre": true,
         "hidden": true
        },
        "A": {
         "at": 226
        },
        "D": {
         "at": 314,
         "labelOffset": [
          0,
          16
         ]
        },
        "C": {
         "at": 18,
         "labelOffset": [
          10,
          -10
         ]
        },
        "B": {
         "at": 98
        },
        "E": {
         "cross": [
          "A",
          "D",
          "B",
          "C"
         ],
         "labelOffset": [
          12,
          4
         ]
        }
       },
       "segments": [
        [
         "A",
         "B"
        ],
        [
         "B",
         "E"
        ],
        [
         "A",
         "E"
        ],
        [
         "C",
         "D"
        ],
        [
         "A",
         "C"
        ],
        [
         "B",
         "D"
        ]
       ],
       "steps": [
        {
         "zh": "設 $\\angle DEC = x$；由 $AC = CE$ 得等腰底角：$\\angle CAD = \\angle CEA = x$。",
         "en": "Let $\\angle DEC = x$; since $AC = CE$, base angles give $\\angle CAD = \\angle CEA = x$.",
         "polygons": [
          [
           "A",
           "C",
           "E"
          ]
         ],
         "arcs": [
          [
           "A",
           "C",
           "D",
           "x",
           "claim",
           36
          ],
          [
           "E",
           "C",
           "D",
           "x",
           "claim",
           32
          ]
         ],
         "ref": "(base ∠s, isos. △)",
         "mathLines": [
          "\\angle CAD = \\angle CEA = x"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "同弓形得 $\\angle CBD = x$，故 $\\triangle ABE$ 三隻內角均可用 $x$ 表示：$\\angle ABE = 44^\\circ + x$。",
         "en": "Same segment gives $\\angle CBD = x$, so in $\\triangle ABE$, $\\angle ABE = 44^\\circ + x$.",
         "circleArcs": [
          [
           "C",
           "D",
           "A",
           "accent"
          ]
         ],
         "arcs": [
          [
           "B",
           "C",
           "D",
           "x",
           "accent",
           34
          ]
         ],
         "ref": "(∠s in the same segment)",
         "mathLines": [
          "\\angle CBD = x",
          "\\angle ABE = 44^\\circ + x"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "在 $\\triangle ABE$ 用內角和解出 $x$：$3x + 84^\\circ = 180^\\circ \\implies x = 32^\\circ$。",
         "en": "By the angle sum of $\\triangle ABE$: $3x + 84^\\circ = 180^\\circ \\implies x = 32^\\circ$.",
         "polygons": [
          [
           "A",
           "B",
           "E"
          ]
         ],
         "arcs": [
          [
           "E",
           "C",
           "D",
           "32°",
           "accent",
           32
          ]
         ],
         "ref": "(∠ sum of △)",
         "mathLines": [
          "(40^\\circ+x)+(44^\\circ+x)+x=180^\\circ",
          "x = 32^\\circ"
         ],
         "final": true,
         "clearGoal": true,
         "answer": "A: 32°",
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        }
       ],
       "goal": [
        [
         "E",
         "C",
         "D",
         "?"
        ]
       ],
       "givens": {
        "ticks": [
         [
          "A",
          "C",
          1
         ],
         [
          "C",
          "E",
          1
         ]
        ],
        "arcs": [
         [
          "B",
          "A",
          "D",
          "44°",
          "given",
          28
         ],
         [
          "A",
          "B",
          "C",
          "40°",
          "given",
          30
         ]
        ]
       },
       "layout": "side-by-side",
       "readable": true,
       "hideSolvedGoals": true,
       "intro": {
        "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
        "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
       },
       "label": {
        "en": "HW Q5: Produced chords meeting at E"
       }
      },
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 設 $\\angle DEC = x$，用等腰 $\\triangle ACE$ 求 $\\angle CAD$",
          "en": "Step 1 · Let $\\angle DEC = x$ and use $AC = CE$"
         },
         "math": "\\angle CAD = \\angle CAE = \\angle CEA = x",
         "zh": "設 $\\angle DEC = x$。因 $AC = CE$，由等腰三角形底角相等得 $\\angle CAD = x$（base $\\angle$s, isos. $\\triangle$）。",
         "en": "Let $\\angle DEC = x$. Since $AC = CE$, base angles of isosceles $\\triangle ACE$ give $\\angle CAD = x$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用同弓形圓周角求 $\\angle CBD$",
          "en": "Step 2 · Use angles in the same segment for $\\angle CBD$"
         },
         "math": "\\angle CBD = \\angle CAD = x",
         "zh": "$\\angle CBD$ 與 $\\angle CAD$ 同對弧 $CD$（$\\angle$s in the same segment），因此 $\\angle CBD = x$。",
         "en": "$\\angle CBD$ and $\\angle CAD$ stand on arc $CD$, so $\\angle CBD = x$ ($\\angle$s in the same segment)."
        },
        {
         "title": {
          "zh": "第 3 步 · 在 $\\triangle ABE$ 用內角和解 $x$",
          "en": "Step 3 · Solve for $x$ in $\\triangle ABE$"
         },
         "math": "(40^\\circ + x) + (44^\\circ + x) + x = 180^\\circ\n3x + 84^\\circ = 180^\\circ \\implies x = 32^\\circ",
         "zh": "在 $\\triangle ABE$ 中，$\\angle BAE = 40^\\circ + x$、$\\angle ABE = 44^\\circ + x$、$\\angle AEB = x$，由內角和解得 $3x = 96^\\circ \\implies x = 32^\\circ$。",
         "en": "In $\\triangle ABE$, $(40^\\circ + x) + (44^\\circ + x) + x = 180^\\circ \\implies 3x = 96^\\circ \\implies x = 32^\\circ$."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "若在 $\\triangle ABE$ 中漏加 $\\angle CBD = x$，會誤算成 $2x + 84^\\circ = 180^\\circ$ 或 $42^\\circ$。",
         "en": "Remember that $\\angle ABE = \\angle ABD + \\angle CBD = 44^\\circ + x$, not just $44^\\circ$."
        },
        {
         "opt": "C",
         "zh": "誤把 $\\angle ACD = 44^\\circ$ 當作 $\\angle ACE$ 的補角方向算錯。",
         "en": "Keep track of all three $x$ angles inside $\\triangle ABE$."
        }
       ],
       "tip": {
        "zh": "兩對延長線交於 $E$ 時，大三角形 $\\triangle ABE$ 的內角和一次就包辦所有已知條件！",
        "en": "When two chords are produced to meet at $E$, taking the angle sum of the outer triangle $\\triangle ABE$ solves it in one line."
       },
       "alt": [
        {
         "name": {
          "zh": "外角做法（$\\triangle CDE$）",
          "en": "Using exterior angles at $C$ and $D$"
         },
         "zh": "在 $\\triangle CDE$ 中，$\\angle BCD = 180^\\circ - (40^\\circ + x)$（對角互補嗎？不，$\\angle BCD$ 是 $ABCD$ 內角 $= 180^\\circ - (40^\\circ + x)$），而外角 $\\angle DCE = \\angle CBD + \\angle BDC$？其實 $\\angle ACD = \\angle ABD = 44^\\circ$，且 $\\angle DCE = 180^\\circ - \\angle BCD - 44^\\circ$? 更簡單：$\\angle BCD = 180^\\circ - (40^\\circ + x) = 140^\\circ - x$，由鄰角 $\\angle DCE = 40^\\circ + x$（圓內接四邊形外角），再由 $\\triangle ACE$ 內角和：$x + x + (44^\\circ + 40^\\circ + x) = 180^\\circ \\implies 3x = 96^\\circ \\implies x = 32^\\circ$！",
         "en": "By ext. $\\angle$ of cyclic quad. $ABCD$, $\\angle DCE = \\angle BAD = 40^\\circ + x$. Since $\\angle ACD = \\angle ABD = 44^\\circ$, in $\\triangle ACE$: $x + x + (44^\\circ + 40^\\circ + x) = 180^\\circ \\implies x = 32^\\circ$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-en09-m11",
      "type": "mc",
      "topic": "en09",
      "unit": 11,
      "subtopic": "basic-properties-of-circles",
      "difficulty": 3,
      "code": "HW-Q6",
      "source": "Homework Sec. B Q6 · [HKDSE 2021 Paper 2 Q22]",
      "stem": {
       "en": "In the figure, $ABCDE$ is a circle. If $AD = CE$, $\\angle ABC = 110^\\circ$ and $\\angle DCE = 12^\\circ$, then $\\angle CAD =$",
       "zh": "圖中，$ABCDE$ 為一圓。若 $AD = CE$、$\\angle ABC = 110^\\circ$ 及 $\\angle DCE = 12^\\circ$，則 $\\angle CAD =$"
      },
      "options": {
       "A": "$46^\\circ$",
       "B": "$49^\\circ$",
       "C": "$51^\\circ$",
       "D": "$55^\\circ$"
      },
      "review": null,
      "anim": {
       "cx": 210,
       "cy": 200,
       "r": 135,
       "points": {
        "O": {
         "centre": true,
         "hidden": true
        },
        "A": {
         "at": 175
        },
        "E": {
         "at": 77
        },
        "D": {
         "at": 53
        },
        "C": {
         "at": 315
        },
        "B": {
         "at": 245
        }
       },
       "segments": [
        [
         "A",
         "B"
        ],
        [
         "B",
         "C"
        ],
        [
         "C",
         "D"
        ],
        [
         "D",
         "E"
        ],
        [
         "E",
         "A"
        ],
        [
         "A",
         "C"
        ],
        [
         "A",
         "D"
        ],
        [
         "C",
         "E"
        ]
       ],
       "steps": [
        {
         "zh": "圓內接四邊形 $ABCD$ 對角互補：$\\angle ADC = 180^\\circ - 110^\\circ = 70^\\circ$。",
         "en": "Opposite angles of cyclic quad. $ABCD$ are supplementary: $\\angle ADC = 70^\\circ$.",
         "polygons": [
          [
           "A",
           "B",
           "C",
           "D"
          ]
         ],
         "arcs": [
          [
           "D",
           "A",
           "C",
           "70°",
           "claim",
           26
          ]
         ],
         "ref": "(opp. ∠s, cyclic quad.)",
         "mathLines": [
          "\\angle ADC = 180^\\circ - 110^\\circ = 70^\\circ"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "同弓形得 $\\angle DAE = 12^\\circ$，且等弦 $AD = CE$ 給出等角：$\\angle ACD = \\angle CAE = x + 12^\\circ$。",
         "en": "Same segment gives $\\angle DAE = 12^\\circ$, and equal chords $AD = CE$ give $\\angle ACD = \\angle CAE = x + 12^\\circ$.",
         "arcs": [
          [
           "A",
           "D",
           "E",
           "12°",
           "claim",
           40
          ],
          [
           "C",
           "A",
           "D",
           "x+12°",
           "accent",
           30
          ]
         ],
         "ref": "(∠s in the same segment); (equal chords, equal angles)",
         "mathLines": [
          "\\angle DAE = 12^\\circ",
          "\\angle ACD = \\angle CAE = x + 12^\\circ"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "在 $\\triangle ACD$ 解出 $\\angle CAD = x$：$x + 70^\\circ + (x + 12^\\circ) = 180^\\circ \\implies x = 49^\\circ$。",
         "en": "In $\\triangle ACD$, solve for $\\angle CAD = x$: $2x + 82^\\circ = 180^\\circ \\implies x = 49^\\circ$.",
         "polygons": [
          [
           "A",
           "C",
           "D"
          ]
         ],
         "arcs": [
          [
           "A",
           "C",
           "D",
           "49°",
           "accent",
           34
          ]
         ],
         "ref": "(∠ sum of △)",
         "mathLines": [
          "2x + 82^\\circ = 180^\\circ \\implies \\angle CAD = 49^\\circ"
         ],
         "final": true,
         "clearGoal": true,
         "answer": "B: 49°",
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        }
       ],
       "goal": [
        [
         "A",
         "C",
         "D",
         "?"
        ]
       ],
       "givens": {
        "ticks": [
         [
          "A",
          "D",
          1
         ],
         [
          "C",
          "E",
          1
         ]
        ],
        "arcs": [
         [
          "B",
          "A",
          "C",
          "110°",
          "given",
          22
         ],
         [
          "C",
          "D",
          "E",
          "12°",
          "given",
          34
         ]
        ]
       },
       "layout": "side-by-side",
       "readable": true,
       "hideSolvedGoals": true,
       "intro": {
        "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
        "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
       },
       "label": {
        "en": "HW Q6: Circle ABCDE with AD = CE"
       }
      },
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 用圓內接四邊形 $ABCD$ 求 $\\angle ADC$",
          "en": "Step 1 · Find $\\angle ADC$ from cyclic quad. $ABCD$"
         },
         "math": "\\angle ADC = 180^\\circ - 110^\\circ = 70^\\circ",
         "zh": "$ABCD$ 為圓內接四邊形（opp. $\\angle$s, cyclic quad.），故 $\\angle ADC = 180^\\circ - 110^\\circ = 70^\\circ$。",
         "en": "In cyclic quadrilateral $ABCD$ (opp. $\\angle$s, cyclic quad.), $\\angle ADC = 180^\\circ - 110^\\circ = 70^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用同弓形與等弦 $AD = CE$ 建立等角",
          "en": "Step 2 · Use same segment and equal chords $AD = CE$"
         },
         "math": "\\angle DAE = \\angle DCE = 12^\\circ\n\\angle ACD = \\angle CAE = \\angle CAD + 12^\\circ",
         "zh": "同弓形得 $\\angle DAE = \\angle DCE = 12^\\circ$。因等弦 $AD = CE$，兩弦所對圓周角相等：$\\angle ACD = \\angle CAE = \\angle CAD + 12^\\circ$。",
         "en": "By $\\angle$s in the same segment, $\\angle DAE = \\angle DCE = 12^\\circ$. Since $AD = CE$, equal chords subtend equal circumference angles: $\\angle ACD = \\angle CAE = \\angle CAD + 12^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 在 $\\triangle ACD$ 解出 $\\angle CAD$",
          "en": "Step 3 · Solve for $\\angle CAD$ in $\\triangle ACD$"
         },
         "math": "\\angle CAD + 70^\\circ + (\\angle CAD + 12^\\circ) = 180^\\circ\n2\\angle CAD = 98^\\circ \\implies \\angle CAD = 49^\\circ",
         "zh": "在 $\\triangle ACD$ 中用內角和，得 $2\\angle CAD + 82^\\circ = 180^\\circ$，解得 $\\angle CAD = 49^\\circ$。",
         "en": "In $\\triangle ACD$, $\\angle CAD + 70^\\circ + (\\angle CAD + 12^\\circ) = 180^\\circ \\implies 2\\angle CAD = 98^\\circ \\implies \\angle CAD = 49^\\circ$."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "計算 $(180^\\circ - 70^\\circ - 12^\\circ) \\div 2$ 時少計了 3 度。",
         "en": "Check the arithmetic: $(180^\\circ - 82^\\circ) \\div 2 = 49^\\circ$."
        },
        {
         "opt": "D",
         "zh": "誤把 $\\frac{110^\\circ}{2} = 55^\\circ$ 當作答案，忽略了兩弦並不是共頂點的直角或底角 $12^\\circ$。",
         "en": "Do not simply halve $110^\\circ$; account for $\\angle DAE = 12^\\circ$."
        }
       ],
       "tip": {
        "zh": "等弦 $AD = CE$ 雖沒有共頂點，但把它們轉成圓周角 $\\angle ACD = \\angle CAE$，就能放進同一個 $\\triangle ACD$ 求解。",
        "en": "Turn equal chords $AD = CE$ into equal circumference angles $\\angle ACD = \\angle CAE$ so everything sits inside $\\triangle ACD$."
       },
       "alt": [
        {
         "name": {
          "zh": "等弧相減驗算",
          "en": "Equal-arc subtraction check"
         },
         "zh": "等弦 $AD = CE \\implies \\widehat{AE} + \\widehat{ED} = \\widehat{ED} + \\widehat{DC} \\implies \\widehat{AE} = \\widehat{DC}$，故 $\\angle ACE = \\angle CAD$；而在 $\\triangle ACD$ 與 $ACDE$ 中同理得 $\\angle CAD = 49^\\circ$。",
         "en": "$AD = CE \\implies \\widehat{AE} + \\widehat{ED} = \\widehat{ED} + \\widehat{DC} \\implies \\widehat{AE} = \\widehat{DC}$, confirming $\\angle ACE = \\angle CAD = 49^\\circ$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-en09-m12",
      "type": "mc",
      "topic": "en09",
      "unit": 11,
      "subtopic": "basic-properties-of-circles",
      "difficulty": 3,
      "code": "HW-Q7",
      "source": "Homework Sec. B Q7 · [HKDSE 2023 Paper 2 Q22]",
      "stem": {
       "en": "The figure shows the cyclic quadrilateral $ABCD$, where $BC = CD$. $AB$ produced and $DC$ produced meet at the point $E$ while $AD$ produced and $BC$ produced meet at the point $F$. If $\\angle AED = 54^\\circ$ and $\\angle AFB = 42^\\circ$, then $\\angle ADB =$",
       "zh": "圖中所示為圓內接四邊形 $ABCD$，其中 $BC = CD$。$AB$ 的延線與 $DC$ 的延線相交於點 $E$，而 $AD$ 的延線與 $BC$ 的延線相交於點 $F$。若 $\\angle AED = 54^\\circ$ 及 $\\angle AFB = 42^\\circ$，則 $\\angle ADB =$"
      },
      "options": {
       "A": "$63^\\circ$",
       "B": "$65^\\circ$",
       "C": "$71^\\circ$",
       "D": "$76^\\circ$"
      },
      "review": null,
      "anim": {
       "cx": 160,
       "cy": 255,
       "r": 102,
       "points": {
        "O": {
         "centre": true,
         "hidden": true
        },
        "A": {
         "at": 207,
         "labelOffset": [
          -12,
          8
         ]
        },
        "B": {
         "at": 333,
         "labelOffset": [
          -4,
          15
         ]
        },
        "C": {
         "at": 15,
         "labelOffset": [
          13,
          -4
         ]
        },
        "D": {
         "at": 57,
         "labelOffset": [
          -12,
          -8
         ]
        },
        "E": {
         "cross": [
          "A",
          "B",
          "D",
          "C"
         ],
         "labelOffset": [
          14,
          6
         ]
        },
        "F": {
         "cross": [
          "A",
          "D",
          "B",
          "C"
         ],
         "labelOffset": [
          0,
          -12
         ]
        }
       },
       "segments": [
        [
         "A",
         "E"
        ],
        [
         "D",
         "E"
        ],
        [
         "A",
         "F"
        ],
        [
         "B",
         "F"
        ],
        [
         "B",
         "D"
        ]
       ],
       "steps": [
        {
         "zh": "設 $\\angle DAB = a$；分別在 $\\triangle ABF$ 與 $\\triangle ADE$ 表出對角：$\\angle ABC = 138^\\circ - a,\\ \\angle ADC = 126^\\circ - a$。",
         "en": "Let $\\angle DAB = a$; in $\\triangle ABF$ and $\\triangle ADE$, $\\angle ABC = 138^\\circ - a$ and $\\angle ADC = 126^\\circ - a$.",
         "polygons": [
          [
           "A",
           "B",
           "F"
          ],
          [
           "A",
           "D",
           "E"
          ]
         ],
         "arcs": [
          [
           "A",
           "B",
           "D",
           "a",
           "claim",
           28
          ]
         ],
         "ref": "(∠ sum of △)",
         "mathLines": [
          "\\angle ABC = 138^\\circ - a",
          "\\angle ADC = 126^\\circ - a"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E",
          "F"
         ]
        },
        {
         "zh": "圓內接四邊形 $ABCD$ 對角互補解得 $a = 42^\\circ$，故 $\\angle ADC = 84^\\circ,\\ \\angle BCD = 138^\\circ$。",
         "en": "Cyclic quad. $ABCD$ gives $a = 42^\\circ$, so $\\angle ADC = 84^\\circ$ and $\\angle BCD = 138^\\circ$.",
         "polygons": [
          [
           "A",
           "B",
           "C",
           "D"
          ]
         ],
         "arcs": [
          [
           "A",
           "B",
           "D",
           "42°",
           "claim",
           28
          ],
          [
           "C",
           "B",
           "D",
           "138°",
           "claim",
           20
          ]
         ],
         "ref": "(opp. ∠s, cyclic quad.)",
         "mathLines": [
          "a = 42^\\circ",
          "\\angle ADC = 84^\\circ,\\ \\angle BCD = 138^\\circ"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E",
          "F"
         ]
        },
        {
         "zh": "由 $BC = CD$ 得 $\\angle CDB = 21^\\circ$，相減即求得：$\\angle ADB = 84^\\circ - 21^\\circ = 63^\\circ$。",
         "en": "$BC = CD$ gives $\\angle CDB = 21^\\circ$, so $\\angle ADB = 84^\\circ - 21^\\circ = 63^\\circ$.",
         "polygons": [
          [
           "B",
           "C",
           "D"
          ]
         ],
         "arcs": [
          [
           "D",
           "B",
           "C",
           "21°",
           "claim",
           32
          ],
          [
           "D",
           "A",
           "B",
           "63°",
           "accent",
           26
          ]
         ],
         "ref": "(base ∠s, isos. △)",
         "mathLines": [
          "\\angle CDB = 21^\\circ",
          "\\angle ADB = 63^\\circ"
         ],
         "final": true,
         "clearGoal": true,
         "answer": "A: 63°",
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E",
          "F"
         ]
        }
       ],
       "goal": [
        [
         "D",
         "A",
         "B",
         "?"
        ]
       ],
       "givens": {
        "ticks": [
         [
          "B",
          "C",
          1
         ],
         [
          "C",
          "D",
          1
         ]
        ],
        "arcs": [
         [
          "E",
          "A",
          "D",
          "54°",
          "given",
          26
         ],
         [
          "F",
          "A",
          "B",
          "42°",
          "given",
          30
         ]
        ]
       },
       "layout": "side-by-side",
       "readable": true,
       "hideSolvedGoals": true,
       "intro": {
        "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
        "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
       },
       "label": {
        "en": "HW Q7: Cyclic quadrilateral ABCD with BC = CD"
       },
       "circle": false
      },
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 設 $\\angle DAB = a$，寫出 $\\angle ABC$ 與 $\\angle ADC$",
          "en": "Step 1 · Let $\\angle DAB = a$ and express $\\angle ABC$ and $\\angle ADC$"
         },
         "math": "\\angle ABC = 180^\\circ - a - 42^\\circ = 138^\\circ - a\n\\angle ADC = 180^\\circ - a - 54^\\circ = 126^\\circ - a",
         "zh": "分別在 $\\triangle ABF$ 與 $\\triangle ADE$ 用三角形內角和，以 $a$ 表示 $\\angle ABC$ 及 $\\angle ADC$。",
         "en": "By the angle sum of $\\triangle ABF$ and $\\triangle ADE$, $\\angle ABC = 138^\\circ - a$ and $\\angle ADC = 126^\\circ - a$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用圓內接四邊形 $ABCD$ 解出 $a$",
          "en": "Step 2 · Solve for $a$ using cyclic quad. $ABCD$"
         },
         "math": "(138^\\circ - a) + (126^\\circ - a) = 180^\\circ\n264^\\circ - 2a = 180^\\circ \\implies a = 42^\\circ",
         "zh": "$ABCD$ 為圓內接四邊形（opp. $\\angle$s, cyclic quad.），對角之和 $= 180^\\circ$，解得 $a = 42^\\circ$，因此 $\\angle ADC = 126^\\circ - 42^\\circ = 84^\\circ$。",
         "en": "Since $\\angle ABC + \\angle ADC = 180^\\circ$ (opp. $\\angle$s, cyclic quad.), $264^\\circ - 2a = 180^\\circ \\implies a = 42^\\circ$, so $\\angle ADC = 84^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 用等腰 $\\triangle BCD$ 求 $\\angle CDB$ 再減得 $\\angle ADB$",
          "en": "Step 3 · Find $\\angle CDB$ and subtract to get $\\angle ADB$"
         },
         "math": "\\angle BCD = 180^\\circ - 42^\\circ = 138^\\circ\n\\angle CDB = \\frac{180^\\circ - 138^\\circ}{2} = 21^\\circ\n\\angle ADB = 84^\\circ - 21^\\circ = 63^\\circ",
         "zh": "對角互補得 $\\angle BCD = 138^\\circ$；因 $BC = CD$，得 $\\angle CDB = 21^\\circ$，故 $\\angle ADB = 84^\\circ - 21^\\circ = 63^\\circ$。",
         "en": "$\\angle BCD = 180^\\circ - 42^\\circ = 138^\\circ$. Since $BC = CD$, $\\angle CDB = 21^\\circ$, giving $\\angle ADB = 84^\\circ - 21^\\circ = 63^\\circ$."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "若誤把 $\\angle ABC$ 與 $\\angle ADC$ 對調再相減，計算便會偏移。",
         "en": "Keep $\\triangle ABF$ ($42^\\circ$) paired with $\\angle ABC$, and $\\triangle ADE$ ($54^\\circ$) paired with $\\angle ADC$."
        },
        {
         "opt": "C",
         "zh": "誤以為 $a = \\frac{54^\\circ + 42^\\circ}{2} = 48^\\circ$ 會使後續步驟全錯。",
         "en": "Solve $(138^\\circ - a) + (126^\\circ - a) = 180^\\circ$ properly to get $a = 42^\\circ$."
        }
       ],
       "tip": {
        "zh": "雙延線交於 $E, F$ 題型必考公式：設共用角 $\\angle A = a$，將 $\\angle B + \\angle D = 180^\\circ$ 寫出來，一秒解出 $a$。",
        "en": "For a cyclic quad. with both pairs of opposite sides produced, let the shared corner angle be $a$ and use $\\angle B + \\angle D = 180^\\circ$."
       },
       "alt": [
        {
         "name": {
          "zh": "外角做法（設 $\\angle CDB = y$）",
          "en": "Alternative via $\\angle CDB = y$"
         },
         "zh": "設 $\\angle CDB = \\angle CBD = y$。在 $\\triangle BCE$ 與 $\\triangle CDF$ 用圓內接四邊形外角可得 $\\angle BCD = 180^\\circ - 2y$，$\\angle ADE = 42^\\circ + y$? 其實直接在 $\\triangle CDE$ 與 $\\triangle BCF$ 用外角：$\\angle DAB = 180^\\circ - \\angle BCD = 2y$，故 $2y = 42^\\circ \\implies y = 21^\\circ$，且 $\\angle ADB = 84^\\circ - 21^\\circ = 63^\\circ$！",
         "en": "Let $\\angle CDB = \\angle CBD = y$. Then $\\angle BCD = 180^\\circ - 2y$, so $\\angle DAB = 2y = 42^\\circ \\implies y = 21^\\circ$, giving $\\angle ADB = 84^\\circ - 21^\\circ = 63^\\circ$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-en09-m13",
      "type": "mc",
      "topic": "en09",
      "unit": 11,
      "subtopic": "basic-properties-of-circles",
      "difficulty": 3,
      "code": "HW-Q8",
      "source": "Homework Sec. B Q8 · [HKDSE 2025 Paper 2 Q22]",
      "stem": {
       "en": "In the figure, $ABCDE$ is a circle. It is given that $AB // EC$ and $CE$ is the angle bisector of $\\angle ACD$. If $\\angle ACB = 36^\\circ$ and $\\angle CED = 30^\\circ$, then $\\angle AEC =$",
       "zh": "圖中，$ABCDE$ 為一圓。已知 $AB // EC$，且 $CE$ 為 $\\angle ACD$ 的角平分線。若 $\\angle ACB = 36^\\circ$ 及 $\\angle CED = 30^\\circ$，則 $\\angle AEC =$"
      },
      "options": {
       "A": "$68^\\circ$",
       "B": "$70^\\circ$",
       "C": "$72^\\circ$",
       "D": "$74^\\circ$"
      },
      "review": null,
      "anim": {
       "cx": 210,
       "cy": 200,
       "r": 135,
       "points": {
        "O": {
         "centre": true,
         "hidden": true
        },
        "A": {
         "at": 148
        },
        "B": {
         "at": 76
        },
        "C": {
         "at": 0
        },
        "D": {
         "at": 300
        },
        "E": {
         "at": 224
        }
       },
       "segments": [
        [
         "A",
         "B"
        ],
        [
         "B",
         "C"
        ],
        [
         "C",
         "D"
        ],
        [
         "D",
         "E"
        ],
        [
         "E",
         "A"
        ],
        [
         "A",
         "C"
        ],
        [
         "E",
         "C"
        ]
       ],
       "steps": [
        {
         "zh": "設 $\\angle ACE = x$；由角平分線與 $AB // EC$ 內錯角得：$\\angle ECD = \\angle BAC = x$。",
         "en": "Let $\\angle ACE = x$; angle bisector and $AB // EC$ give $\\angle ECD = \\angle BAC = x$.",
         "arcs": [
          [
           "C",
           "A",
           "E",
           "x",
           "claim",
           44
          ],
          [
           "C",
           "D",
           "E",
           "x",
           "claim",
           32
          ],
          [
           "A",
           "B",
           "C",
           "x",
           "accent",
           30
          ]
         ],
         "ref": "(alt. ∠s, AB // EC)",
         "mathLines": [
          "\\angle ACE = \\angle ECD = \\angle BAC = x"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "在 $ABCE$ 與 $ACDE$ 用對角互補列出 $\\angle AEC$：$36^\\circ + x = 150^\\circ - 2x$。",
         "en": "Cyclic quads $ABCE$ and $ACDE$ give two forms for $\\angle AEC$: $36^\\circ + x = 150^\\circ - 2x$.",
         "polygons": [
          [
           "A",
           "B",
           "C",
           "E"
          ]
         ],
         "arcs": [
          [
           "B",
           "A",
           "C",
           "144°−x",
           "claim",
           20
          ]
         ],
         "ref": "(opp. ∠s, cyclic quad.)",
         "mathLines": [
          "\\angle AEC = 36^\\circ + x = 150^\\circ - 2x"
         ],
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "解得 $x = 38^\\circ$，代回求 $\\angle AEC$：$\\angle AEC = 36^\\circ + 38^\\circ = 74^\\circ$。",
         "en": "Solve to get $x = 38^\\circ$, then substitute: $\\angle AEC = 36^\\circ + 38^\\circ = 74^\\circ$.",
         "polygons": [
          [
           "A",
           "C",
           "D",
           "E"
          ]
         ],
         "arcs": [
          [
           "E",
           "A",
           "C",
           "74°",
           "accent",
           28
          ]
         ],
         "mathLines": [
          "x = 38^\\circ",
          "\\angle AEC = 74^\\circ"
         ],
         "final": true,
         "clearGoal": true,
         "answer": "D: 74°",
         "clearAngle": [
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        }
       ],
       "goal": [
        [
         "E",
         "A",
         "C",
         "?"
        ]
       ],
       "givens": {
        "parallel": [
         [
          "A",
          "B",
          0.5,
          1
         ],
         [
          "E",
          "C",
          0.5,
          1
         ]
        ],
        "arcs": [
         [
          "C",
          "A",
          "B",
          "36°",
          "given",
          34
         ],
         [
          "E",
          "C",
          "D",
          "30°",
          "given",
          32
         ]
        ]
       },
       "layout": "side-by-side",
       "readable": true,
       "hideSolvedGoals": true,
       "intro": {
        "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
        "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
       },
       "label": {
        "en": "HW Q8: Circle ABCDE with AB // EC"
       }
      },
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 設 $\\angle ACE = x$，配平行線與角平分線",
          "en": "Step 1 · Let $\\angle ACE = x$ using bisector and parallel lines"
         },
         "math": "\\angle ECD = \\angle ACE = x\n\\angle BAC = \\angle ACE = x \\quad (\\text{alt. }\\angle\\text{s, }AB // EC)",
         "zh": "設 $\\angle ACE = x$。因 $CE$ 平分 $\\angle ACD$，故 $\\angle ECD = x$；又因 $AB // EC$，內錯角相等得 $\\angle BAC = x$。",
         "en": "Let $\\angle ACE = x$. Since $CE$ bisects $\\angle ACD$, $\\angle ECD = x$. Since $AB // EC$, $\\angle BAC = x$ (alt. $\\angle$s)."
        },
        {
         "title": {
          "zh": "第 2 步 · 用兩個圓內接四邊形列出 $\\angle AEC$",
          "en": "Step 2 · Express $\\angle AEC$ in two ways"
         },
         "math": "\\angle AEC = 180^\\circ - (144^\\circ - x)\n= 36^\\circ + x \\quad (ABCE)\n\\angle AEC = 180^\\circ - 30^\\circ - 2x\n= 150^\\circ - 2x \\quad (ACDE)",
         "zh": "在 $\\triangle ABC$ 得 $\\angle ABC = 144^\\circ - x$，由四點共圓 $ABCE$ 得 $\\angle AEC = 36^\\circ + x$。又由 $ACDE$ 對角互補得 $\\angle AEC + 30^\\circ + 2x = 180^\\circ$，即 $\\angle AEC = 150^\\circ - 2x$。",
         "en": "From cyclic quad. $ABCE$, $\\angle AEC = 180^\\circ - (144^\\circ - x) = 36^\\circ + x$. From cyclic quad. $ACDE$, $\\angle AEC = 180^\\circ - 30^\\circ - 2x = 150^\\circ - 2x$."
        },
        {
         "title": {
          "zh": "第 3 步 · 聯立求 $x$ 再算 $\\angle AEC$",
          "en": "Step 3 · Solve for $x$ and compute $\\angle AEC$"
         },
         "math": "36^\\circ + x = 150^\\circ - 2x\n\\implies 3x = 114^\\circ \\implies x = 38^\\circ\n\\angle AEC = 36^\\circ + 38^\\circ = 74^\\circ",
         "zh": "解得 $x = 38^\\circ$，代回即得 $\\angle AEC = 36^\\circ + 38^\\circ = 74^\\circ$。",
         "en": "Solving gives $x = 38^\\circ$, so $\\angle AEC = 36^\\circ + 38^\\circ = 74^\\circ$."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "若錯當成 $\\angle AEC = 30^\\circ + 38^\\circ = 68^\\circ$，便把 $36^\\circ$ 與 $30^\\circ$ 調亂了。",
         "en": "Add $x = 38^\\circ$ to $\\angle ACB = 36^\\circ$ (not $30^\\circ$) to get $74^\\circ$."
        },
        {
         "opt": "C",
         "zh": "把 $2x = 72^\\circ$ 當成答案，並非 $\\angle AEC$。",
         "en": "$72^\\circ$ is not $\\angle AEC$; verify $36^\\circ + 38^\\circ = 74^\\circ$."
        }
       ],
       "tip": {
        "zh": "像 CW Q16 一樣，亦可用五邊形弧和檢驗：$36^\\circ + 30^\\circ + 3x = 180^\\circ \\implies x = 38^\\circ$，且 $\\angle AEC = 36^\\circ + 38^\\circ = 74^\\circ$。",
        "en": "Fast arc-sum check: $36^\\circ + 30^\\circ + 3x = 180^\\circ \\implies x = 38^\\circ$, so $\\angle AEC = 36^\\circ + 38^\\circ = 74^\\circ$."
       },
       "alt": [
        {
         "name": {
          "zh": "五段弧之和秒殺法",
          "en": "Fast MC arc-sum check"
         },
         "zh": "五段弧所對圓周角分別為：弧 $AB \\to 36^\\circ$、弧 $CD \\to 30^\\circ$、弧 $BC, AE, DE \\to x$，總和 $66^\\circ + 3x = 180^\\circ \\implies x = 38^\\circ$。$\\angle AEC$ 對着弧 $AB +$ 弧 $BC$，故 $\\angle AEC = 36^\\circ + 38^\\circ = 74^\\circ$。",
         "en": "Circumference angles on the five arcs sum to $180^\\circ$: $66^\\circ + 3x = 180^\\circ \\implies x = 38^\\circ$. $\\angle AEC$ stands on arcs $AB + BC$, giving $36^\\circ + 38^\\circ = 74^\\circ$."
        }
       ]
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-en09-m14",
      "type": "mc",
      "topic": "en09",
      "unit": 11,
      "subtopic": "basic-properties-of-circles",
      "difficulty": 3,
      "code": "HW-Q9",
      "source": "Homework Sec. B Q9 · [HKDSE 2026 Paper 2 Q25]",
      "stem": {
       "en": "In the figure, $O$ is the centre of the circle $ABCD$. $AC$ and $OD$ intersect at the point $E$. If $\\angle DOC = 96^\\circ$ and $\\angle DEC = 106^\\circ$, then $\\angle DBA =$",
       "zh": "圖中，$O$ 為圓 $ABCD$ 的圓心。$AC$ 與 $OD$ 相交於點 $E$。若 $\\angle DOC = 96^\\circ$ 及 $\\angle DEC = 106^\\circ$，則 $\\angle DBA =$"
      },
      "options": {
       "A": "$10^\\circ$",
       "B": "$20^\\circ$",
       "C": "$26^\\circ$",
       "D": "$32^\\circ$"
      },
      "review": null,
      "anim": {
       "cx": 210,
       "cy": 200,
       "r": 135,
       "points": {
        "O": {
         "centre": true,
         "labelOffset": [
          -10,
          14
         ]
        },
        "D": {
         "at": 110
        },
        "C": {
         "at": 14
        },
        "A": {
         "at": 174
        },
        "B": {
         "at": 315
        },
        "E": {
         "cross": [
          "A",
          "C",
          "O",
          "D"
         ],
         "labelOffset": [
          -12,
          12
         ]
        }
       },
       "segments": [
        [
         "A",
         "C"
        ],
        [
         "O",
         "D"
        ],
        [
         "O",
         "C"
        ],
        [
         "D",
         "C"
        ],
        [
         "D",
         "B"
        ],
        [
         "A",
         "B"
        ]
       ],
       "steps": [
        {
         "zh": "半徑 $OD = OC$，在等腰 $\\triangle OCD$ 求底角：$\\angle EDC = \\frac{180^\\circ - 96^\\circ}{2} = 42^\\circ$。",
         "en": "Radii $OD = OC$ make $\\triangle OCD$ isosceles: $\\angle EDC = \\frac{180^\\circ - 96^\\circ}{2} = 42^\\circ$.",
         "radii": [
          "D",
          "C"
         ],
         "polygons": [
          [
           "O",
           "C",
           "D"
          ]
         ],
         "arcs": [
          [
           "D",
           "O",
           "C",
           "42°",
           "claim",
           28
          ]
         ],
         "ref": "(radii of same circle); (base ∠s, isos. △)",
         "mathLines": [
          "\\angle EDC = 42^\\circ"
         ],
         "clearAngle": [
          "O",
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "在 $\\triangle DEC$ 用三角形內角和求 $\\angle DCE$：$\\angle DCE = 180^\\circ - 106^\\circ - 42^\\circ = 32^\\circ$。",
         "en": "By the angle sum of $\\triangle DEC$: $\\angle DCE = 180^\\circ - 106^\\circ - 42^\\circ = 32^\\circ$.",
         "polygons": [
          [
           "D",
           "E",
           "C"
          ]
         ],
         "arcs": [
          [
           "C",
           "A",
           "D",
           "32°",
           "claim",
           30
          ]
         ],
         "ref": "(∠ sum of △)",
         "mathLines": [
          "\\angle DCE = 180^\\circ - 106^\\circ - 42^\\circ = 32^\\circ"
         ],
         "clearAngle": [
          "O",
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        },
        {
         "zh": "同弓形內圓周角對着同一條弧 $AD$：$\\angle DBA = \\angle DCA = 32^\\circ$。",
         "en": "Angles in the same segment on arc $AD$ are equal: $\\angle DBA = \\angle DCA = 32^\\circ$.",
         "circleArcs": [
          [
           "A",
           "D",
           "B",
           "accent"
          ]
         ],
         "arcs": [
          [
           "B",
           "A",
           "D",
           "32°",
           "accent",
           32
          ]
         ],
         "ref": "(∠s in the same segment)",
         "mathLines": [
          "\\angle DBA = \\angle DCA = 32^\\circ"
         ],
         "final": true,
         "clearGoal": true,
         "answer": "D: 32°",
         "clearAngle": [
          "O",
          "A",
          "B",
          "C",
          "D",
          "E"
         ]
        }
       ],
       "goal": [
        [
         "B",
         "A",
         "D",
         "?"
        ]
       ],
       "givens": {
        "arcs": [
         [
          "O",
          "C",
          "D",
          "96°",
          "given",
          24
         ],
         [
          "E",
          "C",
          "D",
          "106°",
          "given",
          24
         ]
        ]
       },
       "layout": "side-by-side",
       "readable": true,
       "hideSolvedGoals": true,
       "intro": {
        "zh": "先看原圖的已知條件與所求目標，按「下一步」逐層高亮圖形並追蹤推理。",
        "en": "Study the givens and target in the figure, then press Next step to follow the visual proof."
       },
       "label": {
        "en": "HW Q9: Circle ABCD with centre O"
       }
      },
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 用等腰 $\\triangle OCD$ 求 $\\angle EDC$",
          "en": "Step 1 · Find $\\angle EDC$ from isosceles $\\triangle OCD$"
         },
         "math": "OD = OC\n\\implies \\angle EDC = \\angle ODC\n= \\frac{180^\\circ - 96^\\circ}{2} = 42^\\circ",
         "zh": "$OD$ 與 $OC$ 皆為半徑，在等腰 $\\triangle OCD$ 中底角相等（base $\\angle$s, isos. $\\triangle$），故 $\\angle EDC = 42^\\circ$。",
         "en": "Since $OD = OC$ (radii), base angles of isosceles $\\triangle OCD$ give $\\angle EDC = \\frac{180^\\circ - 96^\\circ}{2} = 42^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 在 $\\triangle DEC$ 求 $\\angle DCE$",
          "en": "Step 2 · Find $\\angle DCE$ in $\\triangle DEC$"
         },
         "math": "\\angle DCE = 180^\\circ - 106^\\circ - 42^\\circ = 32^\\circ",
         "zh": "在 $\\triangle DEC$ 中用內角和（$\\angle$ sum of $\\triangle$），得 $\\angle DCE = 180^\\circ - 106^\\circ - 42^\\circ = 32^\\circ$。",
         "en": "By the angle sum of $\\triangle DEC$ ($\\angle$ sum of $\\triangle$), $\\angle DCE = 180^\\circ - 106^\\circ - 42^\\circ = 32^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 用同弓形角求 $\\angle DBA$",
          "en": "Step 3 · Use angles in the same segment for $\\angle DBA$"
         },
         "math": "\\angle DBA = \\angle DCA = \\angle DCE = 32^\\circ",
         "zh": "$\\angle DBA$ 與 $\\angle DCA$ 同對弧 $AD$（$\\angle$s in the same segment），因此 $\\angle DBA = 32^\\circ$。",
         "en": "$\\angle DBA$ and $\\angle DCA$ stand on arc $AD$, so $\\angle DBA = \\angle DCA = 32^\\circ$ ($\\angle$s in the same segment)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$10^\\circ$ 是 $\\angle OCE$（在 $\\triangle OEC$ 求出的角），並非所求的 $\\angle DBA$。",
         "en": "$10^\\circ$ is $\\angle OCE$, not $\\angle DBA$."
        },
        {
         "opt": "B",
         "zh": "將 $106^\\circ$ 與 $96^\\circ$ 相減再乘兩倍會得 $20^\\circ$，漏了圓心與半徑的關係。",
         "en": "Use isosceles $\\triangle OCD$ to find $\\angle ODC = 42^\\circ$ first."
        }
       ],
       "tip": {
        "zh": "不必盲目假設 $BD$ 是直徑（其實不是！）：用 $OD = OC$ 解 $\\triangle DEC$，再由同弓形一次跳到 $\\angle DBA$。",
        "en": "Do not assume $BD$ is a diameter (it does not pass through $O$). Solve $\\triangle DEC$ via $OD = OC$, then use same-segment angles."
       },
       "alt": [
        {
         "name": {
          "zh": "連半徑 $OA$ 驗算",
          "en": "Joining radius $OA$"
         },
         "zh": "在 $\\triangle OEC$ 得 $\\angle OEC = 74^\\circ$，故 $\\angle OCE = 180^\\circ - 96^\\circ - 74^\\circ = 10^\\circ$。連 $OA$ 得 $\\angle AOC = 160^\\circ$，故 $\\angle AOD = 160^\\circ - 96^\\circ = 64^\\circ$，再由圓心角兩倍於圓周角得 $\\angle DBA = \\frac{1}{2}(64^\\circ) = 32^\\circ$。",
         "en": "In $\\triangle OEC$, $\\angle OEC = 74^\\circ \\implies \\angle OCE = 10^\\circ$. Joining $OA$ gives $\\angle AOC = 160^\\circ$, $\\angle AOD = 64^\\circ$, and $\\angle DBA = \\frac{1}{2}(64^\\circ) = 32^\\circ$."
        }
       ]
      },
      "answer": "D",
      "verify": "checked"
     }
    ]
   ],
   "short": {
    "zh": "家課",
    "en": "Homework"
   }
  }
 ],
 "stats": {
  "mc": 14,
  "long": 11,
  "cards": 7,
  "pages": 5
 }
};
