(function(root){
'use strict';
// Authoring prompts describe desired behaviour; they are not a history of how the games were generated.
const entries = {
  "crossword": {
    "goal": "Help Classes III–XII practise value-education vocabulary through selectable, progressively harder crossword puzzles.",
    "rules": "Use JSON puzzle records with uppercase answers without spaces, clues, explanations, progressive hints, direction, and zero-based start coordinates. Validate crossings and numbering. Support mouse, touch, arrow keys, typing, clue selection, one-at-a-time hints, checking, and clearing. Save letters and hint progress separately for each puzzle; handle unavailable storage. Include printable A4 worksheets and a separate answer key, adjustable clue text and optional watermark. Use supplied authorized puzzle data when available; otherwise provide a clearly labelled, checked sample bank.",
    "example": "Answer KIND; clue: “Showing care for others”; explanation: “Kind actions consider how others feel.” A crossing letter must agree in both words.",
    "checks": "Check bounds, conflicting crossings, unique clue numbering, shared cells, progressive hints, restored puzzle progress, and legible printing.",
    "aspects": [
      {
        "name": "Structured data",
        "explanation": "The answer/clue/coordinate schema separates educational content from grid rendering, making the bank editable."
      },
      {
        "name": "Explicit invariants",
        "explanation": "Requiring matching crossing letters and valid bounds catches a common failure: an attractive crossword with impossible answers."
      },
      {
        "name": "Worked example",
        "explanation": "KIND demonstrates the intended vocabulary level and the difference between a clue and an explanation."
      },
      {
        "name": "Acceptance criteria",
        "explanation": "Keyboard entry, persistence, and print checks turn broad usability goals into observable behaviour."
      }
    ],
    "title": "Value Education Crossword"
  },
  "word-search": {
    "goal": "Help students identify value words from descriptions and locate them in a letter grid.",
    "rules": "Use the existing authorized value-education puzzle bank when supplied, or create a small checked sample. Place answers in eight directions, permitting overlap only on equal letters. Support dragging, selecting two endpoints, and keyboard arrows with Enter/Space; Escape cancels. Show the selected value's description and explanation without letter hints. Save grid seed and found words per puzzle, separately from other games. Confirm before replacing an unfinished grid. Export an A4 worksheet with the current unhighlighted grid, descriptions and explanations, and an optional watermark; omit a direct word list.",
    "example": "Place KIND left-to-right or diagonally. A backwards endpoint selection should still identify the same placed word.",
    "checks": "Prove every answer exists at its recorded coordinates; check reverse selection, diagonal paths, touch cancellation, found-word deduplication, reproducible grids, and saved progress.",
    "aspects": [
      {
        "name": "Algorithm constraints",
        "explanation": "Eight directions and equal-letter overlaps define the placement problem rather than leaving the grid to chance."
      },
      {
        "name": "Interaction examples",
        "explanation": "Reverse endpoint selection exposes an easy-to-miss case in mouse, keyboard, and touch handling."
      },
      {
        "name": "Shared input source",
        "explanation": "Reusing the vocabulary bank keeps meanings consistent across games while independent storage prevents progress collisions."
      },
      {
        "name": "Output specification",
        "explanation": "The worksheet must match the current grid and use descriptions, which prevents an unrelated or answer-revealing export."
      }
    ],
    "title": "Value Education Word Search"
  },
  "word-scramble": {
    "goal": "Practise spelling and meanings of value words by unscrambling letters with optional hints.",
    "rules": "Allow multiple grade/difficulty puzzle selections and a requested word count. Use supplied authorized vocabulary records, or label a new sample bank. Deduplicate answer words before sampling without replacement. Shuffle letters without changing counts, avoiding the original order where possible. Accept case-insensitive typed answers, reveal progressive hints, and show explanations after a correct answer. Save the chosen set, shuffled letters, hints, draft/progress, and source selections. Confirm before replacing progress. Print the exact current unanswered set as a single A4 worksheet; if it cannot fit legibly, ask for fewer words instead of dropping questions.",
    "example": "KIND might become DNIK. KIND, kind, and Kind are the same answer; the scramble must contain exactly one of each original letter.",
    "checks": "Check repeated letters, one-letter/unchangeable words, duplicate answers across sources, oversized word counts, restoration, and online/worksheet agreement.",
    "aspects": [
      {
        "name": "Preserved invariants",
        "explanation": "Keeping exact letter counts prevents scrambles that cannot be solved."
      },
      {
        "name": "Sampling specification",
        "explanation": "Deduplication before sampling distinguishes unique words from duplicated source records."
      },
      {
        "name": "Normalization example",
        "explanation": "The explicit case example defines answer equivalence without making spelling optional."
      },
      {
        "name": "Failure behaviour",
        "explanation": "The print-size rule specifies what to do when requirements conflict instead of silently omitting content."
      }
    ],
    "title": "Value Education Word Scramble"
  },
  "spelling-detectives": {
    "goal": "Help students spot and correct misspelled value-education words using their meanings as context.",
    "rules": "Provide a puzzle selector, word count, and solo or 2–4 local teams. Sample words without repeats from authorized vocabulary data or a labelled sample bank. Introduce a real error by swapping adjacent unequal letters; provide a valid fallback for repeated-letter words. Show the misspelling with its description, accept one correction or pass, then reveal the answer and meaning. Ignore spaces, punctuation, and letter case when checking. Award 10 points for correct answers and 0 for wrong/pass; rotate teams after every question. Explain that equal turns require a word count divisible by team count. Save and restore drafts, scores, and round progress; include a final review.",
    "example": "KIND → KIDN; correction “kind” earns 10. A passed word earns 0 and still reveals KIND and its meaning.",
    "checks": "Check that every generated error differs from the answer, one attempt scores once, pass advances fairly, drafts restore, and final review includes mistakes.",
    "aspects": [
      {
        "name": "Role and context",
        "explanation": "The learning goal keeps the task focused on spelling in context rather than random typo generation."
      },
      {
        "name": "Counterexample prevention",
        "explanation": "“Swap adjacent unequal letters” prevents a repeated-letter swap from leaving the word unchanged."
      },
      {
        "name": "Scoring contract",
        "explanation": "Exact points and rotation rules remove ambiguity about wrong answers, passes, and unequal team turns."
      },
      {
        "name": "Observable checks",
        "explanation": "One-attempt and restore tests verify the state transitions that classroom users depend on."
      }
    ],
    "title": "Spelling Detectives"
  },
  "little-keys": {
    "goal": "Create an approachable first-keyboard learning interface for isolated notes, finger placement, pitch, and guided practice.",
    "rules": "Provide a clear visual keyboard, finger guide, selectable C–D–E and G–A–B layouts, note labels and staff explanations, touch and PC keyboard input, hold-duration feedback, tempo settings, and saved lesson completion. Clearly distinguish app key-input feedback from real-instrument or microphone assessment. For melody practice, use only authorized existing local music files or note data that the requester supplies or grants access to; preserve their notes and rests, and do not invent missing passages or new arrangements. If those assets are absent, implement the visual lesson flow and isolated-note drills with a placeholder for authorized material. Keep reference fingerings instrument-specific. Do not autoplay. Do not add generated music, speech, or sound effects as part of this task.",
    "example": "An isolated C, D, or E key selection highlights its matching staff position and finger guide. Holding an app key updates a visible duration meter.",
    "checks": "Check key-down/key-up pairs, touch cancellation, overlapping presses, accurate layout labels, muted/visual operation, safe stop/reset, and separate lesson progress.",
    "aspects": [
      {
        "name": "Dependency boundaries",
        "explanation": "Authorized local material is an explicit input, so the generator need not fabricate songs or missing notes."
      },
      {
        "name": "Scope control",
        "explanation": "The prompt requests interface behaviour and isolated-note drills, keeping additional audio generation out of scope."
      },
      {
        "name": "Capability precision",
        "explanation": "App key timing is distinguished from microphone assessment, preventing misleading feedback claims."
      },
      {
        "name": "Interaction acceptance tests",
        "explanation": "Release, cancellation, and overlapping-press checks target the stuck-key and timing issues common in instrument UIs."
      }
    ],
    "title": "Little Keys"
  },
  "sentence-arena": {
    "goal": "Build a four-player sentence-learning arena for a large multitouch classroom panel, with independent progress and fair task allocation.",
    "rules": "Give four fixed player columns independent tile/choice/typing controls, names, scores, timers, feedback, hints, skip, and Next buttons. Support a filterable JSON question bank for Grades 1–10 and 40 mode definitions; use supplied data or label a smaller sample honestly. Form matched quartets using task type, language difficulty, subject familiarity and workload band; use distinct normalized answers. Reduce everyone’s question count equally when capacity is limited. Default scoring: correct +10, wrong −2, skipped −1; validate the signs. One final attempt per question. Creative tasks require explicit teacher opt-in and review. End only after all players finish; ranking uses score, then elapsed completion time, with shared exact ties. Ending early counts unanswered questions as skipped once.",
    "example": "Player 1 can read a wrong-answer explanation while Player 2 submits an answer and Player 3 moves to the next question; none waits for a shared Next button.",
    "checks": "Check independent queues, no duplicate answers, insufficient capacity, score-sign validation, timeout/end-game accounting, teacher review, and actual multitouch on the target hardware.",
    "aspects": [
      {
        "name": "Explicit concurrency",
        "explanation": "The example defines independent progression, avoiding a shared state machine that blocks three other players."
      },
      {
        "name": "Fairness metadata",
        "explanation": "Matched-quartet criteria explain how comparable tasks are selected without claiming proven assessment equivalence."
      },
      {
        "name": "Boundary conditions",
        "explanation": "Insufficient questions and early termination have specified outcomes, preventing silent unfairness or penalty avoidance."
      },
      {
        "name": "Human review boundary",
        "explanation": "Creative answers require teacher review instead of being falsely graded as objectively correct by a simple word check."
      }
    ],
    "title": "Sentence Arena · 4 Players"
  },
  "fraction-four": {
    "goal": "Practise improper-to-mixed fraction conversion through a two-player strategy game.",
    "rules": "Create a 5 × 5 board of shuffled improper fractions. Two players share one device and may choose any open square. Show four distinct mixed-number answers in simplest form, including exactly one correct choice. Correct answers claim the square; wrong answers leave it open. Reveal division/remainder working, then require Next turn. Four claimed squares horizontally, vertically, or diagonally wins; a full board without a line is a draw. Add restart. Render all fractions vertically, with a clear gap between the whole number and fractional part.",
    "example": "7/3 = 2 1/3 because 7 = 2 × 3 + 1. A line must not wrap from the end of one row to the beginning of the next.",
    "checks": "Check simplified answers, distinct choices, all line directions, row-boundary false wins, wrong-answer handoff, one score/claim per attempt, draws, and reset.",
    "aspects": [
      {
        "name": "Mechanic specification",
        "explanation": "A 5 × 5 freely chosen board distinguishes this from falling-piece or dice-row games."
      },
      {
        "name": "Few-shot example",
        "explanation": "The conversion example teaches both the desired answer representation and its worked explanation."
      },
      {
        "name": "Visual constraints",
        "explanation": "Stacked notation and whole-number spacing make the mathematical meaning clear, not just the game logic."
      },
      {
        "name": "Adversarial edge case",
        "explanation": "The row-wrap example requests a targeted negative test for a frequent line-detection bug."
      }
    ],
    "title": "Fraction Four"
  },
  "memory-safari": {
    "goal": "Combine spatial memory with finding complementary fractions that add to exactly one.",
    "rules": "Deal seven visible hand cards and a 4 × 4 face-down table. Guarantee a distinct available table complement for every hand card, with nine extra cards. Reveal only one table card per attempt, then choose a hand card whose fraction makes one whole. A correct pair removes both; a miss stays visible until Continue hides it in its original position. Hiding without matching also counts as an attempt. Accept equivalent fractions across denominators. Show a fraction strip on the revealed card and an explanation after a match/miss. Clear all seven hand cards to finish. No reserve replacement, timer, or hand refill; provide restart and attempt totals.",
    "example": "1/2 + 2/4 = 1 is valid. 5/6 + 2/6 = 7/6 is invalid. A revealed miss must return to exactly the same table location.",
    "checks": "Check generated deal solvability with distinct complements, one reveal at a time, equivalent matches, attempt counting, repeated-click guards, completion, and reset.",
    "aspects": [
      {
        "name": "Constructive generation",
        "explanation": "Guaranteeing complements before adding decoys creates solvable deals rather than merely hoping for them."
      },
      {
        "name": "Positive and negative examples",
        "explanation": "The examples define exact whole-pair arithmetic, including mixed denominators and sums above one."
      },
      {
        "name": "Spatial invariants",
        "explanation": "Original-location hiding preserves the memory mechanic."
      },
      {
        "name": "Explicit adaptation",
        "explanation": "No refill or reserve makes the browser variant self-contained and clearly different from the multiplayer source mode."
      }
    ],
    "title": "Memory Safari"
  },
  "root-quest": {
    "goal": "Practise Class 8 square roots, cube roots, decimals, fractions, powers, and perfect-power reasoning in a two-player race.",
    "rules": "Use a 24-square board and one digital die. Correct answers stay on the landing square and earn 2 points, or 5 on bonus squares 7, 14, and 21. Wrong answers move back one square, stopping at START. A roll reaching/passing 24 lands on 24 and requires a correct final answer to win; a miss returns to the pre-roll position. Give positive/principal square roots and four distinct choices with explanations. Points record learning; finishing decides the winner. If the original checked question list is supplied, preserve it and credit Akshith & Poojan Prince, 8th Astra; otherwise label new questions as an adaptation. No timer.",
    "example": "√0.81 = 0.9. 729 is both a perfect square (27²) and a perfect cube (9³). ∛4096 = 16 can be the final challenge.",
    "checks": "Check decimal/fraction roots, both-square-and-cube cases, bonus scoring, START, capped finish rolls, wrong final answers, turn handoff, and restart.",
    "aspects": [
      {
        "name": "Domain disambiguation",
        "explanation": "Principal square roots and “both” remove mathematical ambiguities before question writing."
      },
      {
        "name": "State transitions",
        "explanation": "Normal misses and final-square misses are specified separately because they have different movement rules."
      },
      {
        "name": "Source fidelity",
        "explanation": "The conditional source instruction preserves supplied questions while preventing claims that invented replacements are originals."
      },
      {
        "name": "Scoring purpose",
        "explanation": "Separating points from the finish condition explains which measure actually decides the winner."
      }
    ],
    "title": "Root Quest"
  },
  "shape-expedition": {
    "goal": "Teach faces, edges, vertices, everyday solids, orthographic views, and nets through twenty visual geometry challenges.",
    "rules": "Create a solo/cooperative 20-question expedition, one attempt per question and one point per correct answer. Use original SVG diagrams for cube, cuboid, upright cylinder, cone, sphere, 2D views, and candidate cube nets. Show explanations after every answer and a final review of choices and correct reasoning. Dashed lines indicate hidden parts; shapes are not to scale. Specify that faces are flat, with curved surfaces described separately. Views are straight-on orthographic views, and cylinders/cones are upright. Include a four-choice cube-net question and acknowledge that both spheres and cylinders have zero vertices. Credit the source learning goals to Ranaveer & Gnanakarna, 8th Astra, when adapting the supplied guide.",
    "example": "Cube: 6 faces, 12 edges, 8 vertices. An upright cylinder has a circular top view. A cone top view is a circle with the tip projected as a centre dot.",
    "checks": "Check solid counts, diagram/answer agreement, orientation assumptions, valid cube nets versus overlaps, distinct choices, final review, and restart.",
    "aspects": [
      {
        "name": "Visual grounding",
        "explanation": "SVG requirements tie each challenge to inspectable diagrams instead of text-only geometry trivia."
      },
      {
        "name": "Assumption setting",
        "explanation": "Upright orientation and orthographic views prevent multiple interpretations of the same question."
      },
      {
        "name": "Terminology contract",
        "explanation": "Defining faces as flat avoids inconsistent counts for curved solids."
      },
      {
        "name": "Targeted misconceptions",
        "explanation": "Zero vertices and invalid nets identify specific concepts the generated distractors should test."
      }
    ],
    "title": "Shape Expedition"
  },
  "factorisation-race": {
    "goal": "Practise complete Class 8 factorisation, including common factors, quadratic trinomials, and differences of squares.",
    "rules": "Build a two-player 24-square digital dice race. Correct answers stay and earn 2 points, or 5 on squares 7, 14, and 21; wrong answers move back one square, stopping at START. Reach/pass 24 and answer correctly to win; a wrong final answer returns to the position before the roll. Show four distinct choices, a worked explanation, and a separate Next player step. Require complete factorisation. Use the supplied checked question list and creator credit when available, otherwise label replacements as new adaptations. No timer; points track learning but finishing wins.",
    "example": "3a² − 12 = 3(a − 2)(a + 2); 3(a² − 4) is not fully factorised. x² − 4x + 4 = (x − 2)². All positive factors of 12 are 1, 2, 3, 4, 6, 12.",
    "checks": "Expand the correct choices to verify the original polynomials; ensure distractors are wrong or explicitly incomplete, and check bonuses, final-square returns, turn order, and reset.",
    "aspects": [
      {
        "name": "Precision in the task verb",
        "explanation": "“Factorise completely” rules out stopping after only removing a common factor."
      },
      {
        "name": "Contrastive examples",
        "explanation": "The complete/incomplete pair teaches the stopping criterion with a concrete expression."
      },
      {
        "name": "Independent verification",
        "explanation": "Expanding factors checks mathematical correctness through a different operation."
      },
      {
        "name": "Rule completeness",
        "explanation": "Points, boundaries, and one-attempt handoff are stated explicitly so the generator need not invent scoring behaviour."
      }
    ],
    "title": "Factorisation Race"
  },
  "half-way-race": {
    "goal": "Help 2–4 players compare proper fractions with one half using arithmetic and visual fraction strips.",
    "rules": "Build a shared-device 20-square dice race. A roll gives a target square; compare its fraction with 1/2 using <, =, or >. A correct answer moves to the target; a wrong answer keeps the pre-roll position. Cap overshoots at 20 and require a correct comparison to finish. Include stacked fractions, equal-length fraction strips, a halfway guide, optional hints without penalty, and worked explanations after every answer. Changing player count or restarting resets the game. Explicitly label this as a browser adaptation of the comparing-fractions concept.",
    "example": "3/8 < 1/2 because 2 × 3 = 6 < 8. 6/12 = 1/2. 5/8 > 1/2. Both comparison strips must show the same-sized whole.",
    "checks": "Check all three relations, equivalent halves, wrong-answer position, overshoots, 2–4 player rotation, hint behaviour, one attempt, and restart.",
    "aspects": [
      {
        "name": "Multiple representations",
        "explanation": "Arithmetic and equal-whole strips reinforce the same comparison through two representations."
      },
      {
        "name": "Balanced examples",
        "explanation": "Less, equal, and greater examples prevent treating every fraction as strictly above or below one half."
      },
      {
        "name": "Movement contract",
        "explanation": "The pre-roll position rule distinguishes this adaptation from games that keep a wrong landing."
      },
      {
        "name": "Fairness and access",
        "explanation": "No-penalty hints and untimed turns support discussion without silently changing scoring."
      }
    ],
    "title": "Halfway Race"
  },
  "gradient-clash": {
    "goal": "Practise finding signed gradients while choosing a category in an eight-round card contest against a computer.",
    "rules": "Use new explorer cards, each with Strength, Speed and Agility represented by maths tasks. Offer three levels: coefficient in y = mx + c, rearranging ay = bx + c, and two-point gradient. The player chooses a category and types an integer, decimal or fraction; the computer always calculates correctly. A correct answer competes by higher signed gradient; an incorrect answer gives the cards to the computer. Each round has two cards. Ties carry cards forward; a final-round tie splits the pending cards equally. Most cards after eight rounds wins. Reveal both cards and worked solutions after submission. Generate no vertical lines. No timer or themed third-party character cards.",
    "example": "−1 beats −3. From (3,6) and (7,9), m = (9−6)/(7−3) = 3/4. Accept 3/4 and 0.75; reject a zero denominator.",
    "checks": "Check generated gradients, fraction parsing, negative comparisons, one submission, card conservation, tie carryover/final split, difficulty resets, and full matches.",
    "aspects": [
      {
        "name": "Progressive difficulty",
        "explanation": "Three concrete input forms define progression without a vague “easy/hard” label."
      },
      {
        "name": "Normalization boundaries",
        "explanation": "Equivalent numeric formats are accepted while division by zero has explicit rejection behaviour."
      },
      {
        "name": "Negative example",
        "explanation": "The signed comparison example prevents ranking by absolute steepness."
      },
      {
        "name": "Conservation invariant",
        "explanation": "Two cards per round plus explicit tie accounting gives a reliable way to test scoring."
      }
    ],
    "title": "Gradient Clash"
  },
  "fraction-splash": {
    "goal": "Use fraction walls to show that different subdivisions can represent the same amount.",
    "rules": "Create six solo/cooperative rounds. Each presents one proper target fraction and nine shuffled cards: exactly three equivalent fractions formed by multiplying both terms by 2, 3 and 4, plus six non-equivalent decoys. Require exactly three selections; allow deselection. Check once per round and award one match per correct selected card, up to 18 total. Initially shade only the target strip. After checking, reveal equivalent subdivisions on equal-length strips with aligned amount markers, label correct/missed/wrong choices, and explain the equivalence. Provide a final report, new shuffled targets, and stacked fraction notation. No timer.",
    "example": "1/2 = 2/4 = 3/6 = 4/8. All shaded bars end halfway across the same whole, even though the pieces have different widths.",
    "checks": "Check exact match counts, unique card representations, no accidental equivalent decoys, a three-selection cap, one scoring action, aligned strips, six-round totals, and restart.",
    "aspects": [
      {
        "name": "Generator invariants",
        "explanation": "Exactly three matches and six true decoys make the selection task objectively checkable."
      },
      {
        "name": "Coherent visual model",
        "explanation": "Equal strip lengths and aligned endpoints prevent visually misleading equivalence demonstrations."
      },
      {
        "name": "Feedback specification",
        "explanation": "Correct, missed, and wrong states show what the student needs to revise after the single attempt."
      },
      {
        "name": "Bounded output",
        "explanation": "Six rounds and eighteen available matches define a clear session size and scoring limit."
      }
    ],
    "title": "Fraction Splash!"
  },
  "safari-whole": {
    "goal": "Teach complementary fractions through tactical draw–pair–discard play against a computer.",
    "rules": "Create an 80-card numeric fraction deck; deal eight to each explorer and automatically remove initial whole pairs. On a turn, draw from the deck or top discard, optionally remove any pairs summing exactly to one, then discard one card. Clearing the hand, including by discarding the last card, wins. Use the same rules for the computer, which prefers a useful discard before drawing blindly. Auto-call SAFARI at two cards. Reject invalid pairs without penalty draws and show arithmetic feedback. Recycle discards when the deck empties, preserving the top discard. After 30 turns each, smaller hand wins; equal hands draw. Handle empty starting hands, with a shared result if both are empty. Include a journal and hidden computer hand.",
    "example": "1/2 + 2/4 = 1 is a valid pair. 5/6 + 2/6 is too large. Drawing can make a hand odd; after pairing and discarding, the completed-turn hand remains even.",
    "checks": "Check 80 unique card identities throughout play, pair arithmetic, parity after completed turns, deck recycling, final discard, turn-limit finish, hidden information, and restart.",
    "aspects": [
      {
        "name": "Ambiguity resolution",
        "explanation": "Explicit finishing, recycling, and turn-limit rules address gaps in the source description."
      },
      {
        "name": "Fair opponent contract",
        "explanation": "The computer follows the same actions rather than secretly removing arbitrary cards."
      },
      {
        "name": "State invariants",
        "explanation": "Card conservation and completed-turn parity reveal bugs that a few manual turns may miss."
      },
      {
        "name": "Privacy of game state",
        "explanation": "The journal records observable actions without exposing the opponent’s hidden hand."
      }
    ],
    "title": "Safari Whole-in-One"
  },
  "deck-discovery": {
    "goal": "Practise recognising whole pairs by watching the newest two cards of a shared fraction pile.",
    "rules": "Allow 2–4 local players, with quick eight-card decks or full equal shares from an 80-card deck after one opening card. Set unused cards aside. The active player flips a personal card, then makes one Whole pair or Not a whole pair call if the pile has at least two cards. A correct whole call captures the entire pile into a scoring collection; any other outcome leaves it in place. Count correct calls, show the sum explanation, and pass the device. After a capture, the next card opens a fresh pile without a comparison. End when all personal decks are empty. Most captured cards wins; correct calls break ties; remaining ties share the win. Unclaimed central cards do not score. No timer.",
    "example": "Only the top two cards count: 1/4 + 3/4 = 1 captures the whole pile, even if older cards underneath have other fractions.",
    "checks": "Check equal decks/turns, card conservation, false calls, single-card piles, full-pile capture, no repeated submissions, unclaimed leftovers, tiebreaks, and settings resets.",
    "aspects": [
      {
        "name": "Scope of attention",
        "explanation": "“Only the top two” prevents incorrectly searching the whole pile for any possible pair."
      },
      {
        "name": "Adapted objective",
        "explanation": "Scoring collections resolve the source conflict between collecting cards and winning by shedding them."
      },
      {
        "name": "Turn structure",
        "explanation": "The active player calls once, making the shared-device game work without simultaneous speed input."
      },
      {
        "name": "Complete end conditions",
        "explanation": "Explicit unused, captured, and unclaimed card categories make final scores auditable."
      }
    ],
    "title": "Deck of Discovery"
  },
  "equivalent-superheroes": {
    "goal": "Practise equivalent fractions while collecting answer tokens on a perimeter board.",
    "rules": "Create the 20-space clockwise perimeter with 15 answer circles and a ten-turn limit for each of 2–4 players. Use supplied board questions and tokens if available; otherwise clearly label a new board as an adaptation. On fraction spaces, enter a missing numerator with a specified denominator. A correct solution claims one unclaimed exact matching token. Duplicate circles are separate; covered answers earn no token. Roll again adds a roll within the same turn. Move +2 resolves its destination. Miss a turn ends this turn and skips the next scheduled turn, which counts toward ten. START is a later-lap rest space. Most tokens wins; tied leaders share; all tokens claimed ends early. Use stacked fractions and player labels beyond colour.",
    "example": "1/2 = ?/4 requires numerator 2 and claims a 2/4 token, not a differently written equivalent token. Two distinct 3/4 circles may be claimed on separate turns.",
    "checks": "Check board wraparound, exact representation matching, duplicate token ownership, extra-roll accounting, skipped turns, all-token finish, ten-turn caps, and shared wins.",
    "aspects": [
      {
        "name": "Mechanic identity",
        "explanation": "Perimeter movement and token collection distinguish this game from a generic fraction race."
      },
      {
        "name": "Representation constraint",
        "explanation": "The specified denominator defines the requested answer even when other tokens have equal value."
      },
      {
        "name": "Multiplicity example",
        "explanation": "Duplicate 3/4 circles are explicitly separate objects, preventing accidental deduplication."
      },
      {
        "name": "Turn accounting",
        "explanation": "Extra rolls and skipped scheduled turns are defined against the ten-turn limit rather than left implicit."
      }
    ],
    "title": "Equivalent Fraction Superheroes"
  },
  "super-maths-junior": {
    "goal": "Build the Junior Super Maths 1–100 board race to practise addition, subtraction, multiplication, division, parentheses and signed arithmetic.",
    "rules": "Support 2–4 players on one device, starting before square 1. Preserve the Junior printable board operations when supplied; otherwise provide a checked replacement labelled as an adaptation. Roll a die, then apply the landing square’s operation to its square number. Blank squares are rests. Ask for the result with four distinct choices and explanations; include “Not a whole number” when appropriate. Correct answers move to the result; wrong answers stay on the landing square. If the result is non-whole or outside 1–100, also stay. Apply only one operation per turn, never chain destination operations. A roll reaching/passing 100 lands on 100 and wins; an operation reaching 100 also wins. Include all 100 squares, independently scrollable on small screens, player labels and restart. No timer.",
    "example": "Square 36 with +(4×7) gives 36 + 28 = 64. Apply no further operation at 64. Square 96 gives 108, so stay on 96.",
    "checks": "Independently evaluate every board operation, including out-of-board integer results; check BODMAS, single-operation movement, rest squares, finish/overshoot rules, choice uniqueness, 2–4 player rotation and reset.",
    "aspects": [
      {
        "name": "Source and adaptation boundary",
        "explanation": "The prompt preserves the supplied Junior board but requires honest labelling if those operations are unavailable."
      },
      {
        "name": "Operational example",
        "explanation": "The worked calculation clarifies that the operation uses the landing square’s number, not the roll or previous position."
      },
      {
        "name": "Stopping rule",
        "explanation": "“One operation, no chaining” prevents destination squares from recursively moving the token."
      },
      {
        "name": "Level-specific verification",
        "explanation": "The checks name out-of-board integer results, so the validation targets difficulties specific to this variant."
      }
    ],
    "title": "Super Maths · Junior"
  },
  "super-maths-senior": {
    "goal": "Build the Senior Super Maths 1–100 board race to practise powers, square/cube roots, LCM, GCD, averages, fractions, signed arithmetic and BODMAS.",
    "rules": "Support 2–4 players on one device, starting before square 1. Preserve the Senior printable board operations when supplied; otherwise provide a checked replacement labelled as an adaptation. Roll a die, then apply the landing square’s operation to its square number. Blank squares are rests. Ask for the result with four distinct choices and explanations; include “Not a whole number” when appropriate. Correct answers move to the result; wrong answers stay on the landing square. If the result is non-whole or outside 1–100, also stay. Apply only one operation per turn, never chain destination operations. A roll reaching/passing 100 lands on 100 and wins; an operation reaching 100 also wins. Include all 100 squares, independently scrollable on small screens, player labels and restart. No timer.",
    "example": "35 + LCM(3,7) = 56. 99 − 3²(√3)² = 72. A non-whole result, such as 30 + Avg(15,20) = 47.5, leaves the token on 30.",
    "checks": "Independently evaluate every board operation, including irrational and fractional results; check BODMAS, single-operation movement, rest squares, finish/overshoot rules, choice uniqueness, 2–4 player rotation and reset.",
    "aspects": [
      {
        "name": "Source and adaptation boundary",
        "explanation": "The prompt preserves the supplied Senior board but requires honest labelling if those operations are unavailable."
      },
      {
        "name": "Operational example",
        "explanation": "The worked calculation clarifies that the operation uses the landing square’s number, not the roll or previous position."
      },
      {
        "name": "Stopping rule",
        "explanation": "“One operation, no chaining” prevents destination squares from recursively moving the token."
      },
      {
        "name": "Level-specific verification",
        "explanation": "The checks name irrational and fractional results, so the validation targets difficulties specific to this variant."
      }
    ],
    "title": "Super Maths · Senior"
  },
  "roll-convert": {
    "goal": "Combine improper-fraction conversion with dice-row strategy and four-in-a-row play.",
    "rules": "Use a 6 × 6 fraction grid with the supplied printable values when available, including exact whole-number cases; otherwise label a checked new grid. Two players alternate. Roll 1–6 to select a row, then choose any unclaimed square in that row. Enter whole part, numerator, and denominator using a clear stacked mixed-number form. Require a simplified proper fractional part; for an exact whole number, allow blank fraction fields. Correct answers claim the square, wrong answers leave it open, and a full rolled row skips the turn. Four claims in any horizontal/vertical/diagonal direction wins; a full board without a line draws. Show division/remainder working and a separate Next player button. No timer.",
    "example": "23/4 = 5 3/4. 16/8 = 2, with no fractional part. For 14/4, accept 3 1/2; 3 2/4 is not in simplest form.",
    "checks": "Check every grid conversion, row-restricted selection, exact wholes, invalid/zero denominators, simplified fractions, full-row skips, all line directions, draws, one attempt, and restart.",
    "aspects": [
      {
        "name": "Distinct interaction constraint",
        "explanation": "The die selects a row rather than moving a token, which preserves this variant’s strategic identity."
      },
      {
        "name": "Positive and negative examples",
        "explanation": "Whole and simplified/unsimplified examples define exactly what the answer checker should accept."
      },
      {
        "name": "Input contract",
        "explanation": "Separate whole/numerator/denominator fields avoid parsing an ambiguous string such as “3 1/2”."
      },
      {
        "name": "Boundary tests",
        "explanation": "Full rows and row-wrap false wins are called out because they are specific failure modes of this board."
      }
    ],
    "title": "Roll and Convert"
  },
  "prime-jump": {
    "goal": "Teach classification of numbers 1–30 as prime, composite, or neither through a shared-device race.",
    "rules": "Use the Prime Jump worked example as the starting rules. Allow 2–4 players, rolling along a 30-square track. Classify the landing number. A correct answer stays; a prime additionally earns one star. A wrong answer moves back one square, stopping at START. A roll reaching/passing 30 lands on 30 and requires a correct classification to win; a wrong final answer returns to the pre-roll position. The first correct finish wins; stars record learning and do not override sequential finish order. Explain each classification using positive factors, including why 1 is neither. Provide restart, player labels/symbols, and untimed turns.",
    "example": "1 has one positive factor and is neither. 13 has factors 1 and 13, so it is prime and earns a star. 30 has more than two factors and is composite.",
    "checks": "Check all classifications 1–30, stars only on correct primes, START boundary, final-square returns, capped overshoots, turn rotation, repeat-click guards, and reset.",
    "aspects": [
      {
        "name": "Definition before implementation",
        "explanation": "The examples establish the special status of 1 instead of incorrectly treating it as prime."
      },
      {
        "name": "Reward specification",
        "explanation": "Stars are awarded only for correct prime classifications, making the learning incentive precise."
      },
      {
        "name": "Clarified source rule",
        "explanation": "The worked example’s star tiebreaker is replaced with an explicit sequential-finish interpretation."
      },
      {
        "name": "Exhaustive domain check",
        "explanation": "There are only thirty numbers, so asking to verify every classification is feasible and stronger than a few samples."
      }
    ],
    "title": "Prime Jump!"
  }
};
function buildPrompt(id){
 const entry=entries[id];if(!entry)throw new Error('Unknown game prompt: '+id);
 return [
  'ROLE\nAct as an educational game designer and front-end developer.',
  'LEARNING GOAL\nCreate “'+entry.title+'”. '+entry.goal,
  'GAMEPLAY AND CONTENT\n'+entry.rules,
  'WORKED EXAMPLE AND EDGE CASES\n'+entry.example,
  'BUILD REQUIREMENTS\nDeliver a complete responsive browser game using HTML, CSS and JavaScript, without a build step, accounts, analytics or required external services. Use locally bundled dependencies if a feature needs them. Provide clear setup/rules, keyboard and touch controls, visible focus, descriptive control labels, live feedback and symbols/text in addition to colour. Use stacked numerator/denominator notation with spacing after whole numbers wherever fractions appear. Preserve supplied content and credit; label invented content and rule changes as adaptations. Do not fetch missing source files or claim they were reviewed. Do not add music, sound effects or speech as part of this task.',
  'VALIDATION\n'+entry.checks+' Test the meaningful logic and complete game flow, including invalid actions and reset. Report what passed and any checks that could not run.',
  'DELIVERABLES\nProvide the complete game files, editable question/board data where relevant, a silent SVG thumbnail, catalog metadata, offline-cache integration instructions, and a short README covering setup, rules, adaptations and checks. If working inside an existing game collection, follow its structure and preserve unrelated work.'
 ].join('\n\n');
}
async function writeClipboard(text,button){
 try{if(root.navigator?.clipboard?.writeText){await root.navigator.clipboard.writeText(text);return true;}}catch{}
 const field=document.createElement('textarea');field.value=text;field.setAttribute('aria-label','Prompt clipboard buffer');field.setAttribute('readonly','');
 Object.assign(field.style,{position:'fixed',left:'-10000px',top:'0'});document.body.append(field);
 try{field.select();return typeof document.execCommand==='function'&&document.execCommand('copy')===true;}
 catch{return false;}
 finally{field.remove();button.focus({preventScroll:true});}
}
function createPanel(id){
 const entry=entries[id];if(!entry)return null;
 const panel=document.createElement('section');panel.className='game-prompt';panel.dataset.game=id;panel.setAttribute('aria-label',entry.title+' generation prompt');
 const details=document.createElement('details');details.className='game-prompt-disclosure';details.open=false;
 const summary=document.createElement('summary');summary.textContent='Generation prompt';
 const content=document.createElement('div');content.className='game-prompt-content';
 const intro=document.createElement('p');intro.textContent='A reusable prompt for building this game or a clearly labelled adaptation. It describes the desired result, not the original chat history.';
 const pre=document.createElement('pre');pre.className='game-prompt-text';pre.tabIndex=0;pre.setAttribute('aria-label',entry.title+' prompt text');pre.textContent=buildPrompt(id);
 const heading=document.createElement('h3');heading.textContent='Why this prompt works';
 const list=document.createElement('ul');list.className='game-prompt-aspects';
 for(const aspect of entry.aspects){const item=document.createElement('li');const title=document.createElement('strong');title.textContent=aspect.name+'. ';const explanation=document.createElement('span');explanation.textContent=aspect.explanation;item.append(title,explanation);list.append(item);}
 content.append(intro,pre,heading,list);details.append(summary,content);
 const copy=document.createElement('button');copy.type='button';copy.className='game-prompt-copy';copy.textContent='Copy prompt';copy.setAttribute('aria-label','Copy generation prompt for '+entry.title);
 const status=document.createElement('p');status.className='game-prompt-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 let resetTimer;
 copy.addEventListener('click',async()=>{
  if(copy.disabled)return;copy.disabled=true;copy.setAttribute('aria-busy','true');root.clearTimeout(resetTimer);
  const ok=await writeClipboard(buildPrompt(id),copy);
  copy.disabled=false;copy.removeAttribute('aria-busy');copy.textContent=ok?'Copied!':'Copy prompt';status.textContent=ok?'Prompt copied.':'Copy was unavailable. Expand the prompt, select its text, and copy it manually.';
  if(ok)resetTimer=root.setTimeout(()=>{copy.textContent='Copy prompt';},2000);
 });
 // Keep Copy outside <summary>/<details>: copying never toggles the disclosure or navigates.
 panel.append(details,copy,status);return panel;
}
const api={entries,buildPrompt,createPanel};if(typeof module!=='undefined')module.exports=api;
else{
 root.GamePrompts=api;
 const id=document.currentScript?.dataset.game;
 if(id){const panel=createPanel(id);if(panel)(document.querySelector('main')||document.body).append(panel);}
}
})(typeof globalThis!=='undefined'?globalThis:this);
