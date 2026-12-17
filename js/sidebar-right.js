
var puzzleLevel = 1;
const PUZZLE_MAX_LEVEL = 3;

var puzzleHint = "";
var puzzleAnswer = "";
var puzzleProgress = "";
const options_lv1 = new Map();
const options_lv2 = new Map();
const options_lv3 = new Map();

function onSidebarLoaded() {
  fetchCafeStatus();
  initPuzzleOptions();
	initDailyPuzzle(1);
  makeInputResponsive();
}

function initPuzzleOptions() {
  options_lv1.set("WEGGEGEVEN", "_EGGEGE___");
  options_lv1.set("HOEDANIG", "HOED____");
  options_lv1.set("KABAAL", "_AB___");
  options_lv1.set("BOMMELDING", "BOMMEL____");
  options_lv1.set("LANTERFANTEN", "______FANT__");
  options_lv1.set("AAIING", "__II__");
  options_lv1.set("SNEEUWUIL", "____UWU__");
  options_lv1.set("AMINOZUREN", "A_I_O_U_E_");
  options_lv1.set("ONENIGHEIDJES", "ONENIGH______");
  options_lv1.set("EMULGATOR", "____GATOR");
  options_lv1.set("MODELLERING", "MODE___RING");
  options_lv1.set("FILODEEG", "FILO____");
  options_lv1.set("OPSLAGRUIMTE", "____________");

  options_lv2.set("SOJAOLIE", "___AO___");
  options_lv2.set("HERFSTSTORM", "____STST___");
  options_lv2.set("KILOLITER", "__LOL____");
  options_lv2.set("MICROFLORA", "___ROFL___");
  options_lv2.set("RECRUITER", "___RUIT__");
  options_lv2.set("TABBAARD", "_ABBA___");
  options_lv2.set("ZAAIOESTER", "__AIO_____");
  options_lv2.set("FILMPRODUCENT", "_____________");
  options_lv2.set("EXTRACTIE", "EXTRA____");

  options_lv3.set("RORSCHACHTEST", "___SCHACHT___");
  options_lv3.set("APOTHEOSE", "APO______");
  options_lv3.set("BOTONDERZOEK", "_OTON_______");
  options_lv3.set("XYLOGRAFIE", "X_________");
  options_lv3.set("SUMOWORSTELEN", "___OWO_______");
  options_lv3.set("BĲZĲN", "B_Z_N");
}

function fetchCafeStatus() {
  const script = document.createElement('script');
  script.src = 'https://status.cafe/current-status.js?name=meyergames';
  script.async = true;
  document.getElementById('statuscafe-smalltext').appendChild(script);
}

function _getDailyIndex(maxIndex) {
	const now = new Date();
	const seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
	return seed % maxIndex;
}

function _stringReplaceAt(original, index, replacement) {
  return original.substring(0, index) + replacement + original.substring(index + replacement.length);
}

function _assignLetterColours(inputs) {
  var yellowHints = puzzleAnswer;
  var incorrects = [];
  for (i = 0; i < inputs.length; i++) {
    const guess = inputs[i].value.toUpperCase();
    if (guess == puzzleAnswer[i]) {
      inputs[i].style = "width: 24px; margin: 4px; text-align: center; text-transform: uppercase; border: 1px solid black; background: var(--colour-puzzle-green);";
      yellowHints = yellowHints.replace(guess, '');
      puzzleProgress = _stringReplaceAt(puzzleProgress, i, guess);
    } else {
      inputs[i].style = "width: 24px; margin: 4px; text-align: center; text-transform: uppercase; border: 1px solid black; background: var(--colour-puzzle-red);";
      incorrects.push(inputs[i]);
    }
  }
  for (i = 0; i < incorrects.length; i++) {
    const guess = incorrects[i].value.toUpperCase();
    if (yellowHints.includes(guess)) {
      incorrects[i].style = "width: 24px; margin: 4px; text-align: center; text-transform: uppercase; border: 1px solid black; background: var(--colour-puzzle-yellow);";
      yellowHints = yellowHints.replace(guess, '');
    }
  }
}

function _disableInputs(inputs) {
  const c_inputs = Array.from(inputs);
  for (i = 0; i < inputs.length; i++) {
    c_inputs.push(inputs[i])
  }
  for (i = 0; i < c_inputs.length; i++) {
    c_inputs[i].className = "puzzle-input-invalid";
    c_inputs[i].disabled = true;
  }
}

function _showVictoryText() {
  const container = document.getElementById("daily-puzzle-content");

  const p = document.createElement('p');
  p.style = "color: green;"
  p.textContent = "Correct! ";
  container.appendChild(p);

  const a = document.createElement('a');
  a.setAttribute("href", "https://www.ecosia.org/search?q=" + puzzleAnswer.toLowerCase() + "+definitie");
  a.setAttribute("target", "_blank");
  a.setAttribute("style", "display: inline;");
  a.textContent = "(zie betekenis)";
  p.appendChild(a);

  const p2 = document.createElement('p');
  if (puzzleLevel < PUZZLE_MAX_LEVEL + 1) {
    p2.textContent = "Level " + puzzleLevel + ":";
  } else {
    p2.textContent = "Je hebt de Daily Lingo voor vandaag uitgespeeld :)";
  }
  p.appendChild(p2);
}

function _tryShowRiddleResult() {
  const inputs = document.getElementsByClassName("puzzle-input");
  var userAnswer = "";
  for (i = 0; i < inputs.length; i++) {
    userAnswer = userAnswer + inputs[i].value;
  }
  if (userAnswer.length < puzzleAnswer.length) {
    return;
  }

  if (userAnswer.toUpperCase() == puzzleAnswer) {
    _assignLetterColours(inputs);
    _disableInputs(inputs);
    if (puzzleLevel < PUZZLE_MAX_LEVEL) {
      puzzleLevel++;
      _showVictoryText();
      initDailyPuzzle(puzzleLevel);
    } else {
      puzzleLevel++;
      _showVictoryText();
    }
  } else {
    _assignLetterColours(inputs);
    _disableInputs(inputs);
    _generateNewPuzzleRow(puzzleAnswer, puzzleHint, true);
  }
}

function makeInputResponsive() {
  const container = document.getElementById("daily-puzzle-content");

  // source: https://stackoverflow.com/questions/15595652/focus-next-input-once-reaching-maxlength-value

  container.onkeyup = function(e) {
    var target = e.srcElement || e.target;
    var myLength = target.value.length;
    if (myLength >= 1) {
      var next = target;
      while (next = next.nextElementSibling) {
        if (next == null)
          break;
        if (next.tagName.toLowerCase() === "input" && !next.disabled) {
          next.focus();
          break;
        }
      }
    }
    // Move to previous field if empty (user pressed backspace)
    else if (myLength === 0) {
      var previous = target;
      while (previous = previous.previousElementSibling) {
        if (previous == null)
          break;
        if (previous.tagName.toLowerCase() === "input" && !previous.disabled) {
          previous.focus();
          break;
        }
      }
    }
    _tryShowRiddleResult();
  }
}

function initDailyPuzzle(level) {
  var options = options_lv1;
  switch (level) {
    case 2:
      options = options_lv2;
      break;
    case 3:
      options = options_lv3;
      break;
  }
  const index = _getDailyIndex(options.size);
  var answer = Array.from(options.keys())[index];
  var hint = options.get(answer);
  puzzleAnswer = answer.replaceAll('/', '');
  puzzleHint = hint.replaceAll('/', '');
  puzzleProgress = puzzleHint;

  _generateNewPuzzleRow(puzzleAnswer, puzzleHint, false);
}

function _generateNewPuzzleRow(answer, hint, isRetry) {
  // do all HTML-side stuff
  const container = document.getElementById("daily-puzzle-content");
  if (isRetry) {
    container.appendChild(document.createElement("br"));
  }
  var giveFocusTo = null;
  for (i = 0; i < answer.length; i++) {
    if (answer[i] == '/') {
      container.appendChild(document.createElement("br"));
    } else {
      const inputField = document.createElement('input');
      // inputField.className = "puzzle-input form-control form-control-solid rounded focus:border-blue-400 focus:shadow-outline";
      inputField.className = "puzzle-input";
      inputField.type = "text";
      inputField.style = "width: 24px; margin: 4px; text-align: center; text-transform: uppercase; border: 1px dotted black;";
      inputField.maxLength = 1;
      if (i == answer.length-1) {
        inputField.id = "puzzle-input-last";
      }

      if (hint[i] != '_') {
        inputField.value = hint[i];
        inputField.style = "width: 24px; margin: 4px; text-align: center; text-transform: uppercase; border: 1px solid black;";
        inputField.disabled = true;
        giveFocus = false;
      } else {
        if (puzzleProgress[i] != '_') {
          inputField.placeholder = puzzleProgress[i];
        }
        if (isRetry && giveFocusTo == null) {
          giveFocusTo = inputField;
        }
      }

      if (answer.length > 6) {
        // make sidebar bigger when input field gains focus
        inputField.onfocus = function(e) {
          const sidebar = document.getElementById("sidebar-right");
          const width = 100 + ((answer.length-6) * 10);
          sidebar.style.width = width.toString() + "%";
        }
        // inputField.onblur = function(e) {
        //   const sidebar = document.getElementById("sidebar-right");
        //   sidebar.style.width = "100%";
        // }
      }

      container.appendChild(inputField);
    }
    if (giveFocusTo) {
      giveFocusTo.focus();
    }
  }
}