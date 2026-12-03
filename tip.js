/* =========================================================
   Reset-3-2-1 — Tip of the day
   One tip per calendar day, picked from a fixed list.
   No accounts, no cookies, no storage of any kind.
   ========================================================= */

(() => {
  "use strict";

  const TIPS = [
    /* TIPS:START */
    {
      tag: "Breathe",
      title: "Four rounds of box breathing",
      body: "In for four counts, hold for four, out for four, hold for four. Four rounds is usually enough to take the edge off the alarm before it turns into a story.",
      action: "Do one round now, before you read anything else."
    },
    {
      tag: "Ground",
      title: "Name five things you can see",
      body: "Look around and name five things out loud or under your breath, then four you can hear, three you can touch. It pulls attention out of the loop and back into the room.",
      action: "Do the full count once, slowly, without rushing to the next thing."
    },
    {
      tag: "Focus",
      title: "The one-thing rule",
      body: "Pick the single next thing that matters and write it on a sticky note. Everything else is allowed to wait, even the things that feel loud.",
      action: "Put the note where your eyes land, not in an app."
    },
    {
      tag: "Sleep",
      title: "Park tomorrow on paper",
      body: "Before bed, write tomorrow's first task and anything you are afraid of forgetting. The list holds it so your head does not have to keep checking.",
      action: "Leave the paper outside the bedroom, not on the pillow."
    },
    {
      tag: "Reframe",
      title: "Name the feeling in one word",
      body: "Not the whole story — just one word: tense, flat, wired, sad, restless. Naming it lowers the volume and makes it easier to choose what to do next.",
      action: "Say the word quietly, then take one slow breath."
    },
    {
      tag: "Move",
      title: "Two minutes of walking",
      body: "Not exercise, just walking — to the window, down the hall, outside and back. Movement changes the input your brain is working with.",
      action: "Set a two-minute timer and go before you decide whether you feel like it."
    },
    {
      tag: "Connect",
      title: "Send one small message",
      body: "A two-line text to someone you like, no agenda and no explanation needed. Contact is a load-bearing wall, even when you do not feel like talking.",
      action: "Pick the person first, then type — not the other way around."
    },
    {
      tag: "Breathe",
      title: "The physiological sigh",
      body: "Two inhales through the nose, one long exhale through the mouth. Repeat three times. It is the fastest reset your body offers for free.",
      action: "Use it in the moment you notice your shoulders are up."
    },
    {
      tag: "Ground",
      title: "Press your feet down",
      body: "Feel both feet flat on the floor and press down for five seconds, then release. Notice the chair holding you up.",
      action: "Do it now, while you are still reading this."
    },
    {
      tag: "Focus",
      title: "Ten minutes, one thing",
      body: "Set a timer for ten minutes and work on one task with everything else closed. Ten honest minutes beats an hour of hovering.",
      action: "Close every tab you are not using before you start."
    },
    {
      tag: "Reframe",
      title: "Open the worry window",
      body: "Pick a fifteen-minute slot later today and write down what is circling. Until then, when the worry shows up, tell it the time and place.",
      action: "Put the slot in your calendar so it is real."
    },
    {
      tag: "Sleep",
      title: "Dim the last hour",
      body: "Lower the lights an hour before bed and put the bright screen out of reach. The body reads light as information about when to wind down.",
      action: "Turn off the overhead light and switch to one small lamp."
    },
    {
      tag: "Breathe",
      title: "Exhale longer than you inhale",
      body: "Breathe in for four, out for six or seven. The long exhale is the part that signals safety.",
      action: "Do six breaths with your hand on your belly."
    },
    {
      tag: "Move",
      title: "Shoulders, jaw, hands",
      body: "Roll your shoulders back three times, let your jaw hang loose for five seconds, then open and close your hands slowly.",
      action: "Notice which of the three was holding the most tension."
    },
    {
      tag: "Focus",
      title: "Write the next physical step",
      body: "\"Plan the week\" is not a step. \"Open the calendar and put three things in it\" is. Shrink it until your body knows what to do.",
      action: "Say the step out loud, then do only that."
    },
    {
      tag: "Ground",
      title: "Cold water on the wrists",
      body: "Run cold water over your wrists and forearms for twenty seconds. A sharp physical signal can interrupt a rising spiral.",
      action: "Dry your hands slowly and notice the temperature change."
    },
    {
      tag: "Reframe",
      title: "Two columns: mine, not mine",
      body: "Draw a line down a page. On the left, what you can actually affect today. On the right, everything else.",
      action: "Pick one item from the left column and let the rest go until tomorrow."
    },
    {
      tag: "Connect",
      title: "Say it out loud to someone",
      body: "A sentence to a friend, a colleague, a helpline — spoken words are harder to keep circling than thoughts.",
      action: "Decide who, then send the first sentence today."
    },
    {
      tag: "Breathe",
      title: "Six slow breaths, counted",
      body: "Count six breaths in your head, one number per full breath. The counting gives the busy part of your mind a small job.",
      action: "If you lose count, start again at one without judging it."
    },
    {
      tag: "Focus",
      title: "One tab at a time",
      body: "Close everything except the page you need, including the ones you are \"keeping open\" for later. Later can reopen them.",
      action: "Close three tabs right now, before you read on."
    },
    {
      tag: "Sleep",
      title: "Same wake-up time",
      body: "After a bad night the instinct is to sleep in. Keeping the wake-up time steady is what rebuilds the rhythm fastest.",
      action: "Set the alarm for the usual time tonight, even if you doubt it."
    },
    {
      tag: "Move",
      title: "Ten slow squats",
      body: "Slow down on the way down, stand up with control. It is enough to move blood and change the mood of the room you are in.",
      action: "Count out loud so you cannot rush them."
    },
    {
      tag: "Reframe",
      title: "What would you tell a friend?",
      body: "Say the situation out loud as if it were happening to someone you like. Then notice the difference between that voice and yours.",
      action: "Write the friend version down in one sentence."
    },
    {
      tag: "Ground",
      title: "The 5-4-3-2-1 sweep",
      body: "Five things you see, four you hear, three you can touch, two you can smell, one you can taste. Go in order and do not skip.",
      action: "Do it with your eyes open, in the room you are in."
    },
    {
      tag: "Focus",
      title: "Three-minute brain dump",
      body: "Set three minutes and write every open loop on one page, badly and fast. The point is emptying, not organising.",
      action: "Circle the one item you will touch first tomorrow."
    },
    {
      tag: "Breathe",
      title: "One sigh before the hard thing",
      body: "Before the email, the call, the conversation: one long exhale, then begin. The pause is what stops you starting from panic.",
      action: "Do it at the door, or with your hand on the mouse."
    },
    {
      tag: "Sleep",
      title: "Out of bed after twenty minutes",
      body: "If you are awake and frustrated, get up, keep the lights low and do something dull until sleepy. Beds should stay boring.",
      action: "Keep a book or a chair nearby so the plan is easy."
    },
    {
      tag: "Connect",
      title: "Thank someone specifically",
      body: "Not \"thanks for everything\" — one concrete thing they did and what it changed. Specific thanks land and last.",
      action: "Send it today, even if it feels slightly awkward."
    },
    {
      tag: "Move",
      title: "Ten minutes of daylight",
      body: "Outside, no destination, no podcast needed. Morning light is the strongest signal your body has for when to be awake.",
      action: "Go before the day fills up, even if it is grey."
    },
    {
      tag: "Reframe",
      title: "\"A thought, not the truth\"",
      body: "When a thought arrives with certainty, add the phrase: \"I am having the thought that…\". It creates a small, useful distance.",
      action: "Try it once on the loudest thought you had today."
    },
    {
      tag: "Focus",
      title: "Stop at a good point",
      body: "Leave the task somewhere easy to pick up — mid-sentence, mid-step, with a note on what comes next. Tomorrow starts with traction instead of friction.",
      action: "Write the next line before you close the laptop."
    },
    {
      tag: "Focus",
      title: "Effective work",
      body: "Set 2 hours daily for deep, distraction-free work. Use the time-blocking method to dedicate slots only to important tasks.",
      action: "Block two hours tomorrow morning, before opening email."
    },
    {
      tag: "Reframe",
      title: "Decision-making",
      body: "Pause before decisions — write down the fast \"gut answer\", then challenge it with slower, logical reasoning.",
      action: "Write the gut answer first, then argue with it on paper."
    },
    {
      tag: "Learn",
      title: "New skills",
      body: "Pick a new skill and practice 20 minutes a day for 20 days, focusing only on the fundamentals.",
      action: "Choose the skill today and put 20 minutes in the calendar."
    }
  /* TIPS:END */
  ];

  const live = document.getElementById("tip-live");
  if (!live) return;

  const footnote = document.getElementById("tip-footnote");
  if (footnote) {
    footnote.textContent = `Tips rotate on a ${TIPS.length}-day cycle, counted from the date on your device. Nothing is sent anywhere, and nothing is saved — reload, and you are back to today.`;
  }

  const els = {
    tag: document.getElementById("tip-tag"),
    date: document.getElementById("tip-date"),
    title: document.getElementById("tip-title"),
    body: document.getElementById("tip-body"),
    action: document.getElementById("tip-action"),
    next: document.getElementById("tip-next"),
    reset: document.getElementById("tip-reset"),
    position: document.getElementById("tip-position")
  };

  const startOfYear = (d) => Date.UTC(d.getFullYear(), 0, 1);
  const dayNumber = (d) => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - startOfYear(d)) / 86400000);

  const now = new Date();
  const base = dayNumber(now) % TIPS.length;
  let offset = 0;

  const dateLabel = now.toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  const render = () => {
    const tip = TIPS[(base + offset) % TIPS.length];

    els.tag.textContent = tip.tag;
    els.title.textContent = tip.title;
    els.body.textContent = tip.body;
    els.action.textContent = tip.action;
    els.date.textContent = dateLabel;

    const extra = offset !== 0;
    els.reset.hidden = !extra;
    els.position.textContent = extra ? `Extra tip ${offset + 1}` : "Today's tip";
  };

  els.next.addEventListener("click", () => {
    offset += 1;
    render();
    els.title.focus({ preventScroll: true });
  });

  els.reset.addEventListener("click", () => {
    offset = 0;
    render();
    els.title.focus({ preventScroll: true });
  });

  els.title.setAttribute("tabindex", "-1");
  render();
})();
