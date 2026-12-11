// The "how it works" figure: a game start screen, an agent session and the
// b.unit console, as three tabs. Ported from Jony's design board
// ("B · Agent session", Dec 2026) with its timings unchanged; the phone
// version follows the "Mobile · Pixel 9" board (max-width 560px).
import { html, render, Component } from './vendor/preact-htm.js';

const track = (e, p) => { if (window.track) window.track(e, p); };
const PHONE = window.matchMedia('(max-width:560px)');   // the phone board; the CSS uses the same width
const phone = () => PHONE.matches;
const calm = () => window.matchMedia('(prefers-reduced-motion:reduce)').matches;

const STAGE = '<defs><linearGradient id="tpFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141414" stop-opacity="1"></stop><stop offset="0.35" stop-color="#141414" stop-opacity="0"></stop></linearGradient></defs><rect width="1000" height="533" fill="#141414"></rect><rect x="90" y="46" width="70" height="150" fill="#1f1938" opacity="0.55"></rect><line x1="90.0" y1="46.0" x2="90.0" y2="196.0" stroke="#4a3891" stroke-width="1" opacity="0.55"></line><rect x="300" y="76" width="46" height="120" fill="#1f1938" opacity="0.4"></rect><line x1="300.0" y1="76.0" x2="300.0" y2="196.0" stroke="#4a3891" stroke-width="1" opacity="0.4"></line><rect x="640" y="26" width="54" height="170" fill="#1f1938" opacity="0.5"></rect><line x1="640.0" y1="26.0" x2="640.0" y2="196.0" stroke="#4a3891" stroke-width="1" opacity="0.5"></line><rect x="840" y="66" width="80" height="130" fill="#1f1938" opacity="0.45"></rect><line x1="840.0" y1="66.0" x2="840.0" y2="196.0" stroke="#4a3891" stroke-width="1" opacity="0.45"></line><g><line x1="0.0" y1="473.6" x2="1000.0" y2="473.6" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="423.6" x2="1000.0" y2="423.6" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="382.5" x2="1000.0" y2="382.5" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="348.9" x2="1000.0" y2="348.9" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="321.3" x2="1000.0" y2="321.3" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="298.7" x2="1000.0" y2="298.7" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="280.2" x2="1000.0" y2="280.2" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="265.0" x2="1000.0" y2="265.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="252.6" x2="1000.0" y2="252.6" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="242.4" x2="1000.0" y2="242.4" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="234.0" x2="1000.0" y2="234.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="227.2" x2="1000.0" y2="227.2" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="221.5" x2="1000.0" y2="221.5" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="216.9" x2="1000.0" y2="216.9" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="213.2" x2="1000.0" y2="213.2" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="210.1" x2="1000.0" y2="210.1" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="207.5" x2="1000.0" y2="207.5" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="205.4" x2="1000.0" y2="205.4" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="203.7" x2="1000.0" y2="203.7" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="0.0" y1="202.3" x2="1000.0" y2="202.3" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="466.4" y1="198.0" x2="-1180.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="467.8" y1="198.0" x2="-1110.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="469.2" y1="198.0" x2="-1040.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="470.6" y1="198.0" x2="-970.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="472.0" y1="198.0" x2="-900.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="473.4" y1="198.0" x2="-830.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="474.8" y1="198.0" x2="-760.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="476.2" y1="198.0" x2="-690.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="477.6" y1="198.0" x2="-620.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="479.0" y1="198.0" x2="-550.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="480.4" y1="198.0" x2="-480.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="481.8" y1="198.0" x2="-410.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="483.2" y1="198.0" x2="-340.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="484.6" y1="198.0" x2="-270.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="486.0" y1="198.0" x2="-200.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="487.4" y1="198.0" x2="-130.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="488.8" y1="198.0" x2="-60.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="490.2" y1="198.0" x2="10.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="491.6" y1="198.0" x2="80.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="493.0" y1="198.0" x2="150.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="494.4" y1="198.0" x2="220.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="495.8" y1="198.0" x2="290.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="497.2" y1="198.0" x2="360.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="498.6" y1="198.0" x2="430.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="500.0" y1="198.0" x2="500.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="501.4" y1="198.0" x2="570.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="502.8" y1="198.0" x2="640.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="504.2" y1="198.0" x2="710.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="505.6" y1="198.0" x2="780.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="507.0" y1="198.0" x2="850.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="508.4" y1="198.0" x2="920.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="509.8" y1="198.0" x2="990.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="511.2" y1="198.0" x2="1060.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="512.6" y1="198.0" x2="1130.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="514.0" y1="198.0" x2="1200.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="515.4" y1="198.0" x2="1270.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="516.8" y1="198.0" x2="1340.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="518.2" y1="198.0" x2="1410.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="519.6" y1="198.0" x2="1480.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="521.0" y1="198.0" x2="1550.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="522.4" y1="198.0" x2="1620.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="523.8" y1="198.0" x2="1690.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="525.2" y1="198.0" x2="1760.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="526.6" y1="198.0" x2="1830.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="528.0" y1="198.0" x2="1900.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="529.4" y1="198.0" x2="1970.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="530.8" y1="198.0" x2="2040.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="532.2" y1="198.0" x2="2110.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line><line x1="533.6" y1="198.0" x2="2180.0" y2="533.0" stroke="#3b2d78" stroke-width="1.4" opacity="1"></line></g><rect x="0" y="196" width="1000" height="337" fill="url(#tpFade)"></rect><line x1="0.0" y1="196.0" x2="1000.0" y2="196.0" stroke="#5c47a8" stroke-width="1.5" opacity="0.9"></line><line x1="140.0" y1="0.0" x2="230.0" y2="470.0" stroke="#7660c8" stroke-width="1.6" opacity="0.35"></line><line x1="300.0" y1="0.0" x2="190.0" y2="470.0" stroke="#7660c8" stroke-width="1.6" opacity="0.35"></line><line x1="760.0" y1="0.0" x2="690.0" y2="470.0" stroke="#7660c8" stroke-width="1.6" opacity="0.35"></line><line x1="930.0" y1="0.0" x2="1010.0" y2="470.0" stroke="#7660c8" stroke-width="1.6" opacity="0.35"></line><ellipse cx="258" cy="452" rx="62" ry="6" fill="#0d0d0c" opacity=".55"></ellipse><ellipse cx="742" cy="452" rx="64" ry="6" fill="#0d0d0c" opacity=".55"></ellipse>';

const VOL = 0.8; // every sound on the page plays at 80%
const TAKES = [['take 1', './audio/coins-of-fun.mp3'], ['take 2', './audio/coin-abundance.mp3'], ['take 3', './audio/snappy-coins.mp3']];

class Demo extends Component {
  constructor(p) {
    super(p);
    this.L1 = 'i need sound and music for my game turbo pigeon';
    this.L2 = ['i can scan the code for events that need sound and music and send them to ', 'b.unit', ' to look at'];
    this.LP = 'i pick take 2';
    this.LS = 'got it, saved your selection. would you like to go over more events, or go straight to integration and hear it during gameplay?';
    this.LI = 'integrate and play in unity';
    this.LD = 'done. play your game - your new sounds are already there';
    this.LW = 'add a whoosh';
    this.LR = "no, let's just work on the coin rewards. generate 3 takes and show them to me";
    this.LA = ['found ', 'coin_reward_screen', ', generating 3 takes', '  ·  about 1 minute'];
    this.FOUND = 'i found 41 events in your game. would you like b.unit to generate takes for all events?';
    this.state = { tab: 1, chat: 'ask', intro: 'todo', short: false, say: '', n1: 0, n2: 0, nR: 0, nA: 0, nP: 0, nS: 0, nI: 0, nD: 0, wfav: {}, warch: {}, wsel: { 1: true }, wfold: { mechanics: true }, wplay: -1, wcopied: false, adv: false, layBase: -1, lpos: {}, ladd: 0 };
    this.ct2 = [];
    window.bunitDemo = this;
  }
  // A press that removes its own button names where focus goes next; it moves once the new markup is in.
  moveFocus(sel) { this.focusTo = sel; }
  componentDidUpdate() {
    if (!this.focusTo) return;
    var el = document.querySelector(this.focusTo); this.focusTo = null;
    if (el) el.focus({ preventScroll: true });
  }
  componentDidMount() {
    // The phone and desktop layouts differ in markup too, so a width change redraws.
    var self = this;
    if (PHONE.addEventListener) PHONE.addEventListener('change', function () { self.forceUpdate(); });
  }
  // Screen readers hear each line once it is complete, never the typing.
  say(line) { this.setState({ say: line }); }
  // Typing: "you" goes letter by letter at a person's uneven pace; claude streams a few words at a time.
  // With reduced motion each line appears whole, and the steps keep their order and pauses.
  type(field, text, how, done, start) {
    var self = this, n = start || 0;
    if (calm()) {
      var all = {}; all[field] = text.length; this.setState(all);
      this.ct2.push(setTimeout(function () { done && done(); }, 0));
      return;
    }
    var tick = function () {
      if (n >= text.length) { done && done(); return; }
      var d;
      if (how === 'human') {
        n += 1; var ch = text.charAt(n - 1);
        d = 18 + Math.random() * 38; if (ch === ' ') d += 12; if (ch === ',' || ch === '.') d += 110; if (Math.random() < .04) d += 100;
      } else {
        var w = 1 + Math.floor(Math.random() * 3);
        while (w > 0 && n < text.length) { n += 1; if (text.charAt(n) === ' ' || n >= text.length) w -= 1; }
        d = 40 + Math.random() * 40;
      }
      var o = {}; o[field] = n; self.setState(o);
      self.ct2.push(setTimeout(tick, d));
    };
    tick();
  }
  // Types the first part like a person, holds with the cursor blinking (thinking), then finishes the line.
  typePaused(field, text, at, ms, done) {
    var self = this;
    this.type(field, text.slice(0, at), 'human', function () {
      self.ct2.push(setTimeout(function () { self.type(field, text, 'human', done, at); }, ms));
    });
  }
  // Tab 2 opens once with the typed intro (until the page is reloaded); later visits show it as it stands.
  // On a phone the conversation starts at "i found 41 events", to keep it short.
  openTab(n) {
    if (n !== 3 && this.wa) { try { this.wa.pause(); } catch (e) {} this.wa = null; this.setState({ wplay: -1 }); }
    var self = this;
    if (n !== this.state.tab) track('site.demo_tab', { tab: ['game', 'chat', 'console'][n - 1] });
    this.setState({ tab: n });
    if (n !== 2 || this.state.intro !== 'todo') return;
    if (phone()) { this.setState({ intro: 'seen' }); this.startScan(true); return; }
    this.setState({ intro: 'typing', n1: 0, n2: 0 });
    this.type('n1', this.L1, 'human', function () {
      self.say('you: ' + self.L1);
      self.ct2.push(setTimeout(function () {
        self.type('n2', self.L2.join(''), 'stream', function () {
          self.setState({ intro: 'done' });
          self.say('claude: ' + self.L2.join('') + '. scan, or not now?');
          self.ct2.push(setTimeout(function () { self.setState({ intro: 'seen' }); }, 400));
        });
      }, 250));
    });
  }
  // After scan: claude finds the events, then the visitor types the reply, then claude answers and generates.
  startScan(short) {
    var self = this;
    this.ct2.forEach(clearTimeout); this.ct2 = [];
    var at = function (fn, ms) { self.ct2.push(setTimeout(fn, ms)); };
    var found = function () { self.setState({ chat: 'found' }); self.say('claude: ' + self.FOUND); };
    if (short) { this.setState({ short: true, nR: 0, nA: 0, nP: 0, nS: 0, nI: 0, nD: 0 }); found(); }
    else {
      this.setState({ chat: 'scanning', nR: 0, nA: 0, nP: 0, nS: 0, nI: 0, nD: 0 });
      this.say('claude: scanning the project');
      at(found, 1200);
    }
    at(function () {
      self.setState({ chat: 'replying' });
      self.typePaused('nR', self.LR, 3, 1100, function () {
        self.say('you: ' + self.LR);
        at(function () {
          self.setState({ chat: 'answering' });
          self.type('nA', self.LA.join(''), 'stream', function () {
            self.say('claude: ' + self.LA.join(''));
            self.setState({ chat: 'generating' });
            at(function () {
              self.setState({ chat: 'ready' });
              self.say('claude: ready, here they are. three takes to play.');
              at(function () {
                self.setState({ chat: 'pick' });
                self.typePaused('nP', self.LP, 6, 1300, function () {
                  self.setState({ chat: 'picked' });
                  self.say('you: ' + self.LP);
                  at(function () {
                    self.setState({ chat: 'saving' });
                    self.type('nS', self.LS, 'stream', function () {
                      self.say('claude: ' + self.LS);
                      at(function () {
                        self.setState({ chat: 'integ' });
                        self.type('nI', self.LI, 'human', function () {
                          self.say('you: ' + self.LI);
                          at(function () {
                            self.setState({ chat: 'finishing', nD: 0 });
                            self.type('nD', self.LD, 'stream', function () { self.setState({ chat: 'end' }); self.say('claude: ' + self.LD); });
                          }, 650);
                        });
                      }, 700);
                    });
                  }, 350);
                });
              }, 350);
            }, 2200);
          });
        }, 300);
      });
    }, short ? 900 : 1900);
  }
  // The page's own links into the figure: open a tab, then bring the figure into view.
  go(n) {
    this.openTab(n); this.moveFocus('#demo [role=tab][aria-selected=true]');
    // The page's scroll-behavior decides smooth or instant (instant with reduced motion).
    // It lands on the "how it works" label above the figure, with room above it.
    var el = document.querySelector('.howlbl') || document.getElementById('demo');
    setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 40);
  }
  // Copy that also works where the Clipboard API is blocked: falls back to a hidden textarea.
  copyText(text) {
    var fallback = function () {
      try {
        var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.opacity = '0'; ta.style.top = '0'; ta.style.left = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
      } catch (e) {}
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(null, fallback);
      else fallback();
    } catch (e) { fallback(); }
  }
  // Web tab: one take at a time; the button is pause while it plays
  playTake(i) {
    var self = this;
    if (this.wa) { try { this.wa.pause(); } catch (e) {} this.wa = null; }
    if (this.state.wplay === i) { this.setState({ wplay: -1 }); return; }
    var a = new Audio(TAKES[i][1]); a.volume = VOL; this.wa = a;
    track('site.sound_played', { kind: 'sfx', name: TAKES[i][0] });
    var done = function () { if (self.wa === a) { self.wa = null; self.setState({ wplay: -1 }); } };
    a.onended = done; a.onerror = done;
    this.setState({ wplay: i });
    var pr = a.play(); if (pr && pr.catch) pr.catch(done);
  }
  render(_, st) {
    var self = this, sh = phone();
    var sfx = TAKES.map(function (m, i) {
      var kept = i === 1 && ['picked', 'saving', 'integ', 'finishing', 'end'].indexOf(st.chat) >= 0;
      return { key: m[0], note: kept ? 'selected' : 'coin_reward_scr…', bars: ['▃▅▇▆▆▅▄▃▃▂', '▂▄▆▇▆▅▄▃▂▂', '▇▆▅▄▃▃▂▂▁▁'][i],
        cls: 'mline sfx' + (kept ? ' kept' : '') };
    });
    var labels = ['my game', 'my claude', 'app.bunit.ai/title/turbo-pigeon'];
    var caps = { 1: 'All sounds were generated with AI using the b.unit system.',
      2: st.short ? 'A sample session with b.unit.' : 'Choose scan to watch a sample session with b.unit.',
      3: 'All takes above were generated with b.unit.' };
    var ch = st.chat, order = ['ask', 'notnow', 'scanning', 'found', 'replying', 'answering', 'generating', 'ready', 'pick', 'picked', 'saving', 'integ', 'finishing', 'end'], past = function (k) { return order.indexOf(ch) >= order.indexOf(k); };
    var typing = st.intro === 'typing', fresh = typing || st.intro === 'done';
    // The part of piece i of a line typed in pieces, when n characters of the whole are out.
    var part = function (pieces, n, i) { return pieces[i].slice(0, Math.max(0, n - pieces.slice(0, i).join('').length)); };
    var n2v = typing ? st.n2 : 1e9, L2c = function (i) { return part(self.L2, n2v, i); };
    var aN = ch === 'answering' ? st.nA : 1e9, cut = function (i) { return part(self.LA, aN, i); };
    var groups = [
      ['ui', 9, [['menu_tap', 'take 1', 'done']]],
      ['rewards', 5, [['coin_reward_screen', '{sel}', 'done', 1], ['level_clear', '3 takes', 'wip']]],
      ['character', 14, [['pigeon_coo_crazed', '2 variations', 'done']]],
      ['mechanics', 8, [['egg_launch', '3 takes', 'wip']]],
      ['music', 5, [['theme_world_1', 'track 1', 'done']]]];
    var wtakes = [['0.75s', 'Take 1', '▁▂▅▂▃▆▃▂▁▂▄▂▁▂▅▃▂▁▂▃▅▂▂▁▁▂▃▁'], ['0.59s', 'Take 2', '▅▆▂▁▁▁▂▃▅▃▂▁▂▃▁▁▁▁▅▆▂▁▁▂▃▅▂▁'], ['0.62s', 'Take 3', '▆▅▄▃▃▂▂▁▁▂▃▂▁▁▁▂▂▁▁▁▁▁▂▁▁▁▁▁']];
    var count = function (o) { return Object.keys(o).filter(function (k) { return o[k]; }).length; };
    var nSel = count(st.wsel), nFav = count(st.wfav), nArch = count(st.warch);
    var w = {
      groups: groups.map(function (g) {
        var shut = !!st.wfold[g[0]];
        return { name: g[0], n: g[1], open: shut ? 'false' : 'true', chevCls: shut ? 'chev shut' : 'chev',
          toggle: function () { var f = Object.assign({}, st.wfold); f[g[0]] = !f[g[0]]; self.setState({ wfold: f }); },
          shown: shut ? [] : g[2].map(function (e) {
            var o = { name: e[0], status: e[1], dot: 'edot ' + e[2], cls: e[3] ? 'ev on' : 'ev' };
            if (o.status === '{sel}') { o.status = nSel > 1 ? nSel + ' variations' : (nSel ? '1 selected' : '3 takes'); o.dot = nSel ? 'edot done' : 'edot wip'; }
            return o;
          }) };
      }),
      favN: 5 + nFav, archN: 1 + nArch,
      takes: wtakes.map(function (t, i) {
        var fav = !!st.wfav[i], gone = !!st.warch[i], sel = !!st.wsel[i];
        return { dur: t[0], name: t[1], wave: t[2], sel: sel,
          cls: 'trow' + (sel ? ' sel' : '') + (gone ? ' gone' : '') + (st.wplay === i ? ' on' : ''),
          selPressed: sel ? 'true' : 'false', selText: nSel > 1 ? 'variation' : 'selected', selLabel: (sel ? 'Deselect ' : 'Select ') + t[1], playing: st.wplay === i, playLabel: (st.wplay === i ? 'Pause ' : 'Play ') + t[1], heartFill: fav ? 'currentColor' : 'none', favPressed: fav ? 'true' : 'false',
          play: function () { self.playTake(i); },
          fav: function () { var f = Object.assign({}, st.wfav); f[i] = !f[i]; self.setState({ wfav: f }); },
          pick: function () { var a = Object.assign({}, st.warch), w2 = Object.assign({}, st.wsel); a[i] = false; w2[i] = !w2[i]; self.setState({ wsel: w2, warch: a, wcopied: false }); },
          arch: function () { var a = Object.assign({}, st.warch), w2 = Object.assign({}, st.wsel); a[i] = !a[i]; var touched = a[i] && !!st.wsel[i]; if (a[i]) w2[i] = false; self.setState({ warch: a, wsel: w2, wcopied: !!st.wcopied && !touched }); } };
      }),
      changes: st.wcopied ? 0 : nSel,
      clipText: st.wcopied ? 'copied! paste it in your project chat' : 'integrate my selections',
      copy: function () {
        self.copyText('integrate my b.unit selections for turbo pigeon (' + nSel + (nSel === 1 ? ' change)' : ' changes)'));
        self.setState({ wcopied: true });
        track('site.demo_integrate', { changes: nSel });
      }
    };
    // advanced: layers on top of the first selected take
    var base = -1; for (var bi = 0; bi < wtakes.length; bi++) { if (st.wsel[bi]) { base = bi; break; } }
    var inAdv = st.adv && base >= 0;
    w.advOn = base >= 0; w.advText = inAdv ? 'back' : 'advanced';
    w.toggleAdv = function () {
      if (inAdv) { self.setState({ adv: false }); return; }
      var o = { adv: true }; if (st.layBase !== base) { o.layBase = base; o.lpos = {}; o.ladd = 0; } self.setState(o);
    };
    var L = {};
    if (base >= 0) {
      var other = function (k) { return wtakes[(base + k) % wtakes.length][2]; };
      var lanesDef = [
        { name: 'base', isBase: true, wave: (function (w) { return (w + w.split('').reverse().join('') + w).slice(0, 64); })(wtakes[base][2]), left: 0, width: 75 },
        { name: 'sparkle', wave: other(1).slice(0, 14), left: 42, width: sh ? 34 : 22 },
        { name: 'coin drop', wave: other(2).slice(0, 11), left: 0, width: sh ? 30 : 18 }
      ];
      if (st.ladd) lanesDef.push({ name: st.ladd === 1 ? 'new layer' : 'whoosh', wave: other(1).slice(8, 18), left: 20, width: sh ? 30 : 20, making: st.ladd === 1 });
      L = {
        baseName: 'take ' + (base + 1),
        lanes: lanesDef.map(function (d, i) {
          // A clip dragged at one width keeps inside its lane at the other.
          var n = i + 1, left = Math.min(100 - d.width, st.lpos[n] != null ? st.lpos[n] : d.left);
          return { num: n, name: d.name, making: !!d.making, wave: d.wave, typed: self.LW.slice(0, st.lty || 0),
            cls: 'lane' + (d.isBase ? ' base' : ''),
            clipStyle: 'left: ' + left + '%; width: ' + d.width + '%',
            down: function (e) {
              if (d.width >= 100) return;
              var clip = e.currentTarget, box = clip.parentElement.getBoundingClientRect(), x0 = e.clientX, l0 = left;
              if (e.preventDefault) e.preventDefault();
              try { clip.setPointerCapture(e.pointerId); } catch (er) {}
              var mv = function (ev) { var p = l0 + (ev.clientX - x0) / box.width * 100; p = Math.max(0, Math.min(100 - d.width, p)); var o = Object.assign({}, self.state.lpos); o[n] = Math.round(p * 10) / 10; self.setState({ lpos: o }); };
              var up = function () { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };
              window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
            } };
        }),
        canAdd: !st.ladd,
        add: function () {
          self.moveFocus('#demo .mix'); clearTimeout(self.lat); self.setState({ ladd: 1, lty: 0 });
          var k = function () { var n2 = (self.state.lty || 0) + 1; self.setState({ lty: n2 }); if (n2 < self.LW.length) self.lat = setTimeout(k, 55 + Math.random() * 90 + (self.LW[n2 - 1] === ' ' ? 120 : 0)); else self.lat = setTimeout(function () { self.setState({ ladd: 2 }); }, 700); };
          self.lat = setTimeout(k, 350);
        }
      };
    }
    var l1 = typing ? this.L1.slice(0, st.n1) : this.L1, li = ch === 'integ' ? this.LI.slice(0, st.nI) : this.LI;
    var c = {
      l1: l1.slice(0, 35), l1b: l1.slice(35), l2a: L2c(0), l2b: L2c(1), l2c: L2c(2),
      caret1: typing && st.n1 < this.L1.length, caret2: typing && st.n1 >= this.L1.length && st.n2 < this.L2.join('').length,
      show2: !typing || st.n1 >= this.L1.length, popCls: fresh ? 'ln pop' : 'ln', askNow: ch === 'ask' && !typing,
      notnow: ch === 'notnow', scanned: past('scanning'), scanning: ch === 'scanning', found: past('found'),
      replied: past('replying'), answered: past('answering'),
      lr: ch === 'replying' ? this.LR.slice(0, st.nR) : this.LR, caretR: ch === 'replying', generating: ch === 'generating', ready: past('ready'),
      picking: past('pick'), lp: ch === 'pick' ? this.LP.slice(0, st.nP) : this.LP, caretP: ch === 'pick',
      saved: past('saving'), ls: ch === 'saving' ? this.LS.slice(0, st.nS) : this.LS,
      integ: past('integ'), li: li.slice(0, 22), li2: li.slice(22), caretI: ch === 'integ',
      fin: past('finishing'), ld: ch === 'finishing' ? this.LD.slice(0, st.nD) : this.LD,
      scan: function () { track('site.demo_scan', { choice: 'scan' }); self.moveFocus('#demo .log'); self.startScan(false); },
      notNow: function () { track('site.demo_scan', { choice: 'not_now' }); self.moveFocus('#demo .askbtn.yes'); self.setState({ chat: 'notnow' }); self.say("you: not now. claude: ok. whenever you're ready."); }
    };
    // A line still being typed is hidden from screen readers; `say` speaks it once it is whole.
    var hid = function (v) { return v ? 'true' : null; };
    var caret = function (v) { return v ? html`<span class="caret" aria-hidden="true"></span>` : null; };
    var tabs = labels.map(function (label, i) {
      var n = i + 1, on = st.tab === n;
      var icon = i === 0
        ? html`<span class="ti ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg></span>`
        : i === 1
          ? html`<span class="ti ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#b4a6f2" stroke-width="2.6" stroke-linecap="round"><line x1="12" y1="12" x2="12.0" y2="3.0"></line><line x1="12" y1="12" x2="16.9" y2="7.1"></line><line x1="12" y1="12" x2="21.5" y2="12.0"></line><line x1="12" y1="12" x2="17.3" y2="17.3"></line><line x1="12" y1="12" x2="12.0" y2="20.5"></line><line x1="12" y1="12" x2="7.1" y2="16.9"></line><line x1="12" y1="12" x2="3.0" y2="12.0"></line><line x1="12" y1="12" x2="6.3" y2="6.3"></line></svg></span>`
          : html`<span class="ti" aria-hidden="true">b</span>`;
      return html`<button type="button" role="tab" id=${'dtab' + n} aria-controls="dpanel" tabindex=${on ? '0' : '-1'} class=${on ? 'tab on' : 'tab'} aria-selected=${on ? 'true' : 'false'} title=${label} onClick=${function () { self.openTab(n); }}>${icon}<span class="tl">${label}</span><span class="tx" aria-hidden="true">×</span></button>`;
    });

    var game = function () { return html`<div class="arcade" id="dpanel" role="tabpanel" aria-labelledby=${'dtab' + st.tab} aria-label="Turbo Pigeon start screen">
      <svg class="stage" viewBox="0 0 1000 533" preserveAspectRatio="xMidYMid slice" aria-hidden="true" dangerouslySetInnerHTML=${{ __html: STAGE }}></svg>
      <img class="spr bob1 tank" src="tp/tp-tank.svg" alt="A pigeon in a helmet peeks out of the hatch of a chunky purple tank" />
      <img class="spr bob2 jeep" src="tp/tp-jeep.svg" alt="A pigeon in a helmet rides a jeep" />
      <div class="hud">
        <div class="ttl"><span class="logo nrow" role="img" aria-label="Turbo Pigeon">${'TURBO PIGEON'.split('').map(function (ch, i) {
          return ch === ' ' ? html`<span class="nl-sp" aria-hidden="true"> </span>` : html`<span class=${'neon nl' + (i === 2 ? ' fl1' : i === 9 ? ' fl2' : '')} data-text=${ch} aria-hidden="true">${ch}</span>`;
        })}</span><span class="tag">our rooftops will never be the same</span></div>
        <div class="mid"><button type="button" class="play" onClick=${function () { self.openTab(2); self.moveFocus('#demo [role=tab][aria-selected=true]'); }}>create sounds</button></div>
        <div class="low"><span>© 2026 b.unit - turbo pigeon build 1.0.4</span></div>
      </div>
    </div>`; };

    var intro = function () { return st.short ? null : html`
      <div class=${c.popCls} aria-hidden=${hid(c.caret1)}><span class="who you">you</span><span>${c.l1}<b>${c.l1b}</b>${caret(c.caret1)}</span></div>
      ${c.show2 && html`<div class=${c.popCls} aria-hidden=${hid(typing)}><span class="who">claude</span><span>${c.l2a}<span class="bu">${c.l2b}</span>${c.l2c}${caret(c.caret2)}</span></div>`}
      ${c.askNow && html`<div class=${c.popCls}><span class="who"></span><span class="asks"><button type="button" class="askbtn yes" onClick=${c.scan}>scan</button><button type="button" class="askbtn" onClick=${c.notNow}>not now</button></span></div>`}
      ${c.notnow && html`<div class="ln"><span class="who you">you</span><span class="dim">not now</span></div>
        <div class="ln"><span class="who">claude</span><span>ok. whenever you're ready.</span></div>
        <div class="ln"><span class="who"></span><span class="asks"><button type="button" class="askbtn yes" onClick=${c.scan}>scan</button></span></div>`}
      ${c.scanned && html`<div class="ln"><span class="who you">you</span><span class="dim">scan</span></div>
        ${c.scanning && html`<div class="ln"><span class="who">claude</span><span class="dim">scanning the project<span class="dots" aria-hidden="true"></span></span></div>`}`}`; };

    var chat = function () { return html`<div class="chatpanel" id="dpanel" role="tabpanel" aria-labelledby=${'dtab' + st.tab} aria-label="Agent session">
      <div class="log" tabindex="-1" aria-label="Example agent session">
        ${intro()}
        ${c.found && html`<div class=${st.short ? 'ln pop' : 'ln'}><span class="who">claude</span><span>i found <b>41 events</b> in your game. would you like <span class="bu">b.unit</span> to generate takes for all events?</span></div>`}
        ${c.replied && html`<div class="ln pop" aria-hidden=${hid(c.caretR)}><span class="who you">you</span><span>${c.lr}${caret(c.caretR)}</span></div>`}
        ${c.answered && html`<div class="ln pop" aria-hidden=${hid(ch === 'answering')}><span class="who">claude</span><span>${cut(0)}<b>${cut(1)}</b>${cut(2)}<span class="dim">${cut(3)}</span></span></div>`}
        ${c.generating && html`<div class="ln"><span class="who"></span><span class="genbar" aria-hidden="true"><i></i></span></div>`}
        ${c.ready && html`<div class="ln"><span class="who">claude</span><span>ready, here they are</span></div>
          ${sfx.map(function (m) { return html`<div class=${m.cls}><span class="who b"></span><span class="k">${m.key}</span><span class="slot"><span class="note">${m.note}</span></span><span class="bars" aria-hidden="true">${m.bars}</span></div>`; })}
          ${c.picking && html`<div class="ln pop" aria-hidden=${hid(c.caretP)}><span class="who you">you</span><span>${c.lp}${caret(c.caretP)}</span></div>`}
          ${c.saved && html`<div class="ln pop" aria-hidden=${hid(ch === 'saving')}><span class="who">claude</span><span>${c.ls}</span></div>`}
          ${c.integ && html`<div class="ln pop" aria-hidden=${hid(c.caretI)}><span class="who you">you</span><span>${c.li}<b>${c.li2}</b>${caret(c.caretI)}</span></div>`}
          ${c.fin && html`<div class="ln pop" aria-hidden=${hid(ch === 'finishing')}><span class="who">claude</span><span>${c.ld}</span></div>`}`}
      </div>
    </div>`; };

    var adv = w.advOn ? html`<button type="button" class="adv" onClick=${w.toggleAdv} aria-expanded=${inAdv ? 'true' : 'false'}>${w.advText}</button>` : null;
    var desc = 'Coins burst out of a cracked egg crate and the total ticks up after the round.';
    var head = sh
      ? html`<div class="evh"><b>Coin reward screen</b>${adv}<span class="evd">${desc}</span><svg class="evchev" viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5l3 3 3-3"></path></svg></div>`
      : html`<div class="evh"><b>Coin reward screen</b><span>${desc}</span><span class="evtag">coin_reward_screen</span>${adv}</div>`;
    var takes = function () { return html`<div class="takes">${w.takes.map(function (k) {
      return html`<div class=${k.cls}>
        <button type="button" class="tplay" onClick=${k.play} aria-label=${k.playLabel}>${k.playing
          ? html`<svg viewBox="0 0 14 16" width="12" height="14" aria-hidden="true"><rect x="2" y="1.5" width="3.6" height="13" rx="1" fill="currentColor"></rect><rect x="8.4" y="1.5" width="3.6" height="13" rx="1" fill="currentColor"></rect></svg>`
          : html`<svg viewBox="0 0 14 16" width="12" height="14" aria-hidden="true"><path d="M2 1 L13 8 L2 15 Z" fill="currentColor"></path></svg>`}</button>
        <button type="button" class="tmain" onClick=${k.pick} aria-pressed=${k.selPressed} aria-label=${k.selLabel}><span class="tdur">${k.dur}</span><span class="tname">${k.name}</span><span class="twave" aria-hidden="true">${k.wave}</span>${k.sel && html`<span class="tsel">${k.selText}</span>`}</button>
        <span class="tacts"><button type="button" class="ticon" onClick=${k.fav} aria-pressed=${k.favPressed} aria-label=${'Favorite ' + k.name}><svg viewBox="0 0 24 24" width="20" height="20" fill=${k.heartFill} stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"></path></svg></button><button type="button" class="ticon" onClick=${k.pick} aria-pressed=${k.selPressed} aria-label=${k.selLabel}>${k.sel
          ? html`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>`
          : html`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>`}</button><button type="button" class="ticon" onClick=${k.arch} aria-label=${'Archive ' + k.name}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle><path d="M9 9l6 6M15 9l-6 6"></path></svg></button></span>
      </div>`;
    })}</div>
      <div class="clipwrap"><button type="button" class="clip" onClick=${w.copy}><span class="cliptx">${w.clipText}</span>${!st.wcopied && html`<span class="clipic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="1.5"></rect><path d="M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"></path></svg></span>`}<span class="clipn" aria-label=${w.changes + ' changes'}>${w.changes}</span></button></div>`; };
    var layers = function () { return inAdv && html`<div class="lay"><div class="mix" tabindex="-1" aria-label="Layers">
      <div class="mixtop"><b>${L.baseName}</b><span class="ltag">layered</span><span class="lgrow"></span><span class="mixnow">all layers together · 0.80s</span></div>
      <div class="lruler"><span></span><div class="lrt"><span style="left: 0%">0s</span><span style="left: 25%">0.2s</span><span style="left: 50%">0.4s</span><span style="left: 75%">0.6s</span></div></div>
      ${L.lanes.map(function (ln) {
        return html`<div class=${ln.cls}>
          <div class="lh"><span class="lnum">${ln.num}</span><b>${ln.name}</b></div>
          <div class="lt">${ln.making
            ? html`<span class="lmaking">${ln.typed}<span class="caret" aria-hidden="true"></span></span>`
            : html`<div class="lclip" style=${ln.clipStyle} onPointerDown=${ln.down} title="drag to move"><span class="lcn">${ln.name}</span><span class="lw">${ln.wave}</span></div>`}</div>
        </div>`;
      })}
      ${L.canAdd && html`<div class="laddrow"><button type="button" class="addl" onClick=${L.add}>+ add a layer</button></div>`}
    </div></div>`; };

    var web = function () { return html`<div class="con" id="dpanel" role="tabpanel" aria-labelledby=${'dtab' + st.tab} aria-label="b.unit web interface">
      <aside class="con-side" aria-label="Events">
        <div class="con-sh"><span>events</span><span><b>30</b> / 41</span></div>
        ${w.groups.map(function (gr) {
          return html`<button type="button" class="grh" onClick=${gr.toggle} aria-expanded=${gr.open}><span class="grl"><svg class=${gr.chevCls} viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5l3 3 3-3"></path></svg>${gr.name}</span><span>${gr.n}</span></button>
            ${gr.shown.map(function (e) { return html`<div class=${e.cls}><span class=${e.dot} aria-hidden="true"></span><span class="en">${e.name}</span><span class="es">${e.status}</span></div>`; })}`;
        })}
      </aside>
      <div class="con-main">
        <div class="pills sub"><span class="pill ghost">unread <span>15</span></span><span class="pill ghost">favorites <span>${w.favN}</span></span><span class="pill ghost">archive <span>${w.archN}</span></span></div>
        ${head}
        ${inAdv ? layers() : takes()}
      </div>
    </div>`; };

    return html`<figure class="fig">
        <div class="tabs" role="tablist" aria-label="Demo" onKeyDown=${function (e) {
          var k = { ArrowLeft: st.tab - 1, ArrowRight: st.tab + 1, Home: 1, End: 3 }[e.key];
          if (!k) return;
          e.preventDefault(); k = (k + 2) % 3 + 1;
          self.openTab(k); self.moveFocus('#dtab' + k);
        }}>${tabs}</div>
        ${st.tab === 1 ? game() : st.tab === 2 ? chat() : web()}
      </figure>
      <p class="caption">${caps[st.tab]}</p>
      <p class="sr" aria-live="polite">${st.tab === 2 ? st.say : ''}</p>`;
  }
}

render(html`<${Demo} />`, document.getElementById('demo'));
