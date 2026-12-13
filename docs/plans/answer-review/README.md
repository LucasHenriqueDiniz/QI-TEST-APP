# Plan — Answer review

Decision D4 (`docs/architecture/ARCHITECTURE.md`) left answer review out of the
UI redesign, to be built once the closed test was running. The screen is
specified in `docs/research/ui-redesign/README.md` §5.7.

| slice | delivers | new native module |
|---|---|---|
| 01 | the chosen option is stored, and "Revisar respostas" shows each question with the choice and the right answer | — |
| 02 | every item in the bank has an explanation of its key in pt, en and es, tested, not shown yet | — |
| 03 | "Ver explicação" on each reviewed question; one rewarded ad unlocks the explanations of that test (D10) | — (rewarded is in the ads SDK already installed) |

Slice 02 texts were checked against the items by two agents that did not write them (text items; patterns from the
rendered images). Pattern p18's key disagrees with its rule; it is left as it is for the owner to decide.

The rules in `docs/plans/ui-redesign/README.md` ("Rules every slice inherits")
apply here too.
