/* Thanawiya Lab — question bank
   Physics and chemistry questions written for the Egyptian Thanaweya Amma
   science track. Every numeric answer was recomputed from the formula shown
   in its solution, so the marked answer and the worked steps always agree.

   Author: Amer Karim */

window.QUESTIONS = [

  /* ------------------------------------------------------------ physics */

  {
    id: 'phy-01', subject: 'physics', topic: 'Kinematics', level: 1,
    q: 'A car starts from rest and accelerates at 2 m/s² for 5 s. How far does it travel in that time?',
    options: ['10 m', '20 m', '25 m', '50 m'],
    answer: 2,
    solution: [
      'Use s = ut + ½at².',
      'u = 0, a = 2 m/s², t = 5 s.',
      's = 0 + ½ × 2 × 5² = ½ × 2 × 25 = 25 m.'
    ]
  },
  {
    id: 'phy-02', subject: 'physics', topic: 'Kinematics', level: 2,
    q: 'A ball is thrown straight up with a speed of 20 m/s. Taking g = 10 m/s², what is the maximum height it reaches?',
    options: ['10 m', '20 m', '40 m', '200 m'],
    answer: 1,
    solution: [
      'At the highest point v = 0.',
      'v² = u² − 2gh gives 0 = 20² − 2 × 10 × h.',
      'h = 400 ÷ 20 = 20 m.'
    ]
  },
  {
    id: 'phy-03', subject: 'physics', topic: 'Kinematics', level: 1,
    q: 'A body moving at 5 m/s speeds up with a constant acceleration of 3 m/s². What is its speed after 4 s?',
    options: ['12 m/s', '15 m/s', '17 m/s', '20 m/s'],
    answer: 2,
    solution: [
      'Use v = u + at.',
      'v = 5 + 3 × 4 = 5 + 12 = 17 m/s.'
    ]
  },
  {
    id: 'phy-04', subject: 'physics', topic: "Newton's laws", level: 1,
    q: 'A net force acts on a 4 kg mass and gives it an acceleration of 3 m/s². What is the size of the force?',
    options: ['7 N', '12 N', '1.3 N', '0.75 N'],
    answer: 1,
    solution: [
      'Newton’s second law: F = ma.',
      'F = 4 × 3 = 12 N.'
    ]
  },
  {
    id: 'phy-05', subject: 'physics', topic: "Newton's laws", level: 1,
    q: 'What is the weight of a 60 kg student on Earth? Take g = 9.8 m/s².',
    options: ['6.1 N', '60 N', '588 N', '9.8 N'],
    answer: 2,
    solution: [
      'Weight is the force of gravity: W = mg.',
      'W = 60 × 9.8 = 588 N.',
      'Mass stays 60 kg everywhere; weight changes with g.'
    ]
  },
  {
    id: 'phy-06', subject: 'physics', topic: 'Work, energy and power', level: 1,
    q: 'A force of 20 N pulls a box 5 m along the floor in the direction of the force. How much work is done?',
    options: ['4 J', '25 J', '100 J', '400 J'],
    answer: 2,
    solution: [
      'W = F d cos θ, and the force is along the motion so cos θ = 1.',
      'W = 20 × 5 = 100 J.'
    ]
  },
  {
    id: 'phy-07', subject: 'physics', topic: 'Work, energy and power', level: 1,
    q: 'A machine does 600 J of work in 20 s. What is its power output?',
    options: ['12 W', '30 W', '120 W', '12,000 W'],
    answer: 1,
    solution: [
      'Power is work per unit time: P = W ÷ t.',
      'P = 600 ÷ 20 = 30 W.'
    ]
  },
  {
    id: 'phy-08', subject: 'physics', topic: 'Work, energy and power', level: 2,
    q: 'What is the kinetic energy of a 2 kg ball moving at 10 m/s?',
    options: ['20 J', '40 J', '100 J', '200 J'],
    answer: 2,
    solution: [
      'KE = ½mv².',
      'KE = ½ × 2 × 10² = ½ × 2 × 100 = 100 J.'
    ]
  },
  {
    id: 'phy-09', subject: 'physics', topic: 'Work, energy and power', level: 2,
    q: 'A 5 kg box is lifted 4 m. Taking g = 10 m/s², how much gravitational potential energy does it gain?',
    options: ['20 J', '50 J', '200 J', '2,000 J'],
    answer: 2,
    solution: [
      'ΔPE = mgh.',
      'ΔPE = 5 × 10 × 4 = 200 J.'
    ]
  },
  {
    id: 'phy-10', subject: 'physics', topic: 'Momentum', level: 1,
    q: 'What is the momentum of a 3 kg object moving at 8 m/s?',
    options: ['2.7 kg·m/s', '11 kg·m/s', '24 kg·m/s', '192 kg·m/s'],
    answer: 2,
    solution: [
      'p = mv.',
      'p = 3 × 8 = 24 kg·m/s.'
    ]
  },
  {
    id: 'phy-11', subject: 'physics', topic: 'Momentum', level: 3,
    q: 'A 2 kg trolley moving at 6 m/s collides with a 4 kg trolley at rest and they move off together. What is their common speed?',
    options: ['1 m/s', '2 m/s', '3 m/s', '6 m/s'],
    answer: 1,
    solution: [
      'Momentum is conserved: m₁u₁ + m₂u₂ = (m₁ + m₂)v.',
      '2 × 6 + 4 × 0 = (2 + 4)v, so 12 = 6v.',
      'v = 2 m/s.'
    ]
  },
  {
    id: 'phy-12', subject: 'physics', topic: 'Circular motion', level: 2,
    q: 'A body moves in a circle of radius 5 m at a constant speed of 10 m/s. What is its centripetal acceleration?',
    options: ['2 m/s²', '5 m/s²', '20 m/s²', '50 m/s²'],
    answer: 2,
    solution: [
      'a = v² ÷ r.',
      'a = 10² ÷ 5 = 100 ÷ 5 = 20 m/s².'
    ]
  },
  {
    id: 'phy-13', subject: 'physics', topic: 'Electricity', level: 1,
    q: 'A current of 2 A flows through a 15 Ω resistor. What is the potential difference across it?',
    options: ['7.5 V', '13 V', '17 V', '30 V'],
    answer: 3,
    solution: [
      'Ohm’s law: V = IR.',
      'V = 2 × 15 = 30 V.'
    ]
  },
  {
    id: 'phy-14', subject: 'physics', topic: 'Electricity', level: 1,
    q: 'Three resistors of 4 Ω, 6 Ω and 10 Ω are connected in series. What is the total resistance?',
    options: ['1.9 Ω', '20 Ω', '10 Ω', '0.05 Ω'],
    answer: 1,
    solution: [
      'In series the resistances add: R = R₁ + R₂ + R₃.',
      'R = 4 + 6 + 10 = 20 Ω.'
    ]
  },
  {
    id: 'phy-15', subject: 'physics', topic: 'Electricity', level: 2,
    q: 'Two 6 Ω resistors are connected in parallel. What is the combined resistance?',
    options: ['3 Ω', '6 Ω', '12 Ω', '36 Ω'],
    answer: 0,
    solution: [
      'For two equal resistors in parallel, R = value ÷ 2.',
      '1/R = 1/6 + 1/6 = 2/6, so R = 6/2 = 3 Ω.',
      'Two equal resistors in parallel always give half the value.'
    ]
  },
  {
    id: 'phy-16', subject: 'physics', topic: 'Electricity', level: 1,
    q: 'A lamp carries 3 A at 12 V. What power does it use?',
    options: ['4 W', '15 W', '36 W', '0.25 W'],
    answer: 2,
    solution: [
      'P = VI.',
      'P = 12 × 3 = 36 W.'
    ]
  },
  {
    id: 'phy-17', subject: 'physics', topic: 'Waves', level: 1,
    q: 'A wave has a frequency of 50 Hz and a wavelength of 2 m. What is its speed?',
    options: ['25 m/s', '52 m/s', '100 m/s', '0.04 m/s'],
    answer: 2,
    solution: [
      'v = f λ.',
      'v = 50 × 2 = 100 m/s.'
    ]
  },
  {
    id: 'phy-18', subject: 'physics', topic: 'Waves', level: 1,
    q: 'A wave has a frequency of 4 Hz. What is its periodic time?',
    options: ['0.25 s', '4 s', '8 s', '2 s'],
    answer: 0,
    solution: [
      'T = 1 ÷ f.',
      'T = 1 ÷ 4 = 0.25 s.'
    ]
  },
  {
    id: 'phy-19', subject: 'physics', topic: 'Light', level: 2,
    q: 'Light travels through a medium at 2 × 10⁸ m/s. Taking the speed in air as 3 × 10⁸ m/s, what is the refractive index of the medium?',
    options: ['0.67', '1.5', '2', '5 × 10⁸'],
    answer: 1,
    solution: [
      'n = c ÷ v.',
      'n = (3 × 10⁸) ÷ (2 × 10⁸) = 1.5.',
      'A refractive index below 1 is impossible for a normal medium.'
    ]
  },
  {
    id: 'phy-20', subject: 'physics', topic: 'Pressure', level: 2,
    q: 'What is the pressure at the bottom of a 3 m deep tank of water? Take ρ = 1000 kg/m³ and g = 10 m/s².',
    options: ['3,000 Pa', '30,000 Pa', '300 Pa', '3 Pa'],
    answer: 1,
    solution: [
      'P = ρ g h.',
      'P = 1000 × 10 × 3 = 30,000 Pa.',
      'That is about 0.3 times atmospheric pressure, on top of it.'
    ]
  },

  /* ---------------------------------------------------------- chemistry */

  {
    id: 'chem-01', subject: 'chemistry', topic: 'Moles', level: 1,
    q: 'How many moles are there in 36 g of water, H₂O? (H = 1, O = 16)',
    options: ['0.5 mol', '1 mol', '2 mol', '18 mol'],
    answer: 2,
    solution: [
      'Molar mass of water = (2 × 1) + 16 = 18 g/mol.',
      'n = mass ÷ molar mass = 36 ÷ 18 = 2 mol.'
    ]
  },
  {
    id: 'chem-02', subject: 'chemistry', topic: 'Moles', level: 2,
    q: 'How many molecules are there in 0.5 mol of a gas? Take Avogadro’s number as 6.02 × 10²³.',
    options: ['6.02 × 10²³', '3.01 × 10²³', '1.2 × 10²⁴', '0.5 × 10²³'],
    answer: 1,
    solution: [
      'Number of particles = n × Nᴀ.',
      '0.5 × 6.02 × 10²³ = 3.01 × 10²³ molecules.'
    ]
  },
  {
    id: 'chem-03', subject: 'chemistry', topic: 'Moles', level: 1,
    q: 'What is the molar mass of carbon dioxide, CO₂? (C = 12, O = 16)',
    options: ['28 g/mol', '32 g/mol', '44 g/mol', '56 g/mol'],
    answer: 2,
    solution: [
      'One carbon and two oxygens.',
      'M = 12 + (2 × 16) = 12 + 32 = 44 g/mol.'
    ]
  },
  {
    id: 'chem-04', subject: 'chemistry', topic: 'Solutions', level: 2,
    q: '0.5 mol of solute is dissolved to make 2 L of solution. What is the concentration?',
    options: ['0.25 M', '0.5 M', '1 M', '4 M'],
    answer: 0,
    solution: [
      'Molarity = moles ÷ volume in litres.',
      'M = 0.5 ÷ 2 = 0.25 mol/L.'
    ]
  },
  {
    id: 'chem-05', subject: 'chemistry', topic: 'Gases', level: 2,
    q: 'What is the number of moles in 11.2 L of a gas at STP? Take the molar volume as 22.4 L/mol.',
    options: ['0.25 mol', '0.5 mol', '1 mol', '2 mol'],
    answer: 1,
    solution: [
      'n = volume ÷ molar volume at STP.',
      'n = 11.2 ÷ 22.4 = 0.5 mol.'
    ]
  },
  {
    id: 'chem-06', subject: 'chemistry', topic: 'Stoichiometry', level: 3,
    q: 'For 2H₂ + O₂ → 2H₂O, 4 mol of hydrogen reacts completely with oxygen. How many moles of water are formed?',
    options: ['2 mol', '4 mol', '8 mol', '6 mol'],
    answer: 1,
    solution: [
      'The equation says 2 mol H₂ give 2 mol H₂O: a 1 : 1 ratio.',
      'So 4 mol H₂ gives 4 mol H₂O.',
      'It would need 2 mol O₂, because H₂ : O₂ is 2 : 1.'
    ]
  },
  {
    id: 'chem-07', subject: 'chemistry', topic: 'Composition', level: 2,
    q: 'What is the percentage by mass of oxygen in water? (H = 1, O = 16)',
    options: ['11.1%', '50%', '88.9%', '16%'],
    answer: 2,
    solution: [
      'Percentage = (mass of element ÷ molar mass) × 100.',
      'M(H₂O) = 18, mass of O = 16.',
      '(16 ÷ 18) × 100 = 88.9%.'
    ]
  },
  {
    id: 'chem-08', subject: 'chemistry', topic: 'Acids and bases', level: 1,
    q: 'A solution has a hydrogen ion concentration of 1 × 10⁻³ mol/L. What is its pH?',
    options: ['3', '−3', '11', '10⁻³'],
    answer: 0,
    solution: [
      'pH = −log₁₀[H⁺].',
      'pH = −log₁₀(10⁻³) = 3.',
      'That is acidic, below pH 7.'
    ]
  },
  {
    id: 'chem-09', subject: 'chemistry', topic: 'Atomic structure', level: 1,
    q: 'A sodium atom ²³₁₁Na has 11 protons. How many neutrons does its nucleus contain?',
    options: ['11', '12', '23', '34'],
    answer: 1,
    solution: [
      'Mass number = protons + neutrons.',
      'Neutrons = 23 − 11 = 12.'
    ]
  },
  {
    id: 'chem-10', subject: 'chemistry', topic: 'Atomic structure', level: 1,
    q: 'What is the electron arrangement of a chlorine atom, atomic number 17?',
    options: ['2, 8, 7', '2, 7, 8', '2, 8, 8', '7, 8, 2'],
    answer: 0,
    solution: [
      'Fill the shells in order: 2, then 8, then the rest.',
      '17 − 2 − 8 = 7 electrons in the outer shell.',
      'So the arrangement is 2, 8, 7, one electron short of a full shell.'
    ]
  },
  {
    id: 'chem-11', subject: 'chemistry', topic: 'Periodicity', level: 2,
    q: 'Which of these halogens is the most electronegative?',
    options: ['Iodine', 'Bromine', 'Chlorine', 'Fluorine'],
    answer: 3,
    solution: [
      'Electronegativity increases up a group and across a period.',
      'Fluorine is at the top of group 17, so it pulls electrons most strongly.',
      'Order down the group: F > Cl > Br > I.'
    ]
  },
  {
    id: 'chem-12', subject: 'chemistry', topic: 'Bonding', level: 1,
    q: 'An ionic bond forms when a bond is made between…',
    options: ['two non-metals', 'a metal and a non-metal', 'two metals', 'two noble gases'],
    answer: 1,
    solution: [
      'Ionic bonding is the transfer of electrons from a metal atom to a non-metal atom.',
      'The metal becomes a positive ion, the non-metal a negative ion, and the ions attract.',
      'Two non-metals share electrons instead, which is covalent bonding.'
    ]
  },
  {
    id: 'chem-13', subject: 'chemistry', topic: 'Redox', level: 3,
    q: 'What is the oxidation number of sulfur in H₂SO₄?',
    options: ['+2', '+4', '+6', '−2'],
    answer: 2,
    solution: [
      'H is +1 and O is −2 in this compound.',
      '(2 × +1) + S + (4 × −2) = 0.',
      '2 + S − 8 = 0, so S = +6.'
    ]
  },
  {
    id: 'chem-14', subject: 'chemistry', topic: 'Equations', level: 2,
    q: 'Which is the correctly balanced equation for iron burning in oxygen?',
    options: ['Fe + O₂ → Fe₂O₃', '2Fe + O₂ → Fe₂O₃', '4Fe + 3O₂ → 2Fe₂O₃', '3Fe + 4O₂ → 2Fe₂O₃'],
    answer: 2,
    solution: [
      'Count atoms on each side for 4Fe + 3O₂ → 2Fe₂O₃.',
      'Iron: 4 on the left, 2 × 2 = 4 on the right.',
      'Oxygen: 3 × 2 = 6 on the left, 2 × 3 = 6 on the right.'
    ]
  },
  {
    id: 'chem-15', subject: 'chemistry', topic: 'Organic chemistry', level: 1,
    q: 'What is the general formula of the alkanes?',
    options: ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂', 'CₙHₙ'],
    answer: 1,
    solution: [
      'Alkanes are saturated: every carbon has four single bonds.',
      'That gives CₙH₂ₙ₊₂, for example CH₄ and C₂H₆.',
      'CₙH₂ₙ is the alkenes, which have one double bond.'
    ]
  },
  {
    id: 'chem-16', subject: 'chemistry', topic: 'Organic chemistry', level: 2,
    q: 'Which test distinguishes an alkene from an alkane?',
    options: [
      'Adding bromine water, which the alkene decolourises',
      'Adding water, which the alkene dissolves in',
      'Burning, which only the alkene supports',
      'Filtering, which only the alkane passes'
    ],
    answer: 0,
    solution: [
      'Bromine water is orange-brown.',
      'The C=C double bond adds bromine, so an alkene turns it colourless.',
      'An alkane has no double bond and leaves the colour unchanged.'
    ]
  },
  {
    id: 'chem-17', subject: 'chemistry', topic: 'Organic chemistry', level: 3,
    q: 'How many structural isomers does butane, C₄H₁₀, have?',
    options: ['1', '2', '3', '4'],
    answer: 1,
    solution: [
      'A straight chain of four carbons: n-butane.',
      'A chain of three carbons with one methyl branch: 2-methylpropane.',
      'No other arrangement of four carbons exists, so there are 2.'
    ]
  },
  {
    id: 'chem-18', subject: 'chemistry', topic: 'Thermochemistry', level: 1,
    q: 'In an exothermic reaction, the enthalpy change ΔH is…',
    options: ['positive, and heat is absorbed', 'negative, and heat is released', 'zero', 'always equal to the activation energy'],
    answer: 1,
    solution: [
      'Exothermic means the system loses heat to the surroundings.',
      'Losing energy means ΔH is negative.',
      'Endothermic reactions absorb heat and have a positive ΔH.'
    ]
  },
  {
    id: 'chem-19', subject: 'chemistry', topic: 'Rates', level: 2,
    q: 'How does a catalyst speed up a reaction?',
    options: [
      'It raises the temperature of the mixture',
      'It lowers the activation energy by providing another route',
      'It increases the mass of the reactants',
      'It changes the products of the reaction'
    ],
    answer: 1,
    solution: [
      'A catalyst takes part in the reaction but is recovered at the end.',
      'It offers an alternative pathway with a lower activation energy.',
      'More particles then have enough energy to react, so the rate rises.',
      'It does not change the temperature or the products.'
    ]
  },
  {
    id: 'chem-20', subject: 'chemistry', topic: 'Electrochemistry', level: 1,
    q: 'Oxidation is best defined as…',
    options: ['gain of electrons', 'loss of electrons', 'gain of protons', 'loss of neutrons'],
    answer: 1,
    solution: [
      'Oxidation is loss of electrons, reduction is gain.',
      'A memory aid is OIL RIG: Oxidation Is Loss, Reduction Is Gain.',
      'In a redox reaction the two always happen together.'
    ]
  }
];
