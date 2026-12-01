// 自動生成，請勿手改（來源：data/learn/；重新生成：python tools/make_learn_data.py）
window.LEARN_TOPIC_EN06 = {
 "id": "en06",
 "stage": 1,
 "unit": 0,
 "subtopic": "linear-inequalities",
 "source": "S.5 Mathematics Revision Worksheet · Chapter 1 — Inequalities",
 "name": {
  "zh": "溫習 1 · 不等式",
  "en": "Revision 1 · Inequalities"
 },
 "intro": {
  "zh": "14 題依照原工作紙排序：解一元一次不等式 → and／or 複合不等式 → 整數應用。第 12–14 題是原檔的家課延伸題。先自己嘗試，再逐步揭示題解。",
  "en": "The 14 questions follow the worksheet order: linear inequalities, compound inequalities with and/or, and integer applications. Questions 12–14 are the original home-practice extension. Try each question before revealing the steps."
 },
 "cmdHints": [
  {
   "en": "Solve each of the following inequalities",
   "zh": "逐條解不等式，乘除負數要反號"
  },
  {
   "en": "and / both",
   "zh": "取兩條不等式的共同部分"
  },
  {
   "en": "or",
   "zh": "取符合任何一條的全部範圍"
  },
  {
   "en": "the greatest integer satisfying",
   "zh": "先求解集，再找符合條件的最大整數"
  },
  {
   "en": "How many negative integers",
   "zh": "只數小於零的整數，不包括零"
  }
 ],
 "lessons": [
  {
   "id": "en06-1",
   "title": {
    "zh": "溫習 1（14 題，含家課延伸）",
    "en": "Revision 1 (14 questions, including home practice)"
   },
   "cards": [
    {
     "id": "en6-c1",
     "topic": "en06",
     "title": {
      "zh": "解一元一次不等式：移項與反號",
      "en": "Solving linear inequalities"
     },
     "body": {
      "zh": "像解方程一樣，兩邊做相同運算，先移項再除以係數。乘除正數時方向不變；乘除負數時一定反轉不等號。\n{{math:0}}",
      "en": "Use the same operation on both sides, collect terms and divide by the coefficient. Positive multiplication or division keeps the sign; a negative multiplier or divisor reverses it.\n{{math:0}}"
     },
     "math": [
      "-2x>-14\n\\Rightarrow x<7"
     ],
     "vocab": [
      {
       "en": "inequality",
       "zh": "不等式"
      },
      {
       "en": "reverse the sign",
       "zh": "反轉不等號"
      }
     ],
     "warn": {
      "zh": "加減負數不會令不等號反轉；只有乘或除負數才反轉。",
      "en": "Adding or subtracting a negative number does not reverse the sign; multiplying or dividing by a negative does."
     }
    },
    {
     "id": "en6-c2",
     "topic": "en06",
     "title": {
      "zh": "先清分母，再解不等式",
      "en": "Clearing positive denominators"
     },
     "body": {
      "zh": "分母是已知正數時，把每一項同乘該正數，不等號方向不變。括號表示整項，展開時要乘齊每一項。\n{{math:0}}",
      "en": "When a denominator is a known positive number, multiply every term by it without changing the sign. Distribute multiplication across the whole bracket.\n{{math:0}}"
     },
     "math": [
      "\\frac{x-6}{2}\\ge2\n\\Rightarrow x-6\\ge4\n\\Rightarrow x\\ge10"
     ],
     "vocab": [
      {
       "en": "denominator",
       "zh": "分母"
      },
      {
       "en": "expand the brackets",
       "zh": "展開括號"
      }
     ],
     "warn": {
      "zh": "清分母時兩邊每一項都要乘，包括括號外的常數項。",
      "en": "When clearing a denominator, multiply every term on both sides, including constants outside brackets."
     }
    },
    {
     "id": "en6-c3",
     "topic": "en06",
     "title": {
      "zh": "and 取交集，or 取聯集",
      "en": "Intersection for and; union for or"
     },
     "body": {
      "zh": "先分別解兩條不等式，再看連接詞。and 或 both 要同時符合，取共同部分；or 只要符合任何一條，取全部範圍。\n{{math:0}}\n{{math:1}}",
      "en": "Solve each inequality separately, then inspect the joining word. \"And\" or \"both\" requires the common part; \"or\" accepts either condition and takes all included ranges.\n{{math:0}}\n{{math:1}}"
     },
     "math": [
      "x>5\\text{ and }x>-2\n\\Rightarrow x>5",
      "x<3\\text{ or }x\\le-2\n\\Rightarrow x<3"
     ],
     "vocab": [
      {
       "en": "both",
       "zh": "兩者同時符合"
      },
      {
       "en": "intersection",
       "zh": "交集"
      },
      {
       "en": "union",
       "zh": "聯集"
      }
     ],
     "warn": {
      "zh": "and 的兩段若不相交就是無解；or 的兩段可能覆蓋所有實數。",
      "en": "Disjoint \"and\" ranges give no solution; \"or\" ranges can cover all real numbers."
     }
    },
    {
     "id": "en6-c4",
     "topic": "en06",
     "title": {
      "zh": "由解集找整數：留意端點與零",
      "en": "Finding integers in a solution set"
     },
     "body": {
      "zh": "先完成不等式解集，然後才列出符合的整數。嚴格不等號不包括端點；正整數從一開始，負整數不包括零。\n{{math:0}}\n{{math:1}}",
      "en": "First finish the solution set, then list the integers it contains. Strict signs exclude endpoints. Positive integers start at 1, and negative integers exclude zero.\n{{math:0}}\n{{math:1}}"
     },
     "math": [
      "x<-2\n\\Rightarrow\\text{greatest integer}=-3",
      "-3<x\\le2\n\\Rightarrow\\text{negative integers}: -2,-1"
     ],
     "vocab": [
      {
       "en": "greatest integer",
       "zh": "最大整數"
      },
      {
       "en": "least positive integer",
       "zh": "最小正整數"
      },
      {
       "en": "negative integer",
       "zh": "負整數"
      }
     ],
     "warn": {
      "zh": "問整數時零可能要計；問負整數或正整數時零一定不計。",
      "en": "Zero may count when integers are requested, but never when positive or negative integers are requested."
     }
    }
   ],
   "long": [
    {
     "id": "eph-en06-q1",
     "type": "long",
     "kind": "short",
     "topic": "en06",
     "unit": 0,
     "subtopic": "linear-inequalities",
     "difficulty": 1,
     "code": "REV1-Q1",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 1 Q1",
     "stem": {
      "en": "Solve the inequality $4x+16\\le0$."
     },
     "parts": [],
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "4x+16\\le0\n\\Rightarrow4x\\le-16",
        "zh": "兩邊同減十六，先把含未知數的項獨立出來。",
        "en": "Subtract 16 from both sides to isolate the term containing the unknown."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "x\\le-4",
        "zh": "兩邊同除以正數四，不等號方向保持不變。",
        "en": "Divide by positive 4, so the inequality sign stays the same.",
        "highlight": [
         "x\\le-4"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "乘除正數時，不等號方向不變。",
       "en": "Multiplying or dividing by a positive number keeps the inequality sign."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "代入端點負四，左邊等於零且等號容許；代入負五成立，代入負三不成立。",
        "en": "At the boundary -4, the left side is 0 and equality is allowed. Substitution of -5 works; -3 does not."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en06-q2",
     "type": "long",
     "kind": "short",
     "topic": "en06",
     "unit": 0,
     "subtopic": "linear-inequalities",
     "difficulty": 1,
     "code": "REV1-Q2",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 1 Q2",
     "stem": {
      "en": "Solve the inequality $-2x+9>-5$."
     },
     "parts": [],
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "-2x+9>-5\n\\Rightarrow-2x>-14",
        "zh": "兩邊同減九，得到負二乘未知數大於負十四。",
        "en": "Subtract 9 from both sides to obtain the inequality with coefficient -2."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "x<7",
        "zh": "兩邊同除以負二，所以必須把大於號反轉成小於號。",
        "en": "Divide by negative 2 and reverse the inequality sign from greater than to less than.",
        "highlight": [
         "x<7"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "每次乘或除負數，都立即反轉不等號。",
       "en": "Reverse the inequality sign whenever multiplying or dividing by a negative number."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "代入七，左邊等於負五，嚴格大於不成立；代入六得負三大於負五，成立。",
        "en": "At 7 the left side equals -5, which fails the strict sign. At 6 it equals -3, greater than -5, so it works."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en06-q3",
     "type": "long",
     "kind": "short",
     "topic": "en06",
     "unit": 0,
     "subtopic": "linear-inequalities",
     "difficulty": 1,
     "code": "REV1-Q3",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 1 Q3",
     "stem": {
      "en": "Solve the inequality $7x+8<4x-10$."
     },
     "parts": [],
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "7x+8<4x-10\n\\Rightarrow3x<-18",
        "zh": "兩邊同減四倍未知數，再同減八，把同類項集中。",
        "en": "Subtract 4x and then 8 from both sides to collect like terms."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "x<-6",
        "zh": "兩邊同除以正數三，方向不變，答案不包括負六。",
        "en": "Divide by positive 3; the strict inequality excludes -6.",
        "highlight": [
         "x<-6"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "嚴格小於的端點不能算作答案。",
       "en": "A strict inequality does not include its boundary value."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "代入負六，兩邊同為負三十四，嚴格小於不成立；代入負七則左邊小於右邊。",
        "en": "At -6 both sides equal -34, so the strict sign fails. At -7 the left side is less than the right side."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en06-q4",
     "type": "long",
     "kind": "short",
     "topic": "en06",
     "unit": 0,
     "subtopic": "linear-inequalities",
     "difficulty": 1,
     "code": "REV1-Q4",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 1 Q4",
     "stem": {
      "en": "Solve the inequality $\\frac{x-6}{2}\\ge2$."
     },
     "parts": [],
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "\\frac{x-6}{2}\\ge2\n\\Rightarrow x-6\\ge4",
        "zh": "分母是正數二，兩邊同乘二時不等號不變。",
        "en": "Multiply both sides by the positive denominator 2 without reversing the sign."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "x\\ge10",
        "zh": "兩邊同加六；大於或等於表示十也符合條件。",
        "en": "Add 6 to both sides; the equality sign means that 10 is included.",
        "highlight": [
         "x\\ge10"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "先用正分母清除分數，再移項求解。",
       "en": "Clear a positive denominator first, then isolate the unknown."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "代入十得二大於或等於二，符合；代入九得一點五，不符合。",
        "en": "Substitution of 10 gives 2, satisfying the inclusive bound. Substitution of 9 gives 1.5, which fails."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en06-q5",
     "type": "long",
     "kind": "short",
     "topic": "en06",
     "unit": 0,
     "subtopic": "linear-inequalities",
     "difficulty": 1,
     "code": "REV1-Q5",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 1 Q5",
     "stem": {
      "en": "Solve the inequality $\\frac{25-4x}{3}\\ge2x+5$."
     },
     "parts": [],
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "25-4x\\ge3(2x+5)\n\\Rightarrow25-4x\\ge6x+15",
        "zh": "兩邊同乘正數三；右邊整個括號的每一項都要乘三。",
        "en": "Multiply both sides by positive 3 and distribute it to every term on the right."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "-10x\\ge-10\n\\Rightarrow x\\le1",
        "zh": "集中同類項後同除以負十，因此大於或等於反轉為小於或等於。",
        "en": "Collect like terms, then divide by negative 10 and reverse the inequality sign.",
        "highlight": [
         "x\\le1"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "清分母時要乘整個右邊，除負數時要反號。",
       "en": "Multiply the whole right-hand side when clearing fractions; reverse the sign when dividing by a negative."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "代入一，左右同為七而符合等號；代入零成立，代入二則不成立。",
        "en": "At 1 both sides equal 7, so the boundary is included. At 0 the inequality holds; at 2 it fails."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en06-q6",
     "type": "long",
     "kind": "short",
     "topic": "en06",
     "unit": 0,
     "subtopic": "linear-inequalities",
     "difficulty": 1,
     "code": "REV1-Q6",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 1 Q6",
     "stem": {
      "en": "Solve the compound inequality $2x+1>13$ and $-3x>6$."
     },
     "parts": [],
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "2x+1>13\n\\Rightarrow x>6",
        "zh": "先獨立解第一條不等式，得到未知數必須大於六。",
        "en": "Solve the first inequality separately to obtain x greater than 6."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "-3x>6\n\\Rightarrow x<-2",
        "zh": "第二條除以負三要反號，得到未知數必須小於負二。",
        "en": "Divide the second inequality by negative 3 and reverse the sign."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "(6,\\infty)\\cap(-\\infty,-2)=\\varnothing",
        "zh": "題目用「and」，必須同時成立；兩個範圍沒有共同部分，所以無解。",
        "en": "The word \"and\" requires both conditions. Their ranges do not overlap, so there is no solution.",
        "highlight": [
         "\\text{No solution}"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "「and」取交集，兩個範圍不相交便是無解。",
       "en": "For \"and\", take the intersection; disjoint ranges give no solution."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "第一條要求大於六，第二條要求小於負二。任何大於六的數都不能小於負二，確認無共同解。",
        "en": "The first condition requires a value above 6 and the second a value below -2. No number can meet both, confirming the empty intersection."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en06-q7",
     "type": "long",
     "kind": "short",
     "topic": "en06",
     "unit": 0,
     "subtopic": "linear-inequalities",
     "difficulty": 1,
     "code": "REV1-Q7",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 1 Q7",
     "stem": {
      "en": "Solve the compound inequality $5x-14<2x-5$ or $x+3\\le1$."
     },
     "parts": [],
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "5x-14<2x-5\n\\Rightarrow3x<9\n\\Rightarrow x<3",
        "zh": "第一條先移項集中未知數，再除以正數三。",
        "en": "Collect the x terms in the first inequality and divide by positive 3."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "x+3\\le1\n\\Rightarrow x\\le-2",
        "zh": "第二條兩邊同減三，得到小於或等於負二。",
        "en": "Subtract 3 from both sides of the second inequality."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "(-\\infty,3)\\cup(-\\infty,-2]=(-\\infty,3)",
        "zh": "題目用「or」，符合任何一條就可以；第二個範圍已包含在第一個範圍內。",
        "en": "For \"or\", either condition is sufficient. The second range is contained in the first.",
        "highlight": [
         "x<3"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "「or」取聯集；一個範圍包含另一個時，取較大的範圍。",
       "en": "For \"or\", use the union; if one range contains the other, keep the larger range."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "代入二，第一條成立已足夠；代入三則兩條都不成立。負二亦符合第二條，已包含在小於三內。",
        "en": "At 2 the first condition suffices. At 3 both conditions fail. The second condition includes -2, already within the range below 3."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en06-q8",
     "type": "long",
     "kind": "short",
     "topic": "en06",
     "unit": 0,
     "subtopic": "linear-inequalities",
     "difficulty": 1,
     "code": "REV1-Q8",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 1 Q8",
     "stem": {
      "en": "Solve the compound inequality $17-x<3(x-1)$ and $21+8x>5$."
     },
     "parts": [],
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "17-x<3x-3\n\\Rightarrow20<4x\n\\Rightarrow x>5",
        "zh": "展開右邊括號後，把未知數集中到右邊求解。",
        "en": "Expand the bracket, then collect the x terms on the right."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "21+8x>5\n\\Rightarrow8x>-16\n\\Rightarrow x>-2",
        "zh": "第二條兩邊同減二十一，再除以正數八。",
        "en": "Subtract 21 and divide by positive 8 in the second inequality."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "(5,\\infty)\\cap(-2,\\infty)=(5,\\infty)",
        "zh": "「and」要求同時成立，大於五的數必然也大於負二。",
        "en": "For \"and\", both conditions must hold. Every number greater than 5 is also greater than -2.",
        "highlight": [
         "x>5"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "同方向的「and」條件，取限制較嚴格的一條。",
       "en": "For two \"and\" conditions pointing the same way, keep the stricter bound."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "代入六，兩條都成立；代入五時第一條兩邊同為十二，不符合嚴格小於。",
        "en": "At 6 both inequalities hold. At 5 the first has equal sides of 12 and fails the strict inequality."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en06-q9",
     "type": "long",
     "kind": "long",
     "topic": "en06",
     "unit": 0,
     "subtopic": "linear-inequalities",
     "difficulty": 2,
     "code": "REV1-Q9",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 1 Q9",
     "stem": {
      "en": "Consider the compound inequality $-4(2x+3)>x+6$ or $3x\\le-24$ …… (*)."
     },
     "parts": [
      {
       "label": "(a)",
       "en": "Solve (*)."
      },
      {
       "label": "(b)",
       "en": "Write down the greatest integer satisfying (*)."
      }
     ],
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "-8x-12>x+6\n\\Rightarrow-9x>18\n\\Rightarrow x<-2",
        "zh": "展開負四的括號，集中同類項後除以負九，要反轉不等號。",
        "en": "Expand the bracket, collect like terms and divide by negative 9, reversing the sign."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "3x\\le-24\n\\Rightarrow x\\le-8",
        "zh": "另一條不等式除以正數三，方向不變。",
        "en": "Divide the other inequality by positive 3 without reversing the sign."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "x<-2\\quad\\text{or}\\quad x\\le-8\n\\Rightarrow x<-2",
        "zh": "兩個範圍取聯集；小於或等於負八已包括在小於負二之內。",
        "en": "Take the union: every number at most -8 is already less than -2."
       },
       {
        "title": {
         "zh": "第 4 步 · 逐步推算",
         "en": "Step 4 · Work through the calculation"
        },
        "math": "\\text{Greatest integer}=-3",
        "zh": "負二是嚴格端點，不能選；再向下找一個整數就是負三。",
        "en": "The strict bound excludes -2; the next smaller integer is -3.",
        "highlight": [
         "x<-2",
         "-3"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "先合併整個解集，最後才找最大整數。",
       "en": "Combine the full solution set before finding the greatest integer."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "代入負三，第一條得十二大於三，成立；代入負二兩條都不成立，因此最大整數確為負三。",
        "en": "At -3 the first condition gives 12 greater than 3. At -2 both conditions fail, confirming -3 as the greatest integer."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en06-q10",
     "type": "long",
     "kind": "long",
     "topic": "en06",
     "unit": 0,
     "subtopic": "linear-inequalities",
     "difficulty": 2,
     "code": "REV1-Q10",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 1 Q10",
     "stem": {
      "en": "$-4(x+8)>5x+4$ or $2x\\le-12$ …… (*)."
     },
     "parts": [
      {
       "label": "(a)",
       "en": "Solve (*)."
      },
      {
       "label": "(b)",
       "en": "Write down the greatest integer satisfying (*)."
      }
     ],
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "-4x-32>5x+4\n\\Rightarrow-9x>36\n\\Rightarrow x<-4",
        "zh": "展開括號並移項，除以負九時要反轉不等號。",
        "en": "Expand, collect like terms and reverse the sign when dividing by negative 9."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "2x\\le-12\n\\Rightarrow x\\le-6",
        "zh": "第二條除以正數二，得小於或等於負六。",
        "en": "Divide the second inequality by positive 2 to obtain x at most -6."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "x<-4\\quad\\text{or}\\quad x\\le-6\n\\Rightarrow x<-4",
        "zh": "「or」取聯集，第二個範圍完全包含在第一個範圍內。",
        "en": "For \"or\", take the union; the second range lies entirely inside the first."
       },
       {
        "title": {
         "zh": "第 4 步 · 逐步推算",
         "en": "Step 4 · Work through the calculation"
        },
        "math": "\\text{Greatest integer}=-5",
        "zh": "負四不能包括，所以符合條件的最大整數是負五。",
        "en": "Since -4 is excluded, the greatest integer satisfying the inequality is -5.",
        "highlight": [
         "x<-4",
         "-5"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "嚴格端點是整數時，最大整數要再減一。",
       "en": "If a strict upper bound is an integer, subtract one to get the greatest allowed integer."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "代入負五，第一條得負十二大於負二十一，成立；負四兩條都不成立，故最大整數是負五。",
        "en": "At -5 the first condition gives -12 greater than -21. At -4 both fail, confirming -5 as the greatest integer."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en06-q11",
     "type": "long",
     "kind": "long",
     "topic": "en06",
     "unit": 0,
     "subtopic": "linear-inequalities",
     "difficulty": 2,
     "code": "REV1-Q11",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 1 Q11",
     "stem": {
      "en": "$2x-5>3(x-5)$ or $x\\ge-2$ …… (*)."
     },
     "parts": [
      {
       "label": "(a)",
       "en": "Solve (*)."
      },
      {
       "label": "(b)",
       "en": "Write down the least positive integer satisfying (*)."
      }
     ],
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "2x-5>3x-15\n\\Rightarrow10>x\n\\Rightarrow x<10",
        "zh": "先展開括號，再移項，得到小於十的範圍。",
        "en": "Expand the bracket and rearrange to obtain x less than 10."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "(-\\infty,10)\\cup[-2,\\infty)=\\mathbb{R}",
        "zh": "另一條是大於或等於負二；兩個範圍重疊並覆蓋所有實數。",
        "en": "The other range is x at least -2. The overlapping ranges cover every real number."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "\\text{Least positive integer}=1",
        "zh": "所有實數都符合條件，而正整數從一開始，零不是正整數。",
        "en": "All real numbers satisfy the condition. Positive integers start at 1, not 0.",
        "highlight": [
         "x\\in\\mathbb{R}",
         "1"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "聯集覆蓋整條數線時，答案是所有實數。",
       "en": "If the union covers the entire number line, the solution is all real numbers."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "任何小於十的數符合第一條；其餘大於或等於十的數都符合第二條。零不是正整數，所以最小正整數是一。",
        "en": "Every value below 10 satisfies the first condition; all values at least 10 satisfy the second. Zero is not positive, so the least positive integer is 1."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en06-q12",
     "type": "long",
     "kind": "long",
     "topic": "en06",
     "unit": 0,
     "subtopic": "linear-inequalities",
     "difficulty": 2,
     "code": "REV1-Q12",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 1 Q12 · Extension — Home practice",
     "stem": {
      "en": "Find the following."
     },
     "parts": [
      {
       "label": "(a)",
       "en": "Find the range of values of $x$ which satisfy both $\\frac{5(3-x)}{6}-7<2(x+2)$ and $x-2\\le0$."
      },
      {
       "label": "(b)",
       "en": "How many negative integers satisfy both inequalities in (a)?"
      }
     ],
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "5(3-x)-42<12(x+2)\n\\Rightarrow15-5x-42<12x+24",
        "zh": "兩邊同乘正數六，清除分母；每一項包括負七都要乘六。",
        "en": "Multiply every term by positive 6, including -7, to clear the denominator."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "-17x<51\n\\Rightarrow x>-3",
        "zh": "集中同類項後除以負十七，要反轉不等號。",
        "en": "Collect like terms and divide by negative 17, reversing the inequality sign."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "x-2\\le0\n\\Rightarrow x\\le2\n\\Rightarrow-3<x\\le2",
        "zh": "第二條得小於或等於二；「both」取兩個條件的共同部分。",
        "en": "The second condition gives x at most 2. \"Both\" means take the common part."
       },
       {
        "title": {
         "zh": "第 4 步 · 逐步推算",
         "en": "Step 4 · Work through the calculation"
        },
        "math": "\\{-2,-1\\}\\quad\\Rightarrow\\quad2\\text{ integers}",
        "zh": "解集中的負整數只有負二和負一；負三被排除，零也不是負數。",
        "en": "The only negative integers are -2 and -1; -3 is excluded and 0 is not negative.",
        "highlight": [
         "-3<x\\le2",
         "2"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "計負整數時先列出清單，留意嚴格端點與零。",
       "en": "List the negative integers explicitly, paying attention to strict bounds and zero."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "負三令第一條兩邊相等，應排除；二符合兩條，應包括。由負三到零之間只有負二和負一兩個整數。",
        "en": "At -3 the first condition becomes equality and is excluded. At 2 both conditions hold. Between -3 and 0 the only integers are -2 and -1."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en06-q13",
     "type": "long",
     "kind": "long",
     "topic": "en06",
     "unit": 0,
     "subtopic": "linear-inequalities",
     "difficulty": 2,
     "code": "REV1-Q13",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 1 Q13 · Extension — Home practice",
     "stem": {
      "en": "Consider the compound inequality $3x+4>\\frac{5x-1}{3}$ and $2x-3<5$ …… (*)."
     },
     "parts": [
      {
       "label": "(a)",
       "en": "Solve (*)."
      },
      {
       "label": "(b)",
       "en": "How many negative integers satisfy (*)?"
      }
     ],
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "9x+12>5x-1\n\\Rightarrow4x>-13\n\\Rightarrow x>-\\frac{13}{4}",
        "zh": "第一條兩邊同乘正數三，再集中同類項；分數的分子整項保留。",
        "en": "Multiply the first inequality by positive 3, preserving the whole numerator, then collect like terms."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "2x-3<5\n\\Rightarrow x<4\n\\Rightarrow-\\frac{13}{4}<x<4",
        "zh": "第二條解得小於四；「and」要求未知數同時位於兩個端點之間。",
        "en": "Solve the second inequality for x less than 4, then intersect the two ranges."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "\\{-3,-2,-1\\}\\quad\\Rightarrow\\quad3\\text{ integers}",
        "zh": "下界負十三除以四即負三點二五，所以負三、負二、負一都包括在內。",
        "en": "The lower bound is -3.25, so -3, -2 and -1 are the three allowed negative integers.",
        "highlight": [
         "-\\frac{13}{4}<x<4",
         "3"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "遇到分數端點，可先轉成小數來核對整數清單。",
       "en": "A decimal form of a fractional bound can help check the integer list."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "下界負十三除以四令第一條兩邊相等，不能包括；上界四令第二條相等，也不能包括。區間內的負整數是負三、負二、負一。",
        "en": "At -13/4 the first condition is equality and fails; at 4 the second is equality and fails. The negative integers between these bounds are -3, -2 and -1."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en06-q14",
     "type": "long",
     "kind": "long",
     "topic": "en06",
     "unit": 0,
     "subtopic": "linear-inequalities",
     "difficulty": 2,
     "code": "REV1-Q14",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 1 Q14 · Extension — Home practice",
     "stem": {
      "en": "Find the following."
     },
     "parts": [
      {
       "label": "(a)",
       "en": "Solve the inequality $\\frac{3x-8}{5}\\le2(x+2)$."
      },
      {
       "label": "(b)",
       "en": "Find the number of integers satisfying both inequalities $\\frac{3x-8}{5}\\le2(x+2)$ and $4x-8<0$."
      }
     ],
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "3x-8\\le10(x+2)\n\\Rightarrow3x-8\\le10x+20",
        "zh": "兩邊同乘正數五，右邊整個括號都要乘十。",
        "en": "Multiply by positive 5; distribute the resulting factor 10 over the bracket."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "-7x\\le28\n\\Rightarrow x\\ge-4",
        "zh": "集中同類項後除以負七，小於或等於反轉為大於或等於。",
        "en": "Collect terms and divide by negative 7, reversing the inequality sign."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "4x-8<0\n\\Rightarrow x<2\n\\Rightarrow-4\\le x<2",
        "zh": "另一條不等式解得小於二，再和第一問的解集取交集。",
        "en": "Solve the other inequality for x less than 2 and intersect it with part (a)."
       },
       {
        "title": {
         "zh": "第 4 步 · 逐步推算",
         "en": "Step 4 · Work through the calculation"
        },
        "math": "\\{-4,-3,-2,-1,0,1\\}\n\\Rightarrow6\\text{ integers}",
        "zh": "由負四到一逐一列出；本題問整數，所以零和負數都要包括。",
        "en": "List the integers from -4 to 1. The question asks for integers, so include zero and negatives.",
        "highlight": [
         "x\\ge-4",
         "6"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "分清「整數」與「負整數」；本題要把零也數進去。",
       "en": "Distinguish integers from negative integers; zero must be counted here."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "代入負四，第一條兩邊同為負四，應包括；二令第二條左邊等於零，應排除。整數數目可用一減負四再加一，得六。",
        "en": "At -4 both sides of the first condition equal -4, so it is included. At 2 the second condition has left side 0 and fails. The integer count is 1-(-4)+1=6."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    }
   ],
   "pages": []
  }
 ],
 "stats": {
  "mc": 0,
  "long": 14,
  "cards": 4,
  "pages": 0
 }
};
