(() => {
  const PASS_MARK = 41;
  const TIME_PER_QUESTION = 15000;

  const setup = document.querySelector("#exam-setup");
  const form = document.querySelector("#exam-question");
  const progress = document.querySelector("#exam-progress");
  const clock = document.querySelector("#exam-clock");
  const prompt = document.querySelector("#exam-prompt");
  const illustration = document.querySelector("#exam-illustration");
  const options = document.querySelector("#exam-options");
  const next = document.querySelector("#exam-next");
  const skip = document.querySelector("#exam-skip");
  const result = document.querySelector("#exam-result");
  const scoreHeading = document.querySelector("#exam-score");
  const summary = document.querySelector("#exam-summary");
  const review = document.querySelector("#exam-review");
  const mistakes = document.querySelector("#exam-mistakes");
  const retry = document.querySelector("#exam-retry");

  let questions = [];
  let answers = [];
  let timed = false;
  let deadline = 0;
  let timer = null;
  let answerBeforeDeadline = null;

  function shuffle(items) {
    const shuffled = [...items];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  function drawQuestions() {
    return shuffle(drivingQuestionGroups.flatMap(({ topic, count, questions }) =>
      shuffle(questions).slice(0, count)
        .map(([prompt, correct, alternatives, explanation, weight = 1, sign]) => ({
          topic, prompt, correct, alternatives, explanation, weight, sign
        }))
    ));
  }

  function drawSign(sign) {
    const image = document.createElement("span");
    image.className = `exam-sign ${sign.style}`;
    image.setAttribute("role", "img");
    image.setAttribute("aria-label", sign.description);
    image.textContent = sign.text ?? "";
    return image;
  }

  function makeOption(answer) {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = answer;
    label.append(radio, answer);
    return label;
  }

  function updateClock() {
    const remaining = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
    if (remaining === 0) {
      recordAnswer(answerBeforeDeadline);
    } else {
      clock.textContent = `${remaining} s left`;
    }
  }

  function selectedAnswer() {
    return options.querySelector(":checked")?.value ?? null;
  }

  function showQuestion() {
    const current = questions[answers.length];
    progress.textContent = `Question ${answers.length + 1} of ${questions.length}`;
    prompt.textContent = current.prompt;
    illustration.replaceChildren(...(current.sign ? [drawSign(current.sign)] : []));
    options.replaceChildren(...shuffle([current.correct, ...current.alternatives]).map(makeOption));
    answerBeforeDeadline = null;
    next.disabled = true;
    const last = answers.length === questions.length - 1;
    next.textContent = last ? "Finish exam" : "Next question";
    skip.textContent = last ? "Skip and finish" : "Skip question";
    prompt.focus();

    clock.hidden = !timed;
    if (timed) {
      deadline = performance.now() + TIME_PER_QUESTION;
      updateClock();
      timer = setInterval(updateClock, 100);
    }
  }

  function missedQuestion(question, answer, number, penalty) {
    const item = document.createElement("li");
    const heading = document.createElement("p");
    const label = document.createElement("strong");
    label.textContent = `Question ${number} · ${question.topic} · −${penalty}`;
    heading.append(label);
    const details = [
      question.prompt,
      `Your answer — ${answer ?? "Unanswered"}`,
      `Correct answer — ${question.correct}`,
      question.explanation
    ].map(text => {
      const line = document.createElement("p");
      line.textContent = text;
      return line;
    });
    item.append(heading, details[0]);
    if (question.sign) item.append(drawSign(question.sign));
    item.append(...details.slice(1));
    return item;
  }

  function showResult() {
    let pointsLost = 0;
    let correct = 0;
    const missed = [];
    for (const [index, question] of questions.entries()) {
      const answer = answers[index];
      if (answer === question.correct) {
        correct++;
        continue;
      }
      const penalty = answer === null ? 1 : question.weight;
      pointsLost += penalty;
      missed.push(missedQuestion(question, answer, index + 1, penalty));
    }
    const score = Math.max(0, questions.length - pointsLost);
    scoreHeading.textContent = `${score}/${questions.length} · ${score >= PASS_MARK ? "Pass" : "Below the pass mark"}`;
    summary.textContent = `${correct} correct · ${answers.filter(answer => answer === null).length} unanswered · ${pointsLost} points deducted`;
    mistakes.replaceChildren(...missed);
    review.hidden = missed.length === 0;
    form.hidden = true;
    result.hidden = false;
    scoreHeading.focus();
  }

  function recordAnswer(answer) {
    if (form.hidden) return;
    clearInterval(timer);
    answers.push(answer);
    if (answers.length === questions.length) {
      showResult();
    } else {
      showQuestion();
    }
  }

  setup.addEventListener("submit", event => {
    event.preventDefault();
    questions = drawQuestions();
    answers = [];
    timed = new FormData(setup).get("mode") === "timed";
    setup.hidden = true;
    form.hidden = false;
    showQuestion();
  });

  options.addEventListener("change", () => {
    if (timed && performance.now() >= deadline) {
      recordAnswer(answerBeforeDeadline);
      return;
    }
    answerBeforeDeadline = selectedAnswer();
    next.disabled = false;
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (timed && performance.now() >= deadline) {
      recordAnswer(answerBeforeDeadline);
      return;
    }
    const answer = selectedAnswer();
    if (answer !== null) recordAnswer(answer);
  });

  skip.addEventListener("click", () => {
    recordAnswer(timed && performance.now() >= deadline ? answerBeforeDeadline : null);
  });
  retry.addEventListener("click", () => {
    result.hidden = true;
    setup.hidden = false;
    setup.querySelector(":checked").focus();
  });

  setup.hidden = false;
})();
