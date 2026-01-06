export function showLoader(container) {
  const wrap = document.createElement('div');
  wrap.className = 'centered';
  const el = document.createElement('div');
  el.className = 'loader';
  wrap.append(el);
  container.innerHTML = '';
  container.append(wrap);
  return wrap;
}

export function hideLoader(container) {
  container.innerHTML = '';
}
