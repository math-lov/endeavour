// 自動生成，請勿手改（來源：data/learn/；重新生成：python tools/make_learn_data.py）
window.LEARN_TOPIC_EN07 = {
 "id": "en07",
 "stage": 1,
 "unit": 0,
 "subtopic": "permutations-combinations",
 "source": "S.5 Mathematics Revision Worksheet · Chapter 2 — Permutation and combination",
 "name": {
  "zh": "溫習 2 · 排列與組合",
  "en": "Revision 2 · Permutation and combination"
 },
 "intro": {
  "zh": "14 題依照原工作紙排序：計數原理 → 排列、綑綁與插空 → 組合與補集。第 13–14 題是原檔的家課延伸題。原題沒有配分，題解以方法與推理為主。",
  "en": "The 14 questions follow the worksheet order: counting principles, permutations with blocks and gaps, and combinations with complements. Questions 13–14 are the original home-practice extension. The source gives no marks; solutions focus on method and reasoning."
 },
 "cmdHints": [
  {
   "en": "select / select and arrange",
   "zh": "只選用組合；選完排序用排列"
  },
  {
   "en": "sit together",
   "zh": "綑成一塊，另計塊內排列"
  },
  {
   "en": "do not sit next to each other",
   "zh": "指定的人互不相鄰，用插空法"
  },
  {
   "en": "at most 1 girl",
   "zh": "包括零名或一名女生"
  },
  {
   "en": "at least 2 boys",
   "zh": "總數扣除零名和一名男生"
  },
  {
   "en": "the first digit and the last digit are even",
   "zh": "先填首末位，再排其餘數字"
  }
 ],
 "lessons": [
  {
   "id": "en07-1",
   "title": {
    "zh": "溫習 2（14 題，含家課延伸）",
    "en": "Revision 2 (14 questions, including home practice)"
   },
   "cards": [
    {
     "id": "en7-c1",
     "topic": "en07",
     "title": {
      "zh": "加法與乘法原理：先看選擇如何組合",
      "en": "Addition and multiplication principles"
     },
     "body": {
      "zh": "同時完成兩項選擇，每個第一項都可配每個第二項，便把數目相乘。只選其中一項而兩類互不重疊，便相加；有重疊時要減去重複。\n{{math:0}}\n{{math:1}}",
      "en": "Multiply when each first choice can be paired with every second choice. Add for disjoint alternatives. If the alternatives overlap, subtract the double-counted choices.\n{{math:0}}\n{{math:1}}"
     },
     "math": [
      "8\\times6=48,\\qquad8+6=14",
      "4+13-1=16"
     ],
     "vocab": [
      {
       "en": "counting principle",
       "zh": "計數原理"
      },
      {
       "en": "overlap",
       "zh": "重疊部分"
      }
     ],
     "warn": {
      "zh": "卡牌「七或紅心」有一張紅心七重疊，不能直接相加。",
      "en": "\"A seven or a heart\" includes the seven of hearts in both counts, so do not simply add."
     }
    },
    {
     "id": "en7-c2",
     "topic": "en07",
     "title": {
      "zh": "次序有分別用排列，沒分別用組合",
      "en": "Permutations or combinations?"
     },
     "body": {
      "zh": "同一批物件交換位置或分給不同的人，若變成另一個結果便用排列。只選出一組而不分職位或次序便用組合。\n{{math:0}}\n{{math:1}}",
      "en": "Use permutations if reordering the same objects or assigning them to different recipients changes the outcome. Use combinations for an unordered group with no assigned roles.\n{{math:0}}\n{{math:1}}"
     },
     "math": [
      "P(n,r)=\\frac{n!}{(n-r)!}",
      "\\binom{n}{r}=\\frac{n!}{r!(n-r)!}"
     ],
     "vocab": [
      {
       "en": "permutation",
       "zh": "排列"
      },
      {
       "en": "combination",
       "zh": "組合"
      },
      {
       "en": "factorial",
       "zh": "階乘"
      }
     ],
     "warn": {
      "zh": "分禮物給指定嘉賓有分配次序；選委員會而無職位就不計次序。",
      "en": "Assigning gifts to named guests is ordered; choosing a committee without roles is unordered."
     }
    },
    {
     "id": "en7-c3",
     "topic": "en07",
     "title": {
      "zh": "坐在一起：綑綁法；互不相鄰：插空法",
      "en": "Blocks for together; gaps for separation"
     },
     "body": {
      "zh": "必須坐在一起的一組，先綑成一個單位，再乘組內排列數。指定幾人互不相鄰時，先排其餘人，再把指定的人放入不同空位。\n{{math:0}}\n{{math:1}}",
      "en": "For people who must sit together, form a block and count its internal orders as well. For pairwise separation, arrange the others first and put the named people in different gaps.\n{{math:0}}\n{{math:1}}"
     },
     "math": [
      "\\text{3 together among 8}:\\quad6!\\times3!",
      "\\text{3 separated by 5 others}:\\quad5!\\times P(6,3)"
     ],
     "vocab": [
      {
       "en": "sit together",
       "zh": "坐在一起"
      },
      {
       "en": "gap",
       "zh": "空位"
      },
      {
       "en": "do not sit next to each other",
       "zh": "互不相鄰"
      }
     ],
     "warn": {
      "zh": "五個人排好有六個空位，最前和最後都要計；塊內排列也不可漏。",
      "en": "Five arranged people create six gaps, including both ends; never omit the order within a block."
     }
    },
    {
     "id": "en7-c4",
     "topic": "en07",
     "title": {
      "zh": "至少、最多：分類或使用補集",
      "en": "At least and at most: cases or complements"
     },
     "body": {
      "zh": "「最多一」包括零和一，可把兩類相加。「至少一」通常用總數減去零；「至少二」則要扣除零和一。\n{{math:0}}\n{{math:1}}",
      "en": "\"At most one\" includes zero and one, so add these cases. \"At least one\" is usually total minus none; \"at least two\" subtracts both zero and one.\n{{math:0}}\n{{math:1}}"
     },
     "math": [
      "N(\\text{at least 1})=N(\\text{total})-N(0)",
      "N(\\text{at least 2})\n=N(\\text{total})-N(0)-N(1)"
     ],
     "vocab": [
      {
       "en": "at least",
       "zh": "至少"
      },
      {
       "en": "at most",
       "zh": "最多"
      },
      {
       "en": "complement",
       "zh": "補集"
      }
     ],
     "warn": {
      "zh": "分類必須互不重疊而且涵蓋全部情況，否則會重複或漏計。",
      "en": "Cases must be disjoint and cover every intended outcome to avoid double-counting or omissions."
     }
    },
    {
     "id": "en7-c5",
     "topic": "en07",
     "title": {
      "zh": "有限制的位置先填，再完成其餘排列",
      "en": "Fill restricted positions first"
     },
     "body": {
      "zh": "密碼首末位有條件時，先安排這些位置，並在每一步扣除已用的數字。其餘位置再任意排列；同一數字不能重用。\n{{math:0}}",
      "en": "When the first and last digits are restricted, fill those positions first and remove each used digit from later choices. Then freely arrange the remaining digits without repetition.\n{{math:0}}"
     },
     "math": [
      "P(4,2)\\times7!=60480"
     ],
     "vocab": [
      {
       "en": "first digit",
       "zh": "首位數字"
      },
      {
       "en": "last digit",
       "zh": "末位數字"
      },
      {
       "en": "different digits",
       "zh": "不同數字"
      }
     ],
     "warn": {
      "zh": "首末位都有四個偶數可選，但首位用了一個後，末位只剩三個。",
      "en": "There are four even digits initially, but only three remain for the last position after filling the first."
     }
    }
   ],
   "long": [
    {
     "id": "eph-en07-q1",
     "type": "long",
     "kind": "long",
     "topic": "en07",
     "unit": 0,
     "subtopic": "permutations-combinations",
     "difficulty": 1,
     "code": "REV2-Q1",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 2 Q1",
     "stem": {
      "en": "There are 8 different Chinese books and 6 different English books on a bookshelf. Find the number of ways of selecting"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "a Chinese book and an English book"
      },
      {
       "label": "(b)",
       "en": "a Chinese book or an English book."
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
        "math": "8\\times6=48",
        "zh": "第一問要同時選一本中文書和一本英文書，每本中文書配六本英文書。",
        "en": "For part (a), each of the 8 Chinese books can be paired with any of the 6 English books."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "8+6=14",
        "zh": "第二問只選一本書，中文書和英文書是互不重疊的選擇，直接相加。",
        "en": "For part (b), choose just one book. Chinese and English choices are disjoint, so add them.",
        "highlight": [
         "48",
         "14"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "「and」配對通常相乘；互不重疊的「or」選擇相加。",
       "en": "Multiply for paired choices; add for disjoint alternative choices."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "列出八行、六欄的配對表共有四十八格；若只取一本，十四本不同書各對應一種選法。",
        "en": "An eight-by-six pairing table has 48 cells. When selecting just one book, each of the fourteen distinct books gives one choice."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en07-q2",
     "type": "long",
     "kind": "long",
     "topic": "en07",
     "unit": 0,
     "subtopic": "permutations-combinations",
     "difficulty": 1,
     "code": "REV2-Q2",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 2 Q2",
     "stem": {
      "en": "A card is chosen from a deck of 52 playing cards. Find the number of ways of choosing"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "a ‘4’, a ‘6’ or a ‘9’"
      },
      {
       "label": "(b)",
       "en": "a ‘7’ or a heart."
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
        "math": "4+4+4=12",
        "zh": "每種點數都有四種花色；四、六、九是不同點數，三組直接相加。",
        "en": "Each rank has four suits. The ranks 4, 6 and 9 are disjoint, so add their counts."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "4+13-1=16",
        "zh": "七有四張，紅心有十三張；紅心七同時屬於兩組，要減去重複的一張。",
        "en": "There are four sevens and thirteen hearts; subtract the seven of hearts counted in both groups.",
        "highlight": [
         "12",
         "16"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "遇到「or」先檢查重疊；紅心七只能計一次。",
       "en": "Before adding \"or\" counts, check overlap; the seven of hearts must be counted once."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "第二問可改計十三張紅心加三張非紅心的七，共十六張，避免重複計紅心七。",
        "en": "For part (b), count thirteen hearts plus the three non-heart sevens to obtain sixteen without double-counting."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en07-q3",
     "type": "long",
     "kind": "short",
     "topic": "en07",
     "unit": 0,
     "subtopic": "permutations-combinations",
     "difficulty": 1,
     "code": "REV2-Q3",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 2 Q3",
     "stem": {
      "en": "Mr Chu wants to distribute 6 different badges to 6 children, one badge each. Find the number of ways of distributing the badges."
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
        "math": "6\\times5\\times4\\times3\\times2\\times1",
        "zh": "按六名小朋友依次分配徽章，第一人有六個選擇，之後每人少一個選擇。",
        "en": "Assign badges to the six children in sequence: 6 choices for the first, then one fewer each time."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "6!=720",
        "zh": "六個不同徽章分給六名不同小朋友，每人一個，相當於六件物件的全排列。",
        "en": "Distributing six distinct badges to six distinct children, one each, is a permutation of all six badges.",
        "highlight": [
         "720"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "不同物件全部分給不同的人，每人一件，使用階乘。",
       "en": "Use a factorial when distributing all distinct objects to distinct people, one each."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "可先選第一個徽章送給哪位小朋友，有六選擇，再逐一安排餘下徽章，仍得六階乘。",
        "en": "Alternatively assign the first badge to one of six children, then assign the remaining badges in turn; this also gives 6!."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en07-q4",
     "type": "long",
     "kind": "short",
     "topic": "en07",
     "unit": 0,
     "subtopic": "permutations-combinations",
     "difficulty": 1,
     "code": "REV2-Q4",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 2 Q4",
     "stem": {
      "en": "The host prepares 7 different gifts for 5 VIP guests, one gift each. In how many ways can the guests receive the gifts?"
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
        "math": "P(7,5)=7\\times6\\times5\\times4\\times3",
        "zh": "五位嘉賓是不同的人，依次各收一份不同禮物，所以分配次序有分別。",
        "en": "The five guests are distinct recipients; assigning different gifts to them is an ordered selection."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "P(7,5)=2520",
        "zh": "只分出五件禮物，剩下兩件不需再排列，因此乘到三便停止。",
        "en": "Only five gifts are assigned; the two unused gifts are not arranged, so stop after five factors.",
        "highlight": [
         "2520"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "分禮物給指定的人是排列，不能只計選了哪些禮物。",
       "en": "Assigning gifts to named recipients requires permutations, not just selecting the gifts."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "先從七份禮物中選五份，有二十一組，再把選中的五份分給五位嘉賓，有一百二十種，乘積是二千五百二十。",
        "en": "Choose five gifts from seven in 21 ways, then distribute the five chosen gifts to five guests in 120 ways. Their product is 2520."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en07-q5",
     "type": "long",
     "kind": "long",
     "topic": "en07",
     "unit": 0,
     "subtopic": "permutations-combinations",
     "difficulty": 1,
     "code": "REV2-Q5",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 2 Q5",
     "stem": {
      "en": "Paul has 10 different projects."
     },
     "parts": [
      {
       "label": "(a)",
       "en": "Find the number of ways to select 5 projects."
      },
      {
       "label": "(b)",
       "en": "Find the number of ways to select 5 projects and arrange them in order."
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
        "math": "\\binom{10}{5}=252",
        "zh": "第一問只選五個項目，同一組項目換次序仍是同一選擇，所以用組合。",
        "en": "Part (a) selects a set of five projects; changing their order does not produce a different selection."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "P(10,5)=\\binom{10}{5}\\times5!\n=30240",
        "zh": "第二問選完還要排序，每組五個項目有五階乘種次序。",
        "en": "Part (b) also orders the selected projects, so multiply each selection by the 5! possible orders.",
        "highlight": [
         "252",
         "30240"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "同一批物件換次序是否算新結果，是選排列或組合的關鍵。",
       "en": "Decide whether changing the order creates a different outcome before choosing permutations or combinations."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "第二問的三萬零二百四十種排列，除以每組的五階乘次序，回到第一問的二百五十二組。",
        "en": "Divide the 30240 arrangements in part (b) by the 5! orders of each selected set to recover the 252 selections in part (a)."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en07-q6",
     "type": "long",
     "kind": "short",
     "topic": "en07",
     "unit": 0,
     "subtopic": "permutations-combinations",
     "difficulty": 1,
     "code": "REV2-Q6",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 2 Q6",
     "stem": {
      "en": "There are 9 apples and 8 oranges in a carton. Find the number of ways to select 3 apples and 4 oranges."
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
        "math": "\\binom{9}{3}=84,\\qquad\\binom{8}{4}=70",
        "zh": "按工作紙的計數慣例，把每個水果視為不同個體，分別選三個蘋果和四個橙。",
        "en": "Using the worksheet convention that individual fruits are distinct, choose 3 of 9 apples and 4 of 8 oranges."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "\\binom{9}{3}\\binom{8}{4}=84\\times70=5880",
        "zh": "每組蘋果都可以配每組橙，兩項選擇要同時完成，所以相乘。",
        "en": "Every apple selection can be paired with every orange selection, so multiply the two counts.",
        "highlight": [
         "5880"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "本題按水果個體分辨選擇；兩類物件分別選取後相乘。",
       "en": "Count selections of individual fruits; choose each type separately and multiply."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "可改為從九個蘋果中選六個留下、從八個橙中選四個留下；組合的對稱性給出相同乘積。",
        "en": "Alternatively choose the six apples and four oranges to leave behind. Symmetry of combinations gives the same product."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en07-q7",
     "type": "long",
     "kind": "long",
     "topic": "en07",
     "unit": 0,
     "subtopic": "permutations-combinations",
     "difficulty": 1,
     "code": "REV2-Q7",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 2 Q7",
     "stem": {
      "en": "There are 4 men and 5 women sitting in a row. Find the number of permutations if"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "there is no restriction"
      },
      {
       "label": "(b)",
       "en": "all the men sit on the left."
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
        "math": "9!=362880",
        "zh": "沒有任何限制時，九個不同的人在九個位置上任意排列。",
        "en": "With no restriction, arrange the nine distinct people in all nine positions."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "4!\\times5!=2880",
        "zh": "所有男士在左邊表示佔最左四個位置；先排四位男士，再排右邊五位女士。",
        "en": "All men on the left occupy the first four positions; arrange the men and women within their groups.",
        "highlight": [
         "362880",
         "2880"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "位置分區已固定，只需把各區內的人數階乘相乘。",
       "en": "When groups occupy fixed sections, multiply the factorials of their within-group arrangements."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "第二問中，左邊四個位置有四階乘種，右邊五個位置有五階乘種；不能另乘選位置的組合，因為位置已固定。",
        "en": "In part (b), the first four positions have 4! orders and the last five have 5! orders. No position-selection factor is needed because the sections are fixed."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en07-q8",
     "type": "long",
     "kind": "long",
     "topic": "en07",
     "unit": 0,
     "subtopic": "permutations-combinations",
     "difficulty": 1,
     "code": "REV2-Q8",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 2 Q8",
     "stem": {
      "en": "Harry, Ivan, Jerry and 5 friends sit in a row. In how many ways can they be seated if"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "Harry, Ivan and Jerry sit together"
      },
      {
       "label": "(b)",
       "en": "Harry, Ivan and Jerry do not sit next to each other?"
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
        "zh": "第一問把三位指定朋友綑成一塊，連同其餘五人共有六個單位；塊內另有六種排列。",
        "en": "For part (a), treat Harry, Ivan and Jerry as one block. Arrange the six units and the three people inside the block."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "5!=120,\\qquad P(6,3)=120",
        "zh": "第二問解作三位指定朋友互不相鄰。先排其餘五人，前後連中間共有六個空位。",
        "en": "For part (b), interpret the condition as no two of the three named friends being adjacent. Arrange the other five people to create six gaps."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "5!\\times P(6,3)=14400",
        "zh": "把三位不同的朋友放入三個不同空位，空位要分配給指定的人，所以用排列。",
        "en": "Place the three distinct friends in three different gaps; the assignments to the gaps are ordered.",
        "highlight": [
         "4320",
         "14400"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "互不相鄰用插空法；「不是三人全坐在一起」是另一種條件。",
       "en": "Use gaps for pairwise non-adjacency; merely excluding one block of three is a different condition."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "第二問亦可寫成五階乘乘六選三再乘三階乘，等於一萬四千四百。這裡選空位後還要安排三位朋友。",
        "en": "Part (b) can also be written as 5! times C(6,3) times 3!, giving 14400. After selecting gaps, assign the three friends to them."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en07-q9",
     "type": "long",
     "kind": "long",
     "topic": "en07",
     "unit": 0,
     "subtopic": "permutations-combinations",
     "difficulty": 2,
     "code": "REV2-Q9",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 2 Q9",
     "stem": {
      "en": "A reading club has 7 boys and 12 girls. A team of 5 members is chosen. Find the number of ways if the team consists of"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "all boys"
      },
      {
       "label": "(b)",
       "en": "4 boys and 1 girl"
      },
      {
       "label": "(c)",
       "en": "at most 1 girl."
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
        "math": "\\binom{7}{5}=21",
        "zh": "全是男生時，只需從七名男生中選五名，不安排職位或次序。",
        "en": "For an all-boy team, choose five of the seven boys without ordering them."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "\\binom{7}{4}\\binom{12}{1}=35\\times12=420",
        "zh": "四男一女要分別選出兩組，再用乘法原理配成一隊。",
        "en": "For four boys and one girl, choose each group separately and multiply."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "21+420=441",
        "zh": "最多一名女生包括零名女生或一名女生，兩種情況互不重疊。",
        "en": "At most one girl means zero girls or exactly one girl; these cases are disjoint.",
        "highlight": [
         "21",
         "420",
         "441"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "「最多一」包括零，不要只計恰好一個。",
       "en": "\"At most one\" includes zero as well as exactly one."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "最多一名女生的選法，應等於零女生的二十一組加一女生的四百二十組；兩類不會重複。",
        "en": "The at-most-one-girl count is the sum of 21 zero-girl teams and 420 one-girl teams, with no overlap."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en07-q10",
     "type": "long",
     "kind": "long",
     "topic": "en07",
     "unit": 0,
     "subtopic": "permutations-combinations",
     "difficulty": 2,
     "code": "REV2-Q10",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 2 Q10",
     "stem": {
      "en": "There are 13 Cantonese songs and 9 English songs in a playlist. If 6 songs are selected, find the number of ways if"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "there is no restriction"
      },
      {
       "label": "(b)",
       "en": "at least 1 English song is selected."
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
        "math": "\\binom{22}{6}=74613",
        "zh": "共有二十二首不同歌曲；只選六首而不排列播放次序，所以用組合。",
        "en": "There are 22 distinct songs. Select six without ordering them, so use combinations."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "\\binom{13}{6}=1716",
        "zh": "至少一首英文歌的相反情況是一首英文歌也沒有，即六首全是廣東歌。",
        "en": "The complement of at least one English song is no English songs: all six are Cantonese."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "74613-1716=72897",
        "zh": "用所有選法減去全廣東歌的選法，即保留至少一首英文歌的組合。",
        "en": "Subtract the all-Cantonese selections from the total to keep those containing at least one English song.",
        "highlight": [
         "74613",
         "72897"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "「至少一個」常用總數減去「一個也沒有」。",
       "en": "For \"at least one\", subtract the cases with none from the total."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "可另把英文歌數分成一至六首，逐類計九選英文歌數乘十三選餘下廣東歌數，相加仍得七萬二千八百九十七。",
        "en": "As a separate check, sum C(9,k) times C(13,6-k) for one through six English songs; the result is again 72897."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en07-q11",
     "type": "long",
     "kind": "long",
     "topic": "en07",
     "unit": 0,
     "subtopic": "permutations-combinations",
     "difficulty": 2,
     "code": "REV2-Q11",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 2 Q11",
     "stem": {
      "en": "A nine-digit password is formed by a permutation of 1, 2, 3, 4, 5, 6, 7, 8 and 9."
     },
     "parts": [
      {
       "label": "(a)",
       "en": "How many different nine-digit passwords can be formed?"
      },
      {
       "label": "(b)",
       "en": "If the first digit and the last digit are even numbers, how many different passwords can be formed?"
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
        "math": "9!=362880",
        "zh": "九個數字各用一次，沒有重複，所以全體密碼數是九階乘。",
        "en": "Each of the nine digits is used once, giving 9! unrestricted passwords."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "P(4,2)=4\\times3=12",
        "zh": "偶數只有二、四、六、八；首位選定後末位只餘三個偶數可選。",
        "en": "There are four even digits: 2, 4, 6 and 8. After choosing the first, only three remain for the last."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "12\\times7!=60480",
        "zh": "首末兩位固定後，其餘七個不同數字任意排列在中間七個位置。",
        "en": "Once the endpoints are chosen, arrange the remaining seven digits freely in the middle positions.",
        "highlight": [
         "362880",
         "60480"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "先安排受限制的位置，再排列剩餘數字。",
       "en": "Fill restricted positions first, then arrange the remaining digits."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "所有排列中，首位偶數的比例是九分之四；剩下八個數字中末位偶數的比例是八分之三。兩比例乘九階乘，得六萬零四百八十。",
        "en": "Among all permutations, the first digit is even in 4/9 of cases and the last is then even in 3/8 of cases. Multiply these by 9! to obtain 60480."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en07-q12",
     "type": "long",
     "kind": "short",
     "topic": "en07",
     "unit": 0,
     "subtopic": "permutations-combinations",
     "difficulty": 2,
     "code": "REV2-Q12",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 2 Q12",
     "stem": {
      "en": "There are 18 junior students and 12 senior students in a club. If 4 students are selected to form a team consisting of at least 1 senior student, how many different teams can be formed?"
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
        "math": "\\binom{30}{4}=27405",
        "zh": "共有三十名學生，先計不受年級限制的四人隊伍數目。",
        "en": "First count all four-person teams from the thirty students without restrictions."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "\\binom{18}{4}=3060",
        "zh": "沒有高年級學生表示全隊都由十八名低年級學生選出。",
        "en": "A team with no senior student consists entirely of four of the eighteen juniors."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "27405-3060=24345",
        "zh": "至少一名高年級學生等於所有隊伍減去全是低年級學生的隊伍。",
        "en": "Subtract all-junior teams from the total to leave teams with at least one senior.",
        "highlight": [
         "24345"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "選隊伍不看次序；「至少一」用補集可省很多分類。",
       "en": "Teams are unordered; use the complement for \"at least one\" to avoid many cases."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "可分為一、二、三、四名高年級學生，各類用十二選高年級人數乘十八選其餘人數，相加同得二萬四千三百四十五。",
        "en": "Alternatively sum C(12,k) times C(18,4-k) for one through four seniors; the result is 24345."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en07-q13",
     "type": "long",
     "kind": "short",
     "topic": "en07",
     "unit": 0,
     "subtopic": "permutations-combinations",
     "difficulty": 2,
     "code": "REV2-Q13",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 2 Q13 · Extension — Home practice",
     "stem": {
      "en": "There are 15 boys and 14 girls in a group. If 6 students are selected to form a committee consisting of at least 2 boys, how many different committees can be formed?"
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
        "math": "\\binom{29}{6}=475020",
        "zh": "十五名男生加十四名女生共二十九人，先計所有六人委員會。",
        "en": "There are 29 students altogether. Start with all six-person committees."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "\\binom{14}{6}=3003",
        "zh": "不符合至少兩名男生的第一類，是零名男生，即六名全是女生。",
        "en": "The first unwanted case has zero boys: all six members are girls."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "\\binom{15}{1}\\binom{14}{5}=30030",
        "zh": "另一類不符合條件的是恰好一男五女，兩組選法要相乘。",
        "en": "The other unwanted case has exactly one boy and five girls; multiply their selection counts."
       },
       {
        "title": {
         "zh": "第 4 步 · 逐步推算",
         "en": "Step 4 · Work through the calculation"
        },
        "math": "475020-3003-30030=441987",
        "zh": "把零男生和一男生兩種互不重疊情況扣除，剩下至少兩男生。",
        "en": "Subtract the two disjoint unwanted cases to leave committees with at least two boys.",
        "highlight": [
         "441987"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "「至少兩」的補集包含零和一，兩種都要扣除。",
       "en": "The complement of \"at least two\" contains both zero and one."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "把男生人數分成二至六名，逐類計十五選男生數乘十四選餘下女生數，相加可核對四十四萬一千九百八十七。",
        "en": "Check by summing C(15,k) times C(14,6-k) for two through six boys; the total is 441987."
       }
      ]
     },
     "answer": null,
     "verify": "checked"
    },
    {
     "id": "eph-en07-q14",
     "type": "long",
     "kind": "long",
     "topic": "en07",
     "unit": 0,
     "subtopic": "permutations-combinations",
     "difficulty": 2,
     "code": "REV2-Q14",
     "source": "S.5 Mathematics Revision Worksheet · Chapter 2 Q14 · Extension — Home practice",
     "stem": {
      "en": "In a company there are 12 representatives from 4 departments, with 3 representatives from each department. 3 representatives are selected to form a project group. How many different groups can be formed if"
     },
     "parts": [
      {
       "label": "(a)",
       "en": "the 3 representatives are from 3 different departments"
      },
      {
       "label": "(b)",
       "en": "the 3 representatives are from at most 2 departments?"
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
        "math": "\\binom{4}{3}\\times3^{3}=108",
        "zh": "第一問先選三個不同部門，再從每個部門的三名代表中各選一名。",
        "en": "For part (a), choose three departments, then one of the three representatives from each."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐步推算",
         "en": "Step 2 · Work through the calculation"
        },
        "math": "\\binom{12}{3}=220",
        "zh": "第二問先計從十二名代表中任選三人的總數。",
        "en": "For part (b), first count every three-person group from the twelve representatives."
       },
       {
        "title": {
         "zh": "第 3 步 · 逐步推算",
         "en": "Step 3 · Work through the calculation"
        },
        "math": "220-108=112",
        "zh": "三人組最多涉及三個部門；總數扣除來自三個不同部門，就剩最多兩個部門。",
        "en": "A three-person group uses at most three departments. Subtract groups from three departments to leave at most two.",
        "highlight": [
         "108",
         "112"
        ]
       }
      ],
      "traps": [],
      "tip": {
       "zh": "最多兩個部門包括同一部門三人，也包括兩個部門的組合。",
       "en": "At most two departments includes both one-department and two-department groups."
      },
      "alt": [
       {
        "name": {
         "zh": "驗算：用另一個角度核對",
         "en": "Check from another viewpoint"
        },
        "zh": "最多兩部門可直接分為同一部門三人及兩部門的二加一分配：前者四組，後者四乘三乘三乘三等於一百零八組，合共一百一十二。",
        "en": "Directly count one-department groups in 4 ways, plus two-and-one splits in 4 times 3 times 3 times 3 = 108 ways, for a total of 112."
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
  "cards": 5,
  "pages": 0
 }
};
