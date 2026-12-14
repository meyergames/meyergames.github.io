
var puzzleHint = "";
var puzzleAnswer = "";
var puzzleProgress = "";

function onSidebarLoaded() {
  fetchCafeStatus()
	initDailyPuzzle()
}

function fetchCafeStatus() {
  // fetch status
  const script = document.createElement('script');
  script.src = 'https://status.cafe/current-status.js?name=meyergames';
  script.async = true;
  document.getElementById('statuscafe-smalltext').appendChild(script);

  // add reply button
  // const statuscafe = document.getElementById("statuscafe");
  // const div = document.createElement('div');
  // div.align = "right";
  // div.appendChild(document.createElement('br'));
  // const a = document.createElement('a');
  // a.href = "mailto:daniel@meyer.games";
  // a.textContent = "reply 🗨️";
  // div.appendChild(a)
  // statuscafe.appendChild(div)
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

// function _resetLetterColours(inputs) {
//   for (i = 0; i < inputs.length; i++) {
//     inputs[i].style = "width: 24px; margin: 4px; text-align: center; text-transform: uppercase; border: 1px solid black;";
//   }
// }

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
  p.textContent = "Correct!";
  container.appendChild(p);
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
    _showVictoryText();
  } else {
    _assignLetterColours(inputs);
    _disableInputs(inputs);
    _generateNewPuzzleRow(puzzleAnswer, puzzleHint, true);
  }
}

function _makeInputResponsive() {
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

function initDailyPuzzle() {
  // define all possible riddles
  const options = new Map();
  options.set("SOJAOLIE", "___AO___");
  options.set("HERFSTSTORM", "____STST___");
  options.set("WEGGEGEVEN", "_EGGEGE___");
  options.set("HOEDANIG", "HOED____");
  options.set("KABAAL", "_AB___");
  options.set("BOMMELDING", "BOMMEL____");
  options.set("LANTERFANTEN", "______FANT__");
  options.set("AAIING", "__II__");
  options.set("SNEEUWUIL", "____UWU__");
  options.set("AMINOZUREN", "A_I_O_U_E_");
  options.set("RORSCHACHTEST", "___SCHACHT___");
  options.set("APOTHEOSE", "APO______");
  options.set("ONENIGHEIDJES", "ONENIGH______");
  options.set("KILOLITER", "__LOL____");
  options.set("MICROFLORA", "___ROFL___");
  options.set("EMULGATOR", "____GATOR");
  options.set("ANANASSAP", "A_A_A__A_");
  options.set("RECRUITER", "___RUIT__");
  options.set("BOTONDERZOEK", "_OTON_______");
  options.set("XYLOGRAFIE", "XYLO______");
  options.set("SUMOWORSTELEN", "___OWO_______");
  options.set("ĲSTĲD", "_ST_D");
  options.set("BĲZĲN", "B_Z_N");
  options.set("MODELLERING", "MODE___RING");
  options.set("TABBAARD", "_ABBA___");
  options.set("FILODEEG", "FILO____");
  options.set("ZAAIOESTER", "__AIO_____");
  options.set("HAAKAAS", "___KAAS");
  options.set("FILMPRODUCENT", "_____________");
  options.set("OPSLAGRUIMTE", "____________");
  options.set("EXTRACTIE", "EXTRA____");

  const index = _getDailyIndex(options.size);
  var answer = Array.from(options.keys())[index];
  var hint = options.get(answer);
  puzzleAnswer = answer.replaceAll('/', '');
  puzzleHint = hint.replaceAll('/', '');
  puzzleProgress = puzzleHint;

  _generateNewPuzzleRow(puzzleAnswer, puzzleHint, false);
  _makeInputResponsive();
}

function _generateNewPuzzleRow(answer, hint, isRetry) {
  // do all HTML-side stuff
  const container = document.getElementById("daily-puzzle-content");
  container.appendChild(document.createElement("br"));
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