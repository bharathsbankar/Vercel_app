const stackEl = document.getElementById('stack');
const sizeEl = document.getElementById('size');
const input = document.getElementById('valueInput');
const pushBtn = document.getElementById('pushBtn');
const popBtn = document.getElementById('popBtn');
const clearBtn = document.getElementById('clearBtn');

let stack = [];

function render(){
  stackEl.innerHTML = '';
  for(let i=stack.length-1;i>=0;i--){
    const v = stack[i];
    const div = document.createElement('div');
    div.className='node';
    div.textContent = v;
    if(i===stack.length-1) div.classList.add('top');
    stackEl.appendChild(div);
    // small entry animation
    requestAnimationFrame(()=>div.classList.remove('new'))
  }
  sizeEl.textContent = stack.length;
}

function pushValue(){
  const v = input.value.trim();
  if(!v) return;
  stack.push(v);
  input.value = '';
  const node = document.createElement('div');
  node.className = 'node new';
  node.textContent = v;
  // put at end so column-reverse shows it on top
  stackEl.insertBefore(node, stackEl.firstChild);
  sizeEl.textContent = stack.length;
  setTimeout(()=>{
    node.classList.remove('new');
    render();
  },180);
}

function popValue(){
  if(stack.length===0) return;
  const removed = stack.pop();
  const topNode = stackEl.firstElementChild;
  if(topNode){
    topNode.classList.add('removing');
    setTimeout(()=>{ render(); },200);
  } else {
    render();
  }
  return removed;
}

function clearStack(){
  stack = [];
  render();
}

pushBtn.addEventListener('click', pushValue);
popBtn.addEventListener('click', popValue);
clearBtn.addEventListener('click', clearStack);
input.addEventListener('keydown', e=>{ if(e.key==='Enter') pushValue(); });

render();
