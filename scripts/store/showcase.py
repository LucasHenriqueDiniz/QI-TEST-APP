"""The sample data behind the store screenshots: what the app has saved on the phone in the pictures.

showcase.json holds a plausible history, eight tests rising to a Detalhado
124. This adds the answers of the newest one, so "Revisar respostas" opens,
and a test paused at a figure question. Used by scripts/device/store_shots.py.
"""
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
BANK = os.path.join(os.path.dirname(os.path.dirname(HERE)), "data", "questions.ts")
ORDER = [0, 1, 2, 3]

# The figure question in the pictures (triangle, cross and star inside three outlines) and the one whose
# explanation is open (1, 1, 2, 4, 7, 13: each number is the sum of the three before it).
FIGURE = ("patterns", "p36")
EXPLAINED = ("matrix", "q8")


def bank():
    """{(category, key): (id, correct option)} of every question, in the bank's order."""
    with open(BANK, encoding="utf-8") as handle:
        found = re.findall(r'id: "(\d+)",\s*category: "(\w+)",\s*questionKey: "(\w+)",.*?correctAnswer: (\d)', handle.read(), re.S)
    return {(category, key): (question_id, int(correct)) for question_id, category, key, correct in found}


def history():
    with open(os.path.join(HERE, "showcase.json"), encoding="utf-8") as handle:
        return json.load(handle)["testHistory"]


def answers(entry):
    """`entry`'s round, with as many right and wrong answers per area as it says; EXPLAINED is a wrong one."""
    questions, rows = bank(), []
    for area in entry["categories"]:
        keys = [key for key in questions if key[0] == area["category"] and key != EXPLAINED][: area["total"]]
        if area["category"] == EXPLAINED[0]:
            keys = [EXPLAINED, *keys[:-1]]
        for index, key in enumerate(keys):
            question_id, correct = questions[key]
            wrong = index < area["total"] - area["correct"]
            rows.append({"questionId": question_id, "chosen": (correct + 1) % 4 if wrong else correct, "order": ORDER})
    return {"date": entry["date"], "answers": rows, "explanations": True}


def explained_number(entry):
    """Where EXPLAINED is in the round: the `number` that /answer takes."""
    question_id = bank()[EXPLAINED][0]
    return next(i for i, row in enumerate(answers(entry)["answers"], start=1) if row["questionId"] == question_id)


def progress(answered=6, total=20):
    """A Rápido test paused at FIGURE."""
    questions = bank()
    others = [question_id for key, (question_id, _) in questions.items() if key != FIGURE][: total - 1]
    ids = [*others[:answered], questions[FIGURE][0], *others[answered:]]
    return {
        "currentIndex": answered,
        "savedAnswers": [{"questionId": question_id, "isCorrect": True, "timeSpent": 12} for question_id in ids[:answered]],
        "questionIds": ids,
        "mode": "rapido",
        "optionOrders": [ORDER] * total,
    }


def storage():
    """The AsyncStorage values, before JSON: nothing in progress and the rating already asked for."""
    tests = history()
    return {"testHistory": tests, "testAnswers": [answers(tests[0])], "reviewPromptedAt": 4102444800000}
