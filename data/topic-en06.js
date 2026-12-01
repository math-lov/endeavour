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
     "revision": {
      "answers": [
       {
        "part": "",
        "math": "x\\le-4"
       }
      ],
      "inequalityAnim": {
       "variable": "x",
       "domain": [
        -6,
        2
       ],
       "layout": "side-by-side",
       "label": {
        "en": "Solve the inequality 4x+16\\le0."
       },
       "intro": {
        "zh": "先讀清楚不等號與「及／或」，按下一步追蹤計算與數線上的解集。",
        "en": "Read the inequality signs and AND/OR, then advance to follow the algebra and solution ranges."
       },
       "steps": [
        {
         "view": {
          "lanes": []
         },
         "zh": "目標是把含未知數的項單獨留下。兩邊同減十六，仍然是同一個不等式條件。",
         "en": "We want the term containing x on its own. Subtract 16 from both sides to preserve the condition.",
         "mathLines": [
          "4x+16-16\\le0-16"
         ]
        },
        {
         "view": {
          "lanes": []
         },
         "zh": "左邊的加十六和減十六互相抵銷，右邊零減十六得負十六。",
         "en": "On the left, +16 and -16 cancel. On the right, 0-16 is -16.",
         "mathLines": [
          "4x\\le-16"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "x",
            "intervals": [
             {
              "lo": null,
              "hi": -4,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "-4"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "zh": "未知數乘四，所以兩邊同除以正數四。不等號方向不變。",
         "en": "Since x is multiplied by 4, divide both sides by positive 4. The inequality sign does not reverse.",
         "mathLines": [
          "\\frac{4x}{4}\\le\\frac{-16}{4}",
          "\\Rightarrow x\\le-4"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "x",
            "intervals": [
             {
              "lo": null,
              "hi": -4,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "-4"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "final": true,
         "zh": "答案包括負四，因為原題容許等號；所有小於負四的數也符合條件。",
         "en": "The answer includes -4 because equality is allowed. Every value below -4 also satisfies the inequality.",
         "mathLines": [
          "4(-4)+16=0",
          "x\\le-4"
         ]
        }
       ]
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 消去左邊的常數",
         "en": "Step 1 · Remove the constant"
        },
        "math": "4x+16-16\\le0-16",
        "zh": "目標是把含未知數的項單獨留下。兩邊同減十六，仍然是同一個不等式條件。",
        "en": "We want the term containing x on its own. Subtract 16 from both sides to preserve the condition."
       },
       {
        "title": {
         "zh": "第 2 步 · 整理兩邊",
         "en": "Step 2 · Simplify both sides"
        },
        "math": "4x\\le-16",
        "zh": "左邊的加十六和減十六互相抵銷，右邊零減十六得負十六。",
        "en": "On the left, +16 and -16 cancel. On the right, 0-16 is -16."
       },
       {
        "title": {
         "zh": "第 3 步 · 除以正係數",
         "en": "Step 3 · Divide by the positive coefficient"
        },
        "math": "\\frac{4x}{4}\\le\\frac{-16}{4}\n\\Rightarrow x\\le-4",
        "zh": "未知數乘四，所以兩邊同除以正數四。不等號方向不變。",
        "en": "Since x is multiplied by 4, divide both sides by positive 4. The inequality sign does not reverse."
       },
       {
        "title": {
         "zh": "第 4 步 · 寫出解集並檢查端點",
         "en": "Step 4 · State the range and check the boundary"
        },
        "math": "4(-4)+16=0",
        "zh": "答案包括負四，因為原題容許等號；所有小於負四的數也符合條件。",
        "en": "The answer includes -4 because equality is allowed. Every value below -4 also satisfies the inequality.",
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
     "revision": {
      "answers": [
       {
        "part": "",
        "math": "x<7"
       }
      ],
      "inequalityAnim": {
       "variable": "x",
       "domain": [
        -2,
        9
       ],
       "layout": "side-by-side",
       "label": {
        "en": "Solve the inequality -2x+9>-5."
       },
       "intro": {
        "zh": "先讀清楚不等號與「及／或」，按下一步追蹤計算與數線上的解集。",
        "en": "Read the inequality signs and AND/OR, then advance to follow the algebra and solution ranges."
       },
       "steps": [
        {
         "view": {
          "lanes": []
         },
         "zh": "要把負二倍未知數獨立出來，兩邊同減九；加減運算不會改變不等號方向。",
         "en": "Subtract 9 from both sides to isolate -2x. Addition or subtraction does not reverse the inequality sign.",
         "mathLines": [
          "-2x+9-9>-5-9"
         ]
        },
        {
         "view": {
          "lanes": []
         },
         "zh": "右邊負五再減九等於負十四，左邊只剩負二倍未知數。",
         "en": "The right side is -5-9=-14, leaving -2x alone on the left.",
         "mathLines": [
          "-2x>-14"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "x",
            "intervals": [
             {
              "lo": null,
              "hi": 7,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "7"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "flip": true,
         "zh": "兩邊同除以負數時，數值大小的次序反轉，因此大於號必須改為小於號。",
         "en": "Dividing by a negative reverses the order of the numbers, so change the greater-than sign to a less-than sign.",
         "mathLines": [
          "\\frac{-2x}{-2}<\\frac{-14}{-2}",
          "\\Rightarrow x<7"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "x",
            "intervals": [
             {
              "lo": null,
              "hi": 7,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "7"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "final": true,
         "zh": "代入七時剛好等於負五，但題目要求嚴格大於負五，所以七不包括在答案內。",
         "en": "At x=7 the left side equals -5. The question requires strictly greater than -5, so 7 is excluded.",
         "mathLines": [
          "-2(7)+9=-5",
          "x<7"
         ]
        }
       ]
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先消去加九",
         "en": "Step 1 · Subtract 9 from both sides"
        },
        "math": "-2x+9-9>-5-9",
        "zh": "要把負二倍未知數獨立出來，兩邊同減九；加減運算不會改變不等號方向。",
        "en": "Subtract 9 from both sides to isolate -2x. Addition or subtraction does not reverse the inequality sign."
       },
       {
        "title": {
         "zh": "第 2 步 · 整理右邊",
         "en": "Step 2 · Simplify the right-hand side"
        },
        "math": "-2x>-14",
        "zh": "右邊負五再減九等於負十四，左邊只剩負二倍未知數。",
        "en": "The right side is -5-9=-14, leaving -2x alone on the left."
       },
       {
        "title": {
         "zh": "第 3 步 · 除以負二必須反號",
         "en": "Step 3 · Divide by negative 2 and reverse the sign"
        },
        "math": "\\frac{-2x}{-2}<\\frac{-14}{-2}\n\\Rightarrow x<7",
        "zh": "兩邊同除以負數時，數值大小的次序反轉，因此大於號必須改為小於號。",
        "en": "Dividing by a negative reverses the order of the numbers, so change the greater-than sign to a less-than sign."
       },
       {
        "title": {
         "zh": "第 4 步 · 檢查七是否包括",
         "en": "Step 4 · Check whether 7 is included"
        },
        "math": "-2(7)+9=-5",
        "zh": "代入七時剛好等於負五，但題目要求嚴格大於負五，所以七不包括在答案內。",
        "en": "At x=7 the left side equals -5. The question requires strictly greater than -5, so 7 is excluded.",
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
     "revision": {
      "answers": [
       {
        "part": "",
        "math": "x<-6"
       }
      ],
      "inequalityAnim": {
       "variable": "x",
       "domain": [
        -8,
        2
       ],
       "layout": "side-by-side",
       "label": {
        "en": "Solve the inequality 7x+8<4x-10."
       },
       "intro": {
        "zh": "先讀清楚不等號與「及／或」，按下一步追蹤計算與數線上的解集。",
        "en": "Read the inequality signs and AND/OR, then advance to follow the algebra and solution ranges."
       },
       "steps": [
        {
         "view": {
          "lanes": []
         },
         "zh": "兩邊同減四倍未知數，右邊不再有未知數項；左邊七倍減四倍得三倍。",
         "en": "Subtract 4x from both sides. This removes the x term on the right and leaves 3x on the left.",
         "mathLines": [
          "7x-4x+8<-10",
          "\\Rightarrow3x+8<-10"
         ]
        },
        {
         "view": {
          "lanes": []
         },
         "zh": "兩邊同減八，把未知數項獨立出來。右邊負十減八是負十八。",
         "en": "Subtract 8 from both sides to isolate 3x. The right side becomes -18.",
         "mathLines": [
          "3x+8-8<-10-8",
          "\\Rightarrow3x<-18"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "x",
            "intervals": [
             {
              "lo": null,
              "hi": -6,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-6"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "zh": "兩邊同除以正數三，不等號方向保持不變。嚴格小於表示負六不包括在內。",
         "en": "Divide by positive 3 without reversing the sign. The strict inequality excludes -6.",
         "mathLines": [
          "x<-6"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "x",
            "intervals": [
             {
              "lo": null,
              "hi": -6,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-6"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "final": true,
         "zh": "代入負六時兩邊相等，確認端點不包括；這也可檢查移項運算有沒有出錯。",
         "en": "Both sides equal -34 at x=-6, confirming that the endpoint is excluded and checking the rearrangement.",
         "mathLines": [
          "7(-6)+8=4(-6)-10=-34",
          "x<-6"
         ]
        }
       ]
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 把未知數集中在左邊",
         "en": "Step 1 · Collect x terms on the left"
        },
        "math": "7x-4x+8<-10\n\\Rightarrow3x+8<-10",
        "zh": "兩邊同減四倍未知數，右邊不再有未知數項；左邊七倍減四倍得三倍。",
        "en": "Subtract 4x from both sides. This removes the x term on the right and leaves 3x on the left."
       },
       {
        "title": {
         "zh": "第 2 步 · 把常數移到右邊",
         "en": "Step 2 · Move the constant to the right"
        },
        "math": "3x+8-8<-10-8\n\\Rightarrow3x<-18",
        "zh": "兩邊同減八，把未知數項獨立出來。右邊負十減八是負十八。",
        "en": "Subtract 8 from both sides to isolate 3x. The right side becomes -18."
       },
       {
        "title": {
         "zh": "第 3 步 · 除以正數三",
         "en": "Step 3 · Divide by positive 3"
        },
        "math": "x<-6",
        "zh": "兩邊同除以正數三，不等號方向保持不變。嚴格小於表示負六不包括在內。",
        "en": "Divide by positive 3 without reversing the sign. The strict inequality excludes -6."
       },
       {
        "title": {
         "zh": "第 4 步 · 用端點核對",
         "en": "Step 4 · Check the boundary"
        },
        "math": "7(-6)+8=4(-6)-10=-34",
        "zh": "代入負六時兩邊相等，確認端點不包括；這也可檢查移項運算有沒有出錯。",
        "en": "Both sides equal -34 at x=-6, confirming that the endpoint is excluded and checking the rearrangement.",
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
     "revision": {
      "answers": [
       {
        "part": "",
        "math": "x\\ge10"
       }
      ],
      "inequalityAnim": {
       "variable": "x",
       "domain": [
        -2.2,
        12.2
       ],
       "layout": "side-by-side",
       "label": {
        "en": "Solve the inequality \\frac{x-6}{2}\\ge2."
       },
       "intro": {
        "zh": "先讀清楚不等號與「及／或」，按下一步追蹤計算與數線上的解集。",
        "en": "Read the inequality signs and AND/OR, then advance to follow the algebra and solution ranges."
       },
       "steps": [
        {
         "view": {
          "lanes": []
         },
         "zh": "分子是整項未知數減六。要清除分母二，可以把兩邊同乘正數二。",
         "en": "The numerator is the whole expression x-6. Clear the denominator by multiplying both sides by positive 2.",
         "mathLines": [
          "\\frac{x-6}{2}\\ge2"
         ]
        },
        {
         "view": {
          "lanes": []
         },
         "zh": "左邊的二相約後留下整個分子，右邊二乘二得四；乘正數不用反號。",
         "en": "Cancel the factor 2 on the left, leaving the whole numerator. The right side becomes 4; a positive multiplier keeps the sign.",
         "mathLines": [
          "2\\times\\frac{x-6}{2}\\ge2\\times2",
          "\\Rightarrow x-6\\ge4"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "x",
            "intervals": [
             {
              "lo": 10,
              "hi": null,
              "loClosed": true,
              "hiClosed": false,
              "loLabel": "10",
              "hiLabel": null
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "zh": "兩邊同加六便把未知數獨立出來；四加六得十。",
         "en": "Add 6 to both sides to isolate x. Since 4+6=10, the bound is 10.",
         "mathLines": [
          "x-6+6\\ge4+6",
          "\\Rightarrow x\\ge10"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "x",
            "intervals": [
             {
              "lo": 10,
              "hi": null,
              "loClosed": true,
              "hiClosed": false,
              "loLabel": "10",
              "hiLabel": null
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "final": true,
         "zh": "代入十剛好等於二，而原題是大於或等於，所以十必須包括在解集內。",
         "en": "Substituting 10 gives exactly 2. Because the original sign allows equality, include 10 in the solution.",
         "mathLines": [
          "\\frac{10-6}{2}=2",
          "x\\ge10"
         ]
        }
       ]
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 認出分母是正數",
         "en": "Step 1 · Identify the positive denominator"
        },
        "math": "\\frac{x-6}{2}\\ge2",
        "zh": "分子是整項未知數減六。要清除分母二，可以把兩邊同乘正數二。",
        "en": "The numerator is the whole expression x-6. Clear the denominator by multiplying both sides by positive 2."
       },
       {
        "title": {
         "zh": "第 2 步 · 清除分母",
         "en": "Step 2 · Clear the denominator"
        },
        "math": "2\\times\\frac{x-6}{2}\\ge2\\times2\n\\Rightarrow x-6\\ge4",
        "zh": "左邊的二相約後留下整個分子，右邊二乘二得四；乘正數不用反號。",
        "en": "Cancel the factor 2 on the left, leaving the whole numerator. The right side becomes 4; a positive multiplier keeps the sign."
       },
       {
        "title": {
         "zh": "第 3 步 · 兩邊同加六",
         "en": "Step 3 · Add 6 to both sides"
        },
        "math": "x-6+6\\ge4+6\n\\Rightarrow x\\ge10",
        "zh": "兩邊同加六便把未知數獨立出來；四加六得十。",
        "en": "Add 6 to both sides to isolate x. Since 4+6=10, the bound is 10."
       },
       {
        "title": {
         "zh": "第 4 步 · 代入端點作檢查",
         "en": "Step 4 · Substitute the endpoint"
        },
        "math": "\\frac{10-6}{2}=2",
        "zh": "代入十剛好等於二，而原題是大於或等於，所以十必須包括在解集內。",
        "en": "Substituting 10 gives exactly 2. Because the original sign allows equality, include 10 in the solution.",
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
     "revision": {
      "answers": [
       {
        "part": "",
        "math": "x\\le1"
       }
      ],
      "inequalityAnim": {
       "variable": "x",
       "domain": [
        -2,
        3
       ],
       "layout": "side-by-side",
       "label": {
        "en": "Solve the inequality \\frac{25-4x}{3}\\ge2x+5."
       },
       "intro": {
        "zh": "先讀清楚不等號與「及／或」，按下一步追蹤計算與數線上的解集。",
        "en": "Read the inequality signs and AND/OR, then advance to follow the algebra and solution ranges."
       },
       "steps": [
        {
         "view": {
          "lanes": []
         },
         "zh": "分母三是正數，所以可以清分母而不反號。右邊整項都要乘三，用括號保留。",
         "en": "The denominator 3 is positive, so clear it without reversing the sign. Multiply the entire right-hand side by 3.",
         "mathLines": [
          "25-4x\\ge3(2x+5)"
         ]
        },
        {
         "view": {
          "lanes": []
         },
         "zh": "三要乘括號內的兩項，因此得到六倍未知數加十五，不能只乘第一項。",
         "en": "Multiply both terms inside the bracket by 3, giving 6x+15, not just 6x+5.",
         "mathLines": [
          "25-4x\\ge6x+15"
         ]
        },
        {
         "view": {
          "lanes": []
         },
         "zh": "兩邊同減六倍未知數，再同減二十五；把未知數留左邊，常數留右邊。",
         "en": "Subtract 6x and 25 from both sides, keeping the variable terms on the left and constants on the right.",
         "mathLines": [
          "-4x-6x\\ge15-25",
          "\\Rightarrow-10x\\ge-10"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "x",
            "intervals": [
             {
              "lo": null,
              "hi": 1,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "1"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "flip": true,
         "zh": "係數是負十，兩邊同除以負十要把大於或等於反轉為小於或等於。",
         "en": "The coefficient is negative 10, so division reverses the greater-than-or-equal sign to less-than-or-equal.",
         "mathLines": [
          "x\\le1"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "x",
            "intervals": [
             {
              "lo": null,
              "hi": 1,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "1"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "final": true,
         "zh": "代入一時左右都等於七，因此一符合原題的等號條件。",
         "en": "At x=1 both sides equal 7, confirming that the endpoint satisfies the equality condition.",
         "mathLines": [
          "\\frac{25-4(1)}{3}=7",
          "2(1)+5=7",
          "x\\le1"
         ]
        }
       ]
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 把兩邊同乘正數三",
         "en": "Step 1 · Multiply both sides by positive 3"
        },
        "math": "25-4x\\ge3(2x+5)",
        "zh": "分母三是正數，所以可以清分母而不反號。右邊整項都要乘三，用括號保留。",
        "en": "The denominator 3 is positive, so clear it without reversing the sign. Multiply the entire right-hand side by 3."
       },
       {
        "title": {
         "zh": "第 2 步 · 展開右邊括號",
         "en": "Step 2 · Expand the right-hand bracket"
        },
        "math": "25-4x\\ge6x+15",
        "zh": "三要乘括號內的兩項，因此得到六倍未知數加十五，不能只乘第一項。",
        "en": "Multiply both terms inside the bracket by 3, giving 6x+15, not just 6x+5."
       },
       {
        "title": {
         "zh": "第 3 步 · 集中未知數和常數",
         "en": "Step 3 · Collect variables and constants"
        },
        "math": "-4x-6x\\ge15-25\n\\Rightarrow-10x\\ge-10",
        "zh": "兩邊同減六倍未知數，再同減二十五；把未知數留左邊，常數留右邊。",
        "en": "Subtract 6x and 25 from both sides, keeping the variable terms on the left and constants on the right."
       },
       {
        "title": {
         "zh": "第 4 步 · 除以負十並反號",
         "en": "Step 4 · Divide by negative 10 and reverse the sign"
        },
        "math": "x\\le1",
        "zh": "係數是負十，兩邊同除以負十要把大於或等於反轉為小於或等於。",
        "en": "The coefficient is negative 10, so division reverses the greater-than-or-equal sign to less-than-or-equal."
       },
       {
        "title": {
         "zh": "第 5 步 · 檢查答案包括等號",
         "en": "Step 5 · Check the included endpoint"
        },
        "math": "\\frac{25-4(1)}{3}=7\n2(1)+5=7",
        "zh": "代入一時左右都等於七，因此一符合原題的等號條件。",
        "en": "At x=1 both sides equal 7, confirming that the endpoint satisfies the equality condition.",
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
     "revision": {
      "answers": [
       {
        "part": "",
        "math": "\\text{No solution}"
       }
      ],
      "inequalityAnim": {
       "variable": "x",
       "domain": [
        -4,
        8
       ],
       "layout": "side-by-side",
       "label": {
        "en": "Solve the compound inequality 2x+1>13 and -3x>6."
       },
       "intro": {
        "zh": "先讀清楚不等號與「及／或」，按下一步追蹤計算與數線上的解集。",
        "en": "Read the inequality signs and AND/OR, then advance to follow the algebra and solution ranges."
       },
       "steps": [
        {
         "view": {
          "lanes": []
         },
         "zh": "先把兩條分開處理。第一條兩邊同減一，留下二倍未知數大於十二。",
         "en": "Solve the two conditions separately. In the first, subtract 1 from both sides to obtain 2x>12.",
         "mathLines": [
          "2x>12"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": 6,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "6",
              "hiLabel": null
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "zh": "兩邊同除以正數二，方向不變；第一條要求未知數大於六。",
         "en": "Divide by positive 2 without reversing the sign. The first condition requires x>6.",
         "mathLines": [
          "x>6"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": 6,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "6",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": -2,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-2"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "flip": true,
         "zh": "第二條兩邊同除以負三，必須反號，得到未知數小於負二。",
         "en": "In the second condition divide by negative 3 and reverse the sign, giving x<-2.",
         "mathLines": [
          "-3x>6",
          "\\Rightarrow x<-2"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": 6,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "6",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": -2,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-2"
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "final": true,
         "zh": "同一個數不可能既大於六又小於負二，兩個範圍沒有共同部分，所以無解。",
         "en": "No number can be both greater than 6 and less than -2. The ranges have no common part, so there is no solution.",
         "mathLines": [
          "x>6\\quad\\text{and}\\quad x<-2",
          "\\Rightarrow\\text{No solution}",
          "\\text{No solution}"
         ]
        }
       ]
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 解第一條：先減一",
         "en": "Step 1 · First inequality: subtract 1"
        },
        "math": "2x>12",
        "zh": "先把兩條分開處理。第一條兩邊同減一，留下二倍未知數大於十二。",
        "en": "Solve the two conditions separately. In the first, subtract 1 from both sides to obtain 2x>12."
       },
       {
        "title": {
         "zh": "第 2 步 · 解第一條：除以二",
         "en": "Step 2 · First inequality: divide by 2"
        },
        "math": "x>6",
        "zh": "兩邊同除以正數二，方向不變；第一條要求未知數大於六。",
        "en": "Divide by positive 2 without reversing the sign. The first condition requires x>6."
       },
       {
        "title": {
         "zh": "第 3 步 · 解第二條：除負數反號",
         "en": "Step 3 · Second inequality: reverse when dividing"
        },
        "math": "-3x>6\n\\Rightarrow x<-2",
        "zh": "第二條兩邊同除以負三，必須反號，得到未知數小於負二。",
        "en": "In the second condition divide by negative 3 and reverse the sign, giving x<-2."
       },
       {
        "title": {
         "zh": "第 4 步 · and 表示兩條同時成立",
         "en": "Step 4 · And means both must hold"
        },
        "math": "x>6\\quad\\text{and}\\quad x<-2\n\\Rightarrow\\text{No solution}",
        "zh": "同一個數不可能既大於六又小於負二，兩個範圍沒有共同部分，所以無解。",
        "en": "No number can be both greater than 6 and less than -2. The ranges have no common part, so there is no solution.",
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
     "revision": {
      "answers": [
       {
        "part": "",
        "math": "x<3"
       }
      ],
      "inequalityAnim": {
       "variable": "x",
       "domain": [
        -4,
        5
       ],
       "layout": "side-by-side",
       "label": {
        "en": "Solve the compound inequality 5x-14<2x-5 or x+3\\le1."
       },
       "intro": {
        "zh": "先讀清楚不等號與「及／或」，按下一步追蹤計算與數線上的解集。",
        "en": "Read the inequality signs and AND/OR, then advance to follow the algebra and solution ranges."
       },
       "steps": [
        {
         "view": {
          "lanes": []
         },
         "zh": "把兩邊同減二倍未知數，再同加十四，得到三倍未知數小於九。",
         "en": "Subtract 2x and add 14 to both sides to obtain 3x<9.",
         "mathLines": [
          "5x-2x<-5+14",
          "\\Rightarrow3x<9"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": 3,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "3"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "zh": "除以正數三不用反號，第一個範圍是不包括三的左邊所有數。",
         "en": "Divide by positive 3 without reversing the sign. The first range is everything below 3.",
         "mathLines": [
          "x<3"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": 3,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "3"
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": -2,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "-2"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "zh": "第二條兩邊同減三，得到小於或等於負二的範圍。",
         "en": "Subtract 3 from both sides of the second condition to obtain x at most -2.",
         "mathLines": [
          "x+3\\le1",
          "\\Rightarrow x\\le-2"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": 3,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "3"
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": -2,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "-2"
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": null,
              "hi": 3,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "3"
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "final": true,
         "zh": "小於或等於負二的數本身都小於三，所以第二個範圍已包含在第一個範圍之中。聯集保留較大的範圍。",
         "en": "Every value at most -2 is already less than 3. The second range is contained in the first, so their union is x<3.",
         "mathLines": [
          "x<3\\quad\\text{or}\\quad x\\le-2",
          "\\Rightarrow x<3",
          "x<3"
         ]
        }
       ]
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 第一條：集中未知數",
         "en": "Step 1 · First inequality: collect x terms"
        },
        "math": "5x-2x<-5+14\n\\Rightarrow3x<9",
        "zh": "把兩邊同減二倍未知數，再同加十四，得到三倍未知數小於九。",
        "en": "Subtract 2x and add 14 to both sides to obtain 3x<9."
       },
       {
        "title": {
         "zh": "第 2 步 · 第一條：除以三",
         "en": "Step 2 · First inequality: divide by 3"
        },
        "math": "x<3",
        "zh": "除以正數三不用反號，第一個範圍是不包括三的左邊所有數。",
        "en": "Divide by positive 3 without reversing the sign. The first range is everything below 3."
       },
       {
        "title": {
         "zh": "第 3 步 · 第二條：兩邊同減三",
         "en": "Step 3 · Second inequality: subtract 3"
        },
        "math": "x+3\\le1\n\\Rightarrow x\\le-2",
        "zh": "第二條兩邊同減三，得到小於或等於負二的範圍。",
        "en": "Subtract 3 from both sides of the second condition to obtain x at most -2."
       },
       {
        "title": {
         "zh": "第 4 步 · or 表示符合任何一條",
         "en": "Step 4 · Or means either condition suffices"
        },
        "math": "x<3\\quad\\text{or}\\quad x\\le-2\n\\Rightarrow x<3",
        "zh": "小於或等於負二的數本身都小於三，所以第二個範圍已包含在第一個範圍之中。聯集保留較大的範圍。",
        "en": "Every value at most -2 is already less than 3. The second range is contained in the first, so their union is x<3.",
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
     "revision": {
      "answers": [
       {
        "part": "",
        "math": "x>5"
       }
      ],
      "inequalityAnim": {
       "variable": "x",
       "domain": [
        -4,
        7
       ],
       "layout": "side-by-side",
       "label": {
        "en": "Solve the compound inequality 17-x<3(x-1) and 21+8x>5."
       },
       "intro": {
        "zh": "先讀清楚不等號與「及／或」，按下一步追蹤計算與數線上的解集。",
        "en": "Read the inequality signs and AND/OR, then advance to follow the algebra and solution ranges."
       },
       "steps": [
        {
         "view": {
          "lanes": []
         },
         "zh": "右邊三乘未知數得三倍未知數，三乘負一得負三，留意展開後的負號。",
         "en": "Distribute 3 across x-1 to obtain 3x-3, keeping the minus sign.",
         "mathLines": [
          "17-x<3x-3"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": 5,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "5",
              "hiLabel": null
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "zh": "兩邊同加未知數和三，再除以正數四。把答案寫成未知數在左邊時，大於五。",
         "en": "Add x and 3 to both sides, then divide by positive 4. Writing x on the left gives x>5.",
         "mathLines": [
          "17+3<3x+x",
          "\\Rightarrow20<4x",
          "\\Rightarrow x>5"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": 5,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "5",
              "hiLabel": null
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "zh": "第二條兩邊同減二十一，先把八倍未知數獨立出來。",
         "en": "Subtract 21 from both sides of the second condition to isolate 8x.",
         "mathLines": [
          "8x>5-21",
          "\\Rightarrow8x>-16"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": 5,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "5",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": -2,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "-2",
              "hiLabel": null
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "zh": "兩邊除以正數八，方向不變，得到大於負二的範圍。",
         "en": "Divide by positive 8 without reversing the sign, obtaining x>-2.",
         "mathLines": [
          "x>-2"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": 5,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "5",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": -2,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "-2",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": 5,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "5",
              "hiLabel": null
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "final": true,
         "zh": "必須同時大於五和大於負二；大於五的限制較嚴格，而且已保證大於負二。",
         "en": "The value must exceed both 5 and -2. The stricter condition x>5 already guarantees x>-2.",
         "mathLines": [
          "x>5\\quad\\text{and}\\quad x>-2",
          "\\Rightarrow x>5",
          "x>5"
         ]
        }
       ]
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 第一條：先展開括號",
         "en": "Step 1 · First inequality: expand the bracket"
        },
        "math": "17-x<3x-3",
        "zh": "右邊三乘未知數得三倍未知數，三乘負一得負三，留意展開後的負號。",
        "en": "Distribute 3 across x-1 to obtain 3x-3, keeping the minus sign."
       },
       {
        "title": {
         "zh": "第 2 步 · 第一條：集中同類項",
         "en": "Step 2 · First inequality: collect like terms"
        },
        "math": "17+3<3x+x\n\\Rightarrow20<4x\n\\Rightarrow x>5",
        "zh": "兩邊同加未知數和三，再除以正數四。把答案寫成未知數在左邊時，大於五。",
        "en": "Add x and 3 to both sides, then divide by positive 4. Writing x on the left gives x>5."
       },
       {
        "title": {
         "zh": "第 3 步 · 第二條：先減二十一",
         "en": "Step 3 · Second inequality: subtract 21"
        },
        "math": "8x>5-21\n\\Rightarrow8x>-16",
        "zh": "第二條兩邊同減二十一，先把八倍未知數獨立出來。",
        "en": "Subtract 21 from both sides of the second condition to isolate 8x."
       },
       {
        "title": {
         "zh": "第 4 步 · 第二條：除以八",
         "en": "Step 4 · Second inequality: divide by 8"
        },
        "math": "x>-2",
        "zh": "兩邊除以正數八，方向不變，得到大於負二的範圍。",
        "en": "Divide by positive 8 without reversing the sign, obtaining x>-2."
       },
       {
        "title": {
         "zh": "第 5 步 · and 取共同部分",
         "en": "Step 5 · And takes the common part"
        },
        "math": "x>5\\quad\\text{and}\\quad x>-2\n\\Rightarrow x>5",
        "zh": "必須同時大於五和大於負二；大於五的限制較嚴格，而且已保證大於負二。",
        "en": "The value must exceed both 5 and -2. The stricter condition x>5 already guarantees x>-2.",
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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "x<-2"
       },
       {
        "part": "(b)",
        "math": "-3",
        "input": "-3"
       }
      ],
      "inequalityAnim": {
       "variable": "x",
       "domain": [
        -10,
        2
       ],
       "layout": "side-by-side",
       "label": {
        "en": "Consider the compound inequality -4(2x+3)>x+6 or 3x\\le-24 …… (*)."
       },
       "intro": {
        "zh": "先讀清楚不等號與「及／或」，按下一步追蹤計算與數線上的解集。",
        "en": "Read the inequality signs and AND/OR, then advance to follow the algebra and solution ranges."
       },
       "steps": [
        {
         "view": {
          "lanes": []
         },
         "part": "(a)",
         "zh": "負四要乘括號內每一項，分別得到負八倍未知數和負十二。",
         "en": "Multiply each term in 2x+3 by -4, obtaining -8x-12.",
         "mathLines": [
          "-8x-12>x+6"
         ]
        },
        {
         "view": {
          "lanes": []
         },
         "part": "(a)",
         "zh": "兩邊同減未知數，再同加十二，把同類項集中在同一邊。",
         "en": "Subtract x and add 12 on both sides to collect the variable terms and constants.",
         "mathLines": [
          "-8x-x>6+12",
          "\\Rightarrow-9x>18"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": -2,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-2"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "flip": true,
         "part": "(a)",
         "zh": "兩邊同除以負九，必須反轉大於號，得到小於負二。",
         "en": "Divide by negative 9 and reverse the sign to get x<-2.",
         "mathLines": [
          "x<-2"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": -2,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-2"
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": -8,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "-8"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "part": "(a)",
         "zh": "第二條兩邊同除以正數三，不反號，端點負八包括在內。",
         "en": "Divide the second condition by positive 3 without reversing the sign. Its endpoint -8 is included.",
         "mathLines": [
          "3x\\le-24",
          "\\Rightarrow x\\le-8"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": -2,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-2"
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": -8,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "-8"
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": null,
              "hi": -2,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-2"
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "part": "(a)",
         "zh": "符合其中一條就可以。小於或等於負八的數全部小於負二，所以聯集就是小於負二。",
         "en": "Either condition suffices. All values at most -8 are already below -2, so the union is x<-2.",
         "mathLines": [
          "x<-2\\quad\\text{or}\\quad x\\le-8",
          "\\Rightarrow x<-2"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": -2,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-2"
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": -8,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "-8"
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": null,
              "hi": -2,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-2"
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "part": "(b)",
         "final": true,
         "zh": "負二是嚴格上界，不能選。緊接負二以下的整數是負三，所有更大的整數都不符合。",
         "en": "The strict upper bound excludes -2. The next smaller integer is -3, and every larger integer fails.",
         "mathLines": [
          "-3<-2",
          "\\text{Greatest integer}=-3",
          "x<-2",
          "-3"
         ]
        }
       ]
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 第一條：展開負數括號",
         "en": "Step 1 · (a) First condition: expand the negative factor"
        },
        "math": "-8x-12>x+6",
        "zh": "負四要乘括號內每一項，分別得到負八倍未知數和負十二。",
        "en": "Multiply each term in 2x+3 by -4, obtaining -8x-12."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 第一條：移項",
         "en": "Step 2 · (a) First condition: collect terms"
        },
        "math": "-8x-x>6+12\n\\Rightarrow-9x>18",
        "zh": "兩邊同減未知數，再同加十二，把同類項集中在同一邊。",
        "en": "Subtract x and add 12 on both sides to collect the variable terms and constants."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 第一條：除負數反號",
         "en": "Step 3 · (a) First condition: reverse the sign"
        },
        "math": "x<-2",
        "zh": "兩邊同除以負九，必須反轉大於號，得到小於負二。",
        "en": "Divide by negative 9 and reverse the sign to get x<-2."
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 第二條：解另一個條件",
         "en": "Step 4 · (a) Solve the second condition"
        },
        "math": "3x\\le-24\n\\Rightarrow x\\le-8",
        "zh": "第二條兩邊同除以正數三，不反號，端點負八包括在內。",
        "en": "Divide the second condition by positive 3 without reversing the sign. Its endpoint -8 is included."
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 用 or 合併範圍",
         "en": "Step 5 · (a) Combine the ranges with or"
        },
        "math": "x<-2\\quad\\text{or}\\quad x\\le-8\n\\Rightarrow x<-2",
        "zh": "符合其中一條就可以。小於或等於負八的數全部小於負二，所以聯集就是小於負二。",
        "en": "Either condition suffices. All values at most -8 are already below -2, so the union is x<-2."
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 找最大的合適整數",
         "en": "Step 6 · (b) Find the greatest allowed integer"
        },
        "math": "-3<-2\n\\text{Greatest integer}=-3",
        "zh": "負二是嚴格上界，不能選。緊接負二以下的整數是負三，所有更大的整數都不符合。",
        "en": "The strict upper bound excludes -2. The next smaller integer is -3, and every larger integer fails.",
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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "x<-4"
       },
       {
        "part": "(b)",
        "math": "-5",
        "input": "-5"
       }
      ],
      "inequalityAnim": {
       "variable": "x",
       "domain": [
        -8,
        2
       ],
       "layout": "side-by-side",
       "label": {
        "en": "-4(x+8)>5x+4 or 2x\\le-12 …… (*)."
       },
       "intro": {
        "zh": "先讀清楚不等號與「及／或」，按下一步追蹤計算與數線上的解集。",
        "en": "Read the inequality signs and AND/OR, then advance to follow the algebra and solution ranges."
       },
       "steps": [
        {
         "view": {
          "lanes": []
         },
         "part": "(a)",
         "zh": "負四乘未知數和八，分別得到負四倍未知數和負三十二。",
         "en": "Distribute -4 across both x and 8 to obtain -4x-32.",
         "mathLines": [
          "-4x-32>5x+4"
         ]
        },
        {
         "view": {
          "lanes": []
         },
         "part": "(a)",
         "zh": "兩邊同減五倍未知數，再同加三十二，得到負九倍未知數大於三十六。",
         "en": "Subtract 5x and add 32 on both sides to obtain -9x>36.",
         "mathLines": [
          "-4x-5x>4+32",
          "\\Rightarrow-9x>36"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": -4,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-4"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "flip": true,
         "part": "(a)",
         "zh": "兩邊同除以負九，大於號反轉為小於號，端點負四不包括。",
         "en": "Divide by negative 9 and reverse the sign, giving a strict upper bound of -4.",
         "mathLines": [
          "x<-4"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": -4,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-4"
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": -6,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "-6"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "part": "(a)",
         "zh": "第二條兩邊除以正數二，方向不變，得到小於或等於負六。",
         "en": "Divide the second condition by positive 2 without changing the sign, giving x at most -6.",
         "mathLines": [
          "2x\\le-12",
          "\\Rightarrow x\\le-6"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": -4,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-4"
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": -6,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "-6"
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": null,
              "hi": -4,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-4"
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "part": "(a)",
         "zh": "小於或等於負六的數全部已經小於負四，取聯集時不需要額外增加任何範圍。",
         "en": "Every value at most -6 is already below -4, so the second condition adds no new values to the union.",
         "mathLines": [
          "x<-4\\quad\\text{or}\\quad x\\le-6",
          "\\Rightarrow x<-4"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": -4,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-4"
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": -6,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "-6"
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": null,
              "hi": -4,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "-4"
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "part": "(b)",
         "final": true,
         "zh": "負四不包括，向下一個整數是負五，因此最大整數是負五，不是負四。",
         "en": "The endpoint -4 is excluded. The next integer below it is -5, so -5 is the greatest allowed integer.",
         "mathLines": [
          "\\text{Greatest integer}=-5",
          "x<-4",
          "-5"
         ]
        }
       ]
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 第一條：展開括號",
         "en": "Step 1 · (a) First condition: expand"
        },
        "math": "-4x-32>5x+4",
        "zh": "負四乘未知數和八，分別得到負四倍未知數和負三十二。",
        "en": "Distribute -4 across both x and 8 to obtain -4x-32."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 第一條：集中同類項",
         "en": "Step 2 · (a) First condition: collect terms"
        },
        "math": "-4x-5x>4+32\n\\Rightarrow-9x>36",
        "zh": "兩邊同減五倍未知數，再同加三十二，得到負九倍未知數大於三十六。",
        "en": "Subtract 5x and add 32 on both sides to obtain -9x>36."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 第一條：除負數反號",
         "en": "Step 3 · (a) First condition: reverse the sign"
        },
        "math": "x<-4",
        "zh": "兩邊同除以負九，大於號反轉為小於號，端點負四不包括。",
        "en": "Divide by negative 9 and reverse the sign, giving a strict upper bound of -4."
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 第二條：除以正數二",
         "en": "Step 4 · (a) Second condition: divide by positive 2"
        },
        "math": "2x\\le-12\n\\Rightarrow x\\le-6",
        "zh": "第二條兩邊除以正數二，方向不變，得到小於或等於負六。",
        "en": "Divide the second condition by positive 2 without changing the sign, giving x at most -6."
       },
       {
        "title": {
         "zh": "第 5 步 · (a) or 取聯集",
         "en": "Step 5 · (a) Take the union"
        },
        "math": "x<-4\\quad\\text{or}\\quad x\\le-6\n\\Rightarrow x<-4",
        "zh": "小於或等於負六的數全部已經小於負四，取聯集時不需要額外增加任何範圍。",
        "en": "Every value at most -6 is already below -4, so the second condition adds no new values to the union."
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 由嚴格上界找整數",
         "en": "Step 6 · (b) Use the strict upper bound"
        },
        "math": "\\text{Greatest integer}=-5",
        "zh": "負四不包括，向下一個整數是負五，因此最大整數是負五，不是負四。",
        "en": "The endpoint -4 is excluded. The next integer below it is -5, so -5 is the greatest allowed integer.",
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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "\\text{All real numbers}"
       },
       {
        "part": "(b)",
        "math": "1",
        "input": "1"
       }
      ],
      "inequalityAnim": {
       "variable": "x",
       "domain": [
        -4.640000000000001,
        12.64
       ],
       "layout": "side-by-side",
       "label": {
        "en": "2x-5>3(x-5) or x\\ge-2 …… (*)."
       },
       "intro": {
        "zh": "先讀清楚不等號與「及／或」，按下一步追蹤計算與數線上的解集。",
        "en": "Read the inequality signs and AND/OR, then advance to follow the algebra and solution ranges."
       },
       "steps": [
        {
         "view": {
          "lanes": []
         },
         "part": "(a)",
         "zh": "先把三乘進括號每一項，尤其要保留三乘負五所得的負十五。",
         "en": "Distribute 3 across the bracket, including 3 times -5, to obtain 3x-15.",
         "mathLines": [
          "2x-5>3x-15"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": 10,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "10"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "flip": true,
         "part": "(a)",
         "zh": "移項後得到負未知數大於負十；除以負一時反號，所以是小於十。",
         "en": "Collect terms to get -x>-10, then divide by negative 1 and reverse the sign to obtain x<10.",
         "mathLines": [
          "2x-3x>-15+5",
          "\\Rightarrow-x>-10",
          "\\Rightarrow x<10"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": 10,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "10"
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": -2,
              "hi": null,
              "loClosed": true,
              "hiClosed": false,
              "loLabel": "-2",
              "hiLabel": null
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "part": "(a)",
         "zh": "第二條已經是大於或等於負二。小於十的數符合第一條，十或以上的數符合第二條。",
         "en": "The second condition is already x at least -2. Values below 10 satisfy the first; values at least 10 satisfy the second.",
         "mathLines": [
          "x<10\\quad\\text{or}\\quad x\\ge-2"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": 10,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "10"
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": -2,
              "hi": null,
              "loClosed": true,
              "hiClosed": false,
              "loLabel": "-2",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": null,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": null
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "part": "(a)",
         "zh": "兩段中間沒有缺口，而且重疊，所以任何實數都至少符合一條，解集是所有實數。",
         "en": "The ranges overlap with no gap. Every real number satisfies at least one condition, so the solution is all real numbers.",
         "mathLines": [
          "x<10\\quad\\text{or}\\quad x\\ge-2",
          "\\Rightarrow\\text{All real numbers}"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": null,
              "hi": 10,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "10"
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": -2,
              "hi": null,
              "loClosed": true,
              "hiClosed": false,
              "loLabel": "-2",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": null,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": null
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "part": "(b)",
         "final": true,
         "zh": "解集是所有實數，但題目特別要正整數。正整數從一開始，零不屬於正整數。",
         "en": "Although all real values are allowed, the question asks for a positive integer. Positive integers begin at 1; zero is not positive.",
         "mathLines": [
          "1,2,3,\\ldots",
          "\\text{Least positive integer}=1",
          "\\text{All real numbers}",
          "1"
         ]
        }
       ]
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 第一條：展開右邊",
         "en": "Step 1 · (a) First condition: expand the right side"
        },
        "math": "2x-5>3x-15",
        "zh": "先把三乘進括號每一項，尤其要保留三乘負五所得的負十五。",
        "en": "Distribute 3 across the bracket, including 3 times -5, to obtain 3x-15."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 第一條：移項求解",
         "en": "Step 2 · (a) First condition: rearrange"
        },
        "math": "2x-3x>-15+5\n\\Rightarrow-x>-10\n\\Rightarrow x<10",
        "zh": "移項後得到負未知數大於負十；除以負一時反號，所以是小於十。",
        "en": "Collect terms to get -x>-10, then divide by negative 1 and reverse the sign to obtain x<10."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 比較兩個範圍",
         "en": "Step 3 · (a) Compare the two ranges"
        },
        "math": "x<10\\quad\\text{or}\\quad x\\ge-2",
        "zh": "第二條已經是大於或等於負二。小於十的數符合第一條，十或以上的數符合第二條。",
        "en": "The second condition is already x at least -2. Values below 10 satisfy the first; values at least 10 satisfy the second."
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 聯集覆蓋所有實數",
         "en": "Step 4 · (a) The union covers all real numbers"
        },
        "math": "x<10\\quad\\text{or}\\quad x\\ge-2\n\\Rightarrow\\text{All real numbers}",
        "zh": "兩段中間沒有缺口，而且重疊，所以任何實數都至少符合一條，解集是所有實數。",
        "en": "The ranges overlap with no gap. Every real number satisfies at least one condition, so the solution is all real numbers."
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 分清正整數與零",
         "en": "Step 5 · (b) Distinguish positive integers from zero"
        },
        "math": "1,2,3,\\ldots\n\\text{Least positive integer}=1",
        "zh": "解集是所有實數，但題目特別要正整數。正整數從一開始，零不屬於正整數。",
        "en": "Although all real values are allowed, the question asks for a positive integer. Positive integers begin at 1; zero is not positive.",
        "highlight": [
         "\\text{All real numbers}",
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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "-3<x\\le2"
       },
       {
        "part": "(b)",
        "math": "2",
        "input": "2"
       }
      ],
      "inequalityAnim": {
       "variable": "x",
       "domain": [
        -5,
        4
       ],
       "layout": "side-by-side",
       "label": {
        "en": "Find the following."
       },
       "intro": {
        "zh": "先讀清楚不等號與「及／或」，按下一步追蹤計算與數線上的解集。",
        "en": "Read the inequality signs and AND/OR, then advance to follow the algebra and solution ranges."
       },
       "steps": [
        {
         "view": {
          "lanes": []
         },
         "part": "(a)",
         "zh": "分母六是正數，可清分母而不反號。負七也要乘六，所以變成負四十二。",
         "en": "Clear the positive denominator 6 without reversing the sign. Multiply -7 by 6 as well, giving -42.",
         "mathLines": [
          "5(3-x)-42<12(x+2)"
         ]
        },
        {
         "view": {
          "lanes": []
         },
         "part": "(a)",
         "zh": "五要乘三和負未知數，十二要乘未知數和二，兩邊都要分配到每一項。",
         "en": "Distribute 5 across 3-x and 12 across x+2, multiplying every term.",
         "mathLines": [
          "15-5x-42<12x+24"
         ]
        },
        {
         "view": {
          "lanes": []
         },
         "part": "(a)",
         "zh": "把含未知數項集中左邊，把常數集中右邊；右邊二十四減十五加四十二得五十一。",
         "en": "Collect x terms on the left and constants on the right; 24-15+42=51.",
         "mathLines": [
          "-5x-12x<24-15+42",
          "\\Rightarrow-17x<51"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": -3,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "-3",
              "hiLabel": null
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "flip": true,
         "part": "(a)",
         "zh": "兩邊同除以負十七，不等號反轉，負三是嚴格下界而不包括。",
         "en": "Divide by negative 17 and reverse the sign. The lower bound -3 is strict and excluded.",
         "mathLines": [
          "x>-3"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": -3,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "-3",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": 2,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "2"
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": -3,
              "hi": 2,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": "-3",
              "hiLabel": "2"
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "part": "(a)",
         "zh": "第二條兩邊同加二。題目用 both，要同時大於負三和小於或等於二。",
         "en": "Add 2 to both sides of the second condition. \"Both\" requires x above -3 and at most 2 simultaneously.",
         "mathLines": [
          "x-2\\le0",
          "\\Rightarrow x\\le2",
          "\\Rightarrow-3<x\\le2"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": -3,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "-3",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": 2,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "2"
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": -3,
              "hi": 2,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": "-3",
              "hiLabel": "2"
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "part": "(b)",
         "zh": "負三因嚴格下界被排除，負二和負一符合；零和正數都不是負整數。",
         "en": "The strict bound excludes -3. Only -2 and -1 are negative integers in the range; zero and positive values do not count.",
         "mathLines": [
          "\\text{Negative integers: }-2,-1"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": -3,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "-3",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": 2,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": null,
              "hiLabel": "2"
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": -3,
              "hi": 2,
              "loClosed": false,
              "hiClosed": true,
              "loLabel": "-3",
              "hiLabel": "2"
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "part": "(b)",
         "final": true,
         "zh": "清單只有兩個不同的整數，所以答案是二；不要把整個區間內的所有整數都數入。",
         "en": "The list has exactly two distinct integers. Do not count every integer in the interval when only negative integers are requested.",
         "mathLines": [
          "\\text{Number of negative integers}=2",
          "-3<x\\le2",
          "2"
         ]
        }
       ]
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 第一條：每項同乘六",
         "en": "Step 1 · (a) First condition: multiply every term by 6"
        },
        "math": "5(3-x)-42<12(x+2)",
        "zh": "分母六是正數，可清分母而不反號。負七也要乘六，所以變成負四十二。",
        "en": "Clear the positive denominator 6 without reversing the sign. Multiply -7 by 6 as well, giving -42."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 展開兩邊括號",
         "en": "Step 2 · (a) Expand both brackets"
        },
        "math": "15-5x-42<12x+24",
        "zh": "五要乘三和負未知數，十二要乘未知數和二，兩邊都要分配到每一項。",
        "en": "Distribute 5 across 3-x and 12 across x+2, multiplying every term."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 集中同類項",
         "en": "Step 3 · (a) Collect like terms"
        },
        "math": "-5x-12x<24-15+42\n\\Rightarrow-17x<51",
        "zh": "把含未知數項集中左邊，把常數集中右邊；右邊二十四減十五加四十二得五十一。",
        "en": "Collect x terms on the left and constants on the right; 24-15+42=51."
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 除負數反號",
         "en": "Step 4 · (a) Reverse the sign when dividing"
        },
        "math": "x>-3",
        "zh": "兩邊同除以負十七，不等號反轉，負三是嚴格下界而不包括。",
        "en": "Divide by negative 17 and reverse the sign. The lower bound -3 is strict and excluded."
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 解第二條並取交集",
         "en": "Step 5 · (a) Solve the second condition and intersect"
        },
        "math": "x-2\\le0\n\\Rightarrow x\\le2\n\\Rightarrow-3<x\\le2",
        "zh": "第二條兩邊同加二。題目用 both，要同時大於負三和小於或等於二。",
        "en": "Add 2 to both sides of the second condition. \"Both\" requires x above -3 and at most 2 simultaneously."
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 只列出負整數",
         "en": "Step 6 · (b) List only the negative integers"
        },
        "math": "\\text{Negative integers: }-2,-1",
        "zh": "負三因嚴格下界被排除，負二和負一符合；零和正數都不是負整數。",
        "en": "The strict bound excludes -3. Only -2 and -1 are negative integers in the range; zero and positive values do not count."
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 數清列出的整數",
         "en": "Step 7 · (b) Count the listed integers"
        },
        "math": "\\text{Number of negative integers}=2",
        "zh": "清單只有兩個不同的整數，所以答案是二；不要把整個區間內的所有整數都數入。",
        "en": "The list has exactly two distinct integers. Do not count every integer in the interval when only negative integers are requested.",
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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "-\\frac{13}{4}<x<4"
       },
       {
        "part": "(b)",
        "math": "3",
        "input": "3"
       }
      ],
      "inequalityAnim": {
       "variable": "x",
       "domain": [
        -5.25,
        6
       ],
       "layout": "side-by-side",
       "label": {
        "en": "Consider the compound inequality 3x+4>\\frac{5x-1}{3} and 2x-3<5 …… (*)."
       },
       "intro": {
        "zh": "先讀清楚不等號與「及／或」，按下一步追蹤計算與數線上的解集。",
        "en": "Read the inequality signs and AND/OR, then advance to follow the algebra and solution ranges."
       },
       "steps": [
        {
         "view": {
          "lanes": []
         },
         "part": "(a)",
         "zh": "兩邊同乘正數三，不用反號。左邊的三倍未知數和四都要乘三。",
         "en": "Multiply both sides by positive 3 without reversing the sign. Multiply both 3x and 4 on the left by 3.",
         "mathLines": [
          "9x+12>5x-1"
         ]
        },
        {
         "view": {
          "lanes": []
         },
         "part": "(a)",
         "zh": "兩邊同減五倍未知數和十二，得到四倍未知數大於負十三。",
         "en": "Subtract 5x and 12 from both sides, giving 4x>-13.",
         "mathLines": [
          "9x-5x>-1-12",
          "\\Rightarrow4x>-13"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": -3.25,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "−13/4",
              "hiLabel": null
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "part": "(a)",
         "zh": "除以正數四不用反號。保留負十三除以四作準確下界，不要過早取整數。",
         "en": "Divide by positive 4 without reversing the sign. Keep -13/4 as the exact lower bound rather than rounding to an integer.",
         "mathLines": [
          "x>-\\frac{13}{4}"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": -3.25,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "−13/4",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": 4,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "4"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "part": "(a)",
         "zh": "第二條先兩邊同加三，再同除以正數二，得到嚴格上界四。",
         "en": "For the second condition, add 3 and divide by positive 2 to obtain the strict upper bound 4.",
         "mathLines": [
          "2x<8",
          "\\Rightarrow x<4"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": -3.25,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "−13/4",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": 4,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "4"
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": -3.25,
              "hi": 4,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "−13/4",
              "hiLabel": "4"
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "part": "(a)",
         "zh": "兩條必須同時成立，答案是位於兩個端點之間，兩端都不包括。",
         "en": "Both conditions must hold, so take the values between the two bounds, excluding both endpoints.",
         "mathLines": [
          "-\\frac{13}{4}<x<4"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "1",
            "intervals": [
             {
              "lo": -3.25,
              "hi": null,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "−13/4",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": 4,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "4"
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": -3.25,
              "hi": 4,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": "−13/4",
              "hiLabel": "4"
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "part": "(b)",
         "final": true,
         "zh": "負三大於負三點二五，因此包括在內。負三、負二、負一共三個，零不是負數。",
         "en": "Since -3 is greater than -3.25, it is included. The negative integers are -3, -2 and -1: three in total; zero is not negative.",
         "mathLines": [
          "-\\frac{13}{4}=-3.25",
          "-3,-2,-1\\Rightarrow3\\text{ integers}",
          "-\\frac{13}{4}<x<4",
          "3"
         ]
        }
       ]
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 第一條：清除分母三",
         "en": "Step 1 · (a) First condition: clear denominator 3"
        },
        "math": "9x+12>5x-1",
        "zh": "兩邊同乘正數三，不用反號。左邊的三倍未知數和四都要乘三。",
        "en": "Multiply both sides by positive 3 without reversing the sign. Multiply both 3x and 4 on the left by 3."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 第一條：集中同類項",
         "en": "Step 2 · (a) First condition: collect terms"
        },
        "math": "9x-5x>-1-12\n\\Rightarrow4x>-13",
        "zh": "兩邊同減五倍未知數和十二，得到四倍未知數大於負十三。",
        "en": "Subtract 5x and 12 from both sides, giving 4x>-13."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 第一條：保留準確分數",
         "en": "Step 3 · (a) First condition: keep the exact fraction"
        },
        "math": "x>-\\frac{13}{4}",
        "zh": "除以正數四不用反號。保留負十三除以四作準確下界，不要過早取整數。",
        "en": "Divide by positive 4 without reversing the sign. Keep -13/4 as the exact lower bound rather than rounding to an integer."
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 解第二條",
         "en": "Step 4 · (a) Solve the second condition"
        },
        "math": "2x<8\n\\Rightarrow x<4",
        "zh": "第二條先兩邊同加三，再同除以正數二，得到嚴格上界四。",
        "en": "For the second condition, add 3 and divide by positive 2 to obtain the strict upper bound 4."
       },
       {
        "title": {
         "zh": "第 5 步 · (a) and 取兩者交集",
         "en": "Step 5 · (a) Intersect the two conditions"
        },
        "math": "-\\frac{13}{4}<x<4",
        "zh": "兩條必須同時成立，答案是位於兩個端點之間，兩端都不包括。",
        "en": "Both conditions must hold, so take the values between the two bounds, excluding both endpoints."
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 列出並計算負整數",
         "en": "Step 6 · (b) List and count the negative integers"
        },
        "math": "-\\frac{13}{4}=-3.25\n-3,-2,-1\\Rightarrow3\\text{ integers}",
        "zh": "負三大於負三點二五，因此包括在內。負三、負二、負一共三個，零不是負數。",
        "en": "Since -3 is greater than -3.25, it is included. The negative integers are -3, -2 and -1: three in total; zero is not negative.",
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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "x\\ge-4"
       },
       {
        "part": "(b)",
        "math": "6",
        "input": "6"
       }
      ],
      "inequalityAnim": {
       "variable": "x",
       "domain": [
        -6,
        4
       ],
       "layout": "side-by-side",
       "label": {
        "en": "Find the following."
       },
       "intro": {
        "zh": "先讀清楚不等號與「及／或」，按下一步追蹤計算與數線上的解集。",
        "en": "Read the inequality signs and AND/OR, then advance to follow the algebra and solution ranges."
       },
       "steps": [
        {
         "view": {
          "lanes": []
         },
         "part": "(a)",
         "zh": "兩邊同乘正數五，不等號不變；右邊二乘五變成十，再乘整個括號。",
         "en": "Multiply by positive 5 without changing the sign. On the right, 5 times 2 becomes 10 multiplying the whole bracket.",
         "mathLines": [
          "3x-8\\le10(x+2)"
         ]
        },
        {
         "view": {
          "lanes": []
         },
         "part": "(a)",
         "zh": "先展開右邊括號，再把未知數留左邊，常數留右邊。",
         "en": "Expand the right-hand bracket, then collect variable terms on the left and constants on the right.",
         "mathLines": [
          "3x-8\\le10x+20",
          "\\Rightarrow3x-10x\\le20+8",
          "\\Rightarrow-7x\\le28"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "(a)",
            "intervals": [
             {
              "lo": -4,
              "hi": null,
              "loClosed": true,
              "hiClosed": false,
              "loLabel": "-4",
              "hiLabel": null
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "flip": true,
         "part": "(a)",
         "zh": "係數是負七，所以除法使小於或等於反轉為大於或等於；端點負四包括。",
         "en": "Dividing by negative 7 reverses less-than-or-equal to greater-than-or-equal. Include the endpoint -4.",
         "mathLines": [
          "x\\ge-4"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "(a)",
            "intervals": [
             {
              "lo": -4,
              "hi": null,
              "loClosed": true,
              "hiClosed": false,
              "loLabel": "-4",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": 2,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "2"
             }
            ],
            "colour": "claim"
           }
          ]
         },
         "part": "(b)",
         "zh": "第二問另外要求四倍未知數減八小於零，先加八再除以正數四。",
         "en": "Part (b) also requires 4x-8<0. Add 8, then divide by positive 4.",
         "mathLines": [
          "4x-8<0",
          "\\Rightarrow4x<8",
          "\\Rightarrow x<2"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "(a)",
            "intervals": [
             {
              "lo": -4,
              "hi": null,
              "loClosed": true,
              "hiClosed": false,
              "loLabel": "-4",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": 2,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "2"
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": -4,
              "hi": 2,
              "loClosed": true,
              "hiClosed": false,
              "loLabel": "-4",
              "hiLabel": "2"
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "part": "(b)",
         "zh": "同時符合第一問及新增條件，要取交集：下界負四包括，上界二不包括。",
         "en": "Intersect the answer to part (a) with the new condition: include the lower bound -4 and exclude the upper bound 2.",
         "mathLines": [
          "-4\\le x<2"
         ]
        },
        {
         "view": {
          "lanes": [
           {
            "label": "(a)",
            "intervals": [
             {
              "lo": -4,
              "hi": null,
              "loClosed": true,
              "hiClosed": false,
              "loLabel": "-4",
              "hiLabel": null
             }
            ],
            "colour": "given"
           },
           {
            "label": "2",
            "intervals": [
             {
              "lo": null,
              "hi": 2,
              "loClosed": false,
              "hiClosed": false,
              "loLabel": null,
              "hiLabel": "2"
             }
            ],
            "colour": "given"
           },
           {
            "label": "Ans",
            "intervals": [
             {
              "lo": -4,
              "hi": 2,
              "loClosed": true,
              "hiClosed": false,
              "loLabel": "-4",
              "hiLabel": "2"
             }
            ],
            "colour": "claim",
            "combined": true
           }
          ]
         },
         "part": "(b)",
         "final": true,
         "zh": "本題問整數，沒有加「負」或「正」，所以零和所有符合條件的正負整數都要計。",
         "en": "The question asks for integers without restricting their sign, so include zero and every allowed positive or negative integer.",
         "mathLines": [
          "-4,-3,-2,-1,0,1",
          "\\Rightarrow6\\text{ integers}",
          "x\\ge-4",
          "6"
         ]
        }
       ]
      }
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 清除正分母五",
         "en": "Step 1 · (a) Clear the positive denominator 5"
        },
        "math": "3x-8\\le10(x+2)",
        "zh": "兩邊同乘正數五，不等號不變；右邊二乘五變成十，再乘整個括號。",
        "en": "Multiply by positive 5 without changing the sign. On the right, 5 times 2 becomes 10 multiplying the whole bracket."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 展開並移項",
         "en": "Step 2 · (a) Expand and collect terms"
        },
        "math": "3x-8\\le10x+20\n\\Rightarrow3x-10x\\le20+8\n\\Rightarrow-7x\\le28",
        "zh": "先展開右邊括號，再把未知數留左邊，常數留右邊。",
        "en": "Expand the right-hand bracket, then collect variable terms on the left and constants on the right."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 除以負七並反號",
         "en": "Step 3 · (a) Divide by negative 7 and reverse the sign"
        },
        "math": "x\\ge-4",
        "zh": "係數是負七，所以除法使小於或等於反轉為大於或等於；端點負四包括。",
        "en": "Dividing by negative 7 reverses less-than-or-equal to greater-than-or-equal. Include the endpoint -4."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 解新增的不等式",
         "en": "Step 4 · (b) Solve the additional inequality"
        },
        "math": "4x-8<0\n\\Rightarrow4x<8\n\\Rightarrow x<2",
        "zh": "第二問另外要求四倍未知數減八小於零，先加八再除以正數四。",
        "en": "Part (b) also requires 4x-8<0. Add 8, then divide by positive 4."
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 合併兩個條件",
         "en": "Step 5 · (b) Combine both conditions"
        },
        "math": "-4\\le x<2",
        "zh": "同時符合第一問及新增條件，要取交集：下界負四包括，上界二不包括。",
        "en": "Intersect the answer to part (a) with the new condition: include the lower bound -4 and exclude the upper bound 2."
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 列出所有整數並計數",
         "en": "Step 6 · (b) List all integers and count them"
        },
        "math": "-4,-3,-2,-1,0,1\n\\Rightarrow6\\text{ integers}",
        "zh": "本題問整數，沒有加「負」或「正」，所以零和所有符合條件的正負整數都要計。",
        "en": "The question asks for integers without restricting their sign, so include zero and every allowed positive or negative integer.",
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
