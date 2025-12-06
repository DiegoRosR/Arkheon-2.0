/* BIMSER UI KIT - UMD bundle
   - Expects React to be available as global `React`.
   - Exposes window.bimserUiKit = { BimserButton, BimserInput, BimserCard, BimserBadge, BimserTabs }
   - Injects minimal CSS into document head.
*/
(function (global) {
  if (!global) return;
  var React = global.React;
  if (!React) {
    console.error('bimser-ui-kit: React not found on window.React. Retool provides React globally.');
    return;
  }

  /* Inject CSS */
  var css = "/* BIMSER UI KIT injected styles */\n:root{--bimser-petroleo:#1B2A30;--bimser-gris:#2E3A40;--bimser-azul:#00ADB5;--bimser-blanco:#EEEEEE;--bimser-shadow:rgba(0,0,0,0.25);--bimser-radius:8px;--bimser-radius-heavy:10px;--transition-fast:0.15s;--font-weight-semi:600;--font-family:ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial}\n.bimser-root{font-family:var(--font-family);color:var(--bimser-petroleo);box-sizing:border-box}\n/* Button */\n.bimser-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:var(--bimser-radius);padding:8px 12px;border:none;cursor:pointer;transition:all var(--transition-fast) ease;font-weight:var(--font-weight-semi);font-family:var(--font-family);box-sizing:border-box}\n.bimser-btn--primary{background:var(--bimser-azul);color:var(--bimser-blanco);box-shadow:0 2px 8px var(--bimser-shadow)}.bimser-btn--primary:hover{transform:translateY(-1px);opacity:.95}.bimser-btn--secondary{background:var(--bimser-petroleo);color:var(--bimser-blanco);box-shadow:0 2px 8px var(--bimser-shadow)}.bimser-btn--secondary:hover{transform:translateY(-1px);opacity:.95}.bimser-btn--outline{background:transparent;color:var(--bimser-azul);border:1.5px solid var(--bimser-azul);box-shadow:none}.bimser-btn--outline:hover{background:rgba(0,0,0,0.03)}.bimser-btn--danger{background:#D9534F;color:var(--bimser-blanco);box-shadow:0 2px 8px var(--bimser-shadow)}.bimser-btn--danger:hover{transform:translateY(-1px);opacity:.95}.bimser-btn__content{display:inline-flex;align-items:center;gap:8px}.bimser-btn__icon{display:inline-flex;align-items:center}.bimser-btn__text{display:inline-block;line-height:1;font-size:14px}.bimser-btn:disabled{opacity:.6;cursor:not-allowed}.bimser-btn__spinner{width:16px;height:16px;border-radius:50%;border:2px solid rgba(255,255,255,0.3);border-top-color:rgba(255,255,255,0.9);animation:bimser-spin .8s linear infinite}@keyframes bimser-spin{to{transform:rotate(360deg)}}\n/* Input */\n.bimser-input{display:flex;flex-direction:column;gap:6px;font-family:var(--font-family)}.bimser-input__label{color:var(--bimser-gris);font-weight:var(--font-weight-semi);font-size:13px}.bimser-input__wrap{display:flex;align-items:center;gap:8px;background:#fff;border-radius:var(--bimser-radius);padding:8px 10px;border:1px solid rgba(0,0,0,0.06);box-shadow:0 2px 6px var(--bimser-shadow);transition:box-shadow var(--transition-fast),transform var(--transition-fast)}.bimser-input__wrap:hover{transform:translateY(-1px)}.bimser-input__wrap--error{border-color:#D9534F}.bimser-input__icon{display:inline-flex;align-items:center;color:var(--bimser-gris)}.bimser-input__input{border:none;outline:none;font-size:14px;width:100%;font-weight:500;color:var(--bimser-petroleo);background:transparent}.bimser-input__error{color:#D9534F;font-size:12px;margin-top:4px}\n/* Card */\n.bimser-card{background:#fff;border-radius:var(--bimser-radius-heavy);padding:12px;box-shadow:0 6px 20px var(--bimser-shadow);color:var(--bimser-petroleo)}.bimser-card__header{margin-bottom:8px}.bimser-card__title{font-weight:var(--font-weight-semi);font-size:16px;color:var(--bimser-petroleo)}.bimser-card__subtitle{font-size:13px;color:var(--bimser-gris);margin-top:2px}.bimser-card__body{padding-top:6px}\n/* Badge */\n.bimser-badge{display:inline-block;padding:4px 8px;font-size:12px;border-radius:10px;font-weight:var(--font-weight-semi);color:white}.bimser-badge--success{background:#2ECC71}.bimser-badge--warning{background:#F39C12}.bimser-badge--danger{background:#E74C3C}.bimser-badge--neutral{background:var(--bimser-gris);color:var(--bimser-blanco)}\n/* Tabs */\n.bimser-tabs{display:flex;flex-direction:column;gap:6px}.bimser-tabs__list{display:flex;gap:6px;align-items:center}.bimser-tab{background:transparent;border:none;padding:8px 12px;border-radius:var(--bimser-radius);font-weight:var(--font-weight-semi);color:var(--bimser-gris);cursor:pointer;transition:background var(--transition-fast),transform var(--transition-fast)}.bimser-tab:hover{transform:translateY(-1px);background:rgba(0,0,0,0.03)}.bimser-tab--active{color:var(--bimser-azul)}.bimser-tabs__indicator{height:3px;width:100%;position:relative;background:transparent}.bimser-tabs__indicator::after{content:\"\";display:block;width:100%;background:var(--bimser-azul);height:3px;border-radius:6px;transform:translateX(0);transition:transform var(--transition-fast)}\n";
  var style = document.createElement('style');
  style.setAttribute('data-bimser-styles', 'true');
  style.appendChild(document.createTextNode(css));
  if (!document.head.querySelector('style[data-bimser-styles]')) {
    document.head.appendChild(style);
  }

  /* Utility: createElement short */
  var h = React.createElement;

  /* BimserButton */
  function BimserButton(props) {
    var text = props.text, variant = props.variant === undefined ? 'primary' : props.variant, iconLeft = props.iconLeft || null, iconRight = props.iconRight || null, onClick = props.onClick, loading = !!props.loading, rest = Object.assign({}, props);
    // remove known props from rest to avoid passing to button
    delete rest.text; delete rest.variant; delete rest.iconLeft; delete rest.iconRight; delete rest.onClick; delete rest.loading;
    var cls = 'bimser-btn bimser-btn--' + variant;
    return h('button', Object.assign({ className: cls, onClick: onClick, disabled: loading }, rest),
      h('span', { className: 'bimser-btn__content' },
        loading ? h('span', { className: 'bimser-btn__spinner', 'aria-hidden': 'true' }) :
        [
          iconLeft ? h('span', { className: 'bimser-btn__icon bimser-btn__icon--left' }, iconLeft) : null,
          h('span', { className: 'bimser-btn__text' }, text),
          iconRight ? h('span', { className: 'bimser-btn__icon bimser-btn__icon--right' }, iconRight) : null
        ]
      )
    );
  }

  /* BimserInput */
  function BimserInput(props) {
    var label = props.label, value = props.value, placeholder = props.placeholder, error = props.error, icon = props.icon || null, onChange = props.onChange, rest = Object.assign({}, props);
    delete rest.label; delete rest.value; delete rest.placeholder; delete rest.error; delete rest.icon; delete rest.onChange;
    return h('div', { className: 'bimser-input' },
      label ? h('label', { className: 'bimser-input__label' }, label) : null,
      h('div', { className: 'bimser-input__wrap' + (error ? ' bimser-input__wrap--error' : '') },
        icon ? h('span', { className: 'bimser-input__icon' }, icon) : null,
        h('input', Object.assign({ className: 'bimser-input__input', value: value, placeholder: placeholder, onChange: onChange }, rest))
      ),
      error ? h('div', { className: 'bimser-input__error' }, error) : null
    );
  }

  /* BimserCard */
  function BimserCard(props) {
    var title = props.title, subtitle = props.subtitle, children = props.children, rest = Object.assign({}, props);
    delete rest.title; delete rest.subtitle; delete rest.children;
    return h('div', Object.assign({ className: 'bimser-card' }, rest),
      (title || subtitle) ? h('div', { className: 'bimser-card__header' },
        title ? h('div', { className: 'bimser-card__title' }, title) : null,
        subtitle ? h('div', { className: 'bimser-card__subtitle' }, subtitle) : null
      ) : null,
      h('div', { className: 'bimser-card__body' }, children)
    );
  }

  /* BimserBadge */
  function BimserBadge(props) {
    var text = props.text, variant = props.variant === undefined ? 'neutral' : props.variant, rest = Object.assign({}, props);
    delete rest.text; delete rest.variant;
    var cls = 'bimser-badge bimser-badge--' + variant;
    return h('span', Object.assign({ className: cls }, rest), text);
  }

  /* BimserTabs */
  function BimserTabs(props) {
    var tabs = props.tabs || [], activeKey = props.activeKey, onChange = props.onChange;
    // compute active index and build list
    var activeIndex = 0;
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].key === activeKey) { activeIndex = i; break; }
    }
    var list = tabs.map(function (t) {
      var active = t.key === activeKey;
      return h('button', {
        key: t.key,
        type: 'button',
        className: 'bimser-tab' + (active ? ' bimser-tab--active' : ''),
        onClick: function (k) { return function () { if (onChange) onChange(k); }; }(t.key)
      }, t.label);
    });
    // create indicator but simplified (static underline below list)
    return h('div', { className: 'bimser-tabs' },
      h('div', { className: 'bimser-tabs__list' }, list),
      h('div', {
        className: 'bimser-tabs__indicator',
        style: { '--active-index': activeIndex }
      })
    );
  }

  // Expose
  var exported = {
    BimserButton: BimserButton,
    BimserInput: BimserInput,
    BimserCard: BimserCard,
    BimserBadge: BimserBadge,
    BimserTabs: BimserTabs
  };

  global.bimserUiKit = exported;

  // Support CommonJS export if module object present
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : this);