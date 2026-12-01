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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "48",
        "input": "48"
       },
       {
        "part": "(b)",
        "math": "14",
        "input": "14"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 一個選擇包含兩本書",
         "en": "Step 1 · (a) Identify a paired choice"
        },
        "math": "8\\text{ choices},\\quad6\\text{ choices}",
        "zh": "每一種結果要有一本中文書加一本英文書。先選中文書有八種，再選英文書有六種。",
        "en": "Each outcome contains one Chinese book and one English book. There are eight choices for the first book and six for the second."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 使用乘法原理",
         "en": "Step 2 · (a) Apply the multiplication principle"
        },
        "math": "8\\times6=48",
        "zh": "每本中文書都可以配任何一本英文書，所以是八組六種，合共四十八種。",
        "en": "Each Chinese book can be paired with every English book: eight groups of six possibilities give 48."
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 這次只選一本書",
         "en": "Step 3 · (b) This time choose only one book"
        },
        "math": "8+6",
        "zh": "or 表示選中文書或英文書其中一本；兩類書不重疊，這次不需配對。",
        "en": "Here \"or\" means choose a single Chinese or English book. The categories are disjoint and there is no pairing."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 使用加法原理",
         "en": "Step 4 · (b) Apply the addition principle"
        },
        "math": "8+6=14",
        "zh": "把八本中文書和六本英文書的單本選法相加，合共十四種。",
        "en": "Add the eight single-Chinese-book choices and six single-English-book choices to obtain fourteen.",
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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "12",
        "input": "12"
       },
       {
        "part": "(b)",
        "math": "16",
        "input": "16"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 每個點數有四張",
         "en": "Step 1 · (a) Four cards for each rank"
        },
        "math": "N(4)=4,\\quad N(6)=4,\\quad N(9)=4",
        "zh": "一副五十二張牌中，每個點數都有四種花色，所以每個指定點數各有四張。",
        "en": "A standard 52-card deck has four suits for each rank, so each specified rank contributes four cards."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 三個點數互不重疊",
         "en": "Step 2 · (a) Add the three disjoint ranks"
        },
        "math": "4+4+4=12",
        "zh": "一張牌不會同時是四、六或九，三組沒有重複，直接相加。",
        "en": "A card cannot have two of these ranks at once, so the three disjoint counts add to twelve."
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 分別數七與紅心",
         "en": "Step 3 · (b) Count sevens and hearts"
        },
        "math": "N(7)=4,\\qquad N(\\text{hearts})=13",
        "zh": "七有四種花色，紅心有十三個點數。若直接相加，紅心七會在兩組各出現一次。",
        "en": "There are four sevens and thirteen hearts. Adding directly would count the seven of hearts in both groups."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 扣除重複計的紅心七",
         "en": "Step 4 · (b) Subtract the overlapping card"
        },
        "math": "4+13-1=16",
        "zh": "紅心七只是一張牌，應只計一次，所以減去重複的一次，答案是十六種。",
        "en": "The seven of hearts is only one card and must be counted once. Subtract its duplicate count to obtain sixteen.",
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
     "revision": {
      "answers": [
       {
        "part": "",
        "math": "720",
        "input": "720"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 確認接收者和物件都不同",
         "en": "Step 1 · Identify distinct recipients and objects"
        },
        "math": "6\\text{ badges}\\longrightarrow6\\text{ children}",
        "zh": "每個徽章和每名小朋友都不同。交換兩名小朋友收到的徽章，會形成另一個分配結果。",
        "en": "The badges and children are distinct. Swapping which child receives a badge creates a different distribution."
       },
       {
        "title": {
         "zh": "第 2 步 · 依次安排每名小朋友",
         "en": "Step 2 · Assign badges in sequence"
        },
        "math": "6\\times5\\times4\\times3\\times2\\times1",
        "zh": "第一名小朋友可選六個徽章；每送出一個，下一名便少一個選擇，直到最後只剩一個。",
        "en": "The first child has six choices. Each assigned badge removes one choice for the next child, until only one remains."
       },
       {
        "title": {
         "zh": "第 3 步 · 認出是全排列",
         "en": "Step 3 · Recognise a full permutation"
        },
        "math": "6!=6\\times5\\times4\\times3\\times2\\times1",
        "zh": "六個不同物件全部分配，每人一個，正是六件物件的全排列，用六階乘表示。",
        "en": "All six distinct objects are assigned one per recipient, which is a permutation of all six objects, written 6!."
       },
       {
        "title": {
         "zh": "第 4 步 · 計算分配數目",
         "en": "Step 4 · Calculate the distribution count"
        },
        "math": "6!=720",
        "zh": "把六個因數相乘，得到七百二十種；不用再除以階乘，因為接收者有分別。",
        "en": "Multiplying the factors gives 720. Do not divide by another factorial because the recipients are distinct.",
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
     "revision": {
      "answers": [
       {
        "part": "",
        "math": "2520",
        "input": "2520"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先安排五位不同嘉賓",
         "en": "Step 1 · Identify the five distinct recipients"
        },
        "math": "7\\text{ gifts},\\quad5\\text{ guests}",
        "zh": "每位嘉賓收一份禮物，分給不同嘉賓的結果有分別，所以要計有次序的分配。",
        "en": "Each guest receives one gift. Assignments to different guests are different outcomes, so an ordered count is required."
       },
       {
        "title": {
         "zh": "第 2 步 · 每送一份，選擇少一個",
         "en": "Step 2 · Reduce the choices after each assignment"
        },
        "math": "7\\times6\\times5\\times4\\times3",
        "zh": "第一位有七份禮物可選，之後依次有六、五、四、三份。只送五份，所以只乘五個因數。",
        "en": "The five guests have 7, 6, 5, 4 and 3 choices in sequence. Only five gifts are assigned, so use five factors."
       },
       {
        "title": {
         "zh": "第 3 步 · 用排列公式表示",
         "en": "Step 3 · Express the count as a permutation"
        },
        "math": "P(7,5)=\\frac{7!}{2!}",
        "zh": "七階乘包含剩下兩件禮物的排列，但它們並未送出，不應分辨次序，因此除以二階乘。",
        "en": "The factor 7! would also order the two unused gifts. They are not assigned, so divide by 2! to remove that extra ordering."
       },
       {
        "title": {
         "zh": "第 4 步 · 計算答案",
         "en": "Step 4 · Calculate the answer"
        },
        "math": "P(7,5)=2520",
        "zh": "把五個選擇數相乘，得到二千五百二十種不同分配。",
        "en": "Multiply the five choice counts to obtain 2520 different gift assignments.",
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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "252",
        "input": "252"
       },
       {
        "part": "(b)",
        "math": "30240",
        "input": "30240"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 選項目不計次序",
         "en": "Step 1 · (a) Selection does not depend on order"
        },
        "math": "\\text{unordered selection}\\Rightarrow\\binom{10}{5}",
        "zh": "第一問只問選哪五個項目，同一組換次序不算另一種，所以使用組合。",
        "en": "Part (a) asks only which five projects are selected. Reordering the same set changes nothing, so use combinations."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 計算五個項目的選法",
         "en": "Step 2 · (a) Count the selections"
        },
        "math": "\\binom{10}{5}=\\frac{10!}{5!5!}\n=252",
        "zh": "十個項目選五個，組合公式把每組五個項目的重複次序除去。",
        "en": "Choose five of ten projects. The combination formula removes the repeated orders within each selected set."
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 每組再排列五個項目",
         "en": "Step 3 · (b) Order each selected set"
        },
        "math": "5!=5\\times4\\times3\\times2\\times1\n=120",
        "zh": "第二問還要求排列次序。每組五個不同項目，可以再排成五階乘種次序。",
        "en": "Part (b) also requires an order. Each selected set of five distinct projects has 5! possible orders."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 選法乘排列數",
         "en": "Step 4 · (b) Multiply selections by orders"
        },
        "math": "252\\times120=30240",
        "zh": "先選哪五個，再決定這五個的次序，是連續兩項選擇，所以把兩個數目相乘。",
        "en": "First choose the five projects, then order them. These are successive choices, so multiply their counts.",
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
     "revision": {
      "answers": [
       {
        "part": "",
        "math": "5880",
        "input": "5880"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 選出三個蘋果",
         "en": "Step 1 · Choose three apples"
        },
        "math": "\\binom{9}{3}=\\frac{9!}{3!6!}\n=84",
        "zh": "按原工作紙慣例，把每個水果視為不同個體。從九個蘋果中只選三個，不計取出次序，用組合。",
        "en": "Treat individual fruits as distinct, following the worksheet convention. Choose three of nine apples without ordering them."
       },
       {
        "title": {
         "zh": "第 2 步 · 選出四個橙",
         "en": "Step 2 · Choose four oranges"
        },
        "math": "\\binom{8}{4}=\\frac{8!}{4!4!}\n=70",
        "zh": "從八個橙中選四個，也不分次序，所以用八選四，得到七十組。",
        "en": "Choose four of eight oranges without ordering them, giving seventy selections."
       },
       {
        "title": {
         "zh": "第 3 步 · 把兩類選法配對",
         "en": "Step 3 · Pair the two selections"
        },
        "math": "84\\times70",
        "zh": "每一組蘋果可以配任何一組橙，而且題目要兩類同時選，所以使用乘法。",
        "en": "Every apple selection can be paired with any orange selection, and both types are required, so multiply."
       },
       {
        "title": {
         "zh": "第 4 步 · 寫出總選法",
         "en": "Step 4 · State the total number of selections"
        },
        "math": "84\\times70=5880",
        "zh": "答案是不同水果個體的選法數目，而不是只記錄選了幾個蘋果和橙。",
        "en": "The answer counts selections of individual fruits, rather than merely recording how many of each type are chosen.",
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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "362880",
        "input": "362880"
       },
       {
        "part": "(b)",
        "math": "2880",
        "input": "2880"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 九人不受限制地排列",
         "en": "Step 1 · (a) Arrange all nine without restrictions"
        },
        "math": "9!=9\\times8\\times7\\times6\\times5\\times4\\times3\\times2\\times1\n=362880",
        "zh": "共有四男五女，即九個不同的人，九個座位沒有額外限制，所以用九階乘。",
        "en": "There are nine distinct people and no seating restrictions, so all 9! permutations are possible."
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 排列左邊四名男士",
         "en": "Step 2 · (b) Order the four men on the left"
        },
        "math": "4!=4\\times3\\times2\\times1\n=24",
        "zh": "所有男士在左邊，表示他們佔最左四個位置。這四個位置只需排列四名男士。",
        "en": "All men on the left means they occupy the first four positions. Arrange the four men within those positions."
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 排列右邊五名女士",
         "en": "Step 3 · (b) Order the five women on the right"
        },
        "math": "5!=5\\times4\\times3\\times2\\times1\n=120",
        "zh": "其餘最右五個位置由五名女士佔據，女士之間仍然可以自由交換次序。",
        "en": "The five women occupy the remaining five positions and can be ordered freely within them."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 相乘而不另選位置",
         "en": "Step 4 · (b) Multiply without choosing new positions"
        },
        "math": "24\\times120=2880",
        "zh": "男女位置分區已固定，不用另選位置。左邊每種排列都能配右邊每種排列，所以相乘。",
        "en": "The sections are fixed, so do not choose positions again. Each male order pairs with every female order, giving the product.",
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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "4320",
        "input": "4320"
       },
       {
        "part": "(b)",
        "math": "14400",
        "input": "14400"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 把三人綑成一塊",
         "en": "Step 1 · (a) Treat the three people as one block"
        },
        "math": "1+5=6\\text{ units}",
        "zh": "Harry、Ivan、Jerry 必須相鄰，先當成一整塊，連同其餘五人共有六個排列單位。",
        "en": "Treat Harry, Ivan and Jerry as one block because they must sit together. With five others, there are six units."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 排列這六個單位",
         "en": "Step 2 · (a) Arrange the six units"
        },
        "math": "6!=6\\times5\\times4\\times3\\times2\\times1\n=720",
        "zh": "三人塊可以在任何位置，和五位朋友一起共有六階乘種單位排列。",
        "en": "The block can occupy any position among the five friends, giving 6! orders of the six units."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 別漏掉塊內次序",
         "en": "Step 3 · (a) Include the order within the block"
        },
        "math": "3!=6\n6!\\times3!=4320",
        "zh": "三位指定朋友在塊內可以互換位置，有三階乘種，所以六階乘還要乘三階乘。",
        "en": "The three named friends can change order within their block in 3! ways. Multiply the six-unit count by this internal count."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 先排另外五位朋友",
         "en": "Step 4 · (b) Arrange the other five friends first"
        },
        "math": "5!=5\\times4\\times3\\times2\\times1\n=120",
        "zh": "第二問按原答案解作指定三人互不相鄰。先把其他五人排好，用他們作分隔。",
        "en": "Following the supplied key, part (b) means no two of the named three are adjacent. First arrange the other five people as separators."
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 數出六個空位",
         "en": "Step 5 · (b) Identify the six gaps"
        },
        "math": "5+1=6\\text{ gaps}",
        "zh": "五人之間有四個空位，最前和最後再各一個，共六個；每格最多放一名指定朋友。",
        "en": "There are four gaps between the five people, plus one at each end: six in total. Use at most one named friend in each gap."
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 把三人放入不同空位",
         "en": "Step 6 · (b) Assign the three people to different gaps"
        },
        "math": "P(6,3)=6\\times5\\times4=120",
        "zh": "先給 Harry 選空位有六種，Ivan 剩五種，Jerry 剩四種。人有分別，不能只用六選三。",
        "en": "Harry has six gap choices, Ivan five and Jerry four. Since the people are distinct, merely choosing three gaps is insufficient."
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 相乘求互不相鄰的排列",
         "en": "Step 7 · (b) Multiply to obtain separated arrangements"
        },
        "math": "120\\times120=14400",
        "zh": "每種其餘五人的排列都可配一百二十種插空分配，合共一萬四千四百種。",
        "en": "Each arrangement of the other five people pairs with 120 assignments to gaps, giving 14400 separated arrangements.",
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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "21",
        "input": "21"
       },
       {
        "part": "(b)",
        "math": "420",
        "input": "420"
       },
       {
        "part": "(c)",
        "math": "441",
        "input": "441"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 五名全是男生",
         "en": "Step 1 · (a) Choose an all-boy team"
        },
        "math": "\\binom{7}{5}=\\frac{7!}{5!2!}\n=21",
        "zh": "全男生表示五人都從七名男生中選，女生完全不選；隊伍不分次序。",
        "en": "An all-boy team chooses all five members from the seven boys and no girls. Team order does not matter."
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 先選四名男生",
         "en": "Step 2 · (b) Choose the four boys"
        },
        "math": "\\binom{7}{4}=\\frac{7!}{4!3!}\n=35",
        "zh": "四男一女的隊伍先從七名男生中選四名，得到三十五組男生選擇。",
        "en": "For four boys and one girl, first choose four of the seven boys, giving 35 boy selections."
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 再選一名女生並相乘",
         "en": "Step 3 · (b) Choose one girl and multiply"
        },
        "math": "\\binom{12}{1}=12\n35\\times12=420",
        "zh": "每組四名男生可以配十二名女生中的任何一人，所以乘十二，得四百二十組。",
        "en": "Each four-boy selection pairs with any one of the twelve girls, so multiply by twelve to obtain 420 teams."
       },
       {
        "title": {
         "zh": "第 4 步 · (c) 解讀最多一名女生",
         "en": "Step 4 · (c) Interpret at most one girl"
        },
        "math": "0\\text{ girls}\\quad\\text{or}\\quad1\\text{ girl}",
        "zh": "最多一名包括零名和恰好一名，正是第一問和第二問的兩類情況，而且互不重疊。",
        "en": "At most one includes zero or exactly one girl: the disjoint cases already counted in parts (a) and (b)."
       },
       {
        "title": {
         "zh": "第 5 步 · (c) 把兩類相加",
         "en": "Step 5 · (c) Add the two cases"
        },
        "math": "21+420=441",
        "zh": "兩類隊伍不會重複，所以直接相加，得到四百四十一種。",
        "en": "The two team types cannot overlap, so add their counts to obtain 441.",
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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "74613",
        "input": "74613"
       },
       {
        "part": "(b)",
        "math": "72897",
        "input": "72897"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 先計不受限制的選法",
         "en": "Step 1 · (a) Count unrestricted selections"
        },
        "math": "\\binom{22}{6}=\\frac{22!}{6!16!}\n=74613",
        "zh": "十三首廣東歌加九首英文歌共二十二首，只選六首而不排播放次序，用組合。",
        "en": "There are 13+9=22 songs. Select six without specifying a playing order, so use combinations."
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 找出至少一首的補集",
         "en": "Step 2 · (b) Identify the complement of at least one"
        },
        "math": "\\text{at least 1 English}\\leftrightarrow\\text{not 0 English}",
        "zh": "逐類計一至六首英文歌較繁複。相反條件是一首英文歌也沒有，即六首全是廣東歌。",
        "en": "Counting one through six English songs needs several cases. The complement is no English song, meaning all six are Cantonese."
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 計算全廣東歌的選法",
         "en": "Step 3 · (b) Count selections with no English songs"
        },
        "math": "\\binom{13}{6}=\\frac{13!}{6!7!}\n=1716",
        "zh": "六首全從十三首廣東歌中選，這一類正是不符合至少一首英文歌的選擇。",
        "en": "Choose all six from the thirteen Cantonese songs. These are exactly the selections that fail the English-song requirement."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 總數減去不符合的選法",
         "en": "Step 4 · (b) Subtract unwanted selections"
        },
        "math": "74613-1716=72897",
        "zh": "從第一問所有選法扣除全廣東歌，剩下的每組必定至少有一首英文歌。",
        "en": "Subtract all-Cantonese selections from the unrestricted total. Every remaining selection contains at least one English song.",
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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "362880",
        "input": "362880"
       },
       {
        "part": "(b)",
        "math": "60480",
        "input": "60480"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 九個不同數字各用一次",
         "en": "Step 1 · (a) Use each of the nine distinct digits once"
        },
        "math": "9!=9\\times8\\times7\\times6\\times5\\times4\\times3\\times2\\times1\n=362880",
        "zh": "密碼使用一至九每個數字一次，不可重複，因此全部密碼是九個數字的全排列。",
        "en": "The password uses each digit from 1 to 9 exactly once, so all passwords are permutations of nine distinct digits."
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 先安排首位和末位",
         "en": "Step 2 · (b) Fill the first and last positions"
        },
        "math": "\\{2,4,6,8\\}\n4\\times3=12",
        "zh": "首位有四個偶數可選，用去一個後末位只剩三個。兩個位置不同，選法要相乘。",
        "en": "The first digit has four even choices. After one is used, the last has three. The positions are distinct, so multiply."
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 排列剩下七個數字",
         "en": "Step 3 · (b) Arrange the seven remaining digits"
        },
        "math": "7!=7\\times6\\times5\\times4\\times3\\times2\\times1\n=5040",
        "zh": "首末位固定後剩下七個不同數字，任意填中間七個位置，沒有其他限制。",
        "en": "After fixing the endpoints, freely arrange the seven unused digits in the middle seven positions."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 合併兩項選擇",
         "en": "Step 4 · (b) Combine the choices"
        },
        "math": "12\\times5040=60480",
        "zh": "每種首末位的安排都可配五千零四十種中間排列，乘起來得六萬零四百八十種。",
        "en": "Each endpoint assignment pairs with 5040 middle orders, giving 60480 passwords.",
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
     "revision": {
      "answers": [
       {
        "part": "",
        "math": "24345",
        "input": "24345"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 計算所有四人隊伍",
         "en": "Step 1 · Count every four-person team"
        },
        "math": "\\binom{30}{4}=\\frac{30!}{4!26!}\n=27405",
        "zh": "十八名低年級加十二名高年級共三十人，先不限制年級，計全部四人組。",
        "en": "There are 18+12=30 students. First count all four-person teams without a senior-student restriction."
       },
       {
        "title": {
         "zh": "第 2 步 · 解讀至少一名的相反情況",
         "en": "Step 2 · Identify the unwanted case"
        },
        "math": "\\text{at least 1 senior}\\leftrightarrow\\text{not all juniors}",
        "zh": "至少一名高年級學生的相反情況是零名高年級，即四人全是低年級。",
        "en": "The complement of at least one senior is zero seniors: all four team members are juniors."
       },
       {
        "title": {
         "zh": "第 3 步 · 計算全低年級隊伍",
         "en": "Step 3 · Count all-junior teams"
        },
        "math": "\\binom{18}{4}=\\frac{18!}{4!14!}\n=3060",
        "zh": "沒有高年級學生時，四人全從十八名低年級學生中選。",
        "en": "With no senior student, choose all four members from the eighteen juniors."
       },
       {
        "title": {
         "zh": "第 4 步 · 用總數減去補集",
         "en": "Step 4 · Subtract the complement"
        },
        "math": "27405-3060=24345",
        "zh": "扣除全低年級隊伍後，餘下的每隊必定有至少一名高年級學生。",
        "en": "After removing all-junior teams, every remaining team must contain at least one senior.",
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
     "revision": {
      "answers": [
       {
        "part": "",
        "math": "441987",
        "input": "441987"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 計算所有六人委員會",
         "en": "Step 1 · Count every six-person committee"
        },
        "math": "\\binom{29}{6}=\\frac{29!}{6!23!}\n=475020",
        "zh": "十五名男生加十四名女生共二十九人。委員會不分職位或次序，用組合。",
        "en": "There are 15+14=29 students. The committee has no roles or order, so use combinations."
       },
       {
        "title": {
         "zh": "第 2 步 · 列出不符合至少兩名的情況",
         "en": "Step 2 · List the cases that fail at least two"
        },
        "math": "0\\text{ boys}\\quad\\text{or}\\quad1\\text{ boy}",
        "zh": "至少兩名男生的補集有兩類：零男生或恰好一男生，兩類都必須扣除。",
        "en": "The complement of at least two boys has two cases: zero boys or exactly one boy. Both must be subtracted."
       },
       {
        "title": {
         "zh": "第 3 步 · 計算零名男生的委員會",
         "en": "Step 3 · Count committees with zero boys"
        },
        "math": "\\binom{14}{6}=\\frac{14!}{6!8!}\n=3003",
        "zh": "零男生表示六名全是女生，所以從十四名女生中選六名。",
        "en": "With zero boys, all six members are girls, so choose six of the fourteen girls."
       },
       {
        "title": {
         "zh": "第 4 步 · 計算一男生時的女生選法",
         "en": "Step 4 · Count the girls when there is one boy"
        },
        "math": "\\binom{14}{5}=\\frac{14!}{5!9!}\n=2002",
        "zh": "恰好一男生表示其餘五人是女生，先從十四名女生中選五名。",
        "en": "Exactly one boy means the other five members are girls. First choose five of the fourteen girls."
       },
       {
        "title": {
         "zh": "第 5 步 · 配上一名男生",
         "en": "Step 5 · Pair each group with one boy"
        },
        "math": "\\binom{15}{1}\\times2002\n=15\\times2002=30030",
        "zh": "十五名男生任何一人都可配每組五女生，所以一男五女共有三萬零三十組。",
        "en": "Any of the fifteen boys can join each five-girl selection, giving 30030 one-boy committees."
       },
       {
        "title": {
         "zh": "第 6 步 · 扣除兩類補集",
         "en": "Step 6 · Subtract both unwanted cases"
        },
        "math": "475020-3003-30030=441987",
        "zh": "零男生和一男生兩類互不重疊；從總數各扣一次，便剩至少兩名男生的委員會。",
        "en": "The zero-boy and one-boy cases are disjoint. Subtract each once from the total to leave committees with at least two boys.",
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
     "revision": {
      "answers": [
       {
        "part": "(a)",
        "math": "108",
        "input": "108"
       },
       {
        "part": "(b)",
        "math": "112",
        "input": "112"
       }
      ]
     },
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 先選三個部門",
         "en": "Step 1 · (a) Choose three departments"
        },
        "math": "\\binom{4}{3}=\\frac{4!}{3!1!}\n=4",
        "zh": "三人來自三個不同部門，先從四個部門中選三個，不計部門次序。",
        "en": "For three different departments, first choose three of the four departments without ordering them."
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 每個部門各選一名代表",
         "en": "Step 2 · (a) Choose one representative per department"
        },
        "math": "3\\times3\\times3=27",
        "zh": "每個被選中的部門有三名代表，各選一名，所以每組部門可配二十七種代表組合。",
        "en": "Each selected department has three representatives. Choosing one from each gives 27 groups for every chosen set of departments."
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 相乘得三部門組合數",
         "en": "Step 3 · (a) Multiply the department and person choices"
        },
        "math": "4\\times27=108",
        "zh": "先選部門再選各部門代表，是連續的選擇，要把兩個數目相乘。",
        "en": "Choosing departments and then their representatives are successive choices, so multiply the two counts."
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 計算全部三人組",
         "en": "Step 4 · (b) Count all three-person groups"
        },
        "math": "\\binom{12}{3}=\\frac{12!}{3!9!}\n=220",
        "zh": "四部門各三名代表，共十二人。先計完全不受部門限制的三人組。",
        "en": "Four departments with three representatives each give twelve people. Count every three-person group without restrictions."
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 用補集求最多兩部門",
         "en": "Step 5 · (b) Use a complement for at most two departments"
        },
        "math": "220-108=112",
        "zh": "三人最多來自三個部門。扣除第一問的三個不同部門後，就剩一個或兩個部門，剛好是最多兩個。",
        "en": "Three people can represent at most three departments. Removing the three-department groups leaves exactly the one- or two-department cases.",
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
