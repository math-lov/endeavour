// 自動生成，請勿手改（來源：data/learn/；重新生成：python tools/make_learn_data.py）
window.LEARN_TOPIC_EN08 = {
 "id": "en08",
 "stage": 1,
 "unit": 0,
 "subtopic": "probability",
 "source": "S.5 Mathematics Revision Worksheet · Chapter 3 — Probability",
 "name": {
  "zh": "溫習 3 · 概率",
  "en": "Revision 3 · Probability"
 },
 "intro": {
  "zh": "12 題依照原工作紙排序：組合概率 → 排列概率 → 至少條件與補集。第 11–12 題是原檔的家課延伸題。第 12 題題解已更正原答案漏算全綠的情況，並附說明。",
  "en": "The 12 questions follow the worksheet order: probabilities using combinations, arrangements, and complements. Questions 11–12 are the original home-practice extension. Q12 corrects the supplied key by including all-green selections and explains the correction."
 },
 "cmdHints": [
  {
   "en": "at the same time",
   "zh": "同時選取，不計先後次序"
  },
  {
   "en": "of the same kind / same colour",
   "zh": "逐種列出全部可行的同類情況"
  },
  {
   "en": "no Mathematics book",
   "zh": "從所有非數學書中選取"
  },
  {
   "en": "at the first trial",
   "zh": "一次猜中：一個正確結果除以全部可能"
  },
  {
   "en": "at least 1 boy and 1 girl",
   "zh": "用一扣除全男與全女"
  },
  {
   "en": "at least 2 marbles of different colours",
   "zh": "至少兩種顏色，與六粒全同色互補"
  }
 ],
 "lessons": [
  {
   "id": "en08-1",
   "title": {
    "zh": "溫習 3（12 題，含家課延伸）",
    "en": "Revision 3 (12 questions, including home practice)"
   },
   "cards": [
    {
     "id": "en8-c1",
     "topic": "en08",
     "title": {
      "zh": "機率：有利結果除以全部等可能結果",
      "en": "Probability from equally likely outcomes"
     },
     "body": {
      "zh": "先選定等可能的基本結果，再把有利結果數除以總結果數。分子和分母必須採用同一種計法，機率介乎零與一之間。\n{{math:0}}",
      "en": "Choose equally likely elementary outcomes, then divide the favourable count by the total count. Use the same counting convention for numerator and denominator; probabilities lie between zero and one.\n{{math:0}}"
     },
     "math": [
      "P(E)=\\frac{N(E)}{N(S)},\\qquad0\\le P(E)\\le1"
     ],
     "vocab": [
      {
       "en": "favourable outcomes",
       "zh": "有利結果"
      },
      {
       "en": "sample space",
       "zh": "樣本空間"
      }
     ],
     "warn": {
      "zh": "分母要包括所有可能結果，不能只計題目要求的那一類。",
      "en": "The denominator includes every possible outcome, not just the type requested in the question."
     }
    },
    {
     "id": "en8-c2",
     "topic": "en08",
     "title": {
      "zh": "同時抽取、不放回：用組合計數",
      "en": "Simultaneous draws without replacement"
     },
     "body": {
      "zh": "同時選出一組物件不計次序，用組合計數。指定數量的各類物件先分別選取，再相乘；不同互斥情況則相加。\n{{math:0}}",
      "en": "A simultaneous selection is unordered, so use combinations. Choose specified numbers of each type separately and multiply; add counts for disjoint alternative cases.\n{{math:0}}"
     },
     "math": [
      "P(\\text{3 red, 1 blue})\n=\\frac{\\binom{6}{3}\\binom{12}{1}}{\\binom{18}{4}}"
     ],
     "vocab": [
      {
       "en": "at the same time",
       "zh": "同時抽取"
      },
      {
       "en": "without replacement",
       "zh": "不放回"
      },
      {
       "en": "with replacement",
       "zh": "放回"
      }
     ],
     "warn": {
      "zh": "不放回時物件總數會改變，不能把每次抽取都當成獨立事件。",
      "en": "Without replacement, available totals change; do not treat successive draws as independent."
     }
    },
    {
     "id": "en8-c3",
     "topic": "en08",
     "title": {
      "zh": "and、or 與獨立：先檢查事件關係",
      "en": "And, or and independence"
     },
     "body": {
      "zh": "互斥事件不會同時發生，or 的機率直接相加。有重疊便減去交集；只有獨立事件才可直接把兩個機率相乘求 and。\n{{math:0}}\n{{math:1}}",
      "en": "For mutually exclusive events, add probabilities for \"or\". Subtract the intersection when events overlap. Multiply probabilities directly for \"and\" only when the events are independent.\n{{math:0}}\n{{math:1}}"
     },
     "math": [
      "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)",
      "P(A\\cap B)=P(A)P(B)\\quad\\text{if independent}"
     ],
     "vocab": [
      {
       "en": "mutually exclusive",
       "zh": "互斥"
      },
      {
       "en": "independent events",
       "zh": "獨立事件"
      }
     ],
     "warn": {
      "zh": "互斥與獨立不是同一回事；不放回抽取通常會改變下一次的機率。",
      "en": "Mutual exclusivity and independence are different; a draw without replacement usually changes the next probability."
     }
    },
    {
     "id": "en8-c4",
     "topic": "en08",
     "title": {
      "zh": "排列的機率：有利次序除以全部次序",
      "en": "Probabilities based on arrangements"
     },
     "body": {
      "zh": "排隊、座位和密碼通常要計次序。先用綑綁法、插空法或固定位置計有利排列，再除以全部等可能排列。\n{{math:0}}\n{{math:1}}",
      "en": "Queues, seating and passwords generally depend on order. Count favourable arrangements using blocks, gaps or fixed positions, then divide by all equally likely arrangements.\n{{math:0}}\n{{math:1}}"
     },
     "math": [
      "P(\\text{3 boys together among 8})\n=\\frac{6!\\times3!}{8!}=\\frac{3}{28}",
      "P(\\text{Mary last among 6})=\\frac{5!}{6!}=\\frac{1}{6}"
     ],
     "vocab": [
      {
       "en": "arrangement",
       "zh": "排列方式"
      },
      {
       "en": "first trial",
       "zh": "首次嘗試"
      }
     ],
     "warn": {
      "zh": "密碼允許零開頭；題目說不同數字時，每用一個後選擇就少一個。",
      "en": "Passwords may start with zero; when digits must be different, each use reduces the remaining choices."
     }
    },
    {
     "id": "en8-c5",
     "topic": "en08",
     "title": {
      "zh": "補集與顏色檢查：避免漏算整類結果",
      "en": "Complements and checking every colour"
     },
     "body": {
      "zh": "至少有兩種顏色的補集，是全部同色。先逐種檢查物件數量是否足夠，再把所有可行的同色情況相加。\n{{math:0}}\n{{math:1}}",
      "en": "The complement of at least two colours is all one colour. Check whether each colour has enough objects, then add every feasible same-colour case.\n{{math:0}}\n{{math:1}}"
     },
     "math": [
      "P(\\text{6 same colour})\n=\\frac{\\binom{12}{6}+\\binom{8}{6}}{\\binom{25}{6}}=\\frac{34}{6325}",
      "P(\\text{at least 2 colours})\n=1-\\frac{34}{6325}=\\frac{6291}{6325}"
     ],
     "vocab": [
      {
       "en": "same colour",
       "zh": "同色"
      },
      {
       "en": "at least two colours",
       "zh": "至少兩種顏色"
      }
     ],
     "warn": {
      "zh": "本工作紙最後一題的原答案漏計全綠；有八粒綠珠，當然能選出六粒。",
      "en": "The supplied key for the last question omits all-green selections; eight green marbles can supply six."
     }
    }
   ],
   "long": [
    {
     "id": "eph-en08-q1",
     "type": "long",
     "kind": "long",
     "topic": "en08",
     "unit": 0,
     "subtopic": "probability",
     "difficulty": 1,
     "code": "REV3-Q1",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 3 Q1",
     "stem": {
      "en": "A bag contains 3 bottles of soft drink and 5 bottles of tea. 3 bottles are selected at random at the same time. Find the probability that"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "3 bottles of soft drink are chosen"
      },
      {
       "label": "(b)",
       "en": "3 bottles of tea are chosen."
      }
     ],
     "review": null,
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "\\frac{1}{56}",
        "input": "1/56"
       },
       {
        "part": "(b)",
        "math": "\\frac{5}{28}",
        "input": "5/28"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先決定怎樣計一次選擇",
         "en": "Step 1 · Decide what counts as one outcome"
        },
        "math": "3+5=8\\text{ bottles}",
        "zh": "八瓶飲品中同時選三瓶，換抽取次序仍是同一組，因此分子分母都用組合，不用排列。",
        "en": "Three bottles are selected simultaneously from eight. Reordering the same bottles changes nothing, so use combinations in both counts."
       },
       {
        "title": {
         "zh": "第 2 步 · 計算全部等可能的選擇",
         "en": "Step 2 · Count all equally likely selections"
        },
        "math": "\\binom{8}{3}=\\frac{8!}{3!5!}\n=56",
        "zh": "總數必須包括汽水和茶所有混合情況，所以從全部八瓶中選三瓶。",
        "en": "The total must include every mixture of soft drinks and tea, so choose three from all eight bottles."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 計算全汽水的選法",
         "en": "Step 3 · (a) Count all-soft-drink selections"
        },
        "math": "\\binom{3}{3}=1",
        "zh": "汽水剛好只有三瓶，要全選汽水就必須把這三瓶全部選出，只有一種組合。",
        "en": "There are exactly three soft drinks. Selecting three of them means taking all three, giving only one combination."
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 有利數除以總數",
         "en": "Step 4 · (a) Divide the favourable count by the total"
        },
        "math": "\\frac{1}{56}",
        "zh": "一種有利組合除以五十六種等可能組合，就是三瓶全汽水的機率。",
        "en": "Divide the one favourable selection by the 56 equally likely selections to obtain the probability of all soft drinks."
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 計算全茶的選法",
         "en": "Step 5 · (b) Count all-tea selections"
        },
        "math": "\\binom{5}{3}=\\frac{5!}{3!2!}\n=10",
        "zh": "三瓶全是茶，就從五瓶茶中選三瓶。這裡分子只計符合要求的選擇。",
        "en": "For three tea bottles, choose three from the five teas. The numerator counts only selections meeting this requirement."
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 分母保持相同再約分",
         "en": "Step 6 · (b) Keep the same denominator and simplify"
        },
        "math": "\\frac{10}{56}\n=\\frac{5}{28}",
        "zh": "抽取方法沒有改變，所以總數仍是五十六，只有分子改為十。分子分母同除以 $2$，約至最簡。",
        "en": "The draw has not changed, so the total remains 56; only the favourable count changes to 10. Divide numerator and denominator by 2 to simplify.",
        "highlight": [
         "\\frac{1}{56}",
         "\\frac{5}{28}"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "同時選取用組合；分母始終包含所有種類。",
       "en": "Use combinations for simultaneous selection; include every type in the denominator."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "可用不放回逐次抽取核對：全汽水為八分之三乘七分之二乘六分之一；全茶為八分之五乘七分之四乘六分之三。",
        "en": "Check sequentially without replacement: all soft drinks is (3/8)(2/7)(1/6); all tea is (5/8)(4/7)(3/6)."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en08-q2",
     "type": "long",
     "kind": "long",
     "topic": "en08",
     "unit": 0,
     "subtopic": "probability",
     "difficulty": 1,
     "code": "REV3-Q2",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 3 Q2",
     "stem": {
      "en": "There are 7 basketballs and 5 footballs in a box. 2 balls are chosen at the same time. Find the probability that"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "2 basketballs are chosen"
      },
      {
       "label": "(b)",
       "en": "2 footballs are chosen"
      },
      {
       "label": "(c)",
       "en": "the 2 balls are of the same kind."
      }
     ],
     "review": null,
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "\\frac{7}{22}",
        "input": "7/22"
       },
       {
        "part": "(b)",
        "math": "\\frac{5}{33}",
        "input": "5/33"
       },
       {
        "part": "(c)",
        "math": "\\frac{31}{66}",
        "input": "31/66"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先計全部兩球組合",
         "en": "Step 1 · Count all pairs of balls"
        },
        "math": "\\binom{12}{2}=\\frac{12!}{2!10!}\n=66",
        "zh": "七個籃球加五個足球共十二個球，同時選兩個不分次序，所以總樣本數是十二選二。",
        "en": "There are 7+5=12 balls. Selecting two simultaneously is unordered, so the sample-space size is C(12,2)."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 計算兩個籃球的選法",
         "en": "Step 2 · (a) Count pairs of basketballs"
        },
        "math": "\\binom{7}{2}=\\frac{7!}{2!5!}\n=21",
        "zh": "兩球全是籃球，分子只能從七個籃球中選兩個，不能包括足球。",
        "en": "For two basketballs, choose both from the seven basketballs; footballs cannot appear in the favourable count."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 計算兩籃球機率",
         "en": "Step 3 · (a) Calculate the two-basketball probability"
        },
        "math": "\\frac{21}{66}\n=\\frac{7}{22}",
        "zh": "把二十一種籃球組合除以全部六十六種兩球組合。分子分母同除以 $3$，約至最簡。",
        "en": "Divide the 21 basketball pairs by all 66 equally likely pairs. Divide numerator and denominator by 3 to simplify."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 計算兩個足球的選法",
         "en": "Step 4 · (b) Count pairs of footballs"
        },
        "math": "\\binom{5}{2}=\\frac{5!}{2!3!}\n=10",
        "zh": "兩球全是足球，從五個足球中選兩個，得到十種有利組合。",
        "en": "For two footballs, choose two from the five footballs to obtain ten favourable pairs."
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 計算兩足球機率",
         "en": "Step 5 · (b) Calculate the two-football probability"
        },
        "math": "\\frac{10}{66}\n=\\frac{5}{33}",
        "zh": "分母仍是全部十二個球的兩球組合，不能改成只計足球。分子分母同除以 $2$，約至最簡。",
        "en": "The denominator still counts pairs from all twelve balls, not just footballs. Divide numerator and denominator by 2 to simplify."
       },
       {
        "title": {
         "zh": "第 6 步 · (c) 同類包含兩種互斥情況",
         "en": "Step 6 · (c) Same kind has two disjoint cases"
        },
        "math": "21+10=31",
        "zh": "同類可以兩籃球或兩足球，兩類不可能同時發生，所以有利組合數相加。",
        "en": "Same kind means two basketballs or two footballs. The two cases cannot occur together, so add their counts."
       },
       {
        "title": {
         "zh": "第 7 步 · (c) 把合計有利數除以總數",
         "en": "Step 7 · (c) Divide the combined count by the total"
        },
        "math": "\\frac{31}{66}",
        "zh": "同類共有三十一種有利組合，除以全部六十六組，這個分數已是最簡。",
        "en": "There are 31 same-kind pairs out of 66 possible pairs. This fraction is already in lowest terms.",
        "highlight": [
         "\\frac{7}{22}",
         "\\frac{5}{33}",
         "\\frac{31}{66}"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "「同類」要列齊每一種類，再把互斥情況相加。",
       "en": "For \"same kind\", include every possible type and add the disjoint cases."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "逐次抽取時，全籃球為十二分之七乘十一分之六，全足球為十二分之五乘十一分之四，兩者相加核對同類機率。",
        "en": "Sequentially, two basketballs has probability (7/12)(6/11), and two footballs has probability (5/12)(4/11). Add them to check the same-kind probability."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en08-q3",
     "type": "long",
     "kind": "long",
     "topic": "en08",
     "unit": 0,
     "subtopic": "probability",
     "difficulty": 1,
     "code": "REV3-Q3",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 3 Q3",
     "stem": {
      "en": "There are 6 boys and 8 girls in a room. 4 people are chosen at the same time. Find the probability that"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "4 boys are chosen"
      },
      {
       "label": "(b)",
       "en": "the 4 people are of the same gender."
      }
     ],
     "review": null,
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "\\frac{15}{1001}",
        "input": "15/1001"
       },
       {
        "part": "(b)",
        "math": "\\frac{85}{1001}",
        "input": "85/1001"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先計全部四人組",
         "en": "Step 1 · Count all four-person groups"
        },
        "math": "\\binom{14}{4}=\\frac{14!}{4!10!}\n=1001",
        "zh": "六男八女共十四人，同時選四人不分次序，所以全部等可能結果用十四選四。",
        "en": "There are fourteen people. Choose four simultaneously without ordering them, giving C(14,4) equally likely groups."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 計算全男生的組合",
         "en": "Step 2 · (a) Count all-boy groups"
        },
        "math": "\\binom{6}{4}=\\frac{6!}{4!2!}\n=15",
        "zh": "四名全是男生，必須全部從六名男生中選，不能再乘排列數。",
        "en": "All four must come from the six boys. Do not multiply by an ordering factor for an unordered group."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 計算全男生機率",
         "en": "Step 3 · (a) Calculate the all-boy probability"
        },
        "math": "\\frac{15}{1001}",
        "zh": "十五個全男組合除以全部一千零一組，分子分母沒有共同因數。",
        "en": "Divide the fifteen all-boy groups by all 1001 groups; the fraction is already in lowest terms."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 另外計算全女生的組合",
         "en": "Step 4 · (b) Also count all-girl groups"
        },
        "math": "\\binom{8}{4}=\\frac{8!}{4!4!}\n=70",
        "zh": "同一性別不只包括男生，也包括四名全是女生，所以要計八名女生中選四名。",
        "en": "Same gender includes four girls as well as four boys, so also choose four of the eight girls."
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 把兩類同一性別相加",
         "en": "Step 5 · (b) Add the two same-gender cases"
        },
        "math": "15+70=85",
        "zh": "全男和全女互不重疊，把十五組和七十組相加，合共八十五組。",
        "en": "All-boy and all-girl groups are disjoint. Add fifteen and seventy to obtain 85 favourable groups."
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 計算同一性別機率",
         "en": "Step 6 · (b) Calculate the same-gender probability"
        },
        "math": "\\frac{85}{1001}",
        "zh": "總樣本沒有改變，仍除以一千零一，不能只除以男生或女生的組合數。",
        "en": "The sample space is unchanged: divide by 1001, not by only the boy or girl combinations.",
        "highlight": [
         "\\frac{15}{1001}",
         "\\frac{85}{1001}"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "不要把「同性別」只當成全男生；全女生也算。",
       "en": "\"Same gender\" includes all girls as well as all boys."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "逐次不放回抽四名，連乘十四分之六、十三分之五、十二分之四、十一分之三可核對全男；全女改用八、七、六、五作分子。",
        "en": "For all boys, multiply 6/14, 5/13, 4/12 and 3/11. For all girls, use numerators 8, 7, 6 and 5 with the same denominators."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en08-q4",
     "type": "long",
     "kind": "long",
     "topic": "en08",
     "unit": 0,
     "subtopic": "probability",
     "difficulty": 1,
     "code": "REV3-Q4",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 3 Q4",
     "stem": {
      "en": "A jar contains 6 red jelly beans and 7 green jelly beans. 2 are selected at the same time. Find the probability that"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "both are of the same colour"
      },
      {
       "label": "(b)",
       "en": "both are of different colours."
      }
     ],
     "review": null,
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "\\frac{6}{13}",
        "input": "6/13"
       },
       {
        "part": "(b)",
        "math": "\\frac{7}{13}",
        "input": "7/13"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先計所有兩粒糖的組合",
         "en": "Step 1 · Count every pair of beans"
        },
        "math": "\\binom{13}{2}=\\frac{13!}{2!11!}\n=78",
        "zh": "六紅七綠共十三粒，同時選兩粒不計先後，所以全部有七十八組等可能結果。",
        "en": "There are thirteen beans altogether. Selecting two without order gives 78 equally likely pairs."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 計算兩紅的選法",
         "en": "Step 2 · (a) Count two-red selections"
        },
        "math": "\\binom{6}{2}=\\frac{6!}{2!4!}\n=15",
        "zh": "兩粒同色的第一類是全紅，從六粒紅糖中選兩粒。",
        "en": "The first same-colour case is two red beans, chosen from the six red beans."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 計算兩綠的選法",
         "en": "Step 3 · (a) Count two-green selections"
        },
        "math": "\\binom{7}{2}=\\frac{7!}{2!5!}\n=21",
        "zh": "另一類是全綠，從七粒綠糖中選兩粒；不要漏掉這一種顏色。",
        "en": "The other case is two green beans, chosen from seven. Include this colour as well."
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 把兩類有利組合相加",
         "en": "Step 4 · (a) Add the favourable cases"
        },
        "math": "15+21=36",
        "zh": "兩紅和兩綠不會重複，因此同色共有十五加二十一，即三十六組。",
        "en": "A pair cannot be both all red and all green, so add the disjoint counts to obtain 36."
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 計算同色機率",
         "en": "Step 5 · (a) Calculate the same-colour probability"
        },
        "math": "\\frac{36}{78}\n=\\frac{6}{13}",
        "zh": "同色有利組合三十六，除以全部七十八組。分子分母同除以 $6$，約至最簡。",
        "en": "Divide the 36 same-colour pairs by all 78 pairs. Divide numerator and denominator by 6 to simplify."
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 不同色是一紅一綠",
         "en": "Step 6 · (b) Different colours means one of each"
        },
        "math": "\\binom{6}{1}\\binom{7}{1}=6\\times7=42",
        "zh": "從六粒紅糖中選一粒，再從七粒綠糖中選一粒，兩個選擇同時完成所以相乘。",
        "en": "Choose one of six red beans and one of seven green beans. Both choices are required, so multiply."
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 計算不同色機率",
         "en": "Step 7 · (b) Calculate the different-colour probability"
        },
        "math": "\\frac{42}{78}\n=\\frac{7}{13}",
        "zh": "四十二組有利選擇除以七十八組；兩問的機率相加應等於一，可用作檢查。分子分母同除以 $6$，約至最簡。",
        "en": "Divide the 42 favourable pairs by 78. The two answers should sum to one, providing a check. Divide numerator and denominator by 6 to simplify.",
        "highlight": [
         "\\frac{6}{13}",
         "\\frac{7}{13}"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "只有兩種顏色且選兩粒時，同色與異色互為補集。",
       "en": "With two colours and two selections, same colour and different colours are complementary."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "異色逐次抽取可分紅綠或綠紅，機率為十三分之六乘十二分之七，加十三分之七乘十二分之六，得十三分之七。",
        "en": "Different colours can be red then green or green then red: (6/13)(7/12)+(7/13)(6/12)=7/13."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en08-q5",
     "type": "long",
     "kind": "long",
     "topic": "en08",
     "unit": 0,
     "subtopic": "probability",
     "difficulty": 1,
     "code": "REV3-Q5",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 3 Q5",
     "stem": {
      "en": "A bag contains 3 Chinese books, 5 English books and 6 Mathematics books. 2 books are selected at the same time. Find the probability that"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "2 Mathematics books are selected"
      },
      {
       "label": "(b)",
       "en": "no Mathematics book is selected."
      }
     ],
     "review": null,
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "\\frac{15}{91}",
        "input": "15/91"
       },
       {
        "part": "(b)",
        "math": "\\frac{4}{13}",
        "input": "4/13"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先把三類書全部計入總數",
         "en": "Step 1 · Include all three book types in the total"
        },
        "math": "\\binom{14}{2}=\\frac{14!}{2!12!}\n=91",
        "zh": "三本中文、五本英文、六本數學共十四本。全部兩書組合是分母，沒有種類限制。",
        "en": "There are 3+5+6=14 books. The denominator counts all pairs without any subject restriction."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 兩本全是數學書",
         "en": "Step 2 · (a) Choose two Mathematics books"
        },
        "math": "\\binom{6}{2}=\\frac{6!}{2!4!}\n=15",
        "zh": "有利情況只能從六本數學書中選兩本，得到十五組。",
        "en": "Favourable pairs choose both books from the six Mathematics books, giving fifteen pairs."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 有利組合除以總組合",
         "en": "Step 3 · (a) Divide favourable pairs by all pairs"
        },
        "math": "\\frac{15}{91}",
        "zh": "用十五除以九十一，這個分數已不能再約簡。",
        "en": "Divide fifteen by 91; the fraction is already in lowest terms."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 先合併所有非數學書",
         "en": "Step 4 · (b) Pool all non-Mathematics books"
        },
        "math": "3+5=8",
        "zh": "沒有數學書表示兩本可來自中文或英文，包括一中一英，所以先把這八本合成一組。",
        "en": "No Mathematics book allows Chinese, English or a mixed pair. Pool the eight non-Mathematics books before choosing."
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 從八本非數學書中選兩本",
         "en": "Step 5 · (b) Choose two of the eight other books"
        },
        "math": "\\binom{8}{2}=\\frac{8!}{2!6!}\n=28",
        "zh": "從八本中選兩本，會自動包括兩中、兩英和一中一英，不會漏計。",
        "en": "Choosing any two from these eight automatically includes two Chinese, two English and mixed pairs."
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 分母仍計所有書",
         "en": "Step 6 · (b) Keep all books in the denominator"
        },
        "math": "\\frac{28}{91}\n=\\frac{4}{13}",
        "zh": "分子二十八只計沒有數學書的組合，分母九十一仍包括所有可能兩書組合。分子分母同除以 $7$，約至最簡。",
        "en": "The numerator 28 counts pairs without Mathematics, while the denominator 91 still includes all possible pairs. Divide numerator and denominator by 7 to simplify.",
        "highlight": [
         "\\frac{15}{91}",
         "\\frac{4}{13}"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "「沒有數學書」也包括一中一英，不只是兩中或兩英。",
       "en": "\"No Mathematics book\" includes mixed Chinese-English pairs as well as two of one type."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "沒有數學書的逐次機率為十四分之八乘十三分之七，約簡成十三分之四，與組合方法一致。",
        "en": "Sequential selection gives probability (8/14)(7/13)=4/13 for no Mathematics book, agreeing with the combination method."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en08-q6",
     "type": "long",
     "kind": "long",
     "topic": "en08",
     "unit": 0,
     "subtopic": "probability",
     "difficulty": 1,
     "code": "REV3-Q6",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 3 Q6",
     "stem": {
      "en": "Michael’s smartphone password consists of 4 different digits from 0 to 9 inclusive."
     },
     "parts": [
      {
       "label": "(a)",
       "en": "How many different passwords are there?"
      },
      {
       "label": "(b)",
       "en": "If Michael forgets his password, find the probability that he unlocks it at the first trial."
      }
     ],
     "review": null,
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "5040",
        "input": "5040"
       },
       {
        "part": "(b)",
        "math": "\\frac{1}{5040}",
        "input": "1/5040"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 首位零也可以使用",
         "en": "Step 1 · (a) Zero is allowed in the first position"
        },
        "math": "10\\text{ choices for the first digit}",
        "zh": "題目說密碼而不是四位整數，零可以開頭。零至九共十個數字，首位有十種選擇。",
        "en": "This is a password, not a four-digit integer, so a leading zero is valid. Digits 0 through 9 give ten choices for the first position."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 數字不同，逐位扣除已用數字",
         "en": "Step 2 · (a) Remove used digits at each position"
        },
        "math": "10\\times9\\times8\\times7",
        "zh": "每用一個數字便不能再用，後三位分別只剩九、八、七個選擇；位置不同，要相乘。",
        "en": "Digits cannot repeat, leaving nine, eight and seven choices for the later positions. Positions matter, so multiply."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 計算有效密碼總數",
         "en": "Step 3 · (a) Calculate the number of valid passwords"
        },
        "math": "P(10,4)=5040",
        "zh": "四位數字的有次序選擇共有五千零四十種，這也是下一問等可能猜測的總數。",
        "en": "There are 5040 ordered choices of four distinct digits. This is the total number of equally likely guesses used in part (b)."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 只有一個密碼正確",
         "en": "Step 4 · (b) Only one password is correct"
        },
        "math": "N(\\text{correct})=1",
        "zh": "假設在所有有效密碼中隨機猜一次，真正的密碼只有一個，因此有利結果數是一。",
        "en": "Assuming a uniform random guess among valid passwords, exactly one password is correct, so there is one favourable outcome."
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 計算首次猜中的機率",
         "en": "Step 5 · (b) Calculate the first-guess probability"
        },
        "math": "\\frac{1}{5040}",
        "zh": "一個正確結果除以五千零四十個等可能猜測，得到首次成功的機率。",
        "en": "Divide the one correct outcome by the 5040 equally likely guesses to obtain the first-trial success probability.",
        "highlight": [
         "5040",
         "\\frac{1}{5040}"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "密碼容許零開頭，和四位整數的首位限制不同。",
       "en": "A password can begin with zero; it does not have the leading-digit restriction of a four-digit integer."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "四位密碼依次猜中的機率是十分之一乘九分之一乘八分之一乘七分之一，乘積為五千零四十分之一。",
        "en": "Guessing each successive distinct digit correctly has probability (1/10)(1/9)(1/8)(1/7)=1/5040."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en08-q7",
     "type": "long",
     "kind": "long",
     "topic": "en08",
     "unit": 0,
     "subtopic": "probability",
     "difficulty": 1,
     "code": "REV3-Q7",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 3 Q7",
     "stem": {
      "en": "Mary and 5 other students take turns to perform."
     },
     "parts": [
      {
       "label": "(a)",
       "en": "How many different performance orders are there?"
      },
      {
       "label": "(b)",
       "en": "Find the probability that Mary is the last performer."
      }
     ],
     "review": null,
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "720",
        "input": "720"
       },
       {
        "part": "(b)",
        "math": "\\frac{1}{6}",
        "input": "1/6"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 確認總共有六名學生",
         "en": "Step 1 · (a) Identify all six performers"
        },
        "math": "1+5=6",
        "zh": "Mary 加另外五名學生，總共六人。每人不同，交換表演位置便產生不同次序。",
        "en": "Mary and five others make six distinct performers. Swapping performance positions creates a different order."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 排列六名學生",
         "en": "Step 2 · (a) Arrange the six students"
        },
        "math": "6!=6\\times5\\times4\\times3\\times2\\times1\n=720",
        "zh": "六人每人表演一次，所有表演次序就是六個不同物件的全排列。",
        "en": "Each student performs once, so all performance orders are permutations of six distinct people."
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 固定 Mary 最後再排其餘人",
         "en": "Step 3 · (b) Fix Mary last and arrange the others"
        },
        "math": "5!=5\\times4\\times3\\times2\\times1\n=120",
        "zh": "把最後一位留給 Mary，其餘五人可任意排在前五位，因此有五階乘種有利次序。",
        "en": "Reserve the last position for Mary. The other five students can fill the first five positions in 5! favourable orders."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 有利次序除以全部次序",
         "en": "Step 4 · (b) Divide favourable orders by all orders"
        },
        "math": "\\frac{120}{720}\n=\\frac{1}{6}",
        "zh": "Mary 最後有一百二十種次序，全部共有七百二十種。分子分母同除以 $120$，約至最簡。",
        "en": "There are 120 orders with Mary last out of 720 orders in total. Divide numerator and denominator by 120 to simplify.",
        "highlight": [
         "720",
         "\\frac{1}{6}"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "指定一個人站在固定位置，其餘人仍可任意排列。",
       "en": "Fix the named person in the required position and freely arrange the others."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "由對稱性，Mary 在六個表演位置的機會相同，最後一位只是其中一個位置，所以機率是六分之一。",
        "en": "By symmetry, Mary is equally likely to occupy each of the six performance positions, so the last position has probability 1/6."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en08-q8",
     "type": "long",
     "kind": "long",
     "topic": "en08",
     "unit": 0,
     "subtopic": "probability",
     "difficulty": 1,
     "code": "REV3-Q8",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 3 Q8",
     "stem": {
      "en": "3 boys and 5 girls sit randomly in a row."
     },
     "parts": [
      {
       "label": "(a)",
       "en": "How many arrangements are there if all boys sit together?"
      },
      {
       "label": "(b)",
       "en": "Find the probability that all boys sit together."
      }
     ],
     "review": null,
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "4320",
        "input": "4320"
       },
       {
        "part": "(b)",
        "math": "\\frac{3}{28}",
        "input": "3/28"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 三名男生綑成一個單位",
         "en": "Step 1 · (a) Make the boys one block"
        },
        "math": "1+5=6\\text{ units}",
        "zh": "要求所有男生坐在一起，把三名男生暫作一塊，加五名女生共六個單位。",
        "en": "All boys must sit together. Treat the three boys as one block alongside five girls, giving six units."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 排列塊與五名女生",
         "en": "Step 2 · (a) Arrange the block and five girls"
        },
        "math": "6!=6\\times5\\times4\\times3\\times2\\times1\n=720",
        "zh": "六個單位可任意排列，男生塊在排中的哪個位置也包括在六階乘內。",
        "en": "Arrange the six units freely. The block position among the girls is included in the 6! orders."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 再計男生塊內次序",
         "en": "Step 3 · (a) Count the order inside the boys block"
        },
        "math": "3!=3\\times2\\times1\n=6",
        "zh": "三名男生不同，塊內也有三階乘種次序，不能把他們當成一個不可改變的物件。",
        "en": "The boys are distinct, so their block has 3! internal orders. Do not treat its internal order as fixed."
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 把兩層排列相乘",
         "en": "Step 4 · (a) Multiply the two levels of ordering"
        },
        "math": "720\\times6=4320",
        "zh": "每種六單位次序都可以配六種男生內部次序，所以有利排列共有四千三百二十種。",
        "en": "Each six-unit order pairs with six internal boy orders, giving 4320 favourable arrangements."
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 計算不受限制的總排列",
         "en": "Step 5 · (b) Count unrestricted arrangements"
        },
        "math": "8!=8\\times7\\times6\\times5\\times4\\times3\\times2\\times1\n=40320",
        "zh": "求機率時分母必須是沒有坐一起限制的八人全排列，而不是第一問的有利排列。",
        "en": "For probability, the denominator must count all eight-person arrangements without the together restriction."
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 有利排列除以總排列",
         "en": "Step 6 · (b) Divide favourable arrangements by all arrangements"
        },
        "math": "\\frac{4320}{40320}\n=\\frac{3}{28}",
        "zh": "把第一問四千三百二十種除以全部四萬零三百二十種。分子分母同除以 $1440$，約至最簡。",
        "en": "Divide the 4320 arrangements from part (a) by all 40320 possible arrangements. Divide numerator and denominator by 1440 to simplify.",
        "highlight": [
         "4320",
         "\\frac{3}{28}"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "綑綁法要同時計算「塊的排列」和「塊內排列」。",
       "en": "The block method must count both the arrangement of units and the order within the block."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "八個位置中選三個作男生位置共有五十六組，三個連續位置可以由第一至第六個位置開始，共六組；六除五十六是二十八分之三。",
        "en": "Choose the three boy positions in C(8,3)=56 ways. Three consecutive positions have six possible starting positions, giving 6/56=3/28."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en08-q9",
     "type": "long",
     "kind": "short",
     "topic": "en08",
     "unit": 0,
     "subtopic": "probability",
     "difficulty": 2,
     "code": "REV3-Q9",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 3 Q9",
     "stem": {
      "en": "3 cats and 4 dogs are arranged randomly in a queue. Find the probability that no cats are next to each other."
     },
     "parts": [],
     "review": null,
     "revision": {
      "answers": [
       {
        "part": "",
        "math": "\\frac{2}{7}",
        "input": "2/7"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先排列四隻狗作分隔",
         "en": "Step 1 · Arrange the four dogs as separators"
        },
        "math": "4!=4\\times3\\times2\\times1\n=24",
        "zh": "每隻動物視為不同個體。先排四隻狗，之後把貓插入空位來避免貓相鄰。",
        "en": "Treat individual animals as distinct. Arrange the four dogs first, then insert cats into gaps to prevent adjacent cats."
       },
       {
        "title": {
         "zh": "第 2 步 · 四隻狗前後共有五個空位",
         "en": "Step 2 · Identify all five gaps"
        },
        "math": "4+1=5\\text{ gaps}",
        "zh": "三個中間空位加最前和最後兩個，共五格。要貓互不相鄰，每個空位最多放一隻貓。",
        "en": "The three interior gaps and two end gaps make five. To keep cats apart, place at most one cat in each gap."
       },
       {
        "title": {
         "zh": "第 3 步 · 選出三個放貓的空位",
         "en": "Step 3 · Choose three gaps for the cats"
        },
        "math": "\\binom{5}{3}=\\frac{5!}{3!2!}\n=10",
        "zh": "從五格選三格不分選取次序，用五選三；這一步尚未決定每隻貓放哪一格。",
        "en": "Choose three of the five gaps without ordering them. This does not yet assign individual cats to gaps."
       },
       {
        "title": {
         "zh": "第 4 步 · 把三隻不同的貓分配到空位",
         "en": "Step 4 · Assign the three distinct cats to the gaps"
        },
        "math": "3!=3\\times2\\times1\n=6",
        "zh": "三隻貓可在已選的三個空位互換，共三階乘種分配，不能漏掉。",
        "en": "The three distinct cats can be assigned to the chosen gaps in 3! ways; this factor must be included."
       },
       {
        "title": {
         "zh": "第 5 步 · 合計沒有貓相鄰的排列",
         "en": "Step 5 · Count all separated-cat arrangements"
        },
        "math": "24\\times10\\times6=1440",
        "zh": "狗的排列、空位選擇和貓的分配是三個連續選擇，把數目相乘。",
        "en": "Dog order, gap selection and cat assignment are three successive choices, so multiply their counts."
       },
       {
        "title": {
         "zh": "第 6 步 · 計算所有七隻動物的排列",
         "en": "Step 6 · Count all seven-animal arrangements"
        },
        "math": "7!=7\\times6\\times5\\times4\\times3\\times2\\times1\n=5040",
        "zh": "沒有任何限制時，七隻不同動物有七階乘種等可能排列，這是機率的分母。",
        "en": "Without restrictions the seven distinct animals have 7! equally likely arrangements, giving the probability denominator."
       },
       {
        "title": {
         "zh": "第 7 步 · 用有利排列除以全部排列",
         "en": "Step 7 · Divide favourable arrangements by all arrangements"
        },
        "math": "\\frac{1440}{5040}\n=\\frac{2}{7}",
        "zh": "一千四百四十種沒有貓相鄰的排列，除以全部五千零四十種。分子分母同除以 $720$，約至最簡。",
        "en": "Divide the 1440 arrangements with separated cats by all 5040 arrangements. Divide numerator and denominator by 720 to simplify.",
        "highlight": [
         "\\frac{2}{7}"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "插空法的空位數比先排的物件數多一，包括最前和最後。",
       "en": "The gap method has one more gap than the number of separating objects, including both ends."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "只看貓佔哪些位置，全部是七選三共三十五組；由四隻狗製造的五個空位選三個是十組，所以機率是十除三十五，即七分之二。",
        "en": "Ignoring internal orders, there are C(7,3)=35 cat-position patterns and C(5,3)=10 separated patterns, giving 10/35=2/7."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en08-q10",
     "type": "long",
     "kind": "long",
     "topic": "en08",
     "unit": 0,
     "subtopic": "probability",
     "difficulty": 2,
     "code": "REV3-Q10",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 3 Q10",
     "stem": {
      "en": "A bag contains 6 red balls and 12 blue balls. 4 balls are drawn at the same time. Find the probability that"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "at least 3 red balls are drawn"
      },
      {
       "label": "(b)",
       "en": "at least 2 blue balls are drawn."
      }
     ],
     "review": null,
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "\\frac{1}{12}",
        "input": "1/12"
       },
       {
        "part": "(b)",
        "math": "\\frac{11}{12}",
        "input": "11/12"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先計全部四球組合",
         "en": "Step 1 · Count all four-ball selections"
        },
        "math": "\\binom{18}{4}=\\frac{18!}{4!14!}\n=3060",
        "zh": "六紅十二藍共十八球，同時選四球不計次序，因此用十八選四作總數。",
        "en": "There are eighteen balls. Choose four simultaneously without order, so use C(18,4) for the total."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 至少三紅分成兩類",
         "en": "Step 2 · (a) Split at least three red into cases"
        },
        "math": "(3\\text{ red},1\\text{ blue})\n\\text{or }(4\\text{ red},0\\text{ blue})",
        "zh": "共只抽四球，所以至少三紅只可能三紅一藍或四紅零藍，沒有其他情況。",
        "en": "Only four balls are drawn, so at least three red means either three red and one blue or four red and no blue."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 計算三紅一藍",
         "en": "Step 3 · (a) Count three red and one blue"
        },
        "math": "\\binom{6}{3}=20,\\quad\\binom{12}{1}=12\n20\\times12=240",
        "zh": "先從六紅選三球，再從十二藍選一球；每組紅球可配任何一個藍球，所以相乘。",
        "en": "Choose three of six red balls and one of twelve blue balls. Each red selection can pair with any blue ball, so multiply."
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 計算四紅零藍",
         "en": "Step 4 · (a) Count four red and no blue"
        },
        "math": "\\binom{6}{4}=\\frac{6!}{4!2!}\n=15",
        "zh": "四球全紅，只需從六紅中選四球，不另外選藍球。",
        "en": "For four red and no blue, simply choose four of the six red balls."
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 把互斥情況相加",
         "en": "Step 5 · (a) Add the disjoint cases"
        },
        "math": "240+15=255",
        "zh": "三紅一藍和四紅互不重疊，因此把兩個有利組合數相加，得二百五十五組。",
        "en": "The three-red and four-red cases are disjoint, so add their counts to obtain 255 favourable selections."
       },
       {
        "title": {
         "zh": "第 6 步 · (a) 計算至少三紅的機率",
         "en": "Step 6 · (a) Calculate the at-least-three-red probability"
        },
        "math": "\\frac{255}{3060}\n=\\frac{1}{12}",
        "zh": "用二百五十五種有利組合除以全部三千零六十組。分子分母同除以 $255$，約至最簡。",
        "en": "Divide the 255 favourable selections by all 3060 selections. Divide numerator and denominator by 255 to simplify."
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 找出至少兩藍的補集",
         "en": "Step 7 · (b) Identify the complement of at least two blue"
        },
        "math": "0\\text{ or }1\\text{ blue}\n\\Leftrightarrow4\\text{ or }3\\text{ red}",
        "zh": "至少兩藍的相反條件是零藍或一藍，即四紅或三紅，正好是第一問已算的事件。",
        "en": "The complement of at least two blue is zero or one blue, meaning four or three red: exactly the event in part (a)."
       },
       {
        "title": {
         "zh": "第 8 步 · (b) 用一減去第一問機率",
         "en": "Step 8 · (b) Subtract part (a) from one"
        },
        "math": "1-\\frac{1}{12}\n=\\frac{12}{12}-\\frac{1}{12}\n=\\frac{11}{12}",
        "zh": "全部可能性機率是一，減去不符合至少兩藍的事件後，就得到所求機率。",
        "en": "The probability of all outcomes is one. Subtract the event failing the at-least-two-blue condition to obtain the required probability.",
        "highlight": [
         "\\frac{1}{12}",
         "\\frac{11}{12}"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "先確認補集的所有情況；本題兩問剛好互為補集。",
       "en": "Identify every case in the complement; here the two requested events are complementary."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "第二問可直接加二藍二紅、三藍一紅、四藍三類，組合數為九百九十、一千三百二十、四百九十五，合共二千八百零五，除三千零六十得十二分之十一。",
        "en": "Directly count two blue and two red, three blue and one red, or four blue: 990+1320+495=2805. Dividing by 3060 gives 11/12."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en08-q11",
     "type": "long",
     "kind": "long",
     "topic": "en08",
     "unit": 0,
     "subtopic": "probability",
     "difficulty": 2,
     "code": "REV3-Q11",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 3 Q11 · Extension — Home practice",
     "stem": {
      "en": "There are 16 boys and 14 girls in a class. 5 students are selected to form a rock band. Find the probability that the band consists of"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "boys only"
      },
      {
       "label": "(b)",
       "en": "at least 1 boy and 1 girl."
      }
     ],
     "review": null,
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "\\frac{8}{261}",
        "input": "8/261"
       },
       {
        "part": "(b)",
        "math": "\\frac{748}{783}",
        "input": "748/783"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先計全班所有五人組",
         "en": "Step 1 · Count all five-person groups in the class"
        },
        "math": "\\binom{30}{5}=\\frac{30!}{5!25!}\n=142506",
        "zh": "十六男十四女共三十人，選五人組樂隊不指定職位或次序，所以用組合。",
        "en": "There are thirty students. Choose a five-person band without assigned roles or order, so use combinations."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 計算全男生的樂隊",
         "en": "Step 2 · (a) Count all-boy bands"
        },
        "math": "\\binom{16}{5}=\\frac{16!}{5!11!}\n=4368",
        "zh": "五名全是男生，就從十六名男生中選五名；這是有利結果而不是全部結果。",
        "en": "For an all-boy band, choose five from the sixteen boys. This counts favourable groups, not the whole sample space."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 計算全男生的機率",
         "en": "Step 3 · (a) Calculate the all-boy probability"
        },
        "math": "\\frac{4368}{142506}\n=\\frac{8}{261}",
        "zh": "四千三百六十八組全男生樂隊除以全班所有十四萬二千五百零六組。分子分母同除以 $546$，約至最簡。",
        "en": "Divide the 4368 all-boy bands by all 142506 five-person bands in the class. Divide numerator and denominator by 546 to simplify."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 同時有男女的相反情況",
         "en": "Step 4 · (b) Identify the cases with only one gender"
        },
        "math": "\\text{not both genders}\n\\Leftrightarrow\\text{all boys or all girls}",
        "zh": "至少一男一女的相反情況是全男或全女，兩類都要扣除；不是只扣全男。",
        "en": "The complement of at least one boy and one girl is all boys or all girls. Both cases must be removed."
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 計算全女生的樂隊",
         "en": "Step 5 · (b) Count all-girl bands"
        },
        "math": "\\binom{14}{5}=\\frac{14!}{5!9!}\n=2002",
        "zh": "全女生樂隊從十四名女生中選五名，這類和全男生樂隊互不重疊。",
        "en": "Choose five of the fourteen girls for an all-girl band. This case is disjoint from an all-boy band."
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 扣除兩類不符合的組合",
         "en": "Step 6 · (b) Remove both unwanted group types"
        },
        "math": "142506-4368-2002=136136",
        "zh": "從全部五人組扣除全男和全女，餘下十三萬六千一百三十六組都同時有男有女。",
        "en": "Subtract all-boy and all-girl bands from all groups, leaving 136136 bands containing both genders."
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 計算混合性別的機率",
         "en": "Step 7 · (b) Calculate the mixed-gender probability"
        },
        "math": "\\frac{136136}{142506}\n=\\frac{748}{783}",
        "zh": "把有男有女的組合數除以原來的總樣本數，分母不會因扣除補集而改變。分子分母同除以 $182$，約至最簡。",
        "en": "Divide the mixed-gender count by the original sample-space size. Removing unwanted cases does not change the denominator. Divide numerator and denominator by 182 to simplify.",
        "highlight": [
         "\\frac{8}{261}",
         "\\frac{748}{783}"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "「至少一男一女」要排除兩個單一性別的情況。",
       "en": "For \"at least one boy and one girl\", exclude both single-gender cases."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "全男的四千三百六十八組加全女的二千零二組，共六千三百七十組；從十四萬二千五百零六組扣除，再除總數，約簡為七百八十三分之七百四十八。",
        "en": "All-boy and all-girl groups number 4368+2002=6370. Subtract from 142506 and divide by 142506 to obtain 748/783."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en08-q12",
     "type": "long",
     "kind": "long",
     "topic": "en08",
     "unit": 0,
     "subtopic": "probability",
     "difficulty": 2,
     "code": "REV3-Q12",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 3 Q12 · Extension — Home practice",
     "stem": {
      "en": "A bag contains 12 red marbles, 5 yellow marbles and 8 green marbles. 6 marbles are selected at the same time. Find the probability that"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "6 marbles of the same colour are selected"
      },
      {
       "label": "(b)",
       "en": "at least 2 marbles of different colours are selected."
      }
     ],
     "review": null,
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "\\frac{34}{6325}",
        "input": "34/6325"
       },
       {
        "part": "(b)",
        "math": "\\frac{6291}{6325}",
        "input": "6291/6325"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先計所有六粒珠的選法",
         "en": "Step 1 · Count all six-marble selections"
        },
        "math": "\\binom{25}{6}=\\frac{25!}{6!19!}\n=177100",
        "zh": "十二紅、五黃、八綠共二十五粒。同時選六粒不分次序，所以全部等可能組合用二十五選六。",
        "en": "There are 12+5+8=25 marbles. Simultaneous selection is unordered, so C(25,6) counts all equally likely outcomes."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 逐種檢查能否選六粒",
         "en": "Step 2 · (a) Check every colour for six available marbles"
        },
        "math": "12\\ge6,\\quad5<6,\\quad8\\ge6",
        "zh": "紅色和綠色都足夠選六粒，黃色只有五粒不夠。原答案漏算全綠，這裡必須包括。",
        "en": "Red and green both have at least six marbles, while yellow has only five. The supplied key omitted the possible all-green case."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 計算六粒全紅",
         "en": "Step 3 · (a) Count all-red selections"
        },
        "math": "\\binom{12}{6}=\\frac{12!}{6!6!}\n=924",
        "zh": "六粒全紅，從十二粒紅珠中選六粒，得到九百二十四組。",
        "en": "For all red, choose six of the twelve red marbles, giving 924 selections."
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 計算六粒全綠",
         "en": "Step 4 · (a) Count all-green selections"
        },
        "math": "\\binom{8}{6}=\\frac{8!}{6!2!}\n=28",
        "zh": "六粒全綠，從八粒綠珠中選六粒，得到二十八組；不能因為不是紅色就略過。",
        "en": "For all green, choose six of the eight green marbles, giving 28 selections. This valid same-colour case must be counted."
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 把所有可行同色情況相加",
         "en": "Step 5 · (a) Add every feasible same-colour case"
        },
        "math": "924+28=952",
        "zh": "全紅和全綠互不重疊，黃色不可能，所以同色有利組合合共九百五十二組。",
        "en": "All-red and all-green selections are disjoint and all-yellow is impossible, giving 952 favourable selections altogether."
       },
       {
        "title": {
         "zh": "第 6 步 · (a) 計算並約簡同色機率",
         "en": "Step 6 · (a) Calculate and simplify the same-colour probability"
        },
        "math": "\\frac{952}{177100}\n=\\frac{34}{6325}",
        "zh": "分子要用更正後的九百五十二，分母仍是全部十七萬七千一百組。分子分母同除以 $28$，約至最簡。",
        "en": "Use the corrected numerator 952 and keep the denominator 177100 for all possible selections. Divide numerator and denominator by 28 to simplify."
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 把題目翻成至少兩種顏色",
         "en": "Step 7 · (b) Interpret the wording as at least two colours"
        },
        "math": "\\text{at least 2 colours}\n\\Leftrightarrow\\text{not all one colour}",
        "zh": "至少兩粒顏色不同表示六粒之中有至少兩種顏色，包含兩色或三色；相反條件只有全部同色。",
        "en": "At least two differently coloured marbles means the six include at least two colours, allowing two or three colours. The complement is all one colour."
       },
       {
        "title": {
         "zh": "第 8 步 · (b) 用補集計算",
         "en": "Step 8 · (b) Use the complement"
        },
        "math": "1-\\frac{34}{6325}\n=\\frac{6325}{6325}-\\frac{34}{6325}\n=\\frac{6291}{6325}",
        "zh": "用一減去更正後的第一問機率，先把一寫成相同分母，再相減分子。",
        "en": "Subtract the corrected probability in part (a) from one. Write one with denominator 6325, then subtract the numerators.",
        "highlight": [
         "\\frac{34}{6325}",
         "\\frac{6291}{6325}"
        ]
       }
      ],
      "traps": [
       {
        "label": "原答案更正：漏算全綠",
        "labelEn": "Correction to the supplied answer key",
        "zh": "原答案只計全紅，但八粒綠珠也能選出六粒。第一問應為 $\\frac{34}{6325}$，第二問應為 $\\frac{6291}{6325}$。",
        "en": "The supplied key counts only all-red selections, although eight green marbles also allow six to be chosen. The corrected answers are $\\frac{34}{6325}$ and $\\frac{6291}{6325}$."
       }
      ],
      "tip": {
       "zh": "每種顏色都要檢查是否足夠選六粒；紅色與綠色都足夠。",
       "en": "Check every colour for at least six available marbles; both red and green qualify."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "全紅的九百二十四組與全綠的二十八組互斥，合共九百五十二組。不同色共有十七萬七千一百減九百五十二等於十七萬六千一百四十八組，除總數得六千三百二十五分之六千二百九十一。",
        "en": "All-red and all-green selections are disjoint: 924+28=952. Mixed-colour selections number 177100-952=176148, giving 176148/177100=6291/6325."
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
  "long": 12,
  "cards": 5,
  "pages": 0
 }
};
