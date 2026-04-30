const params = new URLSearchParams(window.location.search);
const lessonId = params.get("id") || "5-1-text";
const allItems = window.STUDY_APP_DATA.ranges.flatMap((range) => range.items);
const item = allItems.find((entry) => entry.id === lessonId) || allItems[0];
const root = document.querySelector("#lessonRoot");

document.title = item.title;
document.querySelector("#lessonRange").textContent = item.topic;
document.querySelector("#lessonTitle").textContent = item.title;
document.querySelector("#lessonLead").textContent = item.subtitle;

if (item.status !== "ready") {
  renderSoon();
} else if (item.type === "practice") {
  renderPractice();
} else {
  renderText();
}

function renderSoon() {
  root.innerHTML = `
    <section class="card empty-state">
      <span class="pill">準備中</span>
      <h2>${item.title}</h2>
      <p>この教材はまだ準備中です。content-data.js に本文や問題を追加すると、同じ画面で表示できます。</p>
      <a class="sub" href="index.html">一覧へ戻る</a>
    </section>
  `;
}

function renderText() {
  const practiceItem = allItems.find((entry) => entry.topic === item.topic && entry.type === "practice");
  const practiceHref = practiceItem ? `lesson.html?id=${encodeURIComponent(practiceItem.id)}` : "index.html";

  root.innerHTML = `
    <section class="card">
      <div class="card-head">
        <div>
          <h2>テキスト</h2>
          <p>順番に読んで、大事なところを確認しましょう。</p>
        </div>
        <span class="pill">${item.minutes}</span>
      </div>
      <div class="text-sections">
        ${item.sections.map((section) => `
          <article class="text-block">
            <h3>${section.heading}</h3>
            <p>${section.body}</p>
            <ul>
              ${section.points.map((point) => `<li>${point}</li>`).join("")}
            </ul>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="card">
      <div class="card-head">
        <div>
          <h2>確認チェック</h2>
          <p>終わった項目にチェックを入れます。</p>
        </div>
        <span class="pill" id="checkProgress">0/${item.checklist.length}</span>
      </div>
      <div class="checklist">
        ${item.checklist.map((label, index) => `
          <label class="check-item">
            <input type="checkbox" data-check="${index}">
            <span class="check-text">
              <span class="check-title">${label}</span>
              <span class="check-note">できたらチェック</span>
            </span>
          </label>
        `).join("")}
      </div>
      <div class="row">
        <a class="action" href="${practiceHref}">演習へ進む</a>
        <a class="sub" href="index.html">一覧へ戻る</a>
      </div>
    </section>
  `;

  const boxes = root.querySelectorAll("[data-check]");
  const progress = root.querySelector("#checkProgress");
  boxes.forEach((box) => {
    box.addEventListener("change", () => {
      const done = [...boxes].filter((entry) => entry.checked).length;
      progress.textContent = `${done}/${boxes.length}`;
    });
  });
}

function renderPractice() {
  let current = 0;
  let score = 0;
  const answers = [];
  const textItem = allItems.find((entry) => entry.topic === item.topic && entry.type === "text");
  const textHref = textItem ? `lesson.html?id=${encodeURIComponent(textItem.id)}` : "index.html";

  root.innerHTML = `
    <section class="card quiz-card">
      <div class="quiz-head">
        <span class="progress" id="progress"></span>
        <span class="score-box" id="score">0点</span>
      </div>
      <div class="question" id="question"></div>
      <div class="choices" id="choices"></div>
      <div class="result" id="result"></div>
      <div class="row">
        <button class="action" type="button" id="nextButton">次へ</button>
        <button class="sub" type="button" id="resetButton">最初から</button>
      </div>
    </section>
  `;

  const progress = root.querySelector("#progress");
  const scoreBox = root.querySelector("#score");
  const questionBox = root.querySelector("#question");
  const choicesBox = root.querySelector("#choices");
  const resultBox = root.querySelector("#result");
  const nextButton = root.querySelector("#nextButton");
  const resetButton = root.querySelector("#resetButton");

  function showQuestion() {
    const question = item.questions[current];
    progress.textContent = `${current + 1}/${item.questions.length}`;
    questionBox.textContent = question.question;
    resultBox.style.display = "none";
    resultBox.textContent = "";
    nextButton.disabled = true;
    nextButton.textContent = current === item.questions.length - 1 ? "結果を見る" : "次へ";
    choicesBox.innerHTML = question.choices.map((choice, index) => (
      `<button class="choice" type="button" data-choice="${index}">${choice}</button>`
    )).join("");

    choicesBox.querySelectorAll(".choice").forEach((button) => {
      button.addEventListener("click", () => chooseAnswer(Number(button.dataset.choice)));
    });
  }

  function chooseAnswer(choiceIndex) {
    const question = item.questions[current];
    const correct = choiceIndex === question.answer;
    const buttons = choicesBox.querySelectorAll(".choice");

    buttons.forEach((button, index) => {
      button.disabled = true;
      if (index === question.answer) button.classList.add("correct");
      if (index === choiceIndex && !correct) button.classList.add("incorrect");
    });

    if (correct) score += 1;
    answers[current] = { correct, choiceIndex };
    scoreBox.textContent = `${score}点`;
    resultBox.style.display = "block";
    resultBox.textContent = `${correct ? "正解です。" : "もう一度確認しましょう。"} ${question.explanation}`;
    nextButton.disabled = false;
  }

  function showSummary() {
    const total = item.questions.length;
    root.innerHTML = `
      <section class="card empty-state">
        <span class="pill">結果</span>
        <h2>${score}/${total} 点</h2>
        <p>${score === total ? "全問正解です。" : "間違えた問題をテキストで確認しましょう。"}</p>
        <div class="summary-list">
          ${item.questions.map((question, index) => `
            <article class="summary-item ${answers[index]?.correct ? "ok" : "ng"}">
              <strong>Q${index + 1}</strong>
              <span>${question.question}</span>
            </article>
          `).join("")}
        </div>
        <div class="row">
          <a class="action" href="lesson.html?id=${item.id}">もう一度</a>
          <a class="sub" href="${textHref}">テキストへ戻る</a>
          <a class="sub" href="index.html">一覧へ戻る</a>
        </div>
      </section>
    `;
  }

  nextButton.addEventListener("click", () => {
    if (current >= item.questions.length - 1) {
      showSummary();
      return;
    }
    current += 1;
    showQuestion();
  });

  resetButton.addEventListener("click", () => {
    current = 0;
    score = 0;
    answers.length = 0;
    scoreBox.textContent = "0点";
    showQuestion();
  });

  showQuestion();
}
