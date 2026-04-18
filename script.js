const programSelect = document.getElementById('programSelect');
const searchInput = document.getElementById('searchInput');
const programTitle = document.getElementById('programTitle');
const programDescription = document.getElementById('programDescription');
const programForm = document.getElementById('programForm');
const resultOutput = document.getElementById('resultOutput');

const programs = [
  { id: '1', title: 'Two Numbers: Sum/Difference/Product', description: 'Enter two values and choose the operation.', fields: [
      { name: 'a', label: 'First number', type: 'number', step: 'any', placeholder: '12' },
      { name: 'b', label: 'Second number', type: 'number', step: 'any', placeholder: '8' },
      { name: 'operation', label: 'Operation', type: 'select', options: [
        { value: 'sum', label: 'Sum' },
        { value: 'diff', label: 'Difference' },
        { value: 'product', label: 'Product' }
      ] }
    ],
    action(values) {
      const a = parseFloat(values.a);
      const b = parseFloat(values.b);
      if (Number.isNaN(a) || Number.isNaN(b)) return 'Please enter both numbers.';
      if (values.operation === 'diff') return `Difference: ${(a - b).toFixed(4)}`;
      if (values.operation === 'product') return `Product: ${(a * b).toFixed(4)}`;
      return `Sum: ${(a + b).toFixed(4)}`;
    }
  },
  { id: '2', title: 'Celsius to Fahrenheit Converter', description: 'Convert Celsius degrees to Fahrenheit.', fields: [
      { name: 'celsius', label: 'Celsius', type: 'number', step: 'any', placeholder: '20' }
    ],
    action(values) {
      const c = parseFloat(values.celsius);
      if (Number.isNaN(c)) return 'Please enter a Celsius value.';
      return `Fahrenheit: ${((c * 9) / 5 + 32).toFixed(2)} °F`;
    }
  },
  { id: '3', title: 'Pythagorean: Hypotenuse Calculator', description: 'Compute the hypotenuse from two legs.', fields: [
      { name: 'legA', label: 'Leg A', type: 'number', step: 'any', placeholder: '3' },
      { name: 'legB', label: 'Leg B', type: 'number', step: 'any', placeholder: '4' }
    ],
    action(values) {
      const a = parseFloat(values.legA);
      const b = parseFloat(values.legB);
      if (Number.isNaN(a) || Number.isNaN(b)) return 'Please enter both leg values.';
      return `Hypotenuse: ${Math.sqrt(a * a + b * b).toFixed(4)}`;
    }
  },
  { id: '4', title: 'Area of Triangle Calculator', description: 'Find triangle area from base and height.', fields: [
      { name: 'base', label: 'Base', type: 'number', step: 'any', placeholder: '10' },
      { name: 'height', label: 'Height', type: 'number', step: 'any', placeholder: '5' }
    ],
    action(values) {
      const base = parseFloat(values.base);
      const height = parseFloat(values.height);
      if (Number.isNaN(base) || Number.isNaN(height)) return 'Please enter base and height.';
      return `Area: ${(base * height / 2).toFixed(4)}`;
    }
  },
  { id: '5', title: 'Two Numbers Greater Than 10', description: 'Check whether both numbers are above 10.', fields: [
      { name: 'x', label: 'Number 1', type: 'number', step: 'any', placeholder: '12' },
      { name: 'y', label: 'Number 2', type: 'number', step: 'any', placeholder: '11' }
    ],
    action(values) {
      const x = parseFloat(values.x);
      const y = parseFloat(values.y);
      if (Number.isNaN(x) || Number.isNaN(y)) return 'Please enter both numbers.';
      return x > 10 && y > 10 ? 'Yes — both values are greater than 10.' : 'No — one or both values are not greater than 10.';
    }
  },
  { id: '6', title: 'Which of the Two Number is Larger?', description: 'Compare two numbers and show the larger.', fields: [
      { name: 'left', label: 'First number', type: 'number', step: 'any', placeholder: '27' },
      { name: 'right', label: 'Second number', type: 'number', step: 'any', placeholder: '42' }
    ],
    action(values) {
      const left = parseFloat(values.left);
      const right = parseFloat(values.right);
      if (Number.isNaN(left) || Number.isNaN(right)) return 'Please enter both numbers.';
      if (left === right) return 'Both numbers are equal.';
      return `Larger number: ${Math.max(left, right)}`;
    }
  },
  { id: '7', title: 'Area Calculator EXTENDED', description: 'Choose a shape and calculate area.', fields: [
      { name: 'shape', label: 'Shape', type: 'select', options: [
        { value: 'circle', label: 'Circle' },
        { value: 'rectangle', label: 'Rectangle' },
        { value: 'triangle', label: 'Triangle' }
      ] },
      { name: 'radius', label: 'Radius', type: 'number', step: 'any', placeholder: '4', conditional: { field: 'shape', value: 'circle' } },
      { name: 'width', label: 'Width', type: 'number', step: 'any', placeholder: '5', conditional: { field: 'shape', value: 'rectangle' } },
      { name: 'height', label: 'Height', type: 'number', step: 'any', placeholder: '8', conditional: { field: 'shape', value: 'rectangle' } },
      { name: 'base', label: 'Base', type: 'number', step: 'any', placeholder: '8', conditional: { field: 'shape', value: 'triangle' } },
      { name: 'triHeight', label: 'Height', type: 'number', step: 'any', placeholder: '7', conditional: { field: 'shape', value: 'triangle' } }
    ],
    action(values) {
      if (values.shape === 'circle') {
        const r = parseFloat(values.radius);
        if (Number.isNaN(r) || r <= 0) return 'Enter a valid radius.';
        return `Circle area: ${(Math.PI * r * r).toFixed(4)}`;
      }
      if (values.shape === 'rectangle') {
        const w = parseFloat(values.width);
        const h = parseFloat(values.height);
        if (Number.isNaN(w) || Number.isNaN(h) || w <= 0 || h <= 0) return 'Enter valid width and height.';
        return `Rectangle area: ${(w * h).toFixed(4)}`;
      }
      const b = parseFloat(values.base);
      const h = parseFloat(values.triHeight);
      if (Number.isNaN(b) || Number.isNaN(h) || b <= 0 || h <= 0) return 'Enter valid base and height.';
      return `Triangle area: ${(b * h / 2).toFixed(4)}`;
    }
  },
  { id: '8', title: 'Sum of 1-100', description: 'Calculate the sum of integers from 1 to 100.', fields: [], action() {
      return `Sum from 1 to 100 = ${(100 * 101) / 2}`;
    }
  },
  { id: '9', title: 'Harmonic Series: 1+1/2+...+1/N', description: 'Compute the harmonic sum for N.', fields: [
      { name: 'n', label: 'N', type: 'number', step: '1', placeholder: '10' }
    ],
    action(values) {
      const n = parseInt(values.n, 10);
      if (Number.isNaN(n) || n < 1) return 'Enter a positive integer N.';
      let total = 0;
      for (let i = 1; i <= n; i += 1) total += 1 / i;
      return `Harmonic sum for N=${n}: ${total.toFixed(6)}`;
    }
  },
  { id: '10', title: '0 to 25: Square, Square Root, 4th Power, 4th Root', description: 'Transform a number between 0 and 25.', fields: [
      { name: 'value', label: 'Value', type: 'number', step: 'any', placeholder: '0–25' }
    ],
    action(values) {
      const v = parseFloat(values.value);
      if (Number.isNaN(v) || v < 0 || v > 25) return 'Enter a number between 0 and 25.';
      return `Square: ${Math.pow(v, 2).toFixed(4)}\nSquare root: ${Math.sqrt(v).toFixed(4)}\n4th power: ${Math.pow(v, 4).toFixed(4)}\n4th root: ${Math.pow(v, 1 / 4).toFixed(4)}`;
    }
  },
  { id: '11', title: 'Sum of the squares of the Numbers from 1 to N', description: 'Calculate sum of squares from 1 to N.', fields: [
      { name: 'n', label: 'N', type: 'number', step: '1', placeholder: '8' }
    ],
    action(values) {
      const n = parseInt(values.n, 10);
      if (Number.isNaN(n) || n < 1) return 'Enter a positive integer N.';
      return `Sum of squares = ${(n * (n + 1) * (2 * n + 1)) / 6}`;
    }
  },
  { id: '12', title: 'Enter a number to calculate its factorial', description: 'Find N! for a non-negative integer.', fields: [
      { name: 'n', label: 'N', type: 'number', step: '1', placeholder: '6' }
    ],
    action(values) {
      const n = parseInt(values.n, 10);
      if (Number.isNaN(n) || n < 0) return 'Enter a non-negative integer.';
      let result = 1;
      for (let i = 2; i <= n; i += 1) result *= i;
      return `Factorial ${n}! = ${result}`;
    }
  },
  { id: '13', title: 'Find the 1st Three Perfect numbers', description: 'Show the first three perfect numbers.', fields: [], action() {
      return 'The first three perfect numbers are:\n6\n28\n496';
    }
  },
  { id: '14', title: 'Finding All Integer Solution to 4x + 3y - 9z = 5', description: 'Search for integer solutions within bounds.', fields: [
      { name: 'min', label: 'Min bound', type: 'number', step: '1', placeholder: '-10' },
      { name: 'max', label: 'Max bound', type: 'number', step: '1', placeholder: '10' }
    ],
    action(values) {
      const min = parseInt(values.min, 10);
      const max = parseInt(values.max, 10);
      if (Number.isNaN(min) || Number.isNaN(max) || min > max) return 'Enter valid bounds.';
      const solutions = [];
      for (let x = min; x <= max; x += 1) {
        for (let y = min; y <= max; y += 1) {
          for (let z = min; z <= max; z += 1) {
            if (4 * x + 3 * y - 9 * z === 5) solutions.push(`x=${x}, y=${y}, z=${z}`);
          }
        }
      }
      return solutions.length ? `Solutions (${solutions.length}):\n${solutions.slice(0, 30).join('\n')}` : `No solutions found for ${min}..${max}.`;
    }
  },
  { id: '15', title: 'e^x Calculator', description: 'Compute the natural exponential e^x.', fields: [
      { name: 'x', label: 'x', type: 'number', step: 'any', placeholder: '1.5' }
    ],
    action(values) {
      const x = parseFloat(values.x);
      if (Number.isNaN(x)) return 'Enter a numeric x value.';
      return `e^${x} = ${Math.exp(x).toFixed(6)}`;
    }
  },
  { id: '16', title: 'Area of Circle inside a Square', description: 'Compute circle area and remaining square area.', fields: [
      { name: 'side', label: 'Square side', type: 'number', step: 'any', placeholder: '10' }
    ],
    action(values) {
      const side = parseFloat(values.side);
      if (Number.isNaN(side) || side <= 0) return 'Enter a positive side length.';
      const radius = side / 2;
      const circle = Math.PI * radius * radius;
      return `Circle area: ${circle.toFixed(4)}\nRemaining square area: ${(side * side - circle).toFixed(4)}`;
    }
  },
  { id: '17', title: 'Find the area and circumference of any circle', description: 'Calculate circle area and circumference.', fields: [
      { name: 'radius', label: 'Radius', type: 'number', step: 'any', placeholder: '5' }
    ],
    action(values) {
      const r = parseFloat(values.radius);
      if (Number.isNaN(r) || r < 0) return 'Enter a valid radius.';
      return `Area: ${(Math.PI * r * r).toFixed(4)}\nCircumference: ${(2 * Math.PI * r).toFixed(4)}`;
    }
  },
  { id: '18', title: 'Find Average, Smallest and Largest number in an Array', description: 'Analyze comma-separated numbers.', fields: [
      { name: 'list', label: 'Numbers', type: 'textarea', placeholder: '3, 7, 4, 9, 1' }
    ],
    action(values) {
      const nums = values.list.split(',').map((item) => parseFloat(item.trim())).filter((n) => !Number.isNaN(n));
      if (!nums.length) return 'Enter at least one number.';
      const sum = nums.reduce((acc, n) => acc + n, 0);
      return `Count: ${nums.length}\nAverage: ${(sum / nums.length).toFixed(4)}\nSmallest: ${Math.min(...nums)}\nLargest: ${Math.max(...nums)}`;
    }
  },
  { id: '19', title: 'Reverse 10 Input Numbers', description: 'Reverse up to ten entered values.', fields: [
      { name: 'numbers', label: 'Numbers', type: 'textarea', placeholder: '1, 2, 3, 4, 5, 6, 7, 8, 9, 10' }
    ],
    action(values) {
      const list = values.numbers.split(',').map((item) => item.trim()).filter(Boolean);
      if (!list.length) return 'Enter numbers separated by commas.';
      return `Reversed: ${list.slice(0, 10).reverse().join(', ')}`;
    }
  }
];

let selectedProgramId = programs[0].id;

function renderProgramList(filter = '') {
  const normalized = filter.trim().toLowerCase();
  const items = programs.filter((program) => !normalized || `${program.title} ${program.description}`.toLowerCase().includes(normalized));
  programSelect.innerHTML = items.map((program) => `
    <option value="${program.id}" ${program.id === selectedProgramId ? 'selected' : ''}>
      ${program.id}. ${program.title}
    </option>
  `).join('');
}

function selectProgram(id) {
  selectedProgramId = id;
  const program = programs.find((entry) => entry.id === id);
  if (!program) return;
  renderProgramList(searchInput.value);
  programTitle.textContent = program.title;
  programDescription.textContent = program.description;
  buildForm(program);
  setResult('Ready to compute.');
  const activeItem = document.querySelector('.program-item.active');
  if (activeItem) activeItem.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function buildForm(program) {
  programForm.innerHTML = '';
  const fieldElements = [];

  program.fields.forEach((field) => {
    const group = document.createElement('div');
    group.className = 'field-group';
    group.dataset.name = field.name;
    if (field.conditional) {
      group.dataset.conditionalField = field.conditional.field;
      group.dataset.conditionalValue = field.conditional.value;
    }

    const label = document.createElement('label');
    label.htmlFor = field.name;
    label.textContent = field.label;
    group.appendChild(label);

    let input;
    if (field.type === 'select') {
      input = document.createElement('select');
      field.options.forEach((option) => {
        const opt = document.createElement('option');
        opt.value = option.value;
        opt.textContent = option.label;
        input.appendChild(opt);
      });
    } else if (field.type === 'textarea') {
      input = document.createElement('textarea');
      input.rows = 4;
      input.placeholder = field.placeholder || '';
    } else {
      input = document.createElement('input');
      input.type = field.type;
      input.step = field.step || 'any';
      input.placeholder = field.placeholder || '';
    }

    input.id = field.name;
    input.name = field.name;
    group.appendChild(input);
    programForm.appendChild(group);
    fieldElements.push({ field, group, input });
  });

  const actions = document.createElement('div');
  actions.className = 'button-row';
  const runButton = document.createElement('button');
  runButton.type = 'submit';
  runButton.className = 'primary';
  runButton.textContent = 'Run';
  actions.appendChild(runButton);

  if (program.fields.length > 0) {
    const resetButton = document.createElement('button');
    resetButton.type = 'button';
    resetButton.className = 'secondary';
    resetButton.textContent = 'Reset';
    resetButton.addEventListener('click', () => programForm.reset());
    actions.appendChild(resetButton);
  }

  programForm.appendChild(actions);

  function refreshVisibleFields() {
    fieldElements.forEach(({ field, group }) => {
      if (!field.conditional) {
        group.style.display = '';
        return;
      }
      const controller = programForm.querySelector(`[name="${field.conditional.field}"]`);
      group.style.display = controller && controller.value === field.conditional.value ? '' : 'none';
    });
  }

  fieldElements.forEach(({ field, input }) => {
    if (field.type === 'select') {
      input.addEventListener('change', refreshVisibleFields);
    }
  });
  refreshVisibleFields();
}

function setResult(text) {
  resultOutput.textContent = text;
}

function handleSubmit(event) {
  event.preventDefault();
  const program = programs.find((entry) => entry.id === selectedProgramId);
  if (!program) return;
  const formData = new FormData(programForm);
  const values = {};
  formData.forEach((value, key) => {
    values[key] = value;
  });
  const output = program.action(values);
  setResult(output);
}

searchInput.addEventListener('input', (event) => renderProgramList(event.target.value));
programSelect.addEventListener('change', (event) => selectProgram(event.target.value));
programForm.addEventListener('submit', handleSubmit);

renderProgramList();
selectProgram(selectedProgramId);
