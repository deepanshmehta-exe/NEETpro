window.chapterContent = window.chapterContent || {};
Object.assign(window.chapterContent, {
    "che-c11-1": {
        title: "Some Basic Concepts of Chemistry",
        notes: `
            <h3>Matter and its Classification</h3>
            <p>Matter has mass and occupies space. Mixtures can be homogeneous (uniform composition, e.g., sugar solution) or heterogeneous (non-uniform composition, e.g., sand + salt). Pure substances are elements (one type of atom) or compounds (different atoms combined in a fixed ratio, e.g., H2O).</p>
            <h3>Laws of Chemical Combinations</h3>
            <p><strong>1. Law of Conservation of Mass:</strong> Matter can neither be created nor destroyed (Lavoisier).
            <strong>2. Law of Definite Proportions:</strong> A given compound always contains exactly the same proportion of elements by weight (Proust).
            <strong>3. Law of Multiple Proportions:</strong> If two elements form more than one compound, the masses of one element that combine with a fixed mass of the other are in the ratio of small whole numbers (Dalton).
            <strong>4. Gay Lussac's Law:</strong> When gases combine, they do so in a simple ratio by volume (at same T and P).
            <strong>5. Avogadro's Law:</strong> Equal volumes of all gases at the same temperature and pressure contain equal numbers of molecules.</p>

            <h3>Mole Concept and Stoichiometry</h3>
            <p><strong>Mole:</strong> 1 mole = 6.022 × 10^23 particles (Avogadro's number, N_A). It is the amount of substance containing as many entities as there are atoms in exactly 12g of C-12.
            <strong>Molar Mass:</strong> Mass of one mole of a substance in grams (g/mol). Molar volume of an ideal gas at STP (273.15 K, 1 bar) is 22.7 L. At older STP (1 atm), it is 22.4 L.
            <strong>Empirical vs Molecular Formula:</strong> Empirical formula is the simplest whole-number ratio of atoms. Molecular formula shows the exact number of atoms (Molecular Formula = n × Empirical Formula).
            <strong>Limiting Reagent:</strong> The reactant that is completely consumed in a reaction, thereby limiting the amount of product formed.
            <strong>Concentration terms:</strong>
            - <i>Molarity (M):</i> Moles of solute / Volume of solution in L. (Temperature dependent)
            - <i>Molality (m):</i> Moles of solute / Mass of solvent in kg. (Temperature independent)
            - <i>Mole Fraction (x):</i> Moles of component / Total moles.</p>
        `,
        points: [
            "Atomic mass unit (amu or u) is defined as a mass exactly equal to one-twelfth of the mass of one carbon-12 atom (1 u = 1.66056 × 10^-24 g).",
            "Molarity decreases with an increase in temperature because volume increases, whereas molality remains unaffected.",
            "Average atomic mass is calculated using the fractional abundances of isotopes in nature.",
            "In stoichiometric calculations, always balance the chemical equation first before finding the limiting reagent.",
            "Mass percentage of an element = (Mass of that element in 1 mole of compound / Molar mass of compound) × 100."
        ],
        flashcards: [
            { q: "What is the value of Avogadro's number (N_A)?", a: "6.022 × 10^23 mol^-1" },
            { q: "Which concentration term is independent of temperature: Molarity or Molality?", a: "Molality (because it involves mass, not volume)" },
            { q: "Who proposed the Law of Multiple Proportions?", a: "John Dalton" },
            { q: "What is the reactant that is entirely consumed and limits product formation called?", a: "Limiting Reagent" },
            { q: "What is the relationship between empirical and molecular formulas?", a: "Molecular formula = n × Empirical formula" },
            { q: "What volume does 1 mole of an ideal gas occupy at standard temperature and 1 atm pressure?", a: "22.4 L" },
            { q: "State the Law of Definite Proportions.", a: "A given chemical compound always contains its component elements in fixed ratio by mass" },
            { q: "How many significant figures are in 0.00250?", a: "Three (2, 5, 0)" },
            { q: "What is the SI unit of luminous intensity?", a: "Candela (cd)" },
            { q: "What is the formula for calculating Mole Fraction of component A?", a: "X_A = n_A / (n_A + n_B)" }
        ]
    },
    "che-c11-2": {
        title: "Structure of Atom",
        notes: `
            <h3>Discovery of Subatomic Particles</h3>
            <p><strong>Electron:</strong> Discovered by J.J. Thomson via cathode rays (negatively charged). Charge to mass ratio (e/m) measured by Thomson. Charge measured by Millikan's oil drop experiment.
            <strong>Proton:</strong> Discovered by Goldstein (canal rays). <strong>Neutron:</strong> Discovered by Chadwick (bombarding Be with α-particles).</p>

            <h3>Atomic Models</h3>
            <p><strong>Rutherford's Model:</strong> Based on α-particle scattering. Atom has a dense, positive nucleus where most mass resides. Electrons revolve around it. Drawback: Cannot explain atom stability (accelerating electrons should radiate energy).
            <strong>Bohr's Model (for H-like species):</strong> Electrons revolve in stationary orbits with quantized angular momentum: mvr = nh/(2π). Energy of orbit n: E_n = -13.6 (Z^2 / n^2) eV. Radius r_n = 0.529 (n^2 / Z) Å. Energy is absorbed/emitted when jumping orbits: ΔE = hν.
            <strong>Hydrogen Spectrum:</strong> Lyman (n1=1, UV), Balmer (n1=2, Visible), Paschen (n1=3, IR), Brackett (n1=4, IR), Pfund (n1=5, IR).</p>

            <h3>Quantum Mechanical Model</h3>
            <p>Based on two principles:
            1. <strong>de Broglie's Dual Nature of Matter:</strong> λ = h/mv = h/p.
            2. <strong>Heisenberg's Uncertainty Principle:</strong> Δx * Δp ≥ h/(4π). Impossible to simultaneously determine exact position and momentum of an electron.
            <strong>Quantum Numbers:</strong>
            - <i>Principal (n):</i> Shell, energy, size. Values: 1, 2, 3...
            - <i>Azimuthal (l):</i> Subshell, shape, angular momentum. Values: 0 to n-1 (s=0, p=1, d=2, f=3).
            - <i>Magnetic (ml):</i> Orbital orientation. Values: -l to +l.
            - <i>Spin (ms):</i> Electron spin. Values: +1/2, -1/2.</p>

            <h3>Rules for Filling Electrons</h3>
            <p><strong>1. Aufbau Principle:</strong> Electrons fill lower energy orbitals first (order determined by n+l rule).
            <strong>2. Pauli Exclusion Principle:</strong> No two electrons in an atom can have the same set of four quantum numbers (an orbital holds max 2 electrons with opposite spins).
            <strong>3. Hund's Rule of Maximum Multiplicity:</strong> Degenerate orbitals are singly occupied with parallel spins before pairing begins.</p>
        `,
        points: [
            "Isotopes have same atomic number, different mass number. Isobars have same mass number, different atomic number. Isotones have the same number of neutrons.",
            "Half-filled (p3, d5, f7) and fully-filled (p6, d10, f14) subshells have extra stability due to symmetry and higher exchange energy. E.g., Cr is [Ar] 4s1 3d5 (not 4s2 3d4) and Cu is [Ar] 4s1 3d10.",
            "The maximum number of electrons in a shell is 2n^2, and the number of orbitals in a shell is n^2.",
            "Nodes are regions where the probability of finding an electron is zero. Radial nodes = n - l - 1. Angular nodes = l. Total nodes = n - 1.",
            "The photoelectric effect proves the particle nature of light (E = hν = hc/λ). Threshold frequency (ν0) is the minimum frequency required to eject electrons."
        ],
        flashcards: [
            { q: "State Heisenberg's Uncertainty Principle.", a: "Δx * Δp ≥ h / (4π)" },
            { q: "Which quantum number describes the shape of an orbital?", a: "Azimuthal quantum number (l)" },
            { q: "What rule states that electron pairing in degenerate orbitals cannot occur until each orbital is singly occupied?", a: "Hund's Rule of Maximum Multiplicity" },
            { q: "What is the de Broglie equation relating wavelength and momentum?", a: "λ = h / p (or λ = h / mv)" },
            { q: "How many electrons can an 'f' subshell accommodate?", a: "14 electrons" },
            { q: "What is the shape of a 'd' orbital?", a: "Double dumb-bell (except dz2 which is dumb-bell with a doughnut)" },
            { q: "Which principle is violated if three electrons are placed in a single orbital?", a: "Pauli Exclusion Principle" },
            { q: "What is the formula to calculate the number of radial nodes?", a: "n - l - 1" },
            { q: "Why does Chromium (Cr) have an anomalous electronic configuration ([Ar] 4s1 3d5)?", a: "Due to the extra stability of exactly half-filled d-orbitals" },
            { q: "Which spectral series of the hydrogen atom falls in the visible region?", a: "Balmer series" }
        ]
    },
    "che-c11-3": {
        title: "Classification of Elements",
        notes: `
            <h3>Genesis of Periodic Classification</h3>
            <p><strong>Dobereiner's Triads:</strong> Middle element has atomic weight roughly average of the other two.
            <strong>Newlands' Law of Octaves:</strong> Every 8th element repeats properties (failed after Calcium).
            <strong>Mendeleev's Periodic Law:</strong> Properties of elements are a periodic function of their atomic weights. He left gaps for undiscovered elements (e.g., Eka-Aluminium = Gallium).</p>

            <h3>Modern Periodic Law</h3>
            <p>Proposed by Henry Moseley (based on X-ray spectra). Law: Properties of elements are periodic functions of their <strong>atomic numbers</strong>.
            The long form of the periodic table has 7 periods (horizontal rows) and 18 groups (vertical columns).
            - <i>s-block (Groups 1,2) and p-block (Groups 13-18):</i> Representative elements.
            - <i>d-block (Groups 3-12):</i> Transition elements.
            - <i>f-block (Lanthanoids and Actinoids):</i> Inner transition elements.</p>

            <h3>Periodic Trends in Properties</h3>
            <p><strong>1. Atomic Radius:</strong> Decreases left to right across a period (due to increasing effective nuclear charge, Z_eff). Increases down a group (due to addition of new shells). Isoelectronic species (e.g., O2-, F-, Na+, Mg2+): smaller size for higher positive charge, larger size for higher negative charge.
            <strong>2. Ionization Enthalpy (IE):</strong> Energy required to remove an electron from an isolated gaseous atom. Increases across a period, decreases down a group. Exceptions: N > O (due to stable half-filled 2p3 in N) and Be > B (due to stable completely filled 2s2 in Be).
            <strong>3. Electron Gain Enthalpy (ΔegH):</strong> Enthalpy change when an electron is added. Becomes more negative across a period. Halogens have highest negative values. Noble gases have positive values. Exception: Cl is more negative than F (because F is very small, leading to electron-electron repulsion).
            <strong>4. Electronegativity (EN):</strong> Tendency to attract shared electron pair. Increases across a period (F is highest = 4.0), decreases down a group.
            <strong>5. Metallic Character:</strong> Decreases across a period, increases down a group.</p>
        `,
        points: [
            "In isoelectronic species, the ionic radius decreases with an increase in nuclear charge (number of protons).",
            "The second ionization enthalpy of an element is always higher than its first ionization enthalpy.",
            "Fluorine is the most electronegative element, but Chlorine has the highest negative electron gain enthalpy.",
            "Diagonal relationship exists between certain elements of the 2nd and 3rd periods (e.g., Li-Mg, Be-Al, B-Si) due to similar polarizing power (ionic charge/size ratio).",
            "Noble gases have completely filled valence shells, making them highly stable with very high ionization enthalpies and positive electron gain enthalpies."
        ],
        flashcards: [
            { q: "What is the basis of the modern periodic table?", a: "Atomic Number" },
            { q: "Which element has the highest electronegativity?", a: "Fluorine" },
            { q: "Which element has the highest negative electron gain enthalpy?", a: "Chlorine" },
            { q: "What happens to the atomic size as you move left to right across a period?", a: "It decreases" },
            { q: "Why is the first ionization enthalpy of Nitrogen higher than that of Oxygen?", a: "Nitrogen has a stable, exactly half-filled p-orbital (2p3)" },
            { q: "What are the elements of Groups 3 to 12 collectively called?", a: "Transition elements (d-block)" },
            { q: "What name did Mendeleev give to the undiscovered element that later turned out to be Gallium?", a: "Eka-Aluminium" },
            { q: "Arrange these isoelectronic species in increasing order of size: Na+, F-, Mg2+, O2-.", a: "Mg2+ < Na+ < F- < O2-" },
            { q: "What term describes the elements of Group 1 and Group 2?", a: "s-block elements (Alkali and Alkaline Earth metals)" },
            { q: "What causes the diagonal relationship between Li and Mg?", a: "Similar ionic size and charge-to-size ratio (polarizing power)" }
        ]
    },
    "che-c11-4": {
        title: "Chemical Bonding and Molecular Structure",
        notes: `
            <h3>Kossel-Lewis Approach and Ionic Bonds</h3>
            <p><strong>Octet Rule:</strong> Atoms combine either by transfer or sharing of electrons to achieve an octet (noble gas configuration) in their valence shells.
            <strong>Ionic Bond:</strong> Formed by complete transfer of electrons (e.g., NaCl). Favored by low ionization enthalpy of metal, high negative electron gain enthalpy of non-metal, and high lattice enthalpy.</p>

            <h3>Covalent Bonds and VSEPR Theory</h3>
            <p><strong>Covalent Bond:</strong> Formed by sharing of electrons. Single, double, or triple bonds depending on pairs shared.
            <strong>Formal Charge:</strong> FC = (Valence e-) - (Non-bonding e-) - 1/2(Bonding e-).
            <strong>VSEPR Theory:</strong> Valence Shell Electron Pair Repulsion theory predicts molecular shapes based on repulsion between electron pairs in the valence shell. Repulsion order: Lone Pair - Lone Pair > Lone Pair - Bond Pair > Bond Pair - Bond Pair.
            - <i>2 pairs:</i> Linear (180°), <i>3 pairs:</i> Trigonal planar (120°), <i>4 pairs:</i> Tetrahedral (109.5°), <i>5 pairs:</i> Trigonal bipyramidal, <i>6 pairs:</i> Octahedral.</p>

            <h3>Valence Bond Theory (VBT) and Hybridization</h3>
            <p><strong>VBT:</strong> Covalent bonds form by overlapping of half-filled atomic orbitals.
            - <i>Sigma (σ) bond:</i> Head-on/axial overlap. Stronger.
            - <i>Pi (π) bond:</i> Lateral/sideways overlap. Weaker.
            <strong>Hybridization:</strong> Intermixing of atomic orbitals of slightly different energies to produce equivalent hybrid orbitals. Types: sp (linear), sp2 (trigonal planar), sp3 (tetrahedral), sp3d (trigonal bipyramidal), sp3d2 (octahedral).</p>

            <h3>Molecular Orbital Theory (MOT)</h3>
            <p>Atomic orbitals combine to form Molecular Orbitals (MOs). 
            - <i>Bonding MO:</i> Lower energy, additive effect.
            - <i>Anti-bonding MO:</i> Higher energy, subtractive effect (denoted by *).
            <strong>Bond Order:</strong> BO = 1/2 (N_b - N_a). Higher BO means stronger, shorter bond. BO > 0 means molecule exists. 
            <strong>Magnetic nature:</strong> Presence of unpaired electrons in MOs makes the molecule paramagnetic (e.g., O2 is paramagnetic according to MOT).</p>
            
            <h3>Hydrogen Bonding</h3>
            <p>A weak electrostatic attraction between a covalently bonded hydrogen atom (attached to highly electronegative N, O, or F) and another electronegative atom. 
            - <i>Intermolecular:</i> Between different molecules (e.g., H2O, causes high boiling point).
            - <i>Intramolecular:</i> Within the same molecule (e.g., o-nitrophenol).</p>
        `,
        points: [
            "Dipole moment (μ = Q × r) measures bond polarity. Symmetrical molecules like CO2, CH4, BF3 have zero dipole moment despite having polar bonds.",
            "According to MOT, Oxygen (O2) has a bond order of 2 and has two unpaired electrons in its anti-bonding pi orbitals, explaining its paramagnetic behavior.",
            "In a triple bond (like N≡N), there is one sigma (σ) bond and two pi (π) bonds.",
            "Fajans' Rules explain covalent character in ionic bonds: Covalent character increases with high charge, small cation size, and large anion size.",
            "Water has an anomalous 'bent' or 'V-shape' due to two lone pairs repelling the bond pairs, reducing the H-O-H angle to 104.5° (from tetrahedral 109.5°)."
        ],
        flashcards: [
            { q: "Which theory successfully explains the paramagnetic behavior of oxygen (O2)?", a: "Molecular Orbital Theory (MOT)" },
            { q: "What is the geometry of a molecule with sp3d hybridization (0 lone pairs)?", a: "Trigonal bipyramidal" },
            { q: "What is the bond angle in a regular tetrahedral molecule like CH4?", a: "109.5°" },
            { q: "How many sigma and pi bonds are in a triple bond?", a: "1 sigma (σ) and 2 pi (π) bonds" },
            { q: "State the order of repulsion according to VSEPR theory.", a: "Lone Pair-Lone Pair > Lone Pair-Bond Pair > Bond Pair-Bond Pair" },
            { q: "What is the formula for calculating Bond Order in MOT?", a: "1/2 * (Number of bonding electrons - Number of anti-bonding electrons)" },
            { q: "What type of hybridization is found in the Carbon atoms of Benzene?", a: "sp2" },
            { q: "Which elements can form strong Hydrogen bonds?", a: "Fluorine (F), Oxygen (O), and Nitrogen (N)" },
            { q: "Does BF3 have a dipole moment?", a: "No, it is a symmetrical trigonal planar molecule, so net dipole moment is zero" },
            { q: "What is the term for a covalent bond formed by head-on overlapping of orbitals?", a: "Sigma (σ) bond" }
        ]
    },
    "che-c11-5": {
        title: "States of Matter",
        notes: `
            <h3>Intermolecular Forces</h3>
            <p>Forces of attraction/repulsion between interacting particles. 
            - <strong>London Dispersion Forces:</strong> Weakest, present in all (even non-polar) molecules.
            - <strong>Dipole-Dipole:</strong> Between polar molecules (e.g., HCl).
            - <strong>Dipole-Induced Dipole:</strong> Between a polar and a non-polar molecule.
            - <strong>Hydrogen Bonding:</strong> Strong special case of dipole-dipole (H with F, O, N).</p>

            <h3>Gas Laws</h3>
            <p><strong>1. Boyle's Law:</strong> At constant T, P ∝ 1/V. (P1V1 = P2V2).
            <strong>2. Charles' Law:</strong> At constant P, V ∝ T (in Kelvin). (V1/T1 = V2/T2).
            <strong>3. Gay Lussac's Law:</strong> At constant V, P ∝ T. (P1/T1 = P2/T2).
            <strong>4. Avogadro Law:</strong> At constant P and T, V ∝ n (moles).
            <strong>Ideal Gas Equation:</strong> PV = nRT. (R = 0.0821 L atm K^-1 mol^-1 or 8.314 J K^-1 mol^-1).
            <strong>Dalton's Law of Partial Pressures:</strong> Total pressure of non-reacting gases = P1 + P2 + P3... (P_i = X_i * P_total).
            <strong>Graham's Law of Diffusion:</strong> Rate of diffusion ∝ 1 / √(Molar Mass).</p>

            <h3>Kinetic Molecular Theory of Gases (KMT)</h3>
            <p>Postulates: Gases consist of point masses; no intermolecular forces; random rapid motion; perfectly elastic collisions; average kinetic energy ∝ absolute Temperature (KE = 3/2 RT for 1 mole).</p>

            <h3>Real Gases and Deviations</h3>
            <p>Real gases deviate from ideal behavior at <strong>High Pressure</strong> and <strong>Low Temperature</strong> due to presence of intermolecular forces and volume of gas molecules.
            <strong>van der Waals Equation:</strong> (P + an^2/V^2)(V - nb) = nRT. 'a' measures attractive forces, 'b' measures effective volume of molecules.
            <strong>Compressibility Factor (Z):</strong> Z = PV / nRT. For ideal gas Z=1. If Z>1, positive deviation (repulsive forces dominate, hard to compress). If Z<1, negative deviation (attractive forces dominate, easy to compress).</p>

            <h3>Liquid State</h3>
            <p><strong>Vapor Pressure:</strong> Pressure exerted by vapor in equilibrium with its liquid. Increases with Temperature. Boiling point is when VP = external pressure.
            <strong>Surface Tension:</strong> Tendency of liquids to minimize surface area (drop becomes spherical) due to inward pull on surface molecules.
            <strong>Viscosity:</strong> Internal resistance to flow of a liquid. Decreases with increase in temperature.</p>
        `,
        points: [
            "At Standard Temperature and Pressure (STP), T = 273.15 K (0°C) and P = 1 bar. Molar volume = 22.7 L.",
            "A gas behaves most ideally under conditions of High Temperature and Low Pressure.",
            "The critical temperature (Tc) is the temperature above which a gas cannot be liquefied, no matter how much pressure is applied.",
            "Water droplets are spherical in shape due to surface tension, which minimizes the surface area.",
            "In the van der Waals equation, constant 'a' signifies the magnitude of intermolecular attractive forces, while 'b' is the co-volume (excluded volume)."
        ],
        flashcards: [
            { q: "Which gas law states that volume is directly proportional to absolute temperature at constant pressure?", a: "Charles' Law" },
            { q: "What is the value of the ideal gas constant (R) in SI units?", a: "8.314 J K^-1 mol^-1" },
            { q: "Under what conditions do real gases behave most like ideal gases?", a: "High Temperature and Low Pressure" },
            { q: "What does the compressibility factor (Z) equal for a perfectly ideal gas?", a: "Z = 1" },
            { q: "State Dalton's Law of Partial Pressures.", a: "Total pressure of a mixture of non-reacting gases is the sum of their individual partial pressures" },
            { q: "What causes a liquid droplet to assume a spherical shape?", a: "Surface Tension" },
            { q: "According to KMT, the average kinetic energy of gas molecules is directly proportional to what?", a: "Absolute Temperature (Kelvin)" },
            { q: "What is the relation between the rate of diffusion of a gas and its molar mass?", a: "Rate is inversely proportional to the square root of its molar mass (Graham's Law)" },
            { q: "What does the 'a' constant in the van der Waals equation correct for?", a: "Intermolecular attractive forces" },
            { q: "What happens to the viscosity of a liquid as its temperature increases?", a: "It decreases" }
        ]
    },
    "che-c11-6": {
        title: "Thermodynamics",
        notes: `
            <h3>System and Surroundings</h3>
            <p>A system is the part of the universe under observation; surroundings is the rest. Open systems can exchange energy and matter, closed systems only energy, and isolated systems exchange neither. Extensive properties depend on the quantity of matter (e.g., volume, enthalpy), intensive properties do not (e.g., temperature, pressure).</p>
            <p>A system is the part of the universe under observation; surroundings is the rest. 
            - <i>Open system:</i> Exchange both energy and matter with surroundings (e.g., open flask).
            - <i>Closed system:</i> Exchange only energy (e.g., sealed flask).
            - <i>Isolated system:</i> Exchange neither energy nor matter (e.g., thermos flask).
            <strong>Extensive properties:</strong> Depend on the quantity of matter (mass, volume, enthalpy, entropy, internal energy).
            <strong>Intensive properties:</strong> Do not depend on quantity (temperature, pressure, density, viscosity).</p>

            <h3>First Law of Thermodynamics</h3>
            <p>Energy can neither be created nor destroyed; total energy of the universe is constant.
            <strong>Mathematical form:</strong> ΔU = q + w. (q = heat absorbed by system, w = work done on system).
            <strong>Work:</strong> w = -P_ext ΔV. For reversible isothermal expansion: w = -nRT ln(V2/V1).
            <strong>Heat at constant volume (q_v):</strong> q_v = ΔU (measured by bomb calorimeter).
            <strong>Heat at constant pressure (q_p):</strong> q_p = ΔH. Relation: ΔH = ΔU + ΔngRT (where Δng = moles of gaseous products - gaseous reactants).</p>

            <h3>Thermochemistry</h3>
            <p><strong>Enthalpy of Reaction (ΔrH):</strong> ΔrH = Σ(Bond dissociation energies of reactants) - Σ(Bond dissociation energies of products).
            <strong>Hess's Law:</strong> Total enthalpy change for a reaction is the same regardless of path taken (additive property of state functions).
            <strong>Key Enthalpies:</strong>
            - <i>Standard enthalpy of formation (ΔfH°):</i> For elements in standard state = 0.
            - <i>Enthalpy of combustion:</i> Highly exothermic.
            - <i>Bond enthalpy:</i> Energy required to break 1 mole of bonds in gaseous species.</p>

            <h3>Spontaneity: Entropy and Gibbs Free Energy</h3>
            <p><strong>Entropy (S):</strong> Measure of disorder or randomness. ΔS_universe = ΔS_system + ΔS_surroundings ≥ 0 (Second Law).
            <strong>Third Law:</strong> Entropy of a perfect crystal at 0 K is zero.
            <strong>Gibbs Free Energy (G):</strong> G = H - TS. ΔG = ΔH - TΔS.
            <strong>Spontaneity criteria at constant T and P:</strong>
            - ΔG &lt; 0: Spontaneous. - ΔG = 0: Equilibrium. - ΔG &gt; 0: Non-spontaneous.
            <strong>Relation to equilibrium constant:</strong> ΔG° = -RT ln K = -2.303 RT log K.
            <strong>Spontaneity table:</strong> ΔH &lt; 0 and ΔS &gt; 0 → always spontaneous. ΔH &gt; 0 and ΔS &lt; 0 → never spontaneous. ΔH &lt; 0 and ΔS &lt; 0 → spontaneous at low T. ΔH &gt; 0 and ΔS &gt; 0 → spontaneous at high T.</p>
        `,
        points: [
            "Work done in reversible isothermal expansion of an ideal gas: w = -nRT ln(V2/V1). For irreversible: w = -P_ext(V2-V1).",
            "Internal energy (U) is a state function; heat (q) and work (w) are path functions that depend on the process.",
            "Standard enthalpy of formation for elements in their standard states is ZERO (e.g., ΔfH° for O2(g) = 0).",
            "At equilibrium, ΔG = 0. If ΔG° < 0, products are favoured (K > 1). If ΔG° > 0, reactants are favoured (K < 1).",
            "An exothermic reaction (ΔH < 0) accompanied by an increase in entropy (ΔS > 0) is spontaneous at ALL temperatures."
        ],
        flashcards: [
            { q: "State the mathematical form of the First Law of Thermodynamics.", a: "ΔU = q + w (change in internal energy = heat absorbed + work done on system)" },
            { q: "What thermodynamic quantity is measured by a bomb calorimeter?", a: "Internal energy change (ΔU) at constant volume" },
            { q: "State Hess's Law.", a: "Total enthalpy change for a reaction is constant regardless of the path taken or number of steps" },
            { q: "What is the formula for Gibbs Free Energy?", a: "G = H - TS (or ΔG = ΔH - TΔS)" },
            { q: "What is the criterion for a process to be thermodynamically spontaneous at constant T and P?", a: "ΔG < 0" },
            { q: "What is the sign of ΔH for an exothermic reaction?", a: "Negative (ΔH < 0)" },
            { q: "What is the entropy (S) of a perfect crystalline substance at absolute zero (0 K)?", a: "Zero (Third Law of Thermodynamics)" },
            { q: "At what value of ΔG is a system at thermodynamic equilibrium?", a: "ΔG = 0" },
            { q: "Is temperature an intensive or extensive property?", a: "Intensive" },
            { q: "What is the relation between ΔH and ΔU for a reaction involving gases?", a: "ΔH = ΔU + Δng RT (where Δng = moles gaseous products - moles gaseous reactants)" }
        ]
    },
    "che-c11-7": {
        title: "Equilibrium",
        notes: `
            <h3>Chemical Equilibrium</h3>
            <p>Equilibrium is the state at which the rates of the forward and reverse reactions are equal. The concentrations of reactants and products remain constant. Le Chatelier's Principle states that if a system at equilibrium is subjected to a change in temperature, pressure, or concentration, the system shifts to counteract the change.</p>
            <h3>Ionic Equilibrium</h3>
            <p>Deals with the equilibrium involving ions in aqueous solutions. Acids donate protons (Bronsted-Lowry) or accept electron pairs (Lewis). Bases accept protons or donate electron pairs. pH is the negative logarithm of hydrogen ion concentration. Buffer solutions resist changes in pH upon the addition of small amounts of acid or base.</p>
        `,
        points: [
            "Equilibrium constant (Kc) depends only on temperature.",
            "Adding a catalyst does not change the equilibrium state; it only helps to reach equilibrium faster.",
            "In an endothermic reaction, increasing temperature shifts equilibrium to the right (products side).",
            "pH + pOH = 14 (at 298 K).",
            "Solubility product (Ksp) is the equilibrium constant for a solid substance dissolving in an aqueous solution."
        ],
        flashcards: [
            { q: "What principle predicts the effect of a change in conditions on chemical equilibrium?", a: "Le Chatelier's Principle" },
            { q: "What does a Lewis acid do?", a: "Accepts an electron pair" },
            { q: "What is the pH of a neutral solution at 298 K?", a: "7" },
            { q: "Does the addition of a catalyst change the equilibrium constant?", a: "No" },
            { q: "What type of solution resists changes in pH?", a: "Buffer solution" }
        ]
    },
    "che-c11-8": {
        title: "Redox Reactions",
        notes: `
            <h3>Oxidation and Reduction</h3>
            <p>Oxidation is the loss of electrons (or increase in oxidation number). Reduction is the gain of electrons (or decrease in oxidation number). Redox reactions involve simultaneous oxidation and reduction.</p>
            <h3>Oxidation Number</h3>
            <p>The formal charge an atom would have if all bonds were completely ionic. Balancing redox equations can be done using the oxidation number method or the half-reaction (ion-electron) method.</p>
            <h3>Electrochemical Cells</h3>
            <p>Galvanic cells convert chemical energy of a spontaneous redox reaction into electrical energy. The standard electrode potential (E°) helps predict the feasibility of a redox reaction.</p>
        `,
        points: [
            "The oxidizing agent gets reduced in a chemical reaction.",
            "The reducing agent gets oxidized.",
            "Oxidation state of oxygen in peroxides is -1.",
            "Alkali metals always have an oxidation state of +1 in their compounds.",
            "If E°_cell is positive, the redox reaction is spontaneous."
        ],
        flashcards: [
            { q: "What is defined as the loss of electrons?", a: "Oxidation" },
            { q: "What is the oxidation state of pure elemental chlorine (Cl2)?", a: "Zero" },
            { q: "What is the function of a salt bridge in a galvanic cell?", a: "To maintain electrical neutrality in the half-cells" },
            { q: "Which species gets reduced: the oxidizing agent or the reducing agent?", a: "The oxidizing agent" },
            { q: "What is the oxidation state of Oxygen in H2O2?", a: "-1" }
        ]
    },
    "che-c11-9": {
        title: "Organic Chemistry (Basics)",
        notes: `
            <h3>Tetravalence of Carbon</h3>
            <p>Carbon is tetravalent and forms strong covalent bonds due to catenation (self-linking property). Hybridization (sp3, sp2, sp) explains the shapes of organic molecules (tetrahedral, trigonal planar, linear).</p>
            <h3>Nomenclature and Isomerism</h3>
            <p>IUPAC system provides a systematic way to name organic compounds. Isomerism is the phenomenon where two or more compounds have the same molecular formula but different properties (structural and stereoisomerism).</p>
            <h3>Reaction Mechanism</h3>
            <p>Fission of a covalent bond can be homolytic (forming free radicals) or heterolytic (forming carbocations and carbanions). Electron displacement effects include Inductive effect, Electromeric effect, Resonance, and Hyperconjugation.</p>
        `,
        points: [
            "Nucleophiles are electron-rich species (nucleus-loving).",
            "Electrophiles are electron-deficient species (electron-loving).",
            "Tertiary carbocations are more stable than secondary or primary due to hyperconjugation and inductive effect.",
            "Resonance stabilizes molecules by delocalizing electrons.",
            "Optical isomers that are non-superimposable mirror images are called enantiomers."
        ],
        flashcards: [
            { q: "What is the shape of an sp3 hybridized carbon atom?", a: "Tetrahedral" },
            { q: "What type of cleavage produces free radicals?", a: "Homolytic cleavage" },
            { q: "Which effect involves the permanent displacement of sigma electrons along a carbon chain?", a: "Inductive Effect" },
            { q: "Are electrophiles Lewis acids or Lewis bases?", a: "Lewis acids (electron pair acceptors)" },
            { q: "What is the property of self-linking of carbon atoms called?", a: "Catenation" }
        ]
    },
    "che-c11-10": {
        title: "Hydrocarbons",
        notes: `
            <h3>Alkanes</h3>
            <p>Saturated hydrocarbons containing only single bonds. They undergo mainly substitution reactions (e.g., halogenation via free radical mechanism) and combustion.</p>
            <h3>Alkenes and Alkynes</h3>
            <p>Unsaturated hydrocarbons containing double or triple bonds. They characteristically undergo electrophilic addition reactions (e.g., addition of HX follows Markovnikov's rule). Alkynes are more acidic than alkenes and alkanes.</p>
            <h3>Aromatic Hydrocarbons</h3>
            <p>Benzene and its derivatives. They possess extra stability due to delocalization of pi electrons (resonance). Aromaticity follows Huckel's rule (4n+2 pi electrons). They characteristically undergo electrophilic substitution reactions (e.g., nitration, halogenation, Friedel-Crafts alkylation).</p>
        `,
        points: [
            "Wurtz reaction is used to prepare symmetrical alkanes containing an even number of carbon atoms.",
            "Anti-Markovnikov addition of HBr to alkenes occurs only in the presence of peroxides (Kharasch effect).",
            "Ozonolysis of alkenes gives aldehydes or ketones, useful for locating the position of a double bond.",
            "Benzene has a planar hexagonal structure with sp2 hybridized carbon atoms.",
            "Ortho-para directing groups activate the benzene ring towards electrophilic substitution."
        ],
        flashcards: [
            { q: "What rule governs the addition of unsymmetrical reagents to unsymmetrical alkenes?", a: "Markovnikov's rule" },
            { q: "Which reaction converts an alkyl halide to a higher alkane using sodium metal?", a: "Wurtz reaction" },
            { q: "What is the hybridization of carbon in benzene?", a: "sp2" },
            { q: "State Huckel's Rule for aromaticity.", a: "A cyclic, planar, conjugated system must have (4n+2) pi electrons" },
            { q: "What effect causes anti-Markovnikov addition of HBr?", a: "Peroxide effect (Kharasch effect)" }
        ]
    },
    "che-c12-1": {
        title: "Solid State",
        notes: `
            <h3>Classification of Solids</h3>
            <p><strong>Crystalline Solids:</strong> Regular 3D arrangement, sharp melting point, anisotropic (physical properties vary with direction), true solids. Types: Molecular, Ionic, Metallic, and Covalent/Network.
            <strong>Amorphous Solids:</strong> Irregular arrangement, melt over a range of temperature, isotropic, pseudo solids or supercooled liquids (e.g., glass, rubber, plastics).</p>

            <h3>Crystal Lattices and Unit Cells</h3>
            <p><strong>Unit Cell:</strong> The smallest repeating portion of a crystal lattice.
            - <i>Simple Cubic (sc):</i> Atoms at corners only. Z (effective atoms) = 1. Packing efficiency = 52.4%.
            - <i>Body-Centered Cubic (bcc):</i> Atoms at corners + body center. Z = 2. Packing efficiency = 68%.
            - <i>Face-Centered Cubic (fcc) / ccp:</i> Atoms at corners + face centers. Z = 4. Packing efficiency = 74% (maximum).</p>

            <h3>Voids and Density</h3>
            <p><strong>Voids:</strong> Empty spaces between spheres.
            - <i>Tetrahedral Void:</i> Surrounded by 4 spheres. Number of T-voids = 2Z.
            - <i>Octahedral Void:</i> Surrounded by 6 spheres. Number of O-voids = Z.
            <strong>Density of unit cell:</strong> d = (Z × M) / (N_A × a^3) where Z=atoms per unit cell, M=molar mass, N_A=Avogadro's number, a=edge length.</p>

            <h3>Defects in Solids</h3>
            <p><strong>Stoichiometric Defects:</strong>
            - <i>Schottky Defect:</i> Equal number of cations and anions missing from lattice sites. Decreases density. Found in high coordination number ionic solids with similar ion sizes (e.g., NaCl, KCl).
            - <i>Frenkel Defect:</i> Smaller ion (usually cation) dislocated to an interstitial site. Density remains same. Found in low coordination number solids with large difference in ion sizes (e.g., ZnS, AgCl).
            <strong>Non-Stoichiometric Defects:</strong> Metal excess defect (due to anionic vacancies filled by electrons called F-centers, imparting color) or metal deficiency defect.</p>
        `,
        points: [
            "Coordination number in both hexagonal close packing (hcp) and cubic close packing (ccp/fcc) is 12.",
            "AgBr is unique as it shows both Schottky and Frenkel defects.",
            "F-centers are anionic vacancies occupied by unpaired electrons, which impart color to crystals (e.g., yellow color of NaCl).",
            "Radius ratio (r+/r-) determines the coordination number and structure of ionic crystals. r+/r- = 0.414 to 0.732 corresponds to octahedral (CN=6, NaCl type).",
            "Ferromagnetic substances (e.g., Fe, Co, Ni) are strongly attracted by magnetic fields and can be permanently magnetized."
        ],
        flashcards: [
            { q: "What is the packing efficiency of a Face-Centered Cubic (fcc) lattice?", a: "74%" },
            { q: "Which stoichiometric defect decreases the density of an ionic crystal?", a: "Schottky Defect" },
            { q: "What type of solid is diamond?", a: "Covalent or Network solid" },
            { q: "What is the coordination number of an atom in a body-centered cubic (bcc) structure?", a: "8" },
            { q: "What imparts yellow color to NaCl when heated in sodium vapor?", a: "F-centers (electrons trapped in anionic vacancies)" },
            { q: "If there are N spheres in close packing, how many tetrahedral voids are generated?", a: "2N" },
            { q: "Which compound shows both Schottky and Frenkel defects?", a: "Silver Bromide (AgBr)" },
            { q: "Is glass a crystalline or an amorphous solid?", a: "Amorphous solid (supercooled liquid)" },
            { q: "What is the effective number of atoms (Z) in a bcc unit cell?", a: "2" },
            { q: "What property means that physical properties like refractive index vary with direction of measurement?", a: "Anisotropy (seen in crystalline solids)" }
        ]
    },
    "che-c12-2": {
        title: "Solutions",
        notes: `
            <h3>Concentration Terms</h3>
            <p><strong>Temperature Dependent:</strong> Volume-related terms like Molarity (M), Normality (N).
            <strong>Temperature Independent:</strong> Mass-related terms like Molality (m), Mole Fraction (x), Mass Percentage (w/w).</p>

            <h3>Solubility and Henry's Law</h3>
            <p>Solubility of a gas in a liquid increases with pressure and decreases with temperature.
            <strong>Henry's Law:</strong> Partial pressure of a gas in vapor phase (P) is proportional to its mole fraction (x) in the solution. P = K_H × x. Higher the K_H value, lower the solubility.</p>

            <h3>Raoult's Law and Ideal Solutions</h3>
            <p><strong>Raoult's Law:</strong> For a solution of volatile liquids, the partial vapor pressure of each component is directly proportional to its mole fraction.
            <strong>Ideal Solutions:</strong> Obey Raoult's law over entire concentration range. ΔH_mix = 0, ΔV_mix = 0. A-B interactions are identical to A-A and B-B.
            <strong>Non-Ideal Solutions:</strong>
            - <i>Positive Deviation:</i> A-B interactions are weaker. Vapor pressure is higher. Forms Minimum Boiling Azeotropes (e.g., Ethanol + Water).
            - <i>Negative Deviation:</i> A-B interactions are stronger. Vapor pressure is lower. Forms Maximum Boiling Azeotropes (e.g., HNO3 + Water).</p>

            <h3>Colligative Properties</h3>
            <p>Depend only on the number of solute particles, not their nature. Used to determine molar mass of solute.
            1. <strong>Relative Lowering of Vapor Pressure:</strong> (P° - P) / P° = mole fraction of solute (x_B).
            2. <strong>Elevation of Boiling Point:</strong> ΔT_b = K_b × m (m = molality).
            3. <strong>Depression of Freezing Point:</strong> ΔT_f = K_f × m.
            4. <strong>Osmotic Pressure (π):</strong> π = CRT (C = molarity).</p>

            <h3>Van't Hoff Factor (i)</h3>
            <p>Accounts for dissociation or association of solute. i = (Observed colligative property) / (Calculated colligative property).
            - For dissociation (e.g., NaCl): i &gt; 1.
            - For association (e.g., Acetic acid in benzene): i &lt; 1.</p>
        `,
        points: [
            "Henry's law constant (K_H) increases with an increase in temperature, implying solubility of gases in liquids decreases with increasing temperature.",
            "Azeotropes are constant boiling mixtures that boil at a specific temperature without changing composition.",
            "Osmotic pressure is preferred for determining molar mass of macromolecules (like proteins and polymers) because it is measurable at room temperature.",
            "Isotonic solutions have the same osmotic pressure at a given temperature. No net flow of solvent occurs across a semipermeable membrane between them.",
            "Reverse osmosis occurs when pressure applied on the solution side is greater than osmotic pressure, used for desalination of seawater."
        ],
        flashcards: [
            { q: "Which concentration term is independent of temperature: Molarity or Molality?", a: "Molality" },
            { q: "What does Henry's Law relate?", a: "The solubility of a gas in a liquid to its partial pressure" },
            { q: "What type of deviation from Raoult's law does a mixture of ethanol and water show?", a: "Positive deviation" },
            { q: "Which colligative property is best for finding the molar mass of polymers?", a: "Osmotic Pressure" },
            { q: "What is the van't Hoff factor (i) for a solute undergoing complete dissociation into 3 ions?", a: "i = 3" },
            { q: "What is an azeotrope?", a: "A mixture of liquids that boils at a constant temperature and composition" },
            { q: "What happens to the boiling point of a solvent when a non-volatile solute is added?", a: "It elevates (increases)" },
            { q: "State the condition for an ideal solution regarding volume and enthalpy of mixing.", a: "ΔV_mix = 0 and ΔH_mix = 0" },
            { q: "What is the process of solvent flowing from solution to pure solvent under high pressure called?", a: "Reverse Osmosis" },
            { q: "What does a high value of Henry's constant (K_H) indicate about gas solubility?", a: "Lower solubility" }
        ]
    },
    "che-c12-3": {
        title: "Electrochemistry",
        notes: `
            <h3>Electrochemical Cells</h3>
            <p><strong>Galvanic (Voltaic) Cell:</strong> Converts chemical energy of spontaneous redox reaction to electrical energy. E.g., Daniel cell (Zn anode, Cu cathode). Electrons flow from Anode to Cathode.
            - <i>Anode (Oxidation):</i> Negative pole. <i>Cathode (Reduction):</i> Positive pole.
            - <i>Standard Cell Potential:</i> E°_cell = E°_cathode - E°_anode.
            <strong>Nernst Equation:</strong> Relates cell potential to concentration. E_cell = E°_cell - (0.0591/n) log Q (at 298K).
            <strong>Gibbs Free Energy:</strong> ΔG = -nFE_cell. For spontaneous reaction, E_cell must be positive.</p>

            <h3>Conductance of Electrolytic Solutions</h3>
            <p><strong>Conductivity (κ):</strong> Conductance of 1 cm^3 of solution. Decreases with dilution.
            <strong>Molar Conductivity (Λm):</strong> Conducting power of all ions produced by 1 mole of electrolyte. Increases with dilution.
            <strong>Kohlrausch's Law of Independent Migration of Ions:</strong> Limiting molar conductivity of an electrolyte is the sum of the individual contributions of the cation and anion. Used to calculate Λm° for weak electrolytes.</p>

            <h3>Electrolytic Cells and Electrolysis</h3>
            <p>Converts electrical energy to chemical energy (non-spontaneous reactions).
            <strong>Faraday's Laws of Electrolysis:</strong>
            - <i>1st Law:</i> Mass deposited at an electrode (m) is proportional to charge (Q). m = Z × Q = Z × I × t.
            - <i>2nd Law:</i> When same quantity of electricity is passed through different electrolytes, mass deposited is proportional to their equivalent weights.</p>

            <h3>Batteries and Corrosion</h3>
            <p><strong>Primary Batteries:</strong> Non-rechargeable (e.g., Dry cell, Mercury cell).
            <strong>Secondary Batteries:</strong> Rechargeable (e.g., Lead storage battery: Anode = Pb, Cathode = PbO2, Electrolyte = 38% H2SO4).
            <strong>Fuel Cells:</strong> Convert combustion energy directly to electricity (e.g., H2-O2 fuel cell, highly efficient).
            <strong>Corrosion:</strong> An electrochemical phenomenon where metal is oxidized. Rusting of iron involves oxidation of Fe to Fe2+ at anode, and reduction of O2 to H2O at cathode.</p>
        `,
        points: [
            "In a Galvanic cell, oxidation always occurs at the anode, and reduction at the cathode (An Ox, Red Cat).",
            "The Standard Hydrogen Electrode (SHE) is assigned an arbitrary potential of exactly 0.00 V.",
            "As concentration decreases (dilution increases), conductivity (κ) decreases because the number of ions per unit volume decreases.",
            "Molar conductivity (Λm) increases with dilution for both strong and weak electrolytes, but sharply for weak electrolytes due to increased dissociation.",
            "1 Faraday (F) is the charge of one mole of electrons = 96487 Coulombs (approx. 96500 C)."
        ],
        flashcards: [
            { q: "At which electrode does oxidation occur in an electrochemical cell?", a: "Anode" },
            { q: "What is the assigned standard electrode potential of the Standard Hydrogen Electrode (SHE)?", a: "0.00 V" },
            { q: "What equation relates cell potential to the concentration of reactants and products?", a: "Nernst Equation" },
            { q: "What happens to conductivity (κ) upon dilution?", a: "It decreases" },
            { q: "Which law is used to calculate the limiting molar conductivity of weak electrolytes?", a: "Kohlrausch's Law" },
            { q: "What is the charge of one mole of electrons in Coulombs?", a: "96500 C (1 Faraday)" },
            { q: "In a lead storage battery, what material acts as the anode?", a: "Spongy lead (Pb)" },
            { q: "What type of cell is a Hydrogen-Oxygen cell used in spacecraft?", a: "Fuel Cell" },
            { q: "Does molar conductivity increase or decrease with dilution?", a: "Increases" },
            { q: "What is the mathematical relation between standard Gibbs free energy change and standard cell potential?", a: "ΔG° = -nFE°_cell" }
        ]
    },
    "che-c12-4": {
        title: "Chemical Kinetics",
        notes: `
            <h3>Rate of Reaction</h3>
            <p>Change in concentration of reactant/product per unit time. Rate = -d[R]/dt = +d[P]/dt.
            <strong>Factors affecting rate:</strong> Concentration, temperature, catalyst, surface area.
            <strong>Rate Law:</strong> Rate = k [A]^x [B]^y.
            <strong>Order of Reaction:</strong> Sum of powers in rate law (x + y). Can be 0, 1, 2, or fractional. Experimental value.
            <strong>Molecularity:</strong> Number of reacting species taking part in an elementary reaction. Must be a whole number (1, 2, 3), cannot be zero or fractional. Theoretical value.</p>

            <h3>Integrated Rate Equations</h3>
            <p><strong>Zero Order Reaction:</strong> Rate is independent of concentration. [R] = [R]0 - kt.
            - <i>Half-life (t1/2):</i> t1/2 = [R]0 / 2k. (Directly proportional to initial concentration).
            <strong>First Order Reaction:</strong> Rate is proportional to first power of concentration. k = (2.303/t) log([R]0/[R]).
            - <i>Half-life (t1/2):</i> t1/2 = 0.693 / k. (Independent of initial concentration). Radioactive decay follows first-order kinetics.
            <strong>Pseudo First Order Reaction:</strong> Reaction that appears to be higher order but follows first-order kinetics because one reactant is present in large excess (e.g., Acid-catalyzed hydrolysis of ester).</p>

            <h3>Temperature Dependence and Arrhenius Equation</h3>
            <p>For every 10°C rise in temperature, the rate constant generally doubles.
            <strong>Arrhenius Equation:</strong> k = A × e^(-Ea/RT).
            - <i>A:</i> Arrhenius factor or frequency factor. - <i>Ea:</i> Activation energy.
            - Linear form: ln k = -Ea/RT + ln A.
            <strong>Activation Energy (Ea):</strong> The extra energy required by reactant molecules to form the activated complex.
            <strong>Catalyst:</strong> Increases the rate of reaction by providing an alternative pathway with a lower activation energy. It does not alter ΔG, ΔH, or equilibrium constant.</p>
        `,
        points: [
            "Units of rate constant (k): Zero order = mol L^-1 s^-1, First order = s^-1, Second order = L mol^-1 s^-1.",
            "Half-life of a first-order reaction is independent of initial concentration.",
            "Molecularity is only applicable to elementary reactions; it has no meaning for complex reactions.",
            "A catalyst increases both forward and backward reaction rates equally, establishing equilibrium faster without changing the equilibrium point.",
            "Threshold energy = Activation energy + Average kinetic energy of reacting molecules."
        ],
        flashcards: [
            { q: "What is the sum of powers of the concentration of reactants in the rate law called?", a: "Order of reaction" },
            { q: "Can the molecularity of a reaction be zero or fractional?", a: "No, it must be a positive integer" },
            { q: "What is the unit of the rate constant (k) for a first-order reaction?", a: "s^-1 (time^-1)" },
            { q: "Does the half-life of a first-order reaction depend on the initial concentration?", a: "No (t1/2 = 0.693/k)" },
            { q: "What kinetics does natural radioactive decay follow?", a: "First-order kinetics" },
            { q: "What equation quantitatively describes the temperature dependence of the rate constant?", a: "Arrhenius equation (k = A e^-Ea/RT)" },
            { q: "How does a catalyst increase the rate of a reaction?", a: "By providing an alternative pathway with a lower activation energy" },
            { q: "What is a reaction called that appears second-order but follows first-order kinetics due to an excess reactant?", a: "Pseudo first-order reaction" },
            { q: "If the rate of reaction is independent of reactant concentration, what is the order of the reaction?", a: "Zero order" },
            { q: "Does a catalyst alter the enthalpy (ΔH) of a reaction?", a: "No" }
        ]
    },
    "che-c12-5": {
        title: "Surface Chemistry",
        notes: `
            <h3>Adsorption</h3>
            <p>Accumulation of molecular species at the surface rather than in the bulk.
            - <i>Adsorbate:</i> Substance being adsorbed. <i>Adsorbent:</i> Material on whose surface adsorption occurs.
            - It is an exothermic process (ΔH &lt; 0), and entropy decreases (ΔS &lt; 0).
            <strong>Physisorption:</strong> Arises due to weak van der Waals forces. Reversible, not specific, multi-layered. Decreases with increase in temperature.
            <strong>Chemisorption:</strong> Arises due to chemical bond formation. Irreversible, highly specific, single-layered. Increases then decreases with temperature (requires activation energy).</p>

            <h3>Catalysis</h3>
            <p><strong>Homogeneous:</strong> Catalyst and reactants in the same phase. <strong>Heterogeneous:</strong> Different phases.
            <strong>Enzyme Catalysis:</strong> Highly specific, highly efficient biological catalysts. Follows lock-and-key mechanism.</p>

            <h3>Colloids</h3>
            <p>Heterogeneous system where particle size is between true solutions and suspensions (1 nm to 1000 nm).
            - <i>Dispersed Phase:</i> The substance dispersed. <i>Dispersion Medium:</i> The continuous medium.
            - <i>Lyophilic Sols:</i> Liquid-loving. Reversible, highly stable (e.g., starch, gelatin in water).
            - <i>Lyophobic Sols:</i> Liquid-hating. Irreversible, easily coagulated, need stabilizing agents (e.g., metal sulfides in water).
            <strong>Associated Colloids (Micelles):</strong> Formed at concentrations above Critical Micelle Concentration (CMC) and above Kraft Temperature (Tk). E.g., soaps and detergents.</p>

            <h3>Properties and Coagulation</h3>
            <p><strong>Tyndall Effect:</strong> Scattering of light by colloidal particles, making the path of light visible.
            <strong>Brownian Movement:</strong> Continuous zigzag motion of colloidal particles due to unbalanced bombardment by dispersion medium molecules. Gives stability.
            <strong>Electrophoresis:</strong> Movement of colloidal particles under an electric field, demonstrating their charge.
            <strong>Coagulation/Flocculation:</strong> Precipitation of a colloidal sol by adding an electrolyte.
            <strong>Hardy-Schulze Rule:</strong> Coagulating power of an active ion is directly proportional to its valency (e.g., Al3+ > Ba2+ > Na+ for a negative sol).</p>
        `,
        points: [
            "Extent of physisorption increases with an increase in pressure, reaching a saturation limit (Freundlich adsorption isotherm: x/m = kP^(1/n)).",
            "Chemisorption initially increases with temperature due to the requirement of activation energy.",
            "Aerosol is a colloid with gas as dispersion medium (e.g., fog, smoke). Emulsion has both phases as liquids (e.g., milk).",
            "Peptization is the process of converting a precipitate into a colloidal sol by shaking it with dispersion medium in the presence of a small amount of electrolyte.",
            "Gold number is a measure of the protective power of a lyophilic colloid; smaller the gold number, greater the protective power."
        ],
        flashcards: [
            { q: "Is adsorption an exothermic or endothermic process?", a: "Exothermic (ΔH < 0)" },
            { q: "Which type of adsorption involves the formation of chemical bonds and is highly specific?", a: "Chemisorption" },
            { q: "What happens to the extent of physisorption as temperature increases?", a: "It decreases" },
            { q: "What is the scattering of light by colloidal particles called?", a: "Tyndall Effect" },
            { q: "According to the Hardy-Schulze rule, which ion has greater coagulating power for a negatively charged sol: Na+ or Al3+?", a: "Al3+" },
            { q: "What is the continuous zigzag motion of colloidal particles called?", a: "Brownian Movement" },
            { q: "What type of colloid is formed when both the dispersed phase and dispersion medium are liquids?", a: "Emulsion (e.g., milk)" },
            { q: "What is the minimum concentration required for the formation of micelles called?", a: "Critical Micelle Concentration (CMC)" },
            { q: "What is the process of movement of colloidal particles under an applied electric field?", a: "Electrophoresis" },
            { q: "What term describes the protective power of a lyophilic colloid?", a: "Gold Number" }
        ]
    },
    "che-c12-6": {
        title: "p-Block & d/f-Block Elements",
        notes: `
            <h3>p-Block Elements (Groups 15-18)</h3>
            <p><strong>Group 15 (N Family):</strong> Nitrogen exhibits anomalous properties (small size, high EN, no d-orbitals). Forms pπ-pπ multiple bonds. Oxidation states: -3 to +5. Bi is most stable in +3 due to inert pair effect. Ammonia (NH3) is manufactured by Haber process. HNO3 by Ostwald process.
            <strong>Group 16 (O Family):</strong> Oxygen is anomalous (diatomic gas). S shows catenation. Ozone (O3) is a powerful oxidizing agent. H2SO4 is manufactured by Contact process (V2O5 catalyst).
            <strong>Group 17 (Halogens):</strong> Highly electronegative. F is anomalous (no d-orbitals, highly reactive). Interhalogen compounds (e.g., IF7) are more reactive than halogens themselves.
            <strong>Group 18 (Noble Gases):</strong> Inert due to completely filled valence shell. First noble gas compound prepared was Xe+PtF6- by Neil Bartlett.</p>

            <h3>d-Block Elements (Transition Metals)</h3>
            <p>Elements with incompletely filled d-orbitals in ground state or common oxidation states. Zn, Cd, Hg are NOT transition metals (3d10, 4d10, 5d10).
            <strong>Properties:</strong> Show variable oxidation states (due to small energy difference between ns and (n-1)d orbitals). Form colored ions (due to d-d transitions). Act as catalysts (due to variable oxidation states and ability to form complexes). Form interstitial compounds and alloys.
            <strong>Important Compounds:</strong>
            - <i>K2Cr2O7 (Potassium Dichromate):</i> Strong oxidizing agent in acidic medium (Cr^6+ to Cr^3+).
            - <i>KMnO4 (Potassium Permanganate):</i> Powerful oxidizing agent. In acidic medium (Mn^7+ to Mn^2+), neutral (Mn^7+ to Mn^4+), basic (Mn^7+ to Mn^6+).</p>

            <h3>f-Block Elements (Inner Transition Elements)</h3>
            <p><strong>Lanthanoids (4f):</strong> Most common oxidation state is +3. Show <i>Lanthanoid Contraction</i> (steady decrease in atomic/ionic radii due to poor shielding of 4f electrons). Consequence: Zr and Hf have almost identical radii.
            <strong>Actinoids (5f):</strong> All are radioactive. Show a larger number of oxidation states than lanthanoids because 5f, 6d, and 7s levels have comparable energies. Actinoid contraction is greater than lanthanoid contraction.</p>
        `,
        points: [
            "Inert pair effect: Reluctance of ns^2 electrons to participate in bonding down the group (makes lower oxidation state more stable for heavier p-block elements like Tl, Pb, Bi).",
            "Fluorine cannot exhibit any positive oxidation state because it is the most electronegative element.",
            "Lanthanoid contraction causes the radii of 4d and 5d transition series elements to be nearly identical (e.g., Zr ≈ Hf).",
            "Mischmetall is an alloy of lanthanoid metals (~95%) and iron (~5%), used in magnesium-based bullets and lighter flints.",
            "Cu+ is colorless (3d10) while Cu2+ is colored (3d9) due to the presence of unpaired electrons allowing d-d transitions."
        ],
        flashcards: [
            { q: "Why is Nitrogen a gas at room temperature while Phosphorus is a solid?", a: "Nitrogen forms strong pπ-pπ multiple bonds (N≡N); Phosphorus cannot" },
            { q: "What phenomenon explains why Bismuth (Bi) is more stable in the +3 oxidation state than the +5 state?", a: "Inert Pair Effect" },
            { q: "Which catalyst is used in the Contact process for the manufacture of Sulfuric Acid?", a: "V2O5 (Vanadium Pentoxide)" },
            { q: "Who prepared the first noble gas compound (XePtF6)?", a: "Neil Bartlett" },
            { q: "Why are Zinc (Zn), Cadmium (Cd), and Mercury (Hg) not considered true transition elements?", a: "Because they have completely filled d-orbitals in their ground and common oxidation states" },
            { q: "What is the reason for the steady decrease in size across the Lanthanoid series?", a: "Lanthanoid Contraction (due to poor shielding of 4f electrons)" },
            { q: "What is the oxidation state change of Manganese in KMnO4 acting as an oxidizing agent in an acidic medium?", a: "+7 to +2" },
            { q: "Why are most transition metal ions colored?", a: "Due to d-d electronic transitions" },
            { q: "Which property makes transition metals good catalysts?", a: "Ability to adopt variable oxidation states and form complexes" },
            { q: "What is an alloy of lanthanoids used to make lighter flints called?", a: "Mischmetall" }
        ]
    },
    "che-c12-7": {
        title: "Coordination Compounds",
        notes: `
            <h3>Terminology and Werner's Theory</h3>
            <p><strong>Coordination Entity:</strong> Central metal atom/ion bonded to fixed number of ligands (ions/molecules that donate electron pairs).
            <strong>Werner's Theory:</strong> Metal has two types of valency:
            - <i>Primary Valency:</i> Ionizable, corresponds to Oxidation State, satisfied by anions.
            - <i>Secondary Valency:</i> Non-ionizable, corresponds to Coordination Number (CN), satisfied by ligands, determines geometry.</p>

            <h3>Ligands and Nomenclature</h3>
            <p><strong>Denticity:</strong> Number of coordinating groups. Unidentate (H2O, NH3, Cl-), Didentate (en, ox2-), Hexadentate (EDTA4-).
            <strong>Ambidentate Ligands:</strong> Can ligate through two different atoms (e.g., NO2-, SCN-).
            <strong>Chelate Effect:</strong> Multidentate ligands form cyclic structures (chelates) which are highly stable.</p>

            <h3>Isomerism</h3>
            <p><strong>Structural:</strong> Ionization (exchange of ions inside/outside sphere), Hydrate (water molecules), Linkage (ambidentate ligands), Coordination (exchange of ligands between complex cation/anion).
            <strong>Stereoisomerism:</strong>
            - <i>Geometrical:</i> cis (adjacent) / trans (opposite). Common in square planar (MA2B2) and octahedral (MA4B2).
            - <i>Optical:</i> Non-superimposable mirror images. Common in octahedral complexes with didentate ligands (e.g., [Co(en)3]3+).</p>

            <h3>Bonding Theories</h3>
            <p><strong>Valence Bond Theory (VBT):</strong> Explains geometry and magnetic properties.
            - Strong field ligands force electron pairing (Inner orbital complex, low spin).
            - Weak field ligands do not force pairing (Outer orbital complex, high spin).
            <strong>Crystal Field Theory (CFT):</strong> Ligands act as point charges causing splitting of degenerate d-orbitals into t2g (lower energy) and eg (higher energy) sets in octahedral fields.
            - Crystal Field Splitting Energy (Δo). If Δo &gt; Pairing energy (P), pairing occurs (t2g^4 eg^0). If Δo &lt; P, no pairing (t2g^3 eg^1).
            - Color is due to d-d transitions between these split levels.</p>
        `,
        points: [
            "Coordination number is the number of ligand donor atoms directly bonded to the central metal.",
            "EDTA (Ethylenediaminetetraacetate) is a hexadentate ligand used in the estimation of water hardness (Ca2+ and Mg2+).",
            "According to the Spectrochemical series, strong field ligands are CO, CN-, en, NH3; weak field ligands are Halogens, SCN-, H2O.",
            "Square planar complexes of type [MA4] or [MA3B] do not show geometrical isomerism.",
            "Synergic bonding in metal carbonyls involves sigma donation from CO to metal and pi back-bonding from metal to CO, strengthening the M-C bond."
        ],
        flashcards: [
            { q: "According to Werner's theory, what does the secondary valency represent?", a: "Coordination Number" },
            { q: "What is a ligand that can coordinate through two different atoms called?", a: "Ambidentate ligand (e.g., NO2- or SCN-)" },
            { q: "What type of isomerism is shown by [Co(NH3)5(SO4)]Br and [Co(NH3)5Br]SO4?", a: "Ionization Isomerism" },
            { q: "What is the denticity of the EDTA ligand?", a: "Hexadentate (6 donor atoms)" },
            { q: "According to CFT, what causes the color in coordination complexes?", a: "d-d electronic transitions" },
            { q: "Does a strong field ligand generally form a high spin or low spin complex?", a: "Low spin complex (forces electron pairing)" },
            { q: "Name the effect where multidentate ligands form unusually stable ring structures.", a: "Chelate Effect" },
            { q: "What is the geometry of a complex with sp3 hybridization?", a: "Tetrahedral" },
            { q: "What is the geometry of a complex with dsp2 hybridization?", a: "Square planar" },
            { q: "Which type of bonding provides extra stability to metal carbonyls?", a: "Synergic bonding (pi back-bonding)" }
        ]
    },
    "che-c12-8": {
        title: "Haloalkanes and Haloarenes",
        notes: `
            <h3>Classification and Preparation</h3>
            <p><strong>Haloalkanes (Alkyl halides):</strong> Halogen bonded to sp3 carbon. <strong>Haloarenes (Aryl halides):</strong> Halogen bonded to sp2 carbon of benzene ring.
            <strong>Preparation:</strong>
            - <i>From Alcohols:</i> R-OH + SOCl2 → R-Cl + SO2 + HCl (Darzen's method, best because byproducts are gases).
            - <i>From Hydrocarbons:</i> Free radical halogenation of alkanes. Electrophilic addition to alkenes (Markovnikov's rule).
            - <i>Halogen Exchange:</i> Finkelstein reaction (R-X + NaI → R-I). Swarts reaction (R-X + AgF → R-F).</p>

            <h3>Nucleophilic Substitution Reactions</h3>
            <p><strong>SN1 (Substitution Nucleophilic Unimolecular):</strong> 2-step process. Rate depends only on [RX]. Forms carbocation intermediate. <i>Reactivity order:</i> 3° &gt; 2° &gt; 1° &gt; CH3X (due to carbocation stability). Optically active halides undergo <strong>Racemization</strong>.
            <strong>SN2 (Substitution Nucleophilic Bimolecular):</strong> 1-step process. Rate depends on [RX] and [Nu]. No intermediate, only a transition state. <i>Reactivity order:</i> CH3X &gt; 1° &gt; 2° &gt; 3° (due to steric hindrance). Optically active halides undergo <strong>Inversion of Configuration</strong> (Walden Inversion).</p>

            <h3>Elimination and Other Reactions</h3>
            <p><strong>Elimination (Dehydrohalogenation):</strong> Alkyl halides heated with alcoholic KOH form alkenes. Follows <strong>Zaitsev's rule</strong> (highly substituted alkene is the major product).
            <strong>Reaction with Metals:</strong>
            - <i>Grignard Reagent:</i> R-X + Mg (dry ether) → R-Mg-X.
            - <i>Wurtz Reaction:</i> 2R-X + 2Na → R-R.
            - <i>Fittig Reaction:</i> 2Ar-X + 2Na → Ar-Ar (Biphenyl).
            - <i>Wurtz-Fittig Reaction:</i> Ar-X + R-X + 2Na → Ar-R.
            <strong>Haloarenes:</strong> Very unreactive towards nucleophilic substitution due to partial double bond character of C-X bond (resonance) and sp2 hybridization of carbon.</p>
        `,
        points: [
            "Boiling points order for a given alkyl group: RI > RBr > RCl > RF (due to increasing size and van der Waals forces).",
            "For isomeric alkyl halides, boiling point decreases with branching due to decreased surface area.",
            "Grignard reagents (RMgX) must be prepared in anhydrous conditions because they readily react with water to form alkanes.",
            "Haloarenes undergo electrophilic substitution reactions (halogenation, nitration, sulfonation) preferentially at ortho and para positions due to +R effect of halogen.",
            "Chirality: An object non-superimposable on its mirror image is chiral. A carbon bonded to four different groups is a chiral/asymmetric carbon."
        ],
        flashcards: [
            { q: "Which method is considered best for preparing alkyl chlorides from alcohols?", a: "Darzen's process (using SOCl2) because byproducts are escapeable gases" },
            { q: "Which reaction is used to prepare alkyl iodides by halogen exchange with NaI in dry acetone?", a: "Finkelstein reaction" },
            { q: "Does the SN1 mechanism proceed with inversion or racemization of configuration?", a: "Racemization" },
            { q: "What determines the reactivity order of alkyl halides in SN2 reactions?", a: "Steric hindrance (CH3X > 1° > 2° > 3°)" },
            { q: "Which rule predicts the major alkene formed during dehydrohalogenation of alkyl halides?", a: "Zaitsev's Rule (highly substituted alkene is major)" },
            { q: "Why are haloarenes extremely less reactive towards nucleophilic substitution?", a: "Due to the partial double bond character of the C-X bond arising from resonance" },
            { q: "What reagent is formed when an alkyl halide reacts with Magnesium in dry ether?", a: "Grignard Reagent (RMgX)" },
            { q: "What is the product of the Wurtz-Fittig reaction?", a: "Alkylarene (a benzene ring with an alkyl group attached)" },
            { q: "What stereochemical outcome occurs in an SN2 reaction of a chiral alkyl halide?", a: "Inversion of configuration (Walden Inversion)" },
            { q: "What is the order of reactivity of alkyl halides in an SN1 reaction?", a: "3° > 2° > 1° > CH3X" }
        ]
    },
    "che-c12-9": {
        title: "Alcohols, Phenols and Ethers",
        notes: `
            <h3>Alcohols</h3>
            <p><strong>Preparation:</strong> Hydration of alkenes (Markovnikov), Hydroboration-oxidation (anti-Markovnikov), reduction of aldehydes/ketones/carboxylic acids, and from Grignard reagents.
            <strong>Properties:</strong> High boiling points due to intermolecular H-bonding.
            <strong>Reactions:</strong>
            - <i>Dehydration:</i> Yields alkenes (conc. H2SO4 at 443K) or ethers (at 413K). Order of ease: 3° &gt; 2° &gt; 1°.
            - <i>Oxidation:</i> Primary alcohols → Aldehydes → Carboxylic acids (using strong oxidizing agents like KMnO4/K2Cr2O7). Using PCC stops at Aldehyde. Secondary alcohols → Ketones. Tertiary alcohols resist oxidation.
            - <i>Lucas Test:</i> Distinguishes 1°, 2°, 3° alcohols. 3° gives immediate turbidity, 2° in 5 mins, 1° does not give turbidity at room temp.</p>

            <h3>Phenols</h3>
            <p><strong>Preparation:</strong> From chlorobenzene (Dow's process), benzene diazonium chloride, cumene (isopropylbenzene).
            <strong>Acidity:</strong> More acidic than alcohols because the phenoxide ion is resonance stabilized. Electron-withdrawing groups (e.g., -NO2) increase acidity; electron-releasing groups (e.g., -CH3) decrease it.
            <strong>Reactions:</strong>
            - <i>Electrophilic Aromatic Substitution:</i> -OH is activating and ortho/para directing. With dil. HNO3 gives o/p-nitrophenol. With conc. HNO3 gives Picric acid (2,4,6-trinitrophenol). With bromine water gives white ppt of 2,4,6-tribromophenol.
            - <i>Kolbe's Reaction:</i> Phenol + NaOH + CO2 → Salicylic acid.
            - <i>Reimer-Tiemann Reaction:</i> Phenol + CHCl3 + NaOH → Salicylaldehyde.</p>

            <h3>Ethers</h3>
            <p><strong>Preparation:</strong> Williamson Synthesis (R-O-Na+ + R'-X → R-O-R' + NaX). Alkyl halide must be primary (1°) to avoid elimination.
            <strong>Reactions:</strong> Cleavage by HX (HI or HBr). R-O-R' + HX → R-X + R'-OH. If one group is 3°, the halide forms on the 3° alkyl group (SN1 mechanism).</p>
        `,
        points: [
            "Hydroboration-oxidation of alkenes yields primary alcohols, effectively anti-Markovnikov hydration.",
            "Cumene process is the commercial method for preparing Phenol. Acetone is formed as a valuable byproduct.",
            "Ethers form explosive peroxides when exposed to air and light for a long time.",
            "In Williamson synthesis, using a tertiary alkyl halide results in an alkene (elimination) rather than an ether.",
            "Ethanol is made unfit for drinking by adding toxic substances like methanol and pyridine; this is called denaturation of alcohol."
        ],
        flashcards: [
            { q: "Why do alcohols have significantly higher boiling points than analogous alkanes?", a: "Due to intermolecular hydrogen bonding" },
            { q: "Which reagent converts a primary alcohol specifically to an aldehyde without further oxidation?", a: "Pyridinium Chlorochromate (PCC)" },
            { q: "What is the purpose of the Lucas test?", a: "To distinguish between 1°, 2°, and 3° alcohols based on turbidity appearance time" },
            { q: "Which is more acidic: Phenol or Ethanol?", a: "Phenol (because the phenoxide ion is resonance stabilized)" },
            { q: "What is the common name of 2,4,6-trinitrophenol?", a: "Picric acid" },
            { q: "Which reaction produces Salicylic acid from Phenol using CO2 and NaOH?", a: "Kolbe's Reaction" },
            { q: "Which named reaction converts Phenol to Salicylaldehyde using Chloroform and NaOH?", a: "Reimer-Tiemann Reaction" },
            { q: "What is the best method to prepare unsymmetrical ethers?", a: "Williamson Synthesis" },
            { q: "In Williamson synthesis, why must the alkyl halide ideally be primary?", a: "To prevent competing elimination reactions that would yield alkenes" },
            { q: "What does the hydroboration-oxidation of an alkene yield?", a: "An alcohol corresponding to anti-Markovnikov addition of water" }
        ]
    },
    "che-c12-10": {
        title: "Aldehydes, Ketones and Carboxylic Acids",
        notes: `
            <h3>Aldehydes and Ketones</h3>
            <p><strong>Preparation:</strong> Oxidation of alcohols, ozonolysis of alkenes, hydration of alkynes. Specific for aldehydes: Rosenmund reduction (Acyl chloride + H2/Pd-BaSO4), Stephen reaction (Nitriles + SnCl2/HCl), Etard reaction (Toluene to benzaldehyde using CrO2Cl2). Specific for ketones: Friedel-Crafts acylation.
            <strong>Reactions (Nucleophilic Addition):</strong> The carbonyl carbon is electrophilic. Aldehydes are more reactive than ketones due to less steric hindrance and less +I effect from alkyl groups.
            - Addition of HCN → Cyanohydrins. Addition of NaHSO3 → Bisulfite adduct (purification). Addition of RMgX → Alcohols. Addition of ammonia derivatives → Imines/hydrazones.
            <strong>Reduction:</strong>
            - <i>Clemmensen Reduction:</i> >C=O to -CH2- using Zn-Hg / conc. HCl.
            - <i>Wolff-Kishner Reduction:</i> >C=O to -CH2- using Hydrazine (NH2NH2) and KOH/glycol.
            <strong>Distinguishing Tests:</strong>
            - <i>Tollens' Test (Silver Mirror):</i> Aldehydes give a silver mirror. Ketones do not.
            - <i>Fehling's Test:</i> Aliphatic aldehydes give red ppt of Cu2O. Aromatic aldehydes and ketones do not.
            - <i>Iodoform Test:</i> Given by methyl ketones (CH3-CO-R) and alcohols containing CH3-CH(OH)- group. Yields yellow ppt of CHI3.
            <strong>Reactions involving alpha-hydrogen:</strong>
            - <i>Aldol Condensation:</i> Aldehydes/ketones WITH alpha-H react in dil. base to form beta-hydroxy aldehydes/ketones, which dehydrate on heating to alpha,beta-unsaturated carbonyls.
            - <i>Cannizzaro Reaction:</i> Aldehydes WITHOUT alpha-H (e.g., HCHO, PhCHO) undergo self-oxidation-reduction (disproportionation) in conc. base to yield alcohol and carboxylic acid salt.</p>

            <h3>Carboxylic Acids</h3>
            <p><strong>Preparation:</strong> Oxidation of 1° alcohols, aldehydes, alkylbenzenes (using KMnO4). Hydrolysis of nitriles, amides, esters. Grignard reagent + CO2.
            <strong>Acidity:</strong> More acidic than phenols because the carboxylate ion is stabilized by two equivalent resonance structures. Electron-withdrawing groups (EWG, e.g., -Cl, -NO2) increase acidity (-I effect). Electron-donating groups (EDG, e.g., -CH3) decrease acidity (+I effect).
            <strong>Reactions:</strong>
            - <i>Esterification:</i> RCOOH + R'OH (H+) ⇌ RCOOR' + H2O.
            - <i>Hell-Volhard-Zelinsky (HVZ) Reaction:</i> Alpha-halogenation of carboxylic acids using X2/Red Phosphorus.
            - <i>Decarboxylation:</i> Heating sodium salt of acid with soda lime (NaOH + CaO) yields alkane with one less carbon atom.</p>
        `,
        points: [
            "Aldehydes are easily oxidized to carboxylic acids by mild oxidizing agents (Tollens', Fehling's) whereas ketones require vigorous conditions (HNO3, KMnO4).",
            "Formaldehyde (HCHO) and Benzaldehyde (C6H5CHO) do not contain alpha-hydrogens, hence they give the Cannizzaro reaction instead of Aldol condensation.",
            "Acetaldehyde (CH3CHO) gives both the Aldol condensation (has alpha-H) and the Iodoform test (has CH3-CO- group).",
            "The boiling points of carboxylic acids are higher than those of alcohols of comparable mass due to more extensive intermolecular hydrogen bonding (they form dimers).",
            "Acetic acid (CH3COOH) is less acidic than Formic acid (HCOOH) because the methyl group has a +I (electron-donating) effect, destabilizing the carboxylate ion."
        ],
        flashcards: [
            { q: "Which specific reduction converts an acyl chloride to an aldehyde using H2 and Pd-BaSO4?", a: "Rosenmund Reduction" },
            { q: "Why are aldehydes generally more reactive than ketones towards nucleophilic addition?", a: "Due to less steric hindrance and less +I (inductive) effect" },
            { q: "Which test yields a silver mirror specifically for aldehydes?", a: "Tollens' Test" },
            { q: "What functional group is required for a compound to give a positive Iodoform test (yellow precipitate)?", a: "Methyl ketone group (CH3-CO-) or CH3-CH(OH)-" },
            { q: "Which reduction uses Zn-Hg and conc. HCl to convert a carbonyl group to a methylene (-CH2-) group?", a: "Clemmensen Reduction" },
            { q: "What reaction occurs when aldehydes WITHOUT alpha-hydrogens are treated with concentrated alkali?", a: "Cannizzaro Reaction" },
            { q: "What type of compounds undergo Aldol condensation?", a: "Aldehydes and ketones possessing at least one alpha-hydrogen" },
            { q: "Why are carboxylic acids more acidic than phenols?", a: "The carboxylate ion is stabilized by two equivalent resonance structures" },
            { q: "How do electron-withdrawing substituents (like Halogens) affect the acidity of carboxylic acids?", a: "They increase the acidity" },
            { q: "Name the reaction that substitutes a halogen at the alpha-position of a carboxylic acid using X2 and Red Phosphorus.", a: "Hell-Volhard-Zelinsky (HVZ) Reaction" }
        ]
    },
    "che-c12-11": {
        title: "Amines",
        notes: `
            <h3>Classification and Basicity</h3>
            <p><strong>Classification:</strong> Primary (1°), Secondary (2°), Tertiary (3°) based on the number of alkyl/aryl groups attached to Nitrogen.
            <strong>Basicity:</strong> Amines are Lewis bases (lone pair on N).
            - <i>Aliphatic vs Aromatic:</i> Aliphatic amines are more basic than ammonia (+I effect of alkyl groups). Aromatic amines (e.g., aniline) are much less basic than ammonia because the lone pair is delocalized into the benzene ring via resonance.
            - <i>Aqueous phase basicity order:</i> For Methylamines: 2° &gt; 1° &gt; 3° &gt; NH3. For Ethylamines: 2° &gt; 3° &gt; 1° &gt; NH3 (depends on +I effect, steric hindrance, and solvation by water).</p>

            <h3>Preparation and Reactions</h3>
            <p><strong>Preparation:</strong>
            - Reduction of nitro compounds (using H2/Pd or Sn/HCl).
            - Gabriel Phthalimide Synthesis (Specific for 1° ALIPHATIC amines only; aniline cannot be prepared this way).
            - Hoffmann Bromamide Degradation (Amide + Br2 + NaOH → 1° Amine with one carbon LESS than the amide).
            <strong>Reactions:</strong>
            - <i>Carbylamine Reaction (Isocyanide test):</i> 1° amine + CHCl3 + KOH(alc) → Foul smelling Isocyanide. (Used to detect 1° amines).
            - <i>Hinsberg Test:</i> Distinguishes 1°, 2°, 3° amines using Benzenesulfonyl chloride. 1° forms precipitate soluble in alkali; 2° forms precipitate insoluble in alkali; 3° does not react.
            - <i>Electrophilic Substitution of Aniline:</i> -NH2 is strongly activating. Nitration requires protection (acetylation) to prevent oxidation.</p>

            <h3>Diazonium Salts</h3>
            <p><strong>Preparation:</strong> Diazotization of primary aromatic amines with NaNO2 + HCl at 0-5°C yields Benzene Diazonium Chloride (Ph-N2+Cl-).
            <strong>Reactions:</strong>
            - <i>Sandmeyer Reaction:</i> Replaces diazo group with -Cl, -Br, -CN using Cu(I) salts.
            - <i>Gattermann Reaction:</i> Same as Sandmeyer but uses Cu powder.
            - <i>Coupling Reactions:</i> Reacts with electron-rich rings (phenols, anilines) to form intensely colored azo dyes (used as indicators and dyes).</p>
        `,
        points: [
            "Aniline does not undergo Friedel-Crafts reaction because the basic -NH2 group forms a complex with the Lewis acid catalyst (AlCl3).",
            "Gabriel phthalimide synthesis cannot be used to prepare aromatic primary amines because aryl halides do not undergo nucleophilic substitution with the phthalimide anion.",
            "In Hoffmann bromamide degradation, the migrating alkyl/aryl group retains its configuration.",
            "Reaction of primary amines with Nitrous acid (HNO2) yields alcohols with the evolution of Nitrogen gas (quantitative estimation).",
            "Coupling of diazonium salt with phenol takes place in mild alkaline medium (pH 9-10), while with aniline it takes place in mild acidic medium (pH 4-5)."
        ],
        flashcards: [
            { q: "Why is aniline significantly less basic than methylamine?", a: "Because the nitrogen lone pair is delocalized into the benzene ring by resonance" },
            { q: "Which synthesis method is used exclusively for the preparation of primary aliphatic amines?", a: "Gabriel Phthalimide Synthesis" },
            { q: "What reagent is used in the Hinsberg test to distinguish 1°, 2°, and 3° amines?", a: "Benzenesulfonyl chloride" },
            { q: "Which named reaction converts an amide into a primary amine containing one carbon atom less?", a: "Hoffmann Bromamide Degradation" },
            { q: "What foul-smelling compound is formed when a primary amine reacts with Chloroform and alcoholic KOH?", a: "An Isocyanide (Carbylamine)" },
            { q: "What is the order of basic strength of methylamines in an aqueous solution?", a: "2° > 1° > 3° > NH3" },
            { q: "At what temperature must diazotization (formation of diazonium salts) be carried out?", a: "0-5 °C (273-278 K)" },
            { q: "Which named reaction uses Copper powder instead of Cuprous salts to replace a diazo group with a halogen?", a: "Gattermann Reaction" },
            { q: "Why does aniline fail to undergo Friedel-Crafts alkylation?", a: "It forms a salt with the Lewis acid catalyst (AlCl3), deactivating the ring" },
            { q: "What type of highly colored compounds are formed when diazonium salts react with phenols?", a: "Azo Dyes" }
        ]
    },
    "che-c12-12": {
        title: "Biomolecules",
        notes: `
            <h3>Carbohydrates</h3>
            <p>Optically active polyhydroxy aldehydes/ketones.
            <strong>Monosaccharides:</strong> Simplest units. Glucose (Aldohexose), Fructose (Ketohexose). Glucose and Fructose are functional isomers.
            <strong>Disaccharides:</strong> Two monosaccharides linked by a Glycosidic Linkage (an oxide linkage).
            - <i>Sucrose:</i> Glucose + Fructose (Non-reducing sugar because both reducing groups are involved in the bond).
            - <i>Maltose:</i> Glucose + Glucose (Reducing sugar). <i>Lactose (Milk sugar):</i> Galactose + Glucose.
            <strong>Polysaccharides:</strong> Starch (amylose and amylopectin), Cellulose (beta-D-glucose polymer), Glycogen (animal starch).</p>

            <h3>Proteins and Amino Acids</h3>
            <p>Proteins are polymers of alpha-amino acids linked by <strong>Peptide Bonds</strong>.
            <strong>Amino Acids:</strong> Contain both -NH2 and -COOH. In aqueous solution, they form dipolar ions called <strong>Zwitterions</strong>. Essential amino acids cannot be synthesized by the body.
            <strong>Protein Structure:</strong>
            - <i>Primary:</i> Sequence of amino acids.
            - <i>Secondary:</i> Alpha-helix (H-bonds within chain) or Beta-pleated sheet (H-bonds between chains).
            - <i>Tertiary:</i> Overall 3D folding (disulfide, ionic, H-bonds, hydrophobic interactions).
            <strong>Denaturation:</strong> Loss of biological activity due to heat or pH change. Disrupts 2° and 3° structures, but Primary structure remains intact.</p>

            <h3>Nucleic Acids and Vitamins</h3>
            <p><strong>Nucleic Acids (DNA & RNA):</strong> Polymers of nucleotides. Nucleotide = Pentose Sugar + Nitrogenous Base + Phosphate group.
            - <i>DNA:</i> Deoxyribose sugar. Bases: A, T, G, C. Double helix. (A pairs with T via 2 H-bonds; G with C via 3 H-bonds).
            - <i>RNA:</i> Ribose sugar. Bases: A, U, G, C (Uracil replaces Thymine). Single stranded.
            <strong>Vitamins:</strong> Organic compounds required in small quantities.
            - <i>Fat-soluble:</i> A, D, E, K (Stored in liver and adipose tissue).
            - <i>Water-soluble:</i> B complex, C (Must be supplied regularly in diet, excreted in urine. Except B12 which can be stored).</p>
        `,
        points: [
            "Glucose gives a positive Tollens' and Fehling's test but does not give the 2,4-DNP test or Schiff's test, indicating the aldehyde group is not entirely free (exists as a cyclic hemiacetal).",
            "Amylose is a water-soluble, linear polymer of alpha-D-glucose. Amylopectin is a water-insoluble, highly branched polymer.",
            "Isoelectric point is the pH at which the zwitterion has no net charge and does not migrate in an electric field.",
            "Deficiency of Vitamin A causes night blindness. Deficiency of Vitamin C (Ascorbic acid) causes scurvy. Deficiency of Vitamin D causes rickets.",
            "Enzymes are highly specific, highly efficient biological catalysts, and most are globular proteins."
        ],
        flashcards: [
            { q: "Why is sucrose considered a non-reducing sugar?", a: "Because the reducing groups of both glucose and fructose are involved in the glycosidic bond" },
            { q: "What is the specific linkage that joins two monosaccharides together?", a: "Glycosidic Linkage" },
            { q: "What type of ion do amino acids form in an aqueous solution?", a: "Zwitterion (dipolar ion)" },
            { q: "Which level of protein structure remains intact during denaturation?", a: "Primary structure" },
            { q: "What nitrogenous base is present in RNA but absent in DNA?", a: "Uracil" },
            { q: "How many hydrogen bonds exist between Cytosine and Guanine in a DNA double helix?", a: "Three" },
            { q: "Name a water-soluble vitamin that must be supplied regularly in the diet because it is excreted in urine.", a: "Vitamin C (or B-complex vitamins, except B12)" },
            { q: "What disease is caused by the deficiency of Vitamin C?", a: "Scurvy" },
            { q: "What type of bond links amino acids together to form proteins?", a: "Peptide bond" },
            { q: "Is Cellulose a polymer of alpha-D-glucose or beta-D-glucose?", a: "beta-D-glucose" }
        ]
    },
    "che-c12-13": {
        title: "Polymers",
        notes: `
            <h3>Classification of Polymers</h3>
            <p><strong>Based on Source:</strong> Natural (proteins, cellulose), Semi-synthetic (cellulose acetate), Synthetic (plastics, synthetic fibers).
            <strong>Based on Structure:</strong> Linear (high density, e.g., HDPE), Branched-chain (low density, e.g., LDPE), Cross-linked/Network (hard, infusible, e.g., Bakelite, Melamine).
            <strong>Based on Molecular Forces:</strong>
            - <i>Elastomers:</i> Weakest intermolecular forces, stretchable (e.g., Buna-S, Buna-N, Neoprene).
            - <i>Fibers:</i> Strong intermolecular forces like H-bonding, high tensile strength (e.g., Nylon, Polyesters).
            - <i>Thermoplastics:</i> Intermediate forces, can be repeatedly softened by heating and hardened by cooling (e.g., Polythene, PVC).
            - <i>Thermosetting Plastics:</i> Heavily cross-linked, infusible, cannot be remolded (e.g., Bakelite).</p>

            <h3>Types of Polymerization</h3>
            <p><strong>Addition (Chain Growth):</strong> Formed by repeated addition of monomers with double/triple bonds. No byproducts. E.g., Polythene, Teflon (PTFE), PAN.
            <strong>Condensation (Step Growth):</strong> Formed by repeated condensation reaction between bifunctional/trifunctional monomers with the elimination of small molecules like H2O, NH3, HCl. E.g., Nylon 6,6, Terylene (Dacron), Bakelite.</p>

            <h3>Important Commercial Polymers</h3>
            <p><strong>Natural Rubber:</strong> Linear polymer of isoprene (2-methyl-1,3-butadiene). Has cis-configuration.
            <strong>Vulcanization:</strong> Heating raw rubber with Sulfur (usually 5%) to form cross-links at reactive allylic positions, making rubber stiff, strong, and elastic.
            <strong>Biodegradable Polymers:</strong> Designed to degrade in the environment. Examples: PHBV (Poly beta-hydroxybutyrate -co- beta-hydroxyvalerate) and Nylon 2-nylon 6.</p>
        `,
        points: [
            "Ziegler-Natta catalyst (Triethylaluminium + Titanium tetrachloride) is used for the coordination polymerization of alkenes to produce High-Density Polythene (HDPE).",
            "Teflon (Polytetrafluoroethylene) is chemically inert and used for making non-stick cooking utensils.",
            "Nylon 6,6 is a condensation polymer made from Hexamethylenediamine and Adipic acid (both having 6 carbons).",
            "Bakelite is a thermosetting, cross-linked polymer formed by the condensation of Phenol and Formaldehyde.",
            "Neoprene is a synthetic rubber formed by the free radical polymerization of chloroprene (2-chloro-1,3-butadiene)."
        ],
        flashcards: [
            { q: "What are the monomeric units of Nylon 6,6?", a: "Hexamethylenediamine and Adipic acid" },
            { q: "What type of plastic is Bakelite (Thermoplastic or Thermosetting)?", a: "Thermosetting plastic" },
            { q: "Which element is added to natural rubber during vulcanization to improve its properties?", a: "Sulfur" },
            { q: "What is the monomer of natural rubber?", a: "Isoprene (2-methyl-1,3-butadiene)" },
            { q: "Name a commercially important biodegradable synthetic polymer.", a: "PHBV (or Nylon 2-nylon 6)" },
            { q: "Is polythene an example of an addition or condensation polymer?", a: "Addition polymer" },
            { q: "Which class of polymers has the weakest intermolecular forces of attraction?", a: "Elastomers" },
            { q: "What is the common name for Polytetrafluoroethylene, used for non-stick coatings?", a: "Teflon" },
            { q: "Which catalyst is used in the preparation of High-Density Polythene (HDPE)?", a: "Ziegler-Natta catalyst" },
            { q: "What are the monomers used to prepare Bakelite?", a: "Phenol and Formaldehyde" }
        ]
    },
    "che-c12-14": {
        title: "Chemistry in Everyday Life",
        notes: `
            <h3>Drugs and Therapeutic Classes</h3>
            <p>Drugs interact with macromolecular targets (receptors, enzymes).
            <strong>Neurologically Active Drugs:</strong>
            - <i>Tranquilizers:</i> Used for treatment of stress, anxiety, mental diseases (e.g., Equanil, Valium, Serotonin).
            - <i>Analgesics:</i> Pain killers. Non-narcotic (Aspirin, Paracetamol) and Narcotic (Morphine, Heroin - habit forming).
            <strong>Antimicrobials:</strong>
            - <i>Antibiotics:</i> Produced completely or partially by chemical synthesis to kill/inhibit microbes. Bactericidal (kills: Penicillin) or Bacteriostatic (inhibits: Tetracycline).
            - <i>Antiseptics:</i> Applied to living tissues to kill/prevent growth of microbes (e.g., Dettol, Savlon).
            - <i>Disinfectants:</i> Applied to inanimate objects (floors, instruments).
            <strong>Other Classes:</strong> Antacids (neutralize stomach acid, e.g., Ranitidine), Antihistamines (anti-allergy drugs), Antifertility drugs (birth control pills).</p>

            <h3>Chemicals in Food</h3>
            <p>Added for preservation, appeal, or nutritive value.
            <strong>Artificial Sweeteners:</strong> Aspartame (most successful, but unstable at cooking temp, used in cold drinks), Saccharin, Sucralose (stable at cooking temp), Alitame (high potency, difficult to control sweetness).
            <strong>Food Preservatives:</strong> Prevent spoilage by microbial growth. E.g., Table salt, Sugar, Vegetable oils, Sodium benzoate.</p>

            <h3>Cleansing Agents</h3>
            <p><strong>Soaps:</strong> Sodium/Potassium salts of long-chain fatty acids (saponification). They do not work in hard water because they form insoluble calcium/magnesium salts (scum).
            <strong>Synthetic Detergents:</strong> Work in both soft and hard water.
            - <i>Anionic:</i> Sodium salts of sulfonated long chain alcohols/hydrocarbons. Used in household work (e.g., Sodium lauryl sulfate).
            - <i>Cationic:</i> Quaternary ammonium salts. Expensive, possess germicidal properties. Used in hair conditioners.
            - <i>Non-ionic:</i> Do not contain any ion. Used in liquid dishwashing detergents.</p>
        `,
        points: [
            "Aspirin (acetylsalicylic acid) is a non-narcotic analgesic, antipyretic, and has anti-blood-clotting action (prevents heart attacks).",
            "Dettol is a widely used antiseptic, consisting of a mixture of chloroxylenol and terpineol.",
            "A 0.2% solution of phenol is an antiseptic, while its 1% solution acts as a disinfectant.",
            "Broad-spectrum antibiotics kill or inhibit a wide range of Gram-positive and Gram-negative bacteria (e.g., Chloramphenicol).",
            "Branched chain detergents are non-biodegradable and cause water pollution. Modern detergents use linear alkyl chains to ensure biodegradability."
        ],
        flashcards: [
            { q: "What class of drugs is used to relieve pain without causing impairment of consciousness?", a: "Analgesics" },
            { q: "Which common analgesic also acts to prevent blood clotting, useful in preventing heart attacks?", a: "Aspirin (Acetylsalicylic acid)" },
            { q: "What is the difference in application between antiseptics and disinfectants?", a: "Antiseptics are safe for living tissues; disinfectants are for inanimate objects" },
            { q: "Which artificial sweetener is unstable at cooking temperatures and is used only in cold foods?", a: "Aspartame" },
            { q: "Why do regular soaps not work effectively in hard water?", a: "They react with Ca2+ and Mg2+ ions to form an insoluble precipitate (scum)" },
            { q: "What type of synthetic detergent is commonly used in hair conditioners due to its germicidal properties?", a: "Cationic detergent" },
            { q: "What are the two main chemical components of the antiseptic Dettol?", a: "Chloroxylenol and Terpineol" },
            { q: "What term describes antibiotics that are effective against a wide range of Gram-positive and Gram-negative bacteria?", a: "Broad-spectrum antibiotics" },
            { q: "Name a drug that acts as both an analgesic and an antipyretic (fever reducer).", a: "Paracetamol (or Aspirin)" },
            { q: "Why are highly branched synthetic detergents environmentally harmful?", a: "They are non-biodegradable and cause water pollution (foaming in rivers)" }
        ]
    }
});
