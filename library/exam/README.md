# How the skills are tested

Each skill gets one brief. A model answers it three times on its own and three times with the skill. A program then opens every answer in a real browser and tries to break it.

## Results, 28 December 2026

| Brief | Skill | Model | On its own | With the skill |
|---|---|---|---|---|
| [Drawer](briefs/drawer.md), 8 checks | [gestures](https://github.com/emilkowalski/skills/tree/main/skills/gestures) | Claude Opus 5.6 | 8, 8, 7 | 8, 8, 2 |
| | | Gemini Helium (high) | 7, 7, 7 | 8, 8, 8 |
| [Place card](briefs/place-card.md), 11 checks | [break-ui](https://github.com/emilkowalski/skills/tree/main/skills/break-ui) | Claude Opus 5.6 | 11, 11, 11 | 11, 11, 11 |
| | | Gemini Helium (high) | 10, 9, 9 | 11, 11, 11 |

What the lower scores had in common:

- **Drawer, caught while closing.** The four runs that lost only this point switch the sheet off (`inert` or `pointer-events: none`) as soon as it starts to close. A finger goes through it to the page below.
- **Drawer, Opus with the skill, 2 of 8.** The sheet listens for `lostpointercapture` to cancel a drag. Taking the pointer over from the handle fires that same event, so every touch drag that starts on the handle cancels itself. Dragging with a mouse still works.
- **Place card, Gemini on its own.** All three show nothing for an empty list. One also leaves a missing name blank, and one prints 12840 without a separator.

## Posters, picked blind, 28 December 2026

One [brief](briefs/poster.md), two models, three runs each, with and without [a list of things to leave out](lists/poster/LIST.md). A program cannot judge how a poster looks, so the owner of this library picked the better one of each pair without knowing which side used the list. The sides were shuffled.

| Model | Picked the one with the list | Picked the one without |
|---|---|---|
| Claude Opus 5.6 | 2 | 1 |
| Claude Haiku 5.5 | 1 | 2 |

- **A tie, so no sign that the list helps.** Six pairs and one person cannot show a small difference either way.
- **Two pairs were not a fair fight.** Haiku cut off its own title in run 3 without the list, and let two lines overlap in run 1 with it. Without those two pairs it is still a tie, 2 to 2.
- **The list changed what Haiku drew.** All three posters made with it are text only. All three without it show a boat under a night sky. Opus drew a picture every time.
- **The list leaves a visible style.** Someone who knows the list may guess which side used it, so this was less blind than it sounds.
- Gemini was planned but its free quota ran out, so Haiku took its place before anyone had seen a Haiku poster.
- `poster.mjs` saves the pictures and lists every text it finds. It reports three Opus titles as missing because they are drawn as shapes. They are visible.

## What this does not show


- Three runs each is a small sample. One bad run moves a result a lot.
- Several checks follow advice that is in the skills, so this measures whether a model follows that advice, not taste.
- The place card brief is too easy for Opus, so it says nothing about the skill there.
- Opus wrote files in an empty folder. Gemini's command line tool could not use files without broader permissions, so its files went into the prompt and it replied with the page.
- Touch is simulated in one desktop browser. No real phone, Safari or Firefox was used.
- No model could open a browser or see the checks.

## Run it again

You need `claude`, `agy` and `ego-browser`.

```sh
git clone https://github.com/emilkowalski/skills /tmp/emil-skills
git -C /tmp/emil-skills checkout 3ee2f065beba5b627beba0217d79d17b9c2a8423
cp -R /tmp/emil-skills/skills library/exam/skills

python3 library/exam/run.py 4 drawer-opus-skill-4      # writes runs/drawer-opus-skill-4.html
python3 -m http.server 8790 --bind 127.0.0.1 -d library &
bash library/exam/grade.sh drawer-opus-skill-4
```

The posters use the same `run.py`, for example `poster-haiku-skill-4`. The first lines of `poster.mjs` say how to save the pictures.

`control/` holds a drawer that should pass, one that should not, and the untouched card. Grade those first after any change to `grade.mjs`.
