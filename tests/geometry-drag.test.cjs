const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const context = vm.createContext({ console });
vm.runInContext(fs.readFileSync(path.join(__dirname, '../docs/geometry.js'), 'utf8') + '\nthis.geometry = {GeometryLab, Geo};', context);
const { GeometryLab, Geo } = context.geometry;

// Browser DOMPoint coordinates are inherited accessors, not own enumerable fields.
// A plain {x, y} fixture would miss the disappearing-triangle regression.
class BrowserPoint {
  #x; #y;
  constructor(x, y) { this.#x = x; this.#y = y; }
  get x() { return this.#x; }
  set x(value) { this.#x = value; }
  get y() { return this.#y; }
  set y(value) { this.#y = value; }
}
assert.deepEqual(Object.keys(new BrowserPoint(100, 200)), []);

function createLab(type) {
  const lab = Object.create(GeometryLab.prototype);
  Object.assign(lab, {
    type, p: [{x:150,y:287},{x:490,y:287},{x:370,y:88}],
    v:55, extra:true, mode:type === 'centers' ? 'circum' : 'height',
    root:{querySelector:()=>null}, svg:{innerHTML:'',setAttribute(){}}, out:{innerHTML:''}
  });
  return lab;
}

for (const type of ['triangle', 'lines', 'midline', 'medians', 'centers']) {
  const lab = createLab(type);
  const ids = type === 'centers' ? ['2'] : ['0', '1', '2'];
  for (const id of ids) {
    for (const [x, y] of [[300,130],[150,50],[580,310],[-50,500],[400,180]]) {
      const input = new BrowserPoint(x,y);
      lab.move(id,input);
      assert.equal(input.x,x,'Drag must not mutate the browser point');
      assert.equal(input.y,y);
      for (const p of lab.p) {
        assert(Number.isFinite(p.x) && Number.isFinite(p.y));
        assert.deepEqual(Object.keys(p).sort(),['x','y']);
      }
      const markup = lab.svg.innerHTML + lab.out.innerHTML;
      assert(!/NaN|Infinity|undefined|не\s*число/u.test(markup),`${type}: invalid geometry after drag`);
      const [a,b,c] = lab.p;
      const sum = Geo.angle(b,a,c) + Geo.angle(a,b,c) + Geo.angle(a,c,b);
      assert(Math.abs(sum-180)<1e-8,`${type}: triangle angle sum`);
    }
  }
  const before = JSON.stringify(lab.p);
  lab.move('2', new BrowserPoint(NaN,100));
  assert.equal(JSON.stringify(lab.p),before,'Invalid pointer coordinates must preserve the diagram');
}
console.log('Passed: browser-style pointer coordinates, all triangle vertices, repeated drags, bounds, angle sums, and invalid input.');
