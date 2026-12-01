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
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "\\binom{8}{3}=56",
        "zh": "八瓶飲品同時選三瓶，不計抽取次序，所以樣本總數用組合。",
        "en": "Choose three of the eight bottles simultaneously; order does not matter, so count combinations."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "P(\\text{3 soft drinks})=\\frac{\\binom{3}{3}}{56}\n=\\frac{1}{56}",
        "zh": "三瓶全是汽水只有一組選法，再除以五十六組等可能的選擇。",
        "en": "There is only one way to choose all three soft drinks; divide by the 56 equally likely selections."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "P(\\text{3 tea})=\\frac{\\binom{5}{3}}{56}\n=\\frac{10}{56}=\\frac{5}{28}",
        "zh": "從五瓶茶中選三瓶有十組，分母仍用全部八瓶中選三瓶。",
        "en": "Choose three of the five tea bottles in ten ways; the denominator still counts all selections from eight bottles.",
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
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "\\binom{12}{2}=66",
        "zh": "七個籃球和五個足球共十二個球，同時選兩個共有六十六組。",
        "en": "There are twelve balls altogether and 66 unordered pairs."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "P(\\text{2 basketballs})=\\frac{\\binom{7}{2}}{66}\n=\\frac{21}{66}=\\frac{7}{22}",
        "zh": "兩個都是籃球，從七個籃球中選兩個作為有利情況。",
        "en": "For two basketballs, count pairs chosen from the seven basketballs."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "P(\\text{2 footballs})=\\frac{\\binom{5}{2}}{66}\n=\\frac{10}{66}=\\frac{5}{33}",
        "zh": "兩個都是足球，從五個足球中選兩個，分母保持不變。",
        "en": "For two footballs, choose a pair from the five footballs with the same denominator."
       },
       {
        "title": {
         "zh": "第 4 步 · 逐步推算",
         "en": "Step 4 · Work through the calculation"
        },
        "math": "P(\\text{same kind})=\\frac{21+10}{66}\n=\\frac{31}{66}",
        "zh": "同類包括全籃球或全足球，兩種情況不可能同時發生，所以相加。",
        "en": "Same kind means two basketballs or two footballs; the disjoint cases can be added.",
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
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "\\binom{14}{4}=1001",
        "zh": "六名男生和八名女生共十四人，四人組共有一千零一種。",
        "en": "There are fourteen people altogether, giving 1001 equally likely groups of four."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "P(\\text{4 boys})=\\frac{\\binom{6}{4}}{1001}\n=\\frac{15}{1001}",
        "zh": "四名全是男生，從六名男生中選四名作為有利組合。",
        "en": "For an all-boy group, choose four of the six boys."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "P(\\text{same gender})=\\frac{15+\\binom{8}{4}}{1001}\n=\\frac{85}{1001}",
        "zh": "同一性別可以全是男生或全是女生，女生的七十組也必須包括。",
        "en": "Same gender includes all boys or all girls; include the seventy all-girl groups as well.",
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
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "\\binom{13}{2}=78",
        "zh": "十三粒糖中選兩粒不計次序，全部等可能組合共有七十八組。",
        "en": "There are 78 unordered selections of two beans from thirteen."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "P(\\text{same colour})=\\frac{\\binom{6}{2}+\\binom{7}{2}}{78}\n=\\frac{36}{78}=\\frac{6}{13}",
        "zh": "同色可以兩紅或兩綠，分別計組合後相加。",
        "en": "Same colour means two red or two green; count each disjoint case and add."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "P(\\text{different colours})=\\frac{6\\times7}{78}\n=\\frac{7}{13}",
        "zh": "不同色就是一紅一綠，選紅和選綠相乘；也可用一減第一問核對。",
        "en": "Different colours means one red and one green, so multiply their counts; check by complementing part (a).",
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
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "\\binom{14}{2}=91",
        "zh": "三本中文書、五本英文書和六本數學書共十四本，任選兩本。",
        "en": "There are fourteen books altogether; the sample space consists of all 91 pairs."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "P(\\text{2 Maths})=\\frac{\\binom{6}{2}}{91}\n=\\frac{15}{91}",
        "zh": "從六本數學書中選兩本，得到十五組有利選擇。",
        "en": "Choose two of the six Mathematics books to obtain fifteen favourable pairs."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "P(\\text{no Maths})=\\frac{\\binom{8}{2}}{91}\n=\\frac{28}{91}=\\frac{4}{13}",
        "zh": "沒有數學書表示兩本都從八本非數學書中選，中文加英文先合在一起。",
        "en": "No Mathematics book means choose both from the eight non-Mathematics books, combining Chinese and English first.",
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
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "P(10,4)=10\\times9\\times8\\times7\n=5040",
        "zh": "密碼由四個不同數字依次組成，首位可以是零，因此首位有十個選擇。",
        "en": "The password has four different ordered digits. Leading zero is allowed, so there are ten choices for the first digit."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "P(\\text{correct first trial})=\\frac{1}{5040}",
        "zh": "假設每個有效密碼等可能被猜中，只有一個正確密碼，所以分子是一。",
        "en": "Assuming a uniform guess among valid passwords, exactly one of the 5040 passwords is correct.",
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
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "6!=720",
        "zh": "Mary 加其餘五人共六名不同學生，表演次序共有六階乘種。",
        "en": "Mary and the other five students are six distinct performers, giving 6! orders."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "P(\\text{Mary last})=\\frac{5!}{6!}\n=\\frac{1}{6}",
        "zh": "固定 Mary 在最後一位，另外五人任意排列，再除以所有表演次序。",
        "en": "Fix Mary in the last position and arrange the other five students, then divide by all possible orders.",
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
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "6!\\times3!=4320",
        "zh": "把三名男生視作一整塊，連五名女生共六個單位；塊內男生也可互換位置。",
        "en": "Treat the three boys as one block with five girls, giving six units; also arrange the boys within their block."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "8!=40320",
        "zh": "不加限制時，八名不同學生在一排共有八階乘種等可能排列。",
        "en": "Without restrictions, the eight distinct students have 8! equally likely arrangements."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "P(\\text{boys together})=\\frac{4320}{40320}\n=\\frac{3}{28}",
        "zh": "有利排列數除以全部排列數，最後把分數約至最簡。",
        "en": "Divide the favourable arrangements by all arrangements and simplify the fraction.",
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
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "4!=24",
        "zh": "把每隻動物視作不同個體，先安排四隻狗，作為分隔貓的骨架。",
        "en": "Treat individual animals as distinct and arrange the four dogs first to separate the cats."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "\\binom{5}{3}\\times3!=60",
        "zh": "四隻狗前後及中間共有五個空位，選三個空位再排三隻貓，每格最多一隻。",
        "en": "The four dogs create five gaps. Choose three gaps and arrange the three cats, with at most one cat per gap."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "P(\\text{no adjacent cats})=\\frac{4!\\binom{5}{3}3!}{7!}\n=\\frac{1440}{5040}=\\frac{2}{7}",
        "zh": "有利排列是二十四乘六十，再除以七隻動物所有等可能排列。",
        "en": "Multiply the dog and cat counts, then divide by all equally likely arrangements of the seven animals.",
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
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "\\binom{18}{4}=3060",
        "zh": "十八個球同時選四個，總樣本數用組合而非排列。",
        "en": "Choose four balls simultaneously from eighteen; use combinations for the sample space."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "\\binom{6}{3}\\binom{12}{1}+\\binom{6}{4}=255",
        "zh": "至少三紅包含三紅一藍或四紅零藍，兩類互不重疊。",
        "en": "At least three red means three red and one blue, or four red and no blue; the cases are disjoint."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "P(\\text{at least 3 red})=\\frac{255}{3060}\n=\\frac{1}{12}",
        "zh": "把兩類有利組合合計，再除以全部三千零六十組。",
        "en": "Divide the combined favourable selections by all 3060 selections."
       },
       {
        "title": {
         "zh": "第 4 步 · 逐步推算",
         "en": "Step 4 · Work through the calculation"
        },
        "math": "P(\\text{at least 2 blue})=1-\\frac{255}{3060}\n=\\frac{11}{12}",
        "zh": "至少兩藍的補集是零藍或一藍，剛好等同第一問的至少三紅。",
        "en": "The complement of at least two blue is zero or one blue, exactly the at-least-three-red event in part (a).",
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
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "\\binom{30}{5}=142506",
        "zh": "三十名學生中選五人組樂隊，不指定職位或次序，所以使用組合。",
        "en": "Select five of the thirty students without assigning roles or order, so use combinations."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "P(\\text{all boys})=\\frac{\\binom{16}{5}}{142506}\n=\\frac{4368}{142506}=\\frac{8}{261}",
        "zh": "全男生從十六名男生中選五名，分母包括班上所有五人組。",
        "en": "Choose all five from the sixteen boys; the denominator includes every five-person group in the class."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "P(\\text{both genders})=1-\\frac{\\binom{16}{5}+\\binom{14}{5}}{142506}\n=\\frac{748}{783}",
        "zh": "至少一男一女的補集是全男生或全女生，兩種情況都要扣除。",
        "en": "The complement of having both genders is all boys or all girls; subtract both disjoint cases.",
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
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 逐步推算",
         "en": "Step 1 · Work through the calculation"
        },
        "math": "\\binom{25}{6}=177100",
        "zh": "共有二十五粒珠，同時選六粒，所以總樣本數是二十五選六。",
        "en": "There are twenty-five marbles altogether; the sample space is all six-marble combinations."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "\\binom{12}{6}+\\binom{8}{6}=924+28=952",
        "zh": "六粒同色可以全紅或全綠。黃色只有五粒不能選六粒，但綠色有八粒，必須計算。",
        "en": "Six of one colour can be all red or all green. Five yellow marbles are insufficient, but eight green marbles can supply six."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "P(\\text{same colour})=\\frac{952}{177100}\n=\\frac{34}{6325}",
        "zh": "原答案漏算全綠的二十八組；把紅色和綠色的有利組合相加後才除以總數。",
        "en": "The supplied key omitted the twenty-eight all-green selections. Include both red and green before dividing by the total."
       },
       {
        "title": {
         "zh": "第 4 步 · 逐步推算",
         "en": "Step 4 · Work through the calculation"
        },
        "math": "P(\\text{at least 2 colours})=1-\\frac{34}{6325}\n=\\frac{6291}{6325}",
        "zh": "至少有兩種顏色是六粒全同色的補集，因此用一減去更正後的第一問機率。",
        "en": "Having at least two colours is the complement of all six being the same colour; subtract the corrected result in part (a).",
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
