let host

function showPanel() {
  if (host?.isConnected) return
  host = document.createElement('aside')
  const root = host.attachShadow({ mode: 'open' })
  root.innerHTML = `
    <style>
      :host {
        all: initial;
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: 1000;
        font: 14px system-ui;
        color: #f6f8ff;
        --accent: #62e3ca;
        --wails-draggable: no-drag;
      }
      section {
        display: grid;
        gap: 8px;
        margin-bottom: 8px;
        padding: 12px;
        border-radius: 16px;
        background: #182033;
        box-shadow: 0 6px 20px #0003;
      }
      [hidden] { display: none }
      button {
        display: block;
        border: 0;
        border-radius: 10px;
        padding: 9px 14px;
        font: inherit;
        cursor: pointer;
        background: #303d55;
        color: inherit;
      }
      button:hover { filter: brightness(1.2) }
      button:focus-visible { outline: 2px solid #a897ff }
      #toggle { margin-left: auto; background: var(--accent); color: #102335 }
    </style>
    <section id="actions" hidden>
      <button id="accent" type="button" aria-pressed="false">Purple accent</button>
      <button id="hide" type="button">Hide widget</button>
    </section>
    <button type="button" id="toggle" aria-expanded="false" aria-controls="actions"></button>
  `
  const toggle = root.getElementById('toggle')
  const actions = root.getElementById('actions')
  const accent = root.getElementById('accent')
  toggle.textContent = Plugin.name
  toggle.onclick = () => {
    actions.hidden = !actions.hidden
    toggle.setAttribute('aria-expanded', String(!actions.hidden))
  }
  accent.onclick = () => {
    const purple = accent.getAttribute('aria-pressed') !== 'true'
    accent.setAttribute('aria-pressed', String(purple))
    host.style.setProperty('--accent', purple ? '#c7afff' : '#62e3ca')
  }
  root.getElementById('hide').onclick = hidePanel
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !actions.hidden) {
      toggle.click()
      toggle.focus()
    }
  })
  document.body.append(host)
}

function hidePanel() {
  host?.remove()
  host = undefined
}

function onRun() { showPanel() }
function onReady() { showPanel() }
function onEnabled() { showPanel() }
function onDisabled() { hidePanel() }
function onDispose() { hidePanel() }
function onUninstall() { hidePanel() }
