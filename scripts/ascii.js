/**
 * ascii.js — Canvas ASCII portrait engine
 * Zero <span> elements. Pure canvas draw loop.
 */

const ASCII_ART = `
        ################################################################################
        ################################################################################
        ################################################################################
        #####################################%######%%###%%#############################
        ################################%%#-: -..    .=#%%%%%%%%%%%%%###################
        ##############################%=::...:.. .       .#%%%%%%%%%%%%%%###############
        ############################%+.. :.-..              *%%%%%%%%%%%%%%%##%#%#######
        ###########################%#......     .    .       =%%%%%%%%%%%%%%%%%#%#######
        ######################%%%%%%+:. ...::. ..  ...        +%%%%%%%%%%%%%%%%%%%%#####
        ######################%%%%%% . .:.----:::::.:::...    .+%%%%%%%%%%%%%%%%%%%%####
        ###################%%%%%%%%%   .=**+====------:::.    :%%%%%%%%%%%%%%%%%%%%%%###
        ###################%%%%%%%%%...++*******+=====-::..   =%%%%%%%%%%%%%%%%%%%%%%%%%
        #################%%%%%%%%%%%= :+====::-++=-:::-:. .   %%%%%%%%%%%%%%%%%%%%%%%%%%
        ##################%%%%%%%%%%%.-+=:- .::+*-.::. :...   %%%%%%%%%%%%%%%%%%%%%%%%%%
        ###############%%%%%%%%%%%%%===*+++=--++*=.:-::.:::. .=%%%%%%%%%%%%%%%%%%%%%%%%%
        ##############%%%%%%%%%%%%%%=*+**********=::++++=-:....%%%%%%%%%%%%%%%%%%%%%%%%%
        ##############%%%%%%%%%%%%%%**+****++***+-:::++==:....+%%%%%%%%%%%%%%%%%%%%%%%%%
        ############%%%%%%%%%%%%%%%%%**++******+-...--==::...=%%%%%%%%%%%%%%%%%%%%%%%%%%
        #############%%%%%%%%%%%%%%%%#*++++++*==+::::::-:..:-%%%%%%%%%%%%%%%%%%%%%%%%%%%
        ##############%%%%%%%%%%%%%%%%%+++++*+++++:.:--::..#%%%%%%%%%%%%%%%%%%%%%%%%%%%%
        ############%%%%%%%%%%%%%%%%%%%%++++++++-----::...+%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
        ##############%%%%%%%%%%%%%%%%%%#===+**+=+=-::....#%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
        #############%%%%%%%%%%%%%%%%%%+#++=------::::....=.%%%%%%%%%%%%%%%%%%%%%%%%%%%%
        #############%#%%%%%%%%%%%%%#-:=***++===-:::::::.-+  .%%%%%%%%%%%%%%%%%%%%%%%%%#
        ##############%%%%%%%%%*-::::::%+-+*+++=-------:++:     .=%%%%%%%%%%%%%%%%%%%%##
        ##############%%%%*=:::..:::::=%#.=+++++=====--#*=           -+%%%%%%%%%%%%%%%##
        ##############=::::.::::..::::+%%+-=+++=====-+%*+:               .=#%%%%%%%#####
        ############=.::::::.:::::::::#+*#==+++++*++#*+*=           ..........=#%#######
        ############:.::::::::::::::::+#%###=*****#*****:..   .................  #######
        ###########-: :::::::::.::::::*%%%%%%#**#%#**##-......... ............    ######
        ###########:: ::::::::::::::::*%%%%%%%%%**##%%#......... ............     *#####
        ##########*:...:::::::.:::::.:*%%%%%%##%#%%%%#-........ ............      +#####
        ##########::...:::::::::::::.:*%%%%%%%%%%%%%%#........ ........... .      .#####
        #########*:... ..::::::.::::::*%%%%%%%%%%%%%#:....... ........... ..       +####
        #########+:... ..:.:::.::::::.*#%%#%%%%%%%%#-....... ......... .  .        :####
        #########:.... ...::.:::.:::..+#%%#%%%%%%%%#....... .......  .   .          *###
        ########*:....  ...:......:::.-#%#%%%%%%%%#:...... .....            ..      +###
        ########=.....   ..:::..:.....:#%##%%%%%%#:............          ....       .###
        ########:.....   ..........::..+###%%%#%%#.....  .....            ..         ###
        #######*.....    ..............:###%%%%%%:.... .....             ..          =##             
`;

class AsciiEngine {
  constructor(canvas, panel) {
    this.canvas = canvas;
    this.panel = panel;
    this.ctx = canvas.getContext('2d');
    this.chars = [];
    this.mouseX = -999;
    this.mouseY = -999;
    this.time = 0;
    this.animId = null;
    this.dpr = window.devicePixelRatio || 1;

    this._parse();
    this._bindEvents();
    this._resize();

    const ro = new ResizeObserver(() => this._resize());
    ro.observe(panel);
  }

  _resize() {
    const w = this.panel.offsetWidth;
    const h = this.panel.offsetHeight;
    this.canvas.width = w * this.dpr;
    this.canvas.height = h * this.dpr;
    this.canvas.style.width = w + 'px';
    this.canvas.style.height = h + 'px';
    this.ctx.scale(this.dpr, this.dpr);
    this.W = w;
    this.H = h;
    this._layout();
  }

  _parse() {
    const lines = ASCII_ART.split('\n').filter((l, i) => i > 0);
    this.rows = lines.length;
    this.cols = Math.max(...lines.map(l => l.length));
    this.rawLines = lines;
  }

  _layout() {
    this.chars = [];
    const charW = this.W / this.cols;
    const charH = this.H / this.rows;

    this.ctx.font = `${charH * 0.85}px "IBM Plex Mono"`;

    this.rawLines.forEach((line, row) => {
      for (let col = 0; col < line.length; col++) {
        const ch = line[col];
        if (ch === ' ') continue;

        const x0 = col * charW + charW * 0.5;
        const y0 = row * charH + charH * 0.75;

        this.chars.push({
          ch, col, row,
          x0, y0,
          x: x0, y: y0,
          vx: 0, vy: 0,
          color: this._tier(ch),
          size: charH * 0.85
        });
      }
    });
  }

  _tier(ch) {
    if (ch === '#') return 'rgba(255,255,255,0.92)';
    if (ch === '%') return 'rgba(255,255,255,0.52)';
    if ('=*+'.includes(ch)) return 'rgba(255,255,255,0.22)';
    return 'rgba(255,255,255,0.08)';
  }

  _bindEvents() {
    const coordEl = document.getElementById('coord-readout');

    this.panel.addEventListener('mousemove', (e) => {
      const rect = this.panel.getBoundingClientRect();
      this.mouseX = e.clientX - rect.left;
      this.mouseY = e.clientY - rect.top;
      if (coordEl) {
        coordEl.textContent = `x: ${Math.round(this.mouseX).toString().padStart(3,'0')}  y: ${Math.round(this.mouseY).toString().padStart(3,'0')}`;
      }
    });

    this.panel.addEventListener('mouseleave', () => {
      this.mouseX = -999;
      this.mouseY = -999;
      if (coordEl) {
        coordEl.textContent = `x: ——  y: ——`;
      }
    });
  }

  _draw() {
    const ctx = this.ctx;
    const W = this.W, H = this.H;
    const t = this.time;
    const mx = this.mouseX;
    const my = this.mouseY;

    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < this.chars.length; i++) {
      const c = this.chars[i];

      // Float
      const fx = Math.sin(t * 1.85 + c.col * 0.16 + c.row * 0.20) * 1.4;
      const fy = Math.cos(t * 1.05 + c.row * 0.12) * 0.5;

      // Repulsion
      const dx = c.x - mx;
      const dy = c.y - my;
      const dist = Math.hypot(dx, dy);

      if (dist < 90 && dist > 0) {
        const force = (1 - dist / 90) * 18;
        c.vx += (dx / dist) * force;
        c.vy += (dy / dist) * force;
      }

      // Spring back + damping
      c.vx += (c.x0 - c.x) * 0.08;
      c.vy += (c.y0 - c.y) * 0.08;
      c.vx *= 0.72;
      c.vy *= 0.72;
      c.x += c.vx;
      c.y += c.vy;

      // Draw
      ctx.font = `${c.size}px "IBM Plex Mono"`;
      ctx.fillStyle = c.color;
      ctx.fillText(c.ch, c.x + fx, c.y + fy);
    }

    this.time += 0.016;
    this.animId = requestAnimationFrame(() => this._draw());
  }

  start() {
    if (this.animId) cancelAnimationFrame(this.animId);
    this._draw();
  }

  stop() {
    if (this.animId) cancelAnimationFrame(this.animId);
  }
}

window.AsciiEngine = AsciiEngine;